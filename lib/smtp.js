import net from 'node:net';
import tls from 'node:tls';
import crypto from 'node:crypto';

function createLineReader(socket) {
  let buffer = '';
  let lines = [];
  const waiters = [];

  const flush = () => {
    while (waiters.length > 0 && lines.length > 0) {
      const waiter = waiters.shift();
      const idx = lines.findIndex((line) => /^\d{3} /.test(line));
      if (idx === -1) {
        waiters.unshift(waiter);
        break;
      }
      const chunk = lines.splice(0, idx + 1);
      waiter.resolve(chunk.join('\n'));
    }
  };

  socket.on('data', (chunk) => {
    buffer += chunk.toString('utf8');
    const split = buffer.split(/\r?\n/);
    buffer = split.pop() || '';
    for (const line of split) {
      if (line.length > 0) lines.push(line);
    }
    flush();
  });

  socket.on('error', (err) => {
    while (waiters.length > 0) {
      waiters.shift().reject(err);
    }
  });

  socket.on('close', () => {
    while (waiters.length > 0) {
      waiters.shift().reject(new Error('SMTP connection closed unexpectedly'));
    }
  });

  return () => {
    const idx = lines.findIndex((line) => /^\d{3} /.test(line));
    if (idx !== -1) {
      return Promise.resolve(lines.splice(0, idx + 1).join('\n'));
    }
    return new Promise((resolve, reject) => {
      waiters.push({ resolve, reject });
    });
  };
}

function assertCode(reply, expectedCodes, label) {
  const code = Number(String(reply || '').slice(0, 3));
  if (!expectedCodes.includes(code)) {
    const err = new Error(`${label} failed (${code || 'unknown'}): ${reply}`);
    err.smtpCode = code;
    throw err;
  }
}

function sanitizeHeaderValue(value) {
  return String(value || '').replace(/[\r\n]+/g, ' ').trim();
}

function encodeBase64Lines(str) {
  const b64 = Buffer.from(String(str || ''), 'utf8').toString('base64');
  return b64.match(/.{1,76}/g)?.join('\r\n') || '';
}

function encodeSubject(subject) {
  const clean = sanitizeHeaderValue(subject);
  if (/^[\x20-\x7E]*$/.test(clean)) return clean;
  return `=?UTF-8?B?${Buffer.from(clean, 'utf8').toString('base64')}?=`;
}

export function buildMimeMessage({
  fromName,
  fromEmail,
  toEmails,
  replyTo,
  subject,
  textBody,
  htmlBody,
}) {
  const boundary = `grg28_${crypto.randomBytes(12).toString('hex')}`;
  const cleanFrom = sanitizeHeaderValue(fromEmail);
  const cleanFromName = sanitizeHeaderValue(fromName).replace(/"/g, '');
  const cleanTo = toEmails.map(sanitizeHeaderValue).filter(Boolean).join(', ');
  const domain = cleanFrom.split('@')[1] || 'grg28contractors.com';
  const msgId = `<${Date.now()}.${crypto.randomBytes(8).toString('hex')}@${domain}>`;

  const headers = [
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: ${msgId}`,
    `From: ${cleanFromName ? `"${cleanFromName}" <${cleanFrom}>` : cleanFrom}`,
    `To: ${cleanTo}`,
    ...(replyTo ? [`Reply-To: ${sanitizeHeaderValue(replyTo)}`] : []),
    `Subject: ${encodeSubject(subject)}`,
    'MIME-Version: 1.0',
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
  ];

  const parts = [
    `--${boundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: base64',
    '',
    encodeBase64Lines(textBody),
    '',
    `--${boundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    'Content-Transfer-Encoding: base64',
    '',
    encodeBase64Lines(htmlBody),
    '',
    `--${boundary}--`,
  ];

  // Dot-stuff lines starting with "." per RFC 5321
  const raw = [...headers, '', ...parts].join('\r\n').replace(/(^|\r\n)\./g, '$1..');
  return { raw, messageId: msgId };
}

function connectSocket({ host, port, useImplicitTls, timeoutMs }) {
  return new Promise((resolve, reject) => {
    const opts = { host, port, servername: host };
    const sock = useImplicitTls ? tls.connect(opts) : net.connect(opts);
    sock.setTimeout(timeoutMs, () => {
      sock.destroy(new Error(`SMTP connection timed out after ${timeoutMs}ms`));
    });
    const readyEvent = useImplicitTls ? 'secureConnect' : 'connect';
    sock.once(readyEvent, () => resolve(sock));
    sock.once('error', reject);
  });
}

function upgradeToTls(plainSocket, host) {
  return new Promise((resolve, reject) => {
    const tlsSock = tls.connect({ socket: plainSocket, servername: host });
    tlsSock.once('secureConnect', () => resolve(tlsSock));
    tlsSock.once('error', reject);
  });
}

export async function sendSmtpMail({
  host = 'smtp.gmail.com',
  port = 465,
  user,
  pass,
  fromName = 'GRG 28 Contractors',
  to,
  replyTo,
  subject,
  text,
  html,
  timeoutMs = 15000,
}) {
  const recipients = (Array.isArray(to) ? to : String(to || '').split(','))
    .map((e) => e.trim())
    .filter(Boolean);

  if (!user || !pass) {
    throw new Error('Missing SMTP credentials');
  }
  if (recipients.length === 0) {
    throw new Error('No recipient emails provided');
  }

  const numericPort = Number(port) || 465;
  const implicitTls = numericPort === 465;

  let socket = await connectSocket({
    host,
    port: numericPort,
    useImplicitTls: implicitTls,
    timeoutMs,
  });

  try {
    let readReply = createLineReader(socket);
    const sendCmd = async (cmd, expectedCodes, label) => {
      socket.write(`${cmd}\r\n`);
      const reply = await readReply();
      assertCode(reply, expectedCodes, label);
      return reply;
    };

    const greeting = await readReply();
    assertCode(greeting, [220], 'SMTP greeting');

    await sendCmd(`EHLO ${host}`, [250], 'EHLO');

    if (!implicitTls) {
      await sendCmd('STARTTLS', [220], 'STARTTLS');
      socket = await upgradeToTls(socket, host);
      socket.setTimeout(timeoutMs);
      readReply = createLineReader(socket);
      await sendCmd(`EHLO ${host}`, [250], 'EHLO after STARTTLS');
    }

    const authToken = Buffer.from(`\0${user}\0${pass}`, 'utf8').toString('base64');
    await sendCmd(`AUTH PLAIN ${authToken}`, [235], 'AUTH PLAIN');

    await sendCmd(`MAIL FROM:<${sanitizeHeaderValue(user)}>`, [250], 'MAIL FROM');

    for (const rcpt of recipients) {
      await sendCmd(`RCPT TO:<${sanitizeHeaderValue(rcpt)}>`, [250, 251], `RCPT TO ${rcpt}`);
    }

    await sendCmd('DATA', [354], 'DATA');

    const { raw, messageId } = buildMimeMessage({
      fromName,
      fromEmail: user,
      toEmails: recipients,
      replyTo,
      subject,
      textBody: text,
      htmlBody: html,
    });

    socket.write(`${raw}\r\n.\r\n`);
    const dataReply = await readReply();
    assertCode(dataReply, [250], 'DATA end');

    await sendCmd('QUIT', [221, 250], 'QUIT').catch(() => {});
    return { messageId, recipients, response: dataReply };
  } finally {
    if (socket && !socket.destroyed) {
      socket.end();
    }
  }
}

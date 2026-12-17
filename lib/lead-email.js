function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(val) {
  return typeof val === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
}

function telHref(phone) {
  const raw = String(phone || '').trim();
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 7) return '';
  if (digits.length === 10) return `tel:+1${digits}`;
  if (digits.length === 11 && digits.startsWith('1')) return `tel:+${digits}`;
  return `tel:+${digits}`;
}

function formatTs(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return String(ts);
  return d.toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'America/Denver',
  });
}

function extractLeadFields(kind, lead) {
  const visitor = lead?.visitor || {};
  const name = String(lead?.name || visitor.name || '').trim();
  const email = String(lead?.email || visitor.email || '').trim();
  const phone = String(lead?.phone || visitor.phone || '').trim();

  const rows = [
    { label: 'Full Name', value: name || 'Not provided', type: 'text' },
    {
      label: 'Email Address',
      value: email || 'Not provided',
      href: isValidEmail(email) ? `mailto:${email}` : '',
      type: 'email',
    },
    {
      label: 'Phone Number',
      value: phone || 'Not provided',
      href: telHref(phone),
      type: 'phone',
    },
  ];

  if (kind === 'quote') {
    if (lead?.projectType) {
      rows.push({ label: 'Project Type', value: String(lead.projectType), type: 'text' });
    }
    if (lead?.location) {
      rows.push({ label: 'Project Location', value: String(lead.location), type: 'text' });
    }
    if (lead?.source) {
      rows.push({ label: 'Form Source', value: String(lead.source), type: 'text' });
    }
  } else if (kind === 'chat') {
    rows.push({
      label: 'Lead Trigger',
      value: lead?.needsHuman ? `Hot Lead (${lead?.reason || 'chat'})` : String(lead?.reason || 'chat'),
      type: 'text',
    });
    if (lead?.pageUrl) {
      rows.push({ label: 'Page URL', value: String(lead.pageUrl), type: 'text' });
    }
    if (lead?.rating) {
      rows.push({ label: 'Chat Rating', value: `${lead.rating} / 5`, type: 'text' });
    }
  } else if (kind === 'survey') {
    if (lead?.rating) {
      rows.push({ label: 'Rating', value: `${lead.rating} / 5`, type: 'text' });
    }
    if (lead?.firstTime) {
      rows.push({ label: 'First Visit', value: String(lead.firstTime), type: 'text' });
    }
    if (lead?.answered) {
      rows.push({ label: 'Question Answered', value: String(lead.answered), type: 'text' });
    }
    if (lead?.messagesCount != null) {
      rows.push({ label: 'Messages Count', value: String(lead.messagesCount), type: 'text' });
    }
  }

  return {
    name,
    email,
    phone,
    emailHref: isValidEmail(email) ? `mailto:${email}` : '',
    phoneHref: telHref(phone),
    rows,
    message: String(lead?.message || lead?.comment || '').trim(),
    messages: Array.isArray(lead?.messages) ? lead.messages : [],
  };
}

export function renderLeadEmail(kind, lead) {
  const safeKind = kind === 'chat' || kind === 'survey' ? kind : 'quote';
  const info = extractLeadFields(safeKind, lead || {});
  const submittedAt = formatTs(lead?.endedAt || new Date().toISOString());

  const titleByKind = {
    quote: 'New Quote Request',
    chat: lead?.needsHuman ? 'Hot Chat Lead & Transcript' : 'Website Chat Lead & Transcript',
    survey: 'Chat Feedback Survey',
  };
  const headerTitle = titleByKind[safeKind];
  const senderLabel = info.name || info.email || info.phone || 'Website Visitor';
  const subject = `[GRG 28 Lead] ${headerTitle} — ${senderLabel}`.replace(/—/g, '|');

  const quickActionsHtml =
    info.emailHref || info.phoneHref
      ? `
      <tr>
        <td style="padding:20px 28px 0 28px;">
          <table role="presentation" cellspacing="0" cellpadding="0" border="0">
            <tr>
              ${
                info.emailHref
                  ? `<td style="padding-right:10px;">
                      <a href="${escapeHtml(info.emailHref)}" style="display:inline-block;background:#111111;color:#FFFFFF;text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;padding:12px 18px;border:1px solid #111111;">Reply to Email</a>
                    </td>`
                  : ''
              }
              ${
                info.phoneHref
                  ? `<td>
                      <a href="${escapeHtml(info.phoneHref)}" style="display:inline-block;background:#FFFFFF;color:#111111;text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;padding:12px 18px;border:1px solid #111111;">Call ${escapeHtml(info.phone)}</a>
                    </td>`
                  : ''
              }
            </tr>
          </table>
        </td>
      </tr>`
      : '';

  const rowsHtml = info.rows
    .map((row) => {
      const valueHtml = row.href
        ? `<a href="${escapeHtml(row.href)}" style="color:#111111;font-weight:700;text-decoration:underline;">${escapeHtml(row.value)}</a>`
        : `<span style="color:#111111;">${escapeHtml(row.value)}</span>`;
      return `
        <tr>
          <td style="width:34%;padding:12px 16px;border-bottom:1px solid #E5E5E5;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#555555;background:#FAFAFA;vertical-align:top;">
            ${escapeHtml(row.label)}
          </td>
          <td style="width:66%;padding:12px 16px;border-bottom:1px solid #E5E5E5;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:#111111;background:#FFFFFF;vertical-align:top;">
            ${valueHtml}
          </td>
        </tr>`;
    })
    .join('');

  const messageHtml = info.message
    ? `
      <tr>
        <td style="padding:24px 28px 0 28px;">
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#111111;margin-bottom:8px;">
            ${safeKind === 'quote' ? 'Project Notes / Message' : 'Visitor Comment'}
          </div>
          <div style="background:#F5F5F5;border:1px solid #111111;padding:16px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#111111;white-space:pre-wrap;">${escapeHtml(info.message)}</div>
        </td>
      </tr>`
    : '';

  const conversationHtml =
    info.messages.length > 0
      ? `
      <tr>
        <td style="padding:24px 28px 0 28px;">
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#111111;padding-bottom:8px;border-bottom:2px solid #111111;">
            Conversation Log (${info.messages.length} messages)
          </div>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:12px;border:1px solid #D4D4D4;">
            ${info.messages
              .map((m) => {
                const isUser = m?.role === 'user';
                const speaker = isUser ? 'VISITOR' : 'ASSISTANT';
                const rowBg = isUser ? '#FFFFFF' : '#F4F4F4';
                const badgeStyle = isUser
                  ? 'background:#111111;color:#FFFFFF;border:1px solid #111111;'
                  : 'background:#FFFFFF;color:#111111;border:1px solid #111111;';
                const msgTime = m?.ts ? formatTs(m.ts) : '';
                return `
                <tr>
                  <td style="padding:14px 16px;background:${rowBg};border-bottom:1px solid #E5E5E5;">
                    <div style="margin-bottom:6px;">
                      <span style="display:inline-block;padding:2px 8px;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.08em;${badgeStyle}">${speaker}</span>
                      ${
                        msgTime
                          ? `<span style="margin-left:8px;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#666666;">${escapeHtml(msgTime)}</span>`
                          : ''
                      }
                    </div>
                    <div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.55;color:#111111;white-space:pre-wrap;">${escapeHtml(m?.text || '')}</div>
                  </td>
                </tr>`;
              })
              .join('')}
          </table>
        </td>
      </tr>`
      : '';

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background:#F2F2F2;color:#111111;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#F2F2F2;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="640" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:640px;background:#FFFFFF;border:2px solid #111111;">
          <tr>
            <td style="background:#111111;color:#FFFFFF;padding:24px 28px;border-bottom:2px solid #111111;">
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#D4D4D4;margin-bottom:6px;">
                GRG 28 CONTRACTORS L.L.C. | LEAD INTAKE
              </div>
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:22px;font-weight:700;letter-spacing:0.01em;color:#FFFFFF;margin:0;">
                ${escapeHtml(headerTitle)}
              </div>
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#BDBDBD;margin-top:6px;">
                Received ${escapeHtml(submittedAt)}
              </div>
            </td>
          </tr>

          ${quickActionsHtml}

          <tr>
            <td style="padding:24px 28px 0 28px;">
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#111111;padding-bottom:8px;border-bottom:2px solid #111111;">
                Submitted Details
              </div>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-left:1px solid #111111;border-right:1px solid #111111;border-top:1px solid #111111;">
                ${rowsHtml}
              </table>
            </td>
          </tr>

          ${messageHtml}
          ${conversationHtml}

          <tr>
            <td style="padding:24px 28px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.5;color:#555555;">
              <div style="border-top:1px solid #E5E5E5;padding-top:16px;">
                Sent automatically from GRG 28 Contractors website (${escapeHtml(safeKind)} intake).
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const textLines = [
    `GRG 28 CONTRACTORS L.L.C. | ${headerTitle.toUpperCase()}`,
    `Received: ${submittedAt}`,
    '',
    'SUBMITTED DETAILS',
    ...info.rows.map((r) => `${r.label}: ${r.value}${r.href ? ` (${r.href})` : ''}`),
  ];

  if (info.message) {
    textLines.push('', 'MESSAGE / NOTES', info.message);
  }

  if (info.messages.length > 0) {
    textLines.push('', `CONVERSATION LOG (${info.messages.length} messages)`);
    for (const m of info.messages) {
      const speaker = m?.role === 'user' ? 'VISITOR' : 'ASSISTANT';
      const msgTime = m?.ts ? ` [${formatTs(m.ts)}]` : '';
      textLines.push(`${speaker}${msgTime}: ${m?.text || ''}`);
    }
  }

  return {
    subject,
    html,
    text: textLines.join('\n'),
    replyTo: isValidEmail(info.email) ? info.email : '',
  };
}

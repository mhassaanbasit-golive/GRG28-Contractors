'use client';

import { createRoot } from 'react-dom/client';
import ChatLauncher from './ChatLauncher';

let rootInstance = null;

export function mountGrgChat() {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById('grg-chat-root');
  if (existing) return;

  const container = document.createElement('div');
  container.id = 'grg-chat-root';
  document.body.appendChild(container);

  rootInstance = createRoot(container);
  rootInstance.render(<ChatLauncher />);
}

'use client';

import { useEffect } from 'react';
import { mountGrgChat } from './mount';

export default function ChatHost() {
  useEffect(() => {
    mountGrgChat();
  }, []);

  return null;
}

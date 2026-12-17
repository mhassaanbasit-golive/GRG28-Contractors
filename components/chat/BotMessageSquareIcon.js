'use client';

import { forwardRef, useImperativeHandle, useState } from 'react';
import { motion } from 'motion/react';

const BotMessageSquareIcon = forwardRef(function BotMessageSquareIcon(
  { size = 20, className = '' },
  ref
) {
  const [animating, setAnimating] = useState(false);

  useImperativeHandle(ref, () => ({
    startAnimation: () => setAnimating(true),
    stopAnimation: () => setAnimating(false),
  }));

  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 6V2H8" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <motion.path
        d="M20 16a2 2 0 0 1-2 2H8.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 4 20.286V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"
        animate={animating ? { scale: [1, 1.04, 1] } : { scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        style={{ originX: 0.5, originY: 0.5 }}
      />
      <motion.path
        d="M9 11v2"
        animate={animating ? { scaleY: [1, 0.1, 1] } : { scaleY: 1 }}
        transition={{ duration: 0.4, delay: 0.1, ease: 'easeInOut' }}
        style={{ originY: 0.5 }}
      />
      <motion.path
        d="M15 11v2"
        animate={animating ? { scaleY: [1, 0.1, 1] } : { scaleY: 1 }}
        transition={{ duration: 0.4, delay: 0.2, ease: 'easeInOut' }}
        style={{ originY: 0.5 }}
      />
      {[10, 12, 14].map((cx, idx) => (
        <motion.circle
          key={cx}
          cx={cx}
          cy={18}
          r={0.5}
          fill="currentColor"
          stroke="none"
          initial={{ opacity: 0 }}
          animate={animating ? { opacity: [0.3, 1, 0.3] } : { opacity: 0 }}
          transition={
            animating
              ? { duration: 0.8, delay: idx * 0.15, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.2 }
          }
        />
      ))}
    </motion.svg>
  );
});

export default BotMessageSquareIcon;

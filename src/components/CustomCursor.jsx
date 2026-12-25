import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Desktop-only custom animated glowing cursor.
 * Disables itself automatically on touch devices and reduced-motion preferences.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.55 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.55 });

  useEffect(() => {
    const canHover = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      const interactive = Boolean(
        target?.closest?.('a, button, input, textarea, [data-cursor="hover"]')
      );
      setHovered(interactive);
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
      {/* Ambient Soft Cursor Glow */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? (hovered ? 0.34 : 0.16) : 0,
          scale: hovered ? 1.55 : 1,
        }}
        transition={{ duration: 0.25 }}
        className="absolute h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.45)_0%,rgba(56,189,248,0.22)_45%,transparent_72%)] blur-xl"
      />

      {/* Outer Trailing Glass Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.8 : hovered ? 1.65 : 1,
          borderColor: hovered ? 'rgba(56,189,248,0.85)' : 'rgba(168,85,247,0.65)',
          backgroundColor: hovered ? 'rgba(168,85,247,0.1)' : 'rgba(168,85,247,0)',
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        className="absolute h-9 w-9 rounded-full border backdrop-blur-[1px]"
      />

      {/* Precision Center Dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.6 : hovered ? 0.45 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="absolute h-1.5 w-1.5 rounded-full bg-gradient-to-r from-purple-300 to-sky-300 shadow-[0_0_12px_rgba(168,85,247,0.9)]"
      />
    </div>
  );
}

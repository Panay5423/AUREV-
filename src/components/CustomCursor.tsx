import { useEffect, useRef, useState } from 'react';
import { useStore } from '../context/StoreContext';

export function CustomCursor() {
  const { cursorLabel } = useStore();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });
  const visibleRef = useRef(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      targetPos.current = { x: e.clientX, y: e.clientY };
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, select, textarea, [role="button"], label')
      );
      setIsHoveringInteractive(interactive);
    };

    const handleLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };
    const handleEnter = () => {
      visibleRef.current = true;
      setVisible(true);
    };

    const animate = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.18;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.18;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const hasLabel = Boolean(cursorLabel);
  const size = hasLabel ? 64 : isHoveringInteractive ? 34 : 18;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[120] hidden lg:flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity] duration-200 ease-luxury"
      style={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        backgroundColor: hasLabel
          ? 'rgba(26, 25, 24, 0.88)'
          : isHoveringInteractive
          ? 'rgba(156, 129, 88, 0.12)'
          : 'transparent',
        border: hasLabel
          ? '1px solid rgba(250, 248, 245, 0.25)'
          : '1px solid rgba(26, 25, 24, 0.45)',
        mixBlendMode: hasLabel ? 'normal' : 'multiply',
      }}
    >
      {hasLabel && (
        <span className="text-[10px] tracking-[0.16em] uppercase text-[#FAF8F5] font-medium whitespace-nowrap">
          {cursorLabel}
        </span>
      )}
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ImageComparisonSlider({ before, after, label }) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef(null);
  const beforeLayerRef = useRef(null);
  const dividerRef = useRef(null);
  const handleRef = useRef(null);
  const draggingRef = useRef(false);
  const frameRef = useRef(0);
  const pendingPositionRef = useRef(50);
  const positionRef = useRef(50);

  const paintPosition = value => {
    const next = Math.max(0, Math.min(100, value));
    positionRef.current = next;
    pendingPositionRef.current = next;
    const container = containerRef.current;
    if (!container) return;
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      const split = `${pendingPositionRef.current}%`;
      beforeLayerRef.current?.style.setProperty('--split', split);
      dividerRef.current?.style.setProperty('--split', split);
      handleRef.current?.style.setProperty('--split', split);
      frameRef.current = 0;
    });
  };

  const updateFromPointer = clientX => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    paintPosition(((clientX - rect.left) / rect.width) * 100);
  };

  const stopDragging = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setPosition(positionRef.current);
  };

  useEffect(() => {
    const onPointerMove = event => {
      if (draggingRef.current) updateFromPointer(event.clientX);
    };
    const onPointerUp = () => stopDragging();
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const handleKeyDown = event => {
    let next = positionRef.current;
    if (event.key === 'ArrowLeft') next -= 5;
    else if (event.key === 'ArrowRight') next += 5;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = 100;
    else if (event.key === 'PageDown') next -= 10;
    else if (event.key === 'PageUp') next += 10;
    else return;
    event.preventDefault();
    paintPosition(next);
    setPosition(Math.max(0, Math.min(100, next)));
  };

  return (
    <article className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_12px_36px_rgba(10,77,157,0.08)]">
      <div className="border-b border-slate-100 px-5 py-4">
        <h3 className="font-heading text-xl text-brandBlue">{label}</h3>
      </div>
      <div
        ref={containerRef}
        className="comparison-stage relative aspect-[16/11] cursor-ew-resize select-none overflow-hidden bg-slate-100 touch-none"
        onPointerDown={event => {
          if (event.pointerType === 'mouse' && event.button !== 0) return;
          draggingRef.current = true;
          event.currentTarget.setPointerCapture?.(event.pointerId);
          updateFromPointer(event.clientX);
        }}
        onPointerUp={stopDragging}
        onPointerCancel={stopDragging}
      >
        <img src={after} alt={`${label} after`} loading="lazy" decoding="async" draggable="false" className="absolute inset-0 h-full w-full select-none object-cover" />
        <div
          ref={beforeLayerRef}
          className="comparison-before absolute inset-0 overflow-hidden"
          style={{ '--split': '50%' }}
        >
          <img src={before} alt={`${label} before`} loading="lazy" decoding="async" draggable="false" className="h-full w-full select-none object-cover" />
        </div>
        <div className="absolute left-4 top-4 rounded-full bg-rose-500 px-3 py-1 text-xs font-semibold text-white shadow-sm">Before</div>
        <div className="absolute right-4 top-4 rounded-full bg-brandGreen px-3 py-1 text-xs font-semibold text-white shadow-sm">After</div>
        <div ref={dividerRef} className="comparison-divider absolute top-0 h-full w-[3px] bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.75)]" style={{ '--split': '50%' }} />
        <button
          ref={handleRef}
          type="button"
          role="slider"
          aria-label={`Before and after comparison for ${label}`}
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${Math.round(position)}% before, ${Math.round(100 - position)}% after`}
          className="comparison-handle absolute top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border-[3px] border-white bg-brandBlue text-white shadow-lg"
          style={{ '--split': '50%' }}
          onKeyDown={handleKeyDown}
          onPointerDown={event => {
            event.stopPropagation();
            draggingRef.current = true;
            event.currentTarget.setPointerCapture?.(event.pointerId);
          }}
          onPointerMove={event => {
            if (draggingRef.current) updateFromPointer(event.clientX);
          }}
          onPointerUp={stopDragging}
          onPointerCancel={stopDragging}
        >
          <span className="flex items-center gap-0.5"><ChevronLeft size={15} /><ChevronRight size={15} /></span>
        </button>
      </div>
    </article>
  );
}

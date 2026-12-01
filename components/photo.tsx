'use client';

import { useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { keepDialogFocus } from './dialog-keyboard';

type GalleryImage = { src: string; label: string };

export function Photo({ children, className, src, label, gallery }: {
  children: ReactNode;
  className?: string;
  src: string;
  label: string;
  gallery?: GalleryImage[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [opened, setOpened] = useState(false);
  const [index, setIndex] = useState(0);
  const images = gallery || [{ src, label }];
  const current = images[index] || images[0];
  const move = (direction: number) => setIndex(previous => (previous + direction + images.length) % images.length);

  function open() {
    setIndex(Math.max(0, images.findIndex(image => image.src === src)));
    setOpened(true);
    dialog.current?.showModal();
  }

  return (
    <>
      <button ref={trigger} className={`photo-trigger ${className || ''}`} type="button" aria-label={`View all photos, enlarge ${label}`} onClick={open}>
        {children}
      </button>
      <dialog ref={dialog} className="lightbox" aria-label={label} onClose={() => { setOpened(false); trigger.current?.focus(); }} onKeyDown={event => {
        keepDialogFocus(event);
        if (event.key === 'ArrowRight') move(1);
        if (event.key === 'ArrowLeft') move(-1);
      }}>
        <button type="button" onClick={() => dialog.current?.close()}>Close photo</button>
        {opened && <Image src={current.src} alt={current.label} width={1400} height={900} sizes="96vw"
          style={{ touchAction: 'pan-y pinch-zoom' }}
          onTouchStart={event => {
            const point = event.touches[0];
            touchStart.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
          }}
          onTouchCancel={() => { touchStart.current = null; }}
          onTouchEnd={event => {
            const start = touchStart.current;
            touchStart.current = null;
            if (!start || event.touches.length || images.length < 2) return;
            const point = event.changedTouches[0];
            const dx = point.clientX - start.x;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(point.clientY - start.y)) move(dx < 0 ? 1 : -1);
          }}
        />}
        {images.length > 1 && <div className="gallery-controls">
          <button type="button" onClick={() => move(-1)}>Previous photo</button>
          <p aria-live="polite">{index + 1} of {images.length}</p>
          <button type="button" onClick={() => move(1)}>Next photo</button>
        </div>}
      </dialog>
    </>
  );
}

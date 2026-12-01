'use client';

import { useId, useRef, useState } from 'react';
import { siteUrl } from '../app/site';
import { keepDialogFocus } from './dialog-keyboard';

type PageShare = { title: string; url: string; native: boolean };

function ShareIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" focusable="false">
      <path d="m8.7 10.5 6.6-3.9m-6.6 6.9 6.6 3.9" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="5" r="3" />
      <circle cx="18" cy="19" r="3" />
    </svg>
  );
}

export function SharePage() {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const link = useRef<HTMLInputElement>(null);
  const [page, setPage] = useState<PageShare | null>(null);
  const [message, setMessage] = useState('');

  function open() {
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;
    setPage({
      url: canonical || new URL(window.location.pathname, siteUrl).href,
      title: document.title,
      native: typeof navigator.share === 'function',
    });
    setMessage('');
    dialog.current?.showModal();
  }

  async function copyLink(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setMessage('Link copied.');
    } catch {
      link.current?.focus();
      link.current?.select();
      setMessage('Copy the selected link.');
    }
  }

  async function shareOnDevice({ title, url }: PageShare) {
    try {
      await navigator.share({ title, url });
      dialog.current?.close();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) {
        setMessage('Choose a sharing option or copy the link.');
      }
    }
  }

  return (
    <>
      <button ref={trigger} type="button" className="site-share" aria-label="Share this page" aria-haspopup="dialog" aria-controls={id} onClick={open}>
        <ShareIcon />
      </button>
      <dialog
        id={id}
        ref={dialog}
        className="share-dialog"
        aria-labelledby={`${id}-heading`}
        onKeyDown={keepDialogFocus}
        onClose={() => {
          setPage(null);
          trigger.current?.focus();
        }}
      >
        <h2 id={`${id}-heading`}>Share this page</h2>
        <button type="button" className="inquiry-close" aria-label="Close sharing" onClick={() => dialog.current?.close()}>
          <span aria-hidden="true">×</span>
        </button>
        {page && <>
          <div className="share-options">
            <a href={`https://wa.me/?text=${encodeURIComponent(`${page.title}\n${page.url}`)}`} target="_blank" rel="noopener noreferrer">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20l1.3-4.7a8.5 8.5 0 1 1 16.2-3.8Z" />
                <path d="M9 8.7c-.6.2-.5 1.3-.2 1.9.8 1.7 2 2.9 3.8 3.7.6.2 1.5.3 1.9-.3l.5-.7-1.8-1-1 .8a5.9 5.9 0 0 1-2.4-2.4l.8-.9-.9-1.8-.7.7Z" />
              </svg>
              WhatsApp
            </a>
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(page.url)}`} target="_blank" rel="noopener noreferrer">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M14.2 21v-8h2.7l.5-3h-3.2V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9a16 16 0 0 0-2.4-.2c-2.4 0-4.1 1.5-4.1 4.3v2H8.3v3h2.6v8h3.3Z" />
              </svg>
              Facebook
            </a>
            {page.native && (
              <button type="button" onClick={() => void shareOnDevice(page)}><ShareIcon />More options</button>
            )}
          </div>
          <div className="share-link">
            <input ref={link} readOnly value={page.url} aria-label="Page link" />
            <button type="button" onClick={() => void copyLink(page.url)}>Copy link</button>
          </div>
          <p className="share-feedback" role="status">{message}</p>
        </>}
      </dialog>
    </>
  );
}

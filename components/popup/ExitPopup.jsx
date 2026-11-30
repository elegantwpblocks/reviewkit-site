'use client';
import { useEffect, useRef } from 'react';

// Reusable exit-popup shell: scrim, dialog semantics, focus trap,
// Escape to close, body scroll lock, focus restore. Content and close
// behaviour are supplied by the campaign component via children/onClose.
// Clicking the scrim intentionally does nothing (promo popups stay open).
export function ExitPopup({ label, onClose, closing = false, children }) {
    const boxRef = useRef(null);

    useEffect(() => {
        const box = boxRef.current;
        const prev = document.activeElement;
        (box?.querySelector('[data-autofocus]') || box)?.focus?.();
        document.body.style.overflow = 'hidden';
        const onKey = e => {
            if (e.key === 'Escape') { e.preventDefault(); onClose(); return; }
            if (e.key !== 'Tab' || !box) return;
            const items = box.querySelectorAll('a[href], button:not([disabled])');
            if (!items.length) return;
            const first = items[0];
            const last = items[items.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        };
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
            if (prev && prev.focus) prev.focus();
        };
    }, [onClose]);

    return (
        <div className={'pop' + (closing ? ' is-closing' : '')}>
            <div className="pop__scrim" aria-hidden="true" />
            <div className="pop__box" role="dialog" aria-modal="true" aria-label={label} ref={boxRef}>
                {children}
            </div>
        </div>
    );
}

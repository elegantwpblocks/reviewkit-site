'use client';
import { useDismissed } from './useDismissed';

// Base promo topbar. Drop campaign content in as children; the close
// button, dismissal state and entrance/exit animation come free.
export function TopBar({ storageKey, className = '', label, children }) {
    const { dismissed, closing, dismiss } = useDismissed(storageKey);
    if (dismissed) return null;
    return (
        <div className={`topbar${className ? ' ' + className : ''}${closing ? ' is-closing' : ''}`} role="region" aria-label={label}>
            {/* Hides the bar before React hydrates for visitors who dismissed it */}
            <script dangerouslySetInnerHTML={{ __html: `try{if(sessionStorage.getItem('${storageKey}')==='1')document.currentScript.parentElement.style.display='none'}catch(e){}` }} />
            <div className="topbar__inner">
                {children}
                <button className="topbar__close" type="button" aria-label={`Dismiss ${label || 'announcement'}`} onClick={dismiss}>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                </button>
            </div>
        </div>
    );
}

'use client';
import { useCallback, useEffect, useLayoutEffect, useState } from 'react';

const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect;

// Dismissal persisted per topbar key in sessionStorage (the bar returns
// on the next visit, matching normal promo-bar behaviour).
export function useDismissed(storageKey) {
    const [dismissed, setDismissed] = useState(false);
    const [closing, setClosing] = useState(false);
    useIso(() => {
        try { if (sessionStorage.getItem(storageKey) === '1') setDismissed(true); } catch { }
    }, [storageKey]);
    const dismiss = useCallback(() => {
        setClosing(true);
        try { sessionStorage.setItem(storageKey, '1'); } catch { }
        setTimeout(() => setDismissed(true), 340);
    }, [storageKey]);
    return { dismissed, closing, dismiss };
}

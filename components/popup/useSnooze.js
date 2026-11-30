'use client';
import { useCallback, useEffect, useState } from 'react';

const HOUR = 60 * 60 * 1000;

// Snooze persisted in localStorage with a 1 hour expiry. `snooze()` flips
// state immediately, so the popup hides without needing a reload.
export function useSnooze(storageKey) {
    const [snoozed, setSnoozed] = useState(false);
    useEffect(() => {
        try {
            const at = Number(localStorage.getItem(storageKey));
            if (at && Date.now() - at < HOUR) setSnoozed(true);
            else if (at) localStorage.removeItem(storageKey);
        } catch { }
    }, [storageKey]);
    const snooze = useCallback(() => {
        setSnoozed(true);
        try { localStorage.setItem(storageKey, String(Date.now())); } catch { }
    }, [storageKey]);
    return { snoozed, snooze };
}

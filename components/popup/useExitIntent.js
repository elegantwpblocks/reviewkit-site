'use client';
import { useEffect } from 'react';

// Fires `onExit` when the cursor leaves the viewport through the top edge
// (classic desktop exit intent). Touch-only devices never trigger it.
export function useExitIntent(onExit, enabled = true) {
    useEffect(() => {
        if (!enabled) return;
        if (typeof window.matchMedia !== 'function') return;
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
        const handle = e => {
            if (e.relatedTarget || e.toElement) return;
            if (e.clientY > 0) return;
            onExit();
        };
        document.addEventListener('mouseout', handle);
        return () => document.removeEventListener('mouseout', handle);
    }, [onExit, enabled]);
}

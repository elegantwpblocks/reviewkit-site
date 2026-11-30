'use client';
import { useEffect, useState } from 'react';

const pad = n => String(n).padStart(2, '0');

// Returns [left, done]. `left` is null until mounted on the client,
// so server and client HTML match and digits never flicker.
export function useCountdown(endIso) {
    const [left, setLeft] = useState(null);
    const [done, setDone] = useState(false);
    useEffect(() => {
        const end = new Date(endIso).getTime();
        if (isNaN(end)) { setDone(true); return; }
        let timer;
        const tick = () => {
            const diff = end - Date.now();
            if (diff <= 0) { setLeft(null); setDone(true); clearInterval(timer); return; }
            const t = Math.floor(diff / 1000);
            setLeft({
                d: pad(Math.floor(t / 86400)),
                h: pad(Math.floor((t % 86400) / 3600)),
                m: pad(Math.floor((t % 3600) / 60)),
                s: pad(t % 60)
            });
        };
        tick();
        timer = setInterval(tick, 1000);
        return () => clearInterval(timer);
    }, [endIso]);
    return [left, done];
}

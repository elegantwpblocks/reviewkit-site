'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useCountdown } from '../topbar';
import { ExitPopup } from './ExitPopup';
import { useExitIntent } from './useExitIntent';
import { useSnooze } from './useSnooze';

const END = '2026-12-07T23:59:59';
const SNOOZE_KEY = 'rk-popup-cyber-2026-snoozed-at';
const SEEN_KEY = 'rk-popup-cyber-2026-seen';

const Check = () => (
    <span className="pop__check" aria-hidden="true">
        <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M3 8.5 6.5 12 13 4.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </span>
);

export function CyberMondayPopup() {
    const [left, done] = useCountdown(END);
    const { snoozed, snooze } = useSnooze(SNOOZE_KEY);
    const [open, setOpen] = useState(false);
    const [seen, setSeen] = useState(false);
    const [closing, setClosing] = useState(false);
    const closingRef = useRef(false);

    useEffect(() => {
        try { if (sessionStorage.getItem(SEEN_KEY) === '1') setSeen(true); } catch { }
    }, []);

    const trigger = useCallback(() => {
        setSeen(true);
        setOpen(true);
        try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { }
    }, []);

    useExitIntent(trigger, !done && !seen && !open);

    const handleClose = useCallback(() => {
        if (closingRef.current) return;
        closingRef.current = true;
        setClosing(true);
        snooze();
        setTimeout(() => {
            setOpen(false);
            setClosing(false);
            closingRef.current = false;
        }, 240);
    }, [snooze]);

    if (!open || (snoozed && !closing) || done) return null;

    return (
        <ExitPopup label="Cyber Monday deal" onClose={handleClose} closing={closing}>
            <button type="button" className="pop__close" onClick={handleClose} data-autofocus aria-label="Close. Won't show again for an hour">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
            <div className="pop__left">
                <span className="pop__kicker">Launch + Cyber Monday</span>
                <span className="pop__mega" aria-hidden="true">30%</span>
                <span className="sr-only">30 percent off</span>
                {left && (
                    <ul className="pop__timer" aria-label="Time left on the offer">
                        <li><b>{left.d}</b><span>Days</span></li>
                        <li><b>{left.h}</b><span>Hrs</span></li>
                        <li><b>{left.m}</b><span>Mins</span></li>
                        <li><b key={left.s} className="pop__tick">{left.s}</b><span>Secs</span></li>
                    </ul>
                )}
                <span className="pop__until">Offer ends Dec 7</span>
            </div>
            <div className="pop__right">
                <p className="pop__badge"><span className="pop__dot" aria-hidden="true" />Cyber Monday offer ends Dec 7</p>
                <h2 className="pop__title">Wait, Don&rsquo;t Miss The Year-End Deals</h2>
                <ul className="pop__list">
                    <li><Check /><span><strong>30% off every Pro plan</strong>, applied at checkout. No code needed.</span></li>
                    <li><Check /><span><strong>Widgets Builder</strong>: design review widgets by clicking, not coding.</span></li>
                    <li><Check /><span><strong>Saved, reusable widgets</strong> with their own shortcode for every page.</span></li>
                    <li><Check /><span><strong>Lifetime option</strong>: Pro Agency covers unlimited client sites forever.</span></li>
                </ul>
                <Link className="pop__cta" href="/pricing" onClick={handleClose}>
                    Grab the deal
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </Link>
                <p className="pop__note">Launch + Cyber Monday pricing, live now.</p>
            </div>
        </ExitPopup>
    );
}

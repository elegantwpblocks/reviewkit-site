'use client';
import Link from 'next/link';
import { TopBar } from './TopBar';
import { useCountdown } from './useCountdown';

const END = '2026-12-07T23:59:59';

export function CyberMondayBar() {
    const [left, done] = useCountdown(END);
    if (done) return null;
    return (
        <TopBar storageKey="reviewkit-cyber-monday-2026-dismissed" className="topbar--cyber" label="Cyber Monday offer">
            <span className="topbar__live" aria-hidden="true" />
            <span className="cyber__badge">Launch + Cyber Monday</span>
            <p className="cyber__text">
                <strong>30% off</strong> every Pro plan
                <small>Applied automatically at checkout — no code needed</small>
            </p>
            {left && (
                <ul className="topbar__timer" aria-label="Time left on the offer">
                    <li><b>{left.d}</b><span>Days</span></li>
                    <li><b>{left.h}</b><span>Hrs</span></li>
                    <li><b>{left.m}</b><span>Mins</span></li>
                    <li><b key={left.s} className="topbar__tick">{left.s}</b><span>Secs</span></li>
                </ul>
            )}
            <Link className="cyber__cta" href="/pricing">
                Get the deal
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
        </TopBar>
    );
}

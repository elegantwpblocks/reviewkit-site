'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';

export default function DemoFrame({ src }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="demo-frame">
      {!loaded && (
        <div className="demo-loading" aria-live="polite">
          <Loader2 className="spin" size={32} />
          <p className="mut sm">Loading demo…</p>
        </div>
      )}
      <iframe
        src={src}
        title="Reviewkit live demo: Trustpilot review widgets"
        loading="lazy"
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}

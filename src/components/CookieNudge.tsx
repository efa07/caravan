"use client";

import { useState } from "react";

export function CookieNudge() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="fixed bottom-6 left-1/2 z-[1000] flex -translate-x-1/2 items-center gap-4 border border-white/15 bg-[#141414]/95 px-4 py-2.5 shadow-2xl backdrop-blur-md">
      <p className="text-xs leading-snug whitespace-nowrap text-white/75 md:text-sm">
        This website uses cookies.{" "}
        <a
          href="#footer"
          className="text-white underline underline-offset-2 transition-colors hover:text-[#ff5f00]"
        >
          Learn More
        </a>
      </p>
      <button
        id="cookie-consent-nudge-ok"
        type="button"
        onClick={() => setDismissed(true)}
        className="shrink-0 cursor-pointer border border-white/20 bg-black px-3 py-1 text-xs font-medium text-white transition-colors hover:border-[#ff5f00] hover:text-[#ff5f00]"
      >
        OK
      </button>
    </div>
  );
}

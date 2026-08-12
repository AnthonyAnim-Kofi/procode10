import { useEffect, useState } from "react";

const STORAGE_KEY = "procode:session-started";

/**
 * Initial load screen — shown once per browser tab session on first visit.
 */
export function SplashScreen() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return !sessionStorage.getItem(STORAGE_KEY);
    } catch {
      return false;
    }
  });
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!visible) return;

    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }

    const leaveTimer = setTimeout(() => setLeaving(true), 1200);
    const removeTimer = setTimeout(() => setVisible(false), 1600);

    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(removeTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Loading ProCode"
      aria-live="polite"
      className={`splash-screen ${leaving ? "splash-screen--leaving" : ""}`}
    >
      <div className="splash-screen__content">
        <img
          src="/favicon-32x32.png"
          srcSet="/favicon-16x16.png 16w, /favicon-32x32.png 32w, /android-chrome-192x192.png 192w"
          sizes="64px"
          alt=""
          width={64}
          height={64}
          className="splash-screen__logo"
          decoding="async"
        />
        <p className="splash-screen__title">ProCode</p>
        <div className="splash-screen__track" aria-hidden="true">
          <div className="splash-screen__bar" />
        </div>
      </div>
    </div>
  );
}

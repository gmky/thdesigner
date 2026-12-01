import { useEffect, useState } from "react";

type Phase = "start" | "half" | "full" | "done";

// Màn hình chờ: nền trắng, vạch cam mảnh dài dần 0 → 100px → 300px rồi mờ đi.
function PageLoader({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>("start");

  useEffect(() => {
    const t1 = window.setTimeout(() => setPhase("half"), 80);
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      setPhase("full");
      window.setTimeout(() => {
        setPhase("done");
        onDone();
      }, 650);
    };
    const minDelay = new Promise((r) => window.setTimeout(r, 900));
    const loaded =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise((r) => window.addEventListener("load", r, { once: true }));
    // Không chờ quá 3.5s dù ảnh chưa tải xong
    const cap = new Promise((r) => window.setTimeout(r, 3500));
    Promise.race([Promise.all([minDelay, loaded]), cap]).then(finish);
    return () => window.clearTimeout(t1);
  }, [onDone]);

  return (
    <div className={`loader loader--${phase}`} aria-hidden="true">
      <span />
    </div>
  );
}

export default PageLoader;

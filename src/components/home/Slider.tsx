import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import type { Slide } from "../../data/content";

export type SliderHandle = { next: () => void; prev: () => void };

type Props = {
  slides: Slide[];
  eager?: boolean;
  onIndexChange?: (index: number) => void;
};

function SlideView({ slide, eager }: { slide: Slide; eager?: boolean }) {
  const loading = eager ? "eager" : "lazy";
  if (slide.type === "half") {
    return (
      <div className="slide slide--half">
        {slide.images.map((img) => (
          <img key={img.src} src={img.src} alt={img.alt} loading={loading} draggable={false} />
        ))}
      </div>
    );
  }
  return (
    <div className="slide">
      <img src={slide.src} alt={slide.alt} loading={loading} draggable={false} />
    </div>
  );
}

// Slider ngang lặp vô hạn: dùng 2 slide "clone" ở hai đầu, khi trượt tới clone thì nhảy (không animation) về slide thật.
const Slider = forwardRef<SliderHandle, Props>(function Slider({ slides, eager, onIndexChange }, ref) {
  const n = slides.length;
  const looped = n > 1 ? [slides[n - 1], ...slides, slides[0]] : slides;
  const [pos, setPos] = useState(n > 1 ? 1 : 0);
  const [animate, setAnimate] = useState(true);
  const [drag, setDrag] = useState(0);
  const busy = useRef(false);
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const moved = useRef(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const go = (dir: 1 | -1) => {
    if (n < 2 || busy.current) return;
    busy.current = true;
    setAnimate(true);
    setPos((p) => p + dir);
  };

  useImperativeHandle(ref, () => ({ next: () => go(1), prev: () => go(-1) }));

  const onTransitionEnd = (e: React.TransitionEvent) => {
    if (e.target !== trackRef.current) return;
    busy.current = false;
    let real = pos;
    if (pos === 0) real = n;
    if (pos === n + 1) real = 1;
    if (real !== pos) {
      setAnimate(false);
      setPos(real);
    }
    onIndexChange?.(real - 1);
  };

  // Kéo / vuốt ngang
  const onPointerDown = (e: React.PointerEvent) => {
    if (n < 2) return;
    start.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    moved.current = false;
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!start.current || start.current.id !== e.pointerId) return;
    const dx = e.clientX - start.current.x;
    if (!moved.current && Math.abs(dx) > 6) {
      moved.current = true;
      setAnimate(false);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    if (moved.current) setDrag(dx);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (!start.current) return;
    const dx = e.clientX - start.current.x;
    start.current = null;
    setDrag(0);
    if (!moved.current) return;
    setAnimate(true);
    const width = (e.currentTarget as HTMLElement).clientWidth;
    if (Math.abs(dx) > Math.min(80, width * 0.12)) go(dx < 0 ? 1 : -1);
  };

  return (
    <div
      className="slider"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <div
        ref={trackRef}
        className="slider__track"
        style={{
          transform: `translate3d(calc(${-pos * 100}% + ${drag}px), 0, 0)`,
          transition: animate ? undefined : "none",
        }}
        onTransitionEnd={onTransitionEnd}
      >
        {looped.map((s, i) => (
          <SlideView key={i} slide={s} eager={eager && i === (n > 1 ? 1 : 0)} />
        ))}
      </div>

      {n > 1 && (
        <>
          <button
            className="slider__zone slider__zone--prev"
            onClick={() => !moved.current && go(-1)}
            aria-label="Ảnh trước"
          />
          <button
            className="slider__zone slider__zone--next"
            onClick={() => !moved.current && go(1)}
            aria-label="Ảnh sau"
          />
        </>
      )}
    </div>
  );
});

export default Slider;

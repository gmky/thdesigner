import { useCallback, useEffect, useRef, useState } from "react";
import { brand, hero, projectHref, projects } from "../../data/content";
import type { Route } from "../../hooks/useHashRoute";
import Arrow from "./Arrow";
import ProjectSection from "./ProjectSection";
import type { SliderHandle } from "./Slider";

const SCROLL_MS = 1000; // thời gian trượt giữa các màn hình
const LAST = projects.length; // 0 = intro, 1..n = dự án (màn cuối là ảnh dự án cuối)

type Props = {
  route: Route;
  routeKey: number;
  locked: boolean; // menu đang mở → không cuộn
  onStateChange: (s: { intro: boolean; fullscreen: boolean; info: boolean }) => void;
};

function HomePage({ route, routeKey, locked, onStateChange }: Props) {
  const [index, setIndex] = useState(0);
  const [settled, setSettled] = useState(true);
  const [infoOpen, setInfoOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const sliders = useRef<(SliderHandle | null)[]>([]);
  const animEnd = useRef(0);
  const lastWheel = useRef(0);
  const touchY = useRef<number | null>(null);

  const goTo = useCallback((next: number) => {
    setIndex((cur) => {
      const target = Math.max(0, Math.min(LAST, next));
      if (target === cur) return cur;
      animEnd.current = Date.now() + SCROLL_MS;
      setSettled(false);
      setInfoOpen(false);
      return target;
    });
  }, []);

  // Chữ của màn hình mới hiện lên (fade 600ms) sau khi trượt xong
  useEffect(() => {
    if (settled) return;
    const t = window.setTimeout(() => setSettled(true), SCROLL_MS);
    return () => window.clearTimeout(t);
  }, [settled, index]);

  // Bấm lại logo / "Trang chủ" khi đang ở trang chủ → về màn đầu
  useEffect(() => {
    if (route.name === "home") goTo(0);
  }, [route, routeKey, goTo]);

  useEffect(() => {
    onStateChange({ intro: index === 0, fullscreen, info: infoOpen });
  }, [index, fullscreen, infoOpen, onStateChange]);

  const canScroll = !locked && !infoOpen && !fullscreen;

  const step = useCallback(
    (dir: 1 | -1) => {
      if (Date.now() < animEnd.current) return;
      setIndex((cur) => {
        const target = Math.max(0, Math.min(LAST, cur + dir));
        if (target !== cur) {
          animEnd.current = Date.now() + SCROLL_MS;
          setSettled(false);
          setInfoOpen(false);
        }
        return target;
      });
    },
    []
  );

  // Cuộn chuột / trackpad: mỗi "cú cuộn" chuyển đúng 1 màn hình
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (!canScroll || Math.abs(e.deltaY) < 4) return;
      const now = Date.now();
      const gap = now - lastWheel.current;
      lastWheel.current = now;
      // Bỏ qua quán tính trackpad: chỉ nhận cú cuộn mới (có khoảng nghỉ) sau khi trượt xong
      if (now < animEnd.current || (gap < 140 && now < animEnd.current + 700)) return;
      step(e.deltaY > 0 ? 1 : -1);
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [canScroll, step]);

  // Bàn phím
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (fullscreen) setFullscreen(false);
        else if (infoOpen) setInfoOpen(false);
        return;
      }
      if (locked) return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        const s = sliders.current[index - 1];
        if (s) e.key === "ArrowLeft" ? s.prev() : s.next();
        return;
      }
      if (!canScroll) return;
      if (["ArrowDown", "PageDown", " "].includes(e.key)) { e.preventDefault(); step(1); }
      if (["ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); step(-1); }
      if (e.key === "Home") goTo(0);
      if (e.key === "End") goTo(LAST);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [canScroll, locked, fullscreen, infoOpen, index, step, goTo]);

  // Vuốt dọc trên điện thoại
  const onTouchStart = (e: React.TouchEvent) => { touchY.current = e.touches[0].clientY; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchY.current === null || !canScroll) return;
    const dy = touchY.current - e.changedTouches[0].clientY;
    touchY.current = null;
    if (Math.abs(dy) > 50) step(dy > 0 ? 1 : -1);
  };

  const activeProject = index >= 1 && index <= projects.length ? projects[index - 1] : null;
  const framed = index > 0 && !fullscreen;
  // Mũi tên trái/phải: hiện ở màn hình dự án và cả khi xem toàn màn hình
  const sideArrows =
    (framed || fullscreen) && !infoOpen && !!activeProject && activeProject.slides.length > 1;

  return (
    <div className={`home ${fullscreen ? "home--full" : ""}`} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div className="fp" style={{ transform: `translate3d(0, ${-index * 100}%, 0)` }}>
        {/* 0 — Intro */}
        <section className="fp__section intro" aria-label={brand.name}>
          <div className="intro__media">
            <img src={hero.image} alt={hero.alt} />
          </div>
          <h1 className={`intro__title ${index === 0 && settled ? "is-visible" : ""}`}>{brand.name}</h1>
        </section>

        {/* 1..n — Dự án */}
        {projects.map((p, i) => (
          <section key={p.title} className="fp__section" aria-label={p.title}>
            <ProjectSection
              ref={(el) => { sliders.current[i] = el; }}
              project={p}
              nameHref={projectHref(p)}
              eager={i < 2}
              showText={index === i + 1 && settled}
              infoOpen={index === i + 1 && infoOpen}
              fullscreen={index === i + 1 && fullscreen}
              onToggleInfo={() => setInfoOpen((v) => !v)}
              onFullscreen={() => setFullscreen(true)}
            />
          </section>
        ))}
      </div>

      {/* Khung trắng cố định quanh ảnh dự án */}
      <div className={`frames ${framed ? "is-visible" : ""}`} aria-hidden="true">
        <i className="frames__top" />
        <i className="frames__bottom" />
        <i className="frames__left" />
        <i className="frames__right" />
      </div>

      {/* Mũi tên cam */}
      <button
        className={`fp-arrow fp-arrow--down ${index < LAST && !fullscreen && !infoOpen ? "is-visible" : ""}`}
        onClick={() => step(1)}
        aria-label="Màn hình tiếp theo"
      >
        <Arrow dir="down" />
      </button>
      <button
        className={`fp-arrow fp-arrow--left ${sideArrows ? "is-visible" : ""} ${fullscreen ? "fp-arrow--fs" : ""}`}
        onClick={() => sliders.current[index - 1]?.prev()}
        aria-label="Ảnh trước"
      >
        <Arrow dir="left" />
      </button>
      <button
        className={`fp-arrow fp-arrow--right ${sideArrows ? "is-visible" : ""} ${fullscreen ? "fp-arrow--fs" : ""}`}
        onClick={() => sliders.current[index - 1]?.next()}
        aria-label="Ảnh sau"
      >
        <Arrow dir="right" />
      </button>

      {/* Nút đóng: bảng thông tin / toàn màn hình */}
      {(infoOpen || fullscreen) && (
        <button
          className={`close-x ${fullscreen ? "close-x--fs" : ""}`}
          onClick={() => (fullscreen ? setFullscreen(false) : setInfoOpen(false))}
          aria-label="Đóng"
        >
          <span />
          <span />
        </button>
      )}
    </div>
  );
}

export default HomePage;

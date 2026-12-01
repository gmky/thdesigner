import { useEffect, useRef, useState } from "react";
import { projectHref, projects } from "../../data/content";
import Arrow from "../home/Arrow";
import ProjectSection from "../home/ProjectSection";
import type { SliderHandle } from "../home/Slider";

type Props = {
  slug: string;
  locked: boolean; // menu đang mở
  onStateChange: (s: { intro: boolean; fullscreen: boolean; info: boolean }) => void;
};

// Trang chi tiết 1 dự án: 1 màn hình trong khung trắng, slider ảnh, "Thông tin", "Toàn màn hình",
// và link sang dự án trước / sau.
function ProjectDetailPage({ slug, locked, onStateChange }: Props) {
  const i = projects.findIndex((p) => p.slug === slug);
  const project = projects[i];
  const [showText, setShowText] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const slider = useRef<SliderHandle>(null);

  // Chữ hiện lên sau khi trang đã fade-in
  useEffect(() => {
    setShowText(false);
    setInfoOpen(false);
    setFullscreen(false);
    const t = window.setTimeout(() => setShowText(true), 700);
    return () => window.clearTimeout(t);
  }, [slug]);

  useEffect(() => {
    onStateChange({ intro: false, fullscreen, info: infoOpen });
  }, [fullscreen, infoOpen, onStateChange]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (fullscreen) setFullscreen(false);
        else if (infoOpen) setInfoOpen(false);
      }
      if (locked || infoOpen) return;
      if (e.key === "ArrowLeft") slider.current?.prev();
      if (e.key === "ArrowRight") slider.current?.next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreen, infoOpen, locked]);

  if (!project) {
    return (
      <div className="plist plist--empty">
        <p>Không tìm thấy dự án.</p>
        <a href="#/du-an">← Tất cả dự án</a>
      </div>
    );
  }

  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const arrows = !infoOpen && project.slides.length > 1;

  return (
    <div className="home pdetail">
      <section className="fp__section" aria-label={project.title}>
        <ProjectSection
          key={project.slug}
          ref={slider}
          project={project}
          eager
          showText={showText}
          infoOpen={infoOpen}
          fullscreen={fullscreen}
          onToggleInfo={() => setInfoOpen((v) => !v)}
          onFullscreen={() => setFullscreen(true)}
        />
      </section>

      <div className={`frames ${fullscreen ? "" : "is-visible"}`} aria-hidden="true">
        <i className="frames__top" />
        <i className="frames__bottom" />
        <i className="frames__left" />
        <i className="frames__right" />
      </div>

      {/* Dự án trước / sau + về danh sách, nằm ở khung trắng phía dưới */}
      {projects.length > 1 && (
        <nav className={`pdetail__nav ${!fullscreen && !infoOpen ? "is-visible" : ""}`} aria-label="Dự án khác">
          <a href={projectHref(prev)}>← {prev.title}</a>
          <a href="#/du-an" className="pdetail__all">Tất cả dự án</a>
          <a href={projectHref(next)}>{next.title} →</a>
        </nav>
      )}

      <button
        className={`fp-arrow fp-arrow--left ${arrows ? "is-visible" : ""} ${fullscreen ? "fp-arrow--fs" : ""}`}
        onClick={() => slider.current?.prev()}
        aria-label="Ảnh trước"
      >
        <Arrow dir="left" />
      </button>
      <button
        className={`fp-arrow fp-arrow--right ${arrows ? "is-visible" : ""} ${fullscreen ? "fp-arrow--fs" : ""}`}
        onClick={() => slider.current?.next()}
        aria-label="Ảnh sau"
      >
        <Arrow dir="right" />
      </button>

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

export default ProjectDetailPage;

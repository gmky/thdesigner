import { forwardRef, useState } from "react";
import type { Project } from "../../data/content";
import Slider, { type SliderHandle } from "./Slider";

type Props = {
  project: Project;
  nameHref?: string; // trang chủ: tên dự án là link sang trang chi tiết
  showText: boolean; // chữ hiện (fade-in) sau khi cuộn tới xong
  infoOpen: boolean;
  fullscreen: boolean;
  eager?: boolean;
  onToggleInfo: () => void;
  onFullscreen: () => void;
};

const ProjectSection = forwardRef<SliderHandle, Props>(function ProjectSection(
  { project, nameHref, showText, infoOpen, fullscreen, eager, onToggleInfo, onFullscreen },
  ref
) {
  const [index, setIndex] = useState(0);
  const count = project.slides.length;

  return (
    <div className={`stage ${fullscreen ? "stage--full" : ""}`}>
      <Slider ref={ref} slides={project.slides} eager={eager} onIndexChange={setIndex} />

      <div className={`stage__text ${showText && !fullscreen && !infoOpen ? "is-visible" : ""}`}>
        <h2 className="stage__name">
          {nameHref ? (
            <a href={nameHref} tabIndex={showText ? 0 : -1}>{project.title}</a>
          ) : (
            project.title
          )}
        </h2>
        <p className="stage__site">{project.location}</p>
        <button className="stage__info-btn" onClick={onToggleInfo} tabIndex={showText ? 0 : -1}>
          Thông tin
        </button>
        <button className="stage__full-btn" onClick={onFullscreen} tabIndex={showText ? 0 : -1}>
          Toàn màn hình
          {count > 1 && <span className="stage__count">{index + 1}/{count}</span>}
        </button>
      </div>

      {/* Số thứ tự ảnh khi xem toàn màn hình */}
      {count > 1 && (
        <p className={`stage__fs-count ${fullscreen ? "is-visible" : ""}`} aria-live="polite">
          {index + 1} / {count}
        </p>
      )}

      {/* Bảng thông tin trượt từ dưới lên, che kín ảnh */}
      <div className={`details ${infoOpen ? "is-open" : ""}`} aria-hidden={!infoOpen}>
        <div className="details__inner">
          <div className="details__head">
            <h2>{project.title}</h2>
            <p>{project.location}</p>
          </div>
          <div className="details__cols">
            <p className="details__desc">{project.desc}</p>
            <dl className="details__credits">
              {project.info.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
});

export default ProjectSection;

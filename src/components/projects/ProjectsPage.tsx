import { projectCover, projectHref, projects } from "../../data/content";

// Trang "Dự án": lưới 2 cột, ảnh 3:2, tên dự án bên dưới. Bấm vào → trang chi tiết.
function ProjectsPage() {
  return (
    <div className="plist">
      <h1 className="visually-hidden">Dự án</h1>
      <ul className="plist__grid">
        {projects.map((p, i) => (
          <li key={p.slug} className="plist__item" style={{ "--d": `${(i % 2) * 120}ms` } as React.CSSProperties}>
            <a href={projectHref(p)} className="plist__link">
              <span className="plist__img">
                <img src={projectCover(p)} alt={p.title} loading={i < 4 ? "eager" : "lazy"} />
              </span>
              <span className="plist__name">{p.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProjectsPage;

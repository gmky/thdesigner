import { useEffect } from "react";
import { about, brand, contact, projectCover, projectHref, projects, team } from "../../data/content";

const pad = (n: number) => String(n).padStart(2, "0");
const roman = ["I", "II", "III", "IV", "V"];

// Trang "Giới thiệu": nội dung của trang cũ, sắp xếp lại theo kiểu tạp chí kiến trúc —
// ảnh mở đầu, tuyên ngôn, năng lực, quy trình (dải tối), cam kết, đội ngũ, dự án, lời mời liên hệ.
type Props = {
  toContact?: boolean; // #/lien-he → cuộn tới khối liên hệ
  routeKey?: number; // đổi khi bấm lại link → cuộn lại
};

function AboutPage({ toContact = false, routeKey = 0 }: Props) {
  // Hiện dần từng khối khi cuộn tới
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".lux [data-reveal]");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (toContact) document.getElementById("lien-he")?.scrollIntoView({ behavior: "smooth" });
  }, [toContact, routeKey]);

  const { opening, intro, services, steps, commitments, closing } = about;

  return (
    <div className="lux">
      {/* Mở đầu: ảnh lớn trong khung trắng, tuyên ngôn đè lên */}
      <section className="lux-open">
        <div className="lux-open__media">
          <img src={opening.image} alt="" />
        </div>
        <div className="lux-open__text">
          <span className="lux-eyebrow lux-eyebrow--light">{opening.eyebrow}</span>
          <h1>
            {opening.lines.map((l, i) => (
              <span key={i} style={{ "--d": `${0.35 + i * 0.2}s` } as React.CSSProperties}>
                {l}
              </span>
            ))}
          </h1>
        </div>
        <span className="lux-open__cue" aria-hidden="true" />
      </section>

      {/* Lời giới thiệu */}
      <section className="lux-intro" data-reveal>
        <span className="lux-eyebrow">{intro.badge}</span>
        <h2 className="lux-title">{intro.heading}</h2>
        <p className="lux-lead">{intro.sub}</p>
        <a className="lux-link" href={intro.cta.href} target="_blank" rel="noopener noreferrer">
          {intro.cta.label}
          <span aria-hidden="true">→</span>
        </a>
      </section>

      {/* Năng lực */}
      <section className="lux-block">
        <header className="lux-head" data-reveal>
          <span className="lux-index">01</span>
          <h2 className="lux-title">{services.heading}</h2>
        </header>
        <div className="lux-services">
          {services.items.map((s, i) => (
            <article key={s.title} className={`lux-service${i % 2 ? " lux-service--flip" : ""}`}>
              <figure className="lux-service__img" data-reveal>
                <img src={s.image} alt={s.title} loading="lazy" />
              </figure>
              <div className="lux-service__text" data-reveal>
                <span className="lux-service__num">{pad(i + 1)}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Quy trình: dải tối */}
      <section className="lux-dark">
        <header className="lux-head" data-reveal>
          <span className="lux-index">02</span>
          <h2 className="lux-title">{steps.heading}</h2>
        </header>
        <ol className="lux-steps">
          {steps.items.map((s, i) => (
            <li key={s.title} data-reveal style={{ "--d": `${i * 0.12}s` } as React.CSSProperties}>
              <figure>
                <img src={s.image} alt={s.title} loading="lazy" />
              </figure>
              <span className="lux-steps__num">Bước {pad(i + 1)}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Cam kết */}
      <section className="lux-block lux-commit">
        <header className="lux-commit__head" data-reveal>
          <span className="lux-index">03</span>
          <h2 className="lux-title">{commitments.heading}</h2>
          <p className="lux-lead">{commitments.sub}</p>
        </header>
        <ul className="lux-commit__list">
          {commitments.items.map((c, i) => (
            <li key={c.title} data-reveal>
              <span className="lux-commit__num">{roman[i]}</span>
              <div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Đội ngũ */}
      <section className="lux-block lux-block--tint">
        <header className="lux-head" data-reveal>
          <span className="lux-index">04</span>
          <h2 className="lux-title">{about.team.heading}</h2>
        </header>
        <ul className="lux-team">
          {team.map((m, i) => (
            <li key={m.name} data-reveal style={{ "--d": `${(i % 4) * 0.1}s` } as React.CSSProperties}>
              <figure>
                <img src={m.avatar} alt={m.name} loading="lazy" />
              </figure>
              <h3>{m.name}</h3>
              <span>{m.role}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Dự án */}
      <section className="lux-block">
        <header className="lux-head lux-head--row" data-reveal>
          <div>
            <span className="lux-index">05</span>
            <h2 className="lux-title">{about.projects.heading}</h2>
          </div>
          <a className="lux-link" href="#/du-an">
            {about.projects.more}
            <span aria-hidden="true">→</span>
          </a>
        </header>
        <ul className="lux-projects">
          {projects.slice(0, 3).map((p, i) => (
            <li key={p.slug} data-reveal style={{ "--d": `${i * 0.12}s` } as React.CSSProperties}>
              <a href={projectHref(p)}>
                <figure>
                  <img src={projectCover(p)} alt={p.title} loading="lazy" />
                </figure>
                <h3>{p.title}</h3>
                <span>{p.location}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Lời mời liên hệ */}
      <section className="lux-close" id="lien-he">
        <figure className="lux-close__img" data-reveal>
          <img src={closing.image} alt="" loading="lazy" />
        </figure>
        <div className="lux-close__text" data-reveal>
          <span className="lux-eyebrow">{closing.eyebrow}</span>
          <h2 className="lux-title lux-title--xl">{closing.heading}</h2>
          <p className="lux-lead">{closing.desc}</p>
          <dl className="lux-contact">
            <div>
              <dt>Điện thoại</dt>
              <dd>
                <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </dd>
            </div>
            <div>
              <dt>Địa chỉ</dt>
              <dd>{contact.address}</dd>
            </div>
            <div>
              <dt>Giờ làm việc</dt>
              <dd>{contact.hours}</dd>
            </div>
          </dl>
          <div className="lux-close__links">
            <a className="lux-link" href={contact.zalo} target="_blank" rel="noopener noreferrer">
              Chat Zalo <span aria-hidden="true">→</span>
            </a>
            <a className="lux-link" href={contact.messenger} target="_blank" rel="noopener noreferrer">
              Chat Facebook <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="lux-foot">
        <span>© {new Date().getFullYear()} {brand.name}</span>
        <a href={contact.facebook} target="_blank" rel="noopener noreferrer">
          Facebook
        </a>
      </footer>
    </div>
  );
}

export default AboutPage;

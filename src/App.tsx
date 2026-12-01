import { useCallback, useEffect, useState } from "react";
import PageLoader from "./components/PageLoader";
import Header from "./components/Header";
import HomePage from "./components/home/HomePage";
import AboutPage from "./components/about/AboutPage";
import ProjectsPage from "./components/projects/ProjectsPage";
import ProjectDetailPage from "./components/projects/ProjectDetailPage";
import { useHashRoute, type Route } from "./hooks/useHashRoute";

const OUT_MS = 500; // mờ đi khi chuyển trang
const IN_MS = 1000; // hiện lên

// Mỗi "trang" có 1 khoá riêng; đổi khoá → chạy hiệu ứng mờ ra / hiện vào
function pageKey(r: Route) {
  if (r.name === "contact") return "about"; // #/lien-he = trang giới thiệu, cuộn tới khối liên hệ
  if (r.name === "project") return `project/${r.slug}`;
  return r.name;
}

type ViewState = { intro: boolean; fullscreen: boolean; info: boolean };

function App() {
  const { route, key } = useHashRoute();

  const [loaded, setLoaded] = useState(false);
  const [shown, setShown] = useState<Route>(route); // trang đang hiển thị (đổi sau khi mờ ra)
  const [phase, setPhase] = useState<"in" | "out" | "hidden">("hidden");
  const [menuOpen, setMenuOpen] = useState(false);
  const [view, setView] = useState<ViewState>({ intro: true, fullscreen: false, info: false });

  const onLoaderDone = useCallback(() => {
    setLoaded(true);
    setPhase("in");
  }, []);

  // Chuyển trang kiểu "animsition": mờ dần ra rồi hiện dần vào
  useEffect(() => {
    if (!loaded) {
      setShown(route);
      return;
    }
    if (pageKey(route) === pageKey(shown)) {
      setShown(route); // cùng trang (vd. #/gioi-thieu ↔ #/lien-he): không fade, trang tự cuộn
      return;
    }
    setPhase("out");
    const t = window.setTimeout(() => {
      setShown(route);
      setView({ intro: route.name === "home", fullscreen: false, info: false });
      window.scrollTo(0, 0);
      setPhase("in");
    }, OUT_MS);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route, loaded]);

  const fixed = shown.name === "home" || shown.name === "project";
  useEffect(() => {
    // Trang chủ & trang chi tiết là màn hình cố định → khoá cuộn tài liệu
    document.documentElement.classList.toggle("is-home", fixed);
  }, [fixed]);

  useEffect(() => setMenuOpen(false), [route, key]);

  const onViewState = useCallback((s: ViewState) => setView(s), []);

  let content;
  switch (shown.name) {
    case "about":
    case "contact":
      content = <AboutPage toContact={shown.name === "contact"} routeKey={key} />;
      break;
    case "projects":
      content = <ProjectsPage />;
      break;
    case "project":
      content = <ProjectDetailPage slug={shown.slug} locked={menuOpen} onStateChange={onViewState} />;
      break;
    default:
      content = <HomePage route={route} routeKey={key} locked={menuOpen} onStateChange={onViewState} />;
  }

  const isHome = shown.name === "home";

  return (
    <>
      {!loaded && <PageLoader onDone={onLoaderDone} />}

      <Header
        light={isHome && view.intro}
        solid={!fixed}
        hideBurger={fixed && view.info}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((v) => !v)}
        onCloseMenu={() => setMenuOpen(false)}
      />

      <main
        className={`page page--${phase}`}
        style={{ "--in": `${IN_MS}ms`, "--out": `${OUT_MS}ms` } as React.CSSProperties}
      >
        {content}
      </main>
    </>
  );
}

export default App;

import { useEffect, useState } from "react";

// home:     #/            trang chủ (cuộn từng màn hình)
// contact:  #/lien-he     trang giới thiệu, cuộn tới khối liên hệ ở cuối
// projects: #/du-an       lưới tất cả dự án
// project:  #/du-an/slug  trang chi tiết 1 dự án
// about:    #/gioi-thieu  trang giới thiệu
export type Route =
  | { name: "home" }
  | { name: "contact" }
  | { name: "projects" }
  | { name: "project"; slug: string }
  | { name: "about" };

function parse(hash: string): Route {
  const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  if (parts[0] === "gioi-thieu") return { name: "about" };
  if (parts[0] === "lien-he") return { name: "contact" };
  if (parts[0] === "du-an") return parts[1] ? { name: "project", slug: parts[1] } : { name: "projects" };
  return { name: "home" };
}

// Router tối giản dựa trên location.hash (trang tĩnh, không cần thư viện).
// `key` tăng mỗi lần bấm link, kể cả khi bấm lại link đang mở, để trang cuộn lại đúng chỗ.
export function useHashRoute(): { route: Route; key: number } {
  const [state, setState] = useState(() => ({ route: parse(window.location.hash), key: 0 }));
  useEffect(() => {
    const update = () => setState((s) => ({ route: parse(window.location.hash), key: s.key + 1 }));
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("a[href^='#/']") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href");
      const cur = window.location.hash || "#/";
      if (href === cur || (href === "#/" && cur === "#")) update();
    };
    window.addEventListener("hashchange", update);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", update);
      document.removeEventListener("click", onClick);
    };
  }, []);
  return state;
}

import { brand, contact, menuLinks } from "../data/content";

type Props = {
  light: boolean; // chữ/biểu tượng trắng (khi nằm trên ảnh intro)
  solid: boolean; // thanh trắng cố định phía sau (trang cuộn: Giới thiệu, Dự án)
  hideBurger: boolean; // nhường chỗ cho nút X khi mở bảng "Thông tin"
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
};

// Logo "10+" và nút ☰ luôn cố định ở góc trên, trên mọi trang và cả khi xem toàn màn hình.
function Header({ light, solid, hideBurger, menuOpen, onToggleMenu, onCloseMenu }: Props) {
  return (
    <header
      className={`masthead ${light && !menuOpen ? "masthead--light" : ""} ${solid ? "masthead--solid" : ""} ${hideBurger ? "masthead--no-burger" : ""}`}
    >
      <a href="#/" className="masthead__logo" onClick={onCloseMenu} aria-label={`${brand.name} — trang chủ`}>
        10+
      </a>

      <button
        className={`burger ${menuOpen ? "is-open" : ""}`}
        onClick={onToggleMenu}
        aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
        aria-expanded={menuOpen}
      >
        <span />
        <span />
        <span />
      </button>

      <nav className={`menu ${menuOpen ? "is-open" : ""}`} aria-label="Menu chính" aria-hidden={!menuOpen}>
        <ul className="menu__links">
          {menuLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={onCloseMenu} tabIndex={menuOpen ? 0 : -1}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="menu__info">
          <p>{brand.name}</p>
          <p>{contact.address}</p>
          <p>
            <a href={`tel:${contact.phone}`} tabIndex={menuOpen ? 0 : -1}>{contact.phoneDisplay}</a>
          </p>
          <p>
            <a href={`mailto:${contact.email}`} tabIndex={menuOpen ? 0 : -1}>{contact.email}</a>
          </p>
          <p className="menu__social">
            <a href={contact.facebook} target="_blank" rel="noopener noreferrer" tabIndex={menuOpen ? 0 : -1}>Facebook</a>
            <a href={contact.zalo} target="_blank" rel="noopener noreferrer" tabIndex={menuOpen ? 0 : -1}>Zalo</a>
            <a href={contact.messenger} target="_blank" rel="noopener noreferrer" tabIndex={menuOpen ? 0 : -1}>Messenger</a>
          </p>
        </div>
      </nav>
      {menuOpen && <div className="menu__scrim" onClick={onCloseMenu} />}
    </header>
  );
}

export default Header;

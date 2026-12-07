import { CircleHelp, Menu, Compass } from "lucide-react";
import "./Header.css";
export default function Header({ menu, setMenu }) {
  return (
    <header>
      <div className="header-inner">
        <a className="brand" href="#top">
          <span className="brand-mark">
            <Compass size={22} />
          </span>
          wayfinder<span className="brand-dot">.</span>
        </a>
        <nav className={menu ? "open" : ""}>
          <a className="active" href="#explore">
            Explore trips
          </a>
          <a href="#how">How it works</a>
        </nav>
        <div className="header-right">
          <span className="demo-pill">
            <span /> DEMO MODE
          </span>
          <button
            className="help"
            onClick={() =>
              document
                .getElementById("how")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            <CircleHelp size={17} /> Help
          </button>
          <button
            className="mobile-menu"
            aria-label="Toggle menu"
            onClick={() => setMenu(!menu)}
          >
            <Menu />
          </button>
        </div>
      </div>
    </header>
  );
}

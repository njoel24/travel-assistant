import { Compass } from "lucide-react";
import "./Footer.css";
export default function Footer() {
  return (
    <>
      <footer>
        <a className="brand" href="#top">
          <span className="brand-mark">
            <Compass size={18} />
          </span>
          wayfinder<span className="brand-dot">.</span>
        </a>
        <span>Made for the beautifully curious.</span>
        <span>Go somewhere wonderful ✳</span>
      </footer>
    </>
  );
}

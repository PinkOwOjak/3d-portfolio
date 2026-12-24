import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./styles/Navbar.css";
import { SOCIAL_LINKS } from "../data/profile";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
// content moves this many pixels for every pixel of scrollbar travel
const SPEED = 1.7;
// eslint-disable-next-line react-refresh/only-export-components
export let smoother: ScrollSmoother;

const Navbar = () => {
  useEffect(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.7,
      speed: SPEED,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(".header ul a")
    );
    const onClick = (e: Event) => {
      if (window.innerWidth <= 1024) return;
      e.preventDefault();
      const anchor = e.currentTarget as HTMLAnchorElement;
      const section = document.querySelector<HTMLElement>(
        anchor.getAttribute("data-href") as string
      );
      if (!section) return;
      // offsetTop is unaffected by the sections' scroll-driven transforms
      let top = 0;
      for (
        let node: HTMLElement | null = section;
        node && node.id !== "smooth-content";
        node = node.offsetParent as HTMLElement | null
      ) {
        top += node.offsetTop;
      }
      smoother.scrollTo(top / SPEED, true);
    };
    links.forEach((link) => link.addEventListener("click", onClick));
    return () => {
      links.forEach((link) => link.removeEventListener("click", onClick));
      smoother.kill();
    };
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          PM
        </a>
        <a
          href={SOCIAL_LINKS.linkedin}
          className="navbar-connect"
          data-cursor="disable"
          target="_blank"
          rel="noreferrer"
        >
          linkedin.com/in/pranto-mollik
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;

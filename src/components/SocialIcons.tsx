import { FaGithub, FaLinkedinIn, FaEnvelope, FaWhatsapp } from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect, useRef } from "react";
import HoverLinks from "./HoverLinks";
import { PERSONAL, SOCIAL_LINKS } from "../data/profile";

const icons = [
  { label: "GitHub", href: SOCIAL_LINKS.github, icon: <FaGithub /> },
  { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, icon: <FaLinkedinIn /> },
  { label: "Email", href: SOCIAL_LINKS.email, icon: <FaEnvelope /> },
  { label: "WhatsApp", href: SOCIAL_LINKS.whatsapp, icon: <FaWhatsapp /> },
  { label: "Resume", href: PERSONAL.resumeLink, icon: <TbNotes /> },
];

const SocialIcons = () => {
  const listRef = useRef<HTMLDivElement>(null);

  // Each icon eases towards the pointer while it is over that icon.
  useEffect(() => {
    const items = Array.from(listRef.current?.querySelectorAll("span") ?? []);
    const state = items.map((item) => ({
      item,
      link: item.querySelector("a") as HTMLElement,
      target: { x: 25, y: 25 },
      current: { x: 25, y: 25 },
    }));

    const onMouseMove = (e: MouseEvent) => {
      state.forEach(({ item, target }) => {
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const over = x < 40 && x > 10 && y < 40 && y > 5;
        target.x = over ? x : rect.width / 2;
        target.y = over ? y : rect.height / 2;
      });
    };

    let frame = 0;
    const update = () => {
      state.forEach(({ link, target, current }) => {
        const dx = target.x - current.x;
        const dy = target.y - current.y;
        if (Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) return;
        current.x += dx * 0.1;
        current.y += dy * 0.1;
        link.style.setProperty("--siLeft", `${current.x}px`);
        link.style.setProperty("--siTop", `${current.y}px`);
      });
      frame = requestAnimationFrame(update);
    };

    document.addEventListener("mousemove", onMouseMove);
    frame = requestAnimationFrame(update);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <div className="icons-section">
      <div
        className="social-icons"
        data-cursor="icons"
        id="social"
        ref={listRef}
      >
        {icons.map((entry) => (
          <span key={entry.label}>
            <a
              href={entry.href}
              target="_blank"
              rel="noreferrer"
              aria-label={entry.label}
            >
              {entry.icon}
            </a>
          </span>
        ))}
      </div>
      <a
        className="resume-button"
        href={PERSONAL.resumeLink}
        target="_blank"
        rel="noreferrer"
      >
        <HoverLinks text="RESUME" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;

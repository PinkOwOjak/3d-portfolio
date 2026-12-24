import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaWhatsapp,
} from "react-icons/fa6";
import { PERSONAL, SOCIAL_LINKS } from "../data/profile";

const links = [
  { label: "GitHub", href: SOCIAL_LINKS.github, icon: <FaGithub /> },
  { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, icon: <FaLinkedinIn /> },
  { label: "Email", href: SOCIAL_LINKS.email, icon: <FaEnvelope /> },
  { label: "WhatsApp", href: SOCIAL_LINKS.whatsapp, icon: <FaWhatsapp /> },
  { label: "Resume", href: PERSONAL.resumeLink, icon: null },
];

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href={SOCIAL_LINKS.email} data-cursor="disable">
                {PERSONAL.email}
              </a>
            </p>
            <h4>Based in</h4>
            <p>{PERSONAL.location}</p>
            <h4>Languages</h4>
            <p>Bengali (native), English (IELTS 7.5), Hindi</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                {link.label} {link.icon} <MdArrowOutward />
              </a>
            ))}
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>{PERSONAL.name}</span>
            </h2>
            <h5>
              <MdCopyright /> {new Date().getFullYear()}
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

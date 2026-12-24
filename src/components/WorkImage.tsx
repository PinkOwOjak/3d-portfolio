import { MdArrowOutward } from "react-icons/md";

interface Props {
  image: string;
  alt: string;
  link?: string;
  focusable?: boolean;
}

const WorkImage = ({ image, alt, link, focusable = true }: Props) => {
  // Without a link this renders as a plain picture, not a dead anchor.
  const content = (
    <>
      {link && (
        <div className="work-link">
          <MdArrowOutward />
        </div>
      )}
      <img src={image} alt={alt} />
    </>
  );

  return (
    <div className="work-image">
      {link ? (
        <a
          className="work-image-in"
          href={link}
          target="_blank"
          rel="noreferrer"
          tabIndex={focusable ? 0 : -1}
          data-cursor="disable"
        >
          {content}
        </a>
      ) : (
        <div className="work-image-in">{content}</div>
      )}
    </div>
  );
};

export default WorkImage;

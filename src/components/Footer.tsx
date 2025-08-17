import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

export const byPrefixAndName = {
  fas: {
    phone: faPhone,
    mail: faEnvelope, // alias for envelope
  },
};
const Footer = () => {
  return (
    <footer
      id="footer"
      className="flex flex-col w-full gap-5 items-center py-4 bg-black/20 opacity-80"
    >
      <div className="flex flex-col w-1/2 justify-center px-4">
        <h4 className="text-lg font-normal">Premium Raw Fabrics for Elegant Living</h4>
        <p className="text-sm font-light">
          Discover our high-quality raw fabrics—perfect for curtains, cushions,
          and bespoke home décor. Soft textures, rich colors, and lasting
          quality to bring your creative visions to life.
        </p>
      </div>
      <div className="flex flex-wrap w-full gap-10 justify-evenly items-center py-0.5 cursor-pointer">
        <a
          href="tel:03042110087"
          className="flex flex-wrap gap-1  items-center hover:underline"
        >
          <FontAwesomeIcon icon={byPrefixAndName.fas.phone} size="1x" />
          <span className="text-lg font-light">03042110087</span>
        </a>
        <a
          href="tel:03332262625"
          className="flex flex-wrap gap-1 items-center hover:underline"
        >
          <FontAwesomeIcon icon={byPrefixAndName.fas.phone} size="1x" />
          <span className="text-lg font-light">03332262625</span>
        </a>
        <a
          href="https://wa.me/923042110087" // '92' is Pakistan country code
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-wrap gap-1 items-center hover:underline"
        >
          <FontAwesomeIcon
            icon={faWhatsapp}
            size="lg"
            style={{ color: "green" }}
          />
          <span className="text-lg font-light">03042110087</span>
        </a>
        <a
          href="mailto:example@gmail.com"
          className="flex flex-wrap gap-1 items-center hover:underline"
        >
          <FontAwesomeIcon icon={byPrefixAndName.fas.mail} size="1x" />
          <span className="text-lg font-light pb-1">exampl@gmail.com</span>
        </a>
      </div>
    </footer>
  );
};
export default Footer;

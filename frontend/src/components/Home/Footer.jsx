import { Fragment } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaThreads,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

const socialLinks = [
  { label: "X", icon: FaXTwitter },
  { label: "Facebook", icon: FaFacebookF },
  { label: "LinkedIn", icon: FaLinkedinIn },
  { label: "Instagram", icon: FaInstagram },
  { label: "YouTube", icon: FaYoutube },
  { label: "Threads", icon: FaThreads },
];

const primaryLinks = ["About", "Our work", "Ideas"];
const secondaryLinks = [
  "Contact",
  "Media Center",
  "Careers",
  "Discovery Center",
  "Give with us",
  "Goalkeepers",
];
const legalLinks = [
  "Reporting scams",
  "Ethics reporting",
  "Privacy & Cookies Notice",
  "Terms of Use",
  "Brand guidelines",
  "Vendors",
];

const FooterLinkRow = ({ links, muted = false }) => (
  <div className="flex flex-wrap items-center gap-y-[2.8vh]">
    {links.map((link, index) => (
      <Fragment key={link}>
        <a
          href="#footer-link"
          className={`border-b pb-[0.5vh] leading-none ${
            muted
              ? "border-[#c9c5c0] text-[#c9c5c0]"
              : "border-white text-white"
          }`}
        >
          {link}
        </a>
        {index < links.length - 1 && (
          <span className={`mx-[0.8vw] ${muted ? "text-[#c9c5c0]" : "text-white"}`}>
            -
          </span>
        )}
      </Fragment>
    ))}
  </div>
);

const Footer = () => {
  return (
    <footer id="footer" className="min-h-[90vh] bg-[#303a46] py-[13vh] text-white">
      <div className="mx-auto flex w-[88vw] flex-col gap-[8vh] lg:w-[77.2vw] lg:flex-row lg:gap-0">
        <div className="w-full lg:w-[33vw]">
          <a
            href="#home"
            className="text-[10vw] font-light leading-none sm:text-[6vw] lg:text-[2.55vw] [font-family:Cormorant_Garamond,Georgia,serif]"
          >
            Gates Foundation
          </a>
        </div>

        <div className="flex w-full flex-col lg:w-[44.2vw]">
          <div className="flex flex-col justify-between gap-[5vh] sm:flex-row">
            <p className="w-full text-[5.5vw] font-medium leading-[1.4] sm:w-[48%] sm:text-[3.2vw] lg:w-[20vw] lg:text-[1.4vw] [font-family:Source_Serif_4,Georgia,serif]">
              We are a nonprofit fighting poverty, disease, and inequity around
              the world.
            </p>

            <div className="flex w-[64vw] flex-wrap content-start gap-x-[3vw] gap-y-[2.5vh] sm:w-[36vw] sm:gap-x-[1.8vw] lg:w-[15vw] lg:gap-x-[1.05vw]">
              {socialLinks.map(({ label, icon: Component }) => (
                <a
                  key={label}
                  href="#social"
                  aria-label={label}
                  className="flex size-[10vw] items-center justify-center rounded-full border border-white sm:size-[5vw] lg:size-[2.1vw]"
                >
                  <Component className="size-[4.5vw] sm:size-[2.2vw] lg:size-[0.95vw]" />
                </a>
              ))}
            </div>
          </div>

          <nav
            aria-label="Primary footer navigation"
            className="mt-[6.5vh] text-[5.5vw] font-medium sm:text-[3vw] lg:text-[1.35vw] [font-family:Source_Serif_4,Georgia,serif]"
          >
            <FooterLinkRow links={primaryLinks} />
          </nav>

          <div className="mt-[5.75vh] border-t border-[#899099]" />

          <nav
            aria-label="Footer navigation"
            className="mt-[5.9vh] text-[5vw] font-medium sm:text-[2.8vw] lg:text-[1.35vw] [font-family:Source_Serif_4,Georgia,serif]"
          >
            <FooterLinkRow links={secondaryLinks.slice(0, 5)} />
            <div className="mt-[3vh]">
              <FooterLinkRow links={secondaryLinks.slice(5)} />
            </div>
          </nav>

          <nav
            aria-label="Legal navigation"
            className="mt-[3.75vh] text-[4.5vw] font-light sm:text-[2.5vw] lg:text-[1.3vw] [font-family:Source_Serif_4,Georgia,serif]"
          >
            <FooterLinkRow links={legalLinks.slice(0, 3)} muted />
            <div className="mt-[3.5vh]">
              <FooterLinkRow links={legalLinks.slice(3)} muted />
            </div>
          </nav>

          <p className="mt-[5.4vh] text-[4.5vw] font-light text-[#c9c5c0] sm:text-[2.5vw] lg:text-[1.3vw] [font-family:Source_Serif_4,Georgia,serif]">
            © 2025-2026 Gates Foundation. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { useLayoutEffect, useRef, useState } from "react";

const Partners = () => {
  const [imagePath, setImagePath] = useState("");
  const imageRef = useRef(null);

  useLayoutEffect(() => {
    const imageFrame = imageRef.current;
    if (!imageFrame) return undefined;

    const updateImagePath = () => {
      const { width, height } = imageFrame.getBoundingClientRect();
      const radius = Math.min(
        76,
        Math.max(32, width * 0.086),
        height / 4,
      );
      const insetRight = width - radius;
      const lowerShoulder = height - radius * 2;
      const lowerInset = height - radius;

      setImagePath(
        [
          "M 0 0",
          `H ${insetRight}`,
          `V ${radius}`,
          `A ${radius} ${radius} 0 0 1 ${width} ${radius * 2}`,
          `V ${lowerShoulder}`,
          `A ${radius} ${radius} 0 0 1 ${insetRight} ${lowerInset}`,
          `V ${height}`,
          "H 0 Z",
        ].join(" "),
      );
    };

    updateImagePath();
    const resizeObserver = new ResizeObserver(updateImagePath);
    resizeObserver.observe(imageFrame);

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <section id="partners" className="overflow-hidden bg-white py-12 text-[#263346] lg:py-[8.2vh]">
      <div className="flex flex-col items-center lg:flex-row">
        <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
          <defs>
            <clipPath id="partners-image-clip" clipPathUnits="userSpaceOnUse">
              <path d={imagePath} />
            </clipPath>
          </defs>
        </svg>

        <div
          ref={imageRef}
          className="relative aspect-[876/799] w-[94vw] overflow-hidden lg:w-[45.625vw]"
          style={
            imagePath
              ? {
                  clipPath: "url(#partners-image-clip)",
                  WebkitClipPath: "url(#partners-image-clip)",
                }
              : undefined
          }
        >
          <img
            src="https://www.gatesfoundation.org/-/media/gfo/5ideas_articles/portraits-of-potential/pohp-homepage-hero-crop.jpg?rev=f88952ed17e0411c87eb5eff8555f850&w=1756&hash=9ECDD67E1D835D837BDCB47DE02EE567"
            alt="Two farming partners standing together"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: "center" }}
          />
        </div>

        <div className="flex flex-1 justify-center px-6 py-14 text-center lg:px-0 lg:py-0 lg:pl-[4vw] lg:pr-[12vw]">
          <div className="w-full lg:w-[34.375vw]">
            <h2
              className="text-[13vw] font-medium leading-[1.03] text-[#303b49] sm:text-[8vw] lg:text-[2.08vw]"
              style={{ fontFamily: "Caveat, cursive" }}
            >
              <span className="block">Partners</span>
              <span className="block">of Human</span>
              <span className="block">Potential</span>
            </h2>

            <p className="mx-auto mt-8 font-serif text-[5.2vw] leading-[1.4] text-[#1f2e43] sm:w-[72vw] sm:text-[3.2vw] lg:w-[27.08vw] lg:text-[1.04vw]">
              How does the work of our partners come to life? How does that
              work create potential around the world? Watch, read, and
              experience the stories of good people doing great things that
              can lead to even greater things.
            </p>

            <a
              href="#partners"
              className="mt-7 inline-flex items-center justify-center rounded-lg bg-[#f3d300] px-6 py-2 font-sans text-[5vw] font-normal text-[#263346] transition-colors hover:bg-[#ffe139] sm:text-[3vw] lg:text-[1.04vw]"
            >
              Learn more
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;

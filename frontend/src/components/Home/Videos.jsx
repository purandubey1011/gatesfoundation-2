import { ArrowRight } from "lucide-react";

const videos = [
  {
    image:
      "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=1400&q=88",
    title: "Why smallholder farmers are investing in a new kind of tilapia",
    description:
      "While smallholder farmers are facing an increasingly difficult climate, it’s crucial to have climate-resilient resources to improve nutrition and incomes. Learn how an improved tilapia is one example of climate-friendly food that can reduce malnutrition.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1576671081837-49000212a370?auto=format&fit=crop&w=1400&q=88",
    title:
      "How auto-disable syringes and other innovations ensure wider vaccine access",
    description:
      "Public health physician Dr. Marcy Ahun discusses vaccine delivery innovations, like the auto-disable syringe, that have prevented needle reuse and saved lives in the process.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1400&q=88",
    title:
      "WATCH: The only tuberculosis vaccine is a century old. New innovations are around the corner.",
    description:
      "An expert reveals some of the most exciting innovations in the R&D pipeline that could transform life for people affected by this deadly disease.",
    credit: [
      "By Puneet Dewan",
      "Senior Program Officer, TB Delivery, Gates Foundation",
    ],
  },
];

const Videos = () => {
  return (
    <section id="videos" className="min-h-[95vh] bg-white py-[5vh] text-[#2d3947]">
      <div className="mx-auto w-[90vw] lg:w-[76vw]">
        <div className="flex items-start justify-between">
          <h2
            className="text-[12vw] font-normal uppercase leading-none sm:text-[7vw] lg:text-[2.5vw]"
            style={{ fontFamily: "Impact, Arial Narrow, sans-serif" }}
          >
            Videos
          </h2>

          <a
            href="#all-videos"
            className="mt-[1vh] flex items-center gap-[0.7vw] text-[4.5vw] font-normal leading-none sm:text-[2.8vw] lg:text-[1.05vw]"
            style={{ fontFamily: '"Arial Narrow", Arial, sans-serif' }}
          >
            <span className="border-b border-[#2d3947] pb-[0.4vh]">
              See all videos
            </span>
            <ArrowRight className="size-[5vw] sm:size-[3vw] lg:size-[1.2vw]" strokeWidth={3} />
          </a>
        </div>

        <div className="mt-[7vh] flex flex-col gap-[7vh] lg:mt-[8vh] lg:flex-row lg:items-start lg:gap-[1.85vw]">
          {videos.map((video) => (
            <article key={video.title} className="w-full lg:w-[24.1vw]">
              <img
                src={video.image}
                alt=""
                className="h-[52vw] w-full rounded-[2vw] object-cover sm:h-[38vw] lg:h-[15vw] lg:rounded-[0.7vw]"
              />

              <h3
                className="mt-[3.5vh] text-[7vw] font-normal leading-[1.18] text-[#263443] underline decoration-[0.08vw] underline-offset-[0.4vw] sm:text-[4.5vw] lg:mt-[4.5vh] lg:text-[1.65vw]"
                style={{ fontFamily: "Impact, Arial Narrow, sans-serif" }}
              >
                <a href="#video">{video.title}</a>
              </h3>

              <p
                className="mt-[2.5vh] text-[4.8vw] font-medium leading-[1.38] text-[#1f2b39] sm:text-[3vw] lg:text-[1.05vw]"
                style={{ fontFamily: "Source Serif 4, Georgia, serif" }}
              >
                {video.description}
              </p>

              {video.credit && (
                <p
                  className="mt-[2.8vh] text-[4.8vw] font-medium leading-[1.45] text-[#1f2b39] sm:text-[3vw] lg:text-[1.05vw]"
                  style={{ fontFamily: "Source Serif 4, Georgia, serif" }}
                >
                  {video.credit.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Videos;

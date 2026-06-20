const missionCards = [
  {
    image:
      "https://images.unsplash.com/photo-1579165466741-7f35e4755660?auto=format&fit=crop&w=900&q=80",
    accent: "work",
    copy: "We work with partners around the world to tackle big challenges and improve people's lives.",
    link: "Learn more about our work",
  },
  {
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
    accent: "story",
    copy: "For over 25 years, the Gates Foundation has been committed to tackling the greatest inequities in our world.",
    link: "Explore our story",
  },
];

const OurMission = () => {
  return (
    <section className="bg-[#f3f3f3] py-[12vh] text-[#2f3640]">
      <div className="mx-auto flex w-[90vw] flex-col items-center lg:w-[75.5vw]">
        <div className="flex w-full flex-col items-center text-center lg:w-[62.5vw]">
          <h2 className="text-[11vw] font-thin leading-[1.08] tracking-normal sm:text-[7vw] lg:text-[4.17vw] [font-family:Cormorant_Garamond,serif]">
            Our mission is to create a world where{" "}
            <span className="italic text-[#1a73e8]">every</span> person has the
            opportunity to live a{" "}
            <span className="italic text-[#1a73e8]">healthy</span>, productive
            life.
          </h2>

          <button className="mt-[5vh] rounded-xl border border-[#1a73e8] px-4 py-3 text-[4.2vw] font-semibold text-black transition-colors hover:bg-[#1a73e8] hover:text-white sm:text-[2.8vw] lg:text-[0.94vw]">
            Learn more about our role
          </button>
        </div>

        <div className="mt-[12vh] flex w-full flex-col gap-[7vh] lg:flex-row lg:gap-[4.17vw]">
          {missionCards.map((card) => (
            <article
              key={card.accent}
              className="flex w-full flex-col gap-[4vh] sm:flex-row lg:w-[35.7vw] lg:gap-[1.67vw]"
            >
              <img
                src={card.image}
                alt=""
                className="h-[52vw] w-full shrink-0 rounded-xl object-cover sm:h-[28vw] sm:w-[44%] lg:h-[21.7vh] lg:w-[16.15vw]"
              />

              <div className="flex flex-col lg:w-[16.67vw]">
                <h3 className="text-[8vw] leading-none text-[#243242] sm:text-[4.5vw] lg:text-[1.67vw] [font-family:Cormorant_Garamond,serif]">
                  <span className="font-semibold not-italic">Our</span>{" "}
                  <span className="font-light italic">{card.accent}</span>
                </h3>
                <p className="mt-4 text-[4.8vw] leading-[1.5] sm:text-[2.8vw] lg:text-[0.89vw] [font-family:Cormorant_Garamond,serif]">
                  {card.copy}
                </p>
                <a
                  href="#mission"
                  className="mt-5 w-fit border-b border-[#243242] text-[4.5vw] font-medium text-[#243242] sm:text-[2.7vw] lg:text-[0.94vw]"
                >
                  {card.link}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurMission;

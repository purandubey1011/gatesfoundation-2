const foundationLinks = [
  {
    title: "Our role",
    description:
      "For over 25 years, the Gates Foundation has been committed to fighting the greatest inequities in the world.",
    image:
      "https://images.unsplash.com/photo-1591451855781-9eb0f9726a33?auto=format&fit=crop&w=1400&q=88",
  },
  {
    title: "How we work",
    description:
      "We are focused on results. Those that can be measured. And those measured in ways beyond numbers.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=88",
  },
  {
    title: "Our story",
    description:
      "Learn about the origins of the foundation and the values that drive our work.",
    image:
      "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?auto=format&fit=crop&w=1400&q=88",
  },
];

const MoreAboutFoundation = () => {
  return (
    <section id="more-about-foundation" className="min-h-[100vh] bg-white py-[6.4vh] text-[#263443]">
      <div className="mx-auto flex w-[90vw] flex-col lg:w-[77.2vw]">
        <h2 className="text-[10vw] font-normal uppercase leading-none sm:text-[6vw] lg:text-[2.55vw] [font-family:Impact,Arial_Narrow,sans-serif]">
          More about the foundation
        </h2>

        <div className="mt-[9.4vh] flex flex-col gap-[7vh] lg:flex-row lg:items-start lg:gap-[1.9vw]">
          {foundationLinks.map((item) => (
            <article key={item.title} className="flex w-full flex-col lg:w-[24.45vw]">
              <img
                src={item.image}
                alt=""
                className="h-[58vw] w-full rounded-[2vw] object-cover sm:h-[45vw] lg:h-[44vh] lg:rounded-[0.7vw]"
              />

              <h3 className="mt-[5vh] text-[7vw] font-normal leading-none sm:text-[4.5vw] lg:mt-[6vh] lg:text-[1.65vw] [font-family:Impact,Arial_Narrow,sans-serif]">
                {item.title}
              </h3>

              <p className="mt-[3vh] text-[4.8vw] font-light leading-[1.35] sm:text-[3vw] lg:text-[1.05vw] [font-family:Source_Serif_4,Georgia,serif]">
                {item.description}
              </p>

              <a
                href="#learn-more"
                className="mt-[3vh] w-fit border-b border-[#263443] pb-[0.5vh] text-[4.5vw] font-light leading-none sm:text-[2.8vw] lg:text-[0.95vw] [font-family:Roboto_Condensed,Arial_Narrow,sans-serif]"
              >
                Learn more
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MoreAboutFoundation;

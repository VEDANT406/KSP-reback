export const InvestorsSection = () => {
  const investors = [
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/677ce6d5b17c1cd2a303b3d3_Investors-24.avif",
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/677ce6d354cc5cc333dfdcd4_Investors-28.avif",
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/677ce6d3d665f159dd556d0a_Investors-23.avif",
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/677ce6d3514046de07e9be72_Investors-21.avif",
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/677ce6d3541ac19ab1405e40_Investors-29.avif",
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/677ce6d3b3635d2ee17eeb35_Investors-31.avif",
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/677ce6d363e1c1efc2431384_Investors-25.avif",
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/677ce6d3a5f11adb3ad03c64_Investors-30.avif"
  ];

  return (
    <section className="py-16 px-4 bg-background">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-foreground">
          Our investors
        </h2>
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll">
            {[...investors, ...investors].map((logo, index) => (
              <div 
                key={index}
                className="flex-shrink-0 w-48 h-24 mx-4 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300"
              >
                <img 
                  src={logo} 
                  alt={`Investor ${index + 1}`}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

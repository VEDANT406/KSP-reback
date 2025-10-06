export const PartnersSection = () => {
  const partners = [
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/6799cbfca225f0b832f75edb_19.avif",
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/6799cb96a225f0b832f71197_13.avif",
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/6799cbfc57cba693b324c83a_17.avif",
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/6799cbfc58d3135c17d9876a_18.avif",
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/6799cb9639deb26aa529cfee_15.avif",
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/6799cb96eafb94b1622adbf0_14.avif",
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/6799cb969d3e7d527d225f1d_16.jpg",
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/6799cb6d5e4d27cfad1e7af5_11.avif"
  ];

  return (
    <section className="py-16 px-4 bg-secondary/20">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-foreground">
          Our Enterprise Partners
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {partners.map((logo, index) => (
            <div 
              key={index}
              className="flex items-center justify-center p-4 bg-white rounded-lg hover:scale-105 transition-transform duration-300 grayscale hover:grayscale-0"
            >
              <img 
                src={logo} 
                alt={`Partner ${index + 1}`}
                className="max-w-full max-h-20 object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

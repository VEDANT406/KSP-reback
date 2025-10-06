export const SDGSection = () => {
  const sdgImages = [
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/679758752ea3e09cfa8a5eda_Fasal%20Website%20Revamp%20Banner%20Dec%202024%20copy-04.png",
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/67975877847fbba655f7e0ae_Fasal%20Website%20Revamp%20Banner%20Dec%202024%20copy-05.png",
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/6797587659859902bdf4c9c9_Fasal%20Website%20Revamp%20Banner%20Dec%202024%20copy-08.png",
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/67975876f3f364ab154eaa44_Fasal%20Website%20Revamp%20Banner%20Dec%202024%20copy-09.png",
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/679758761a67f3904a764ff2_Fasal%20Website%20Revamp%20Banner%20Dec%202024%20copy-14.png",
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/67975876ff4226edf44870da_Fasal%20Website%20Revamp%20Banner%20Dec%202024%20copy-15.png",
    "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/679758769154fd1154377acc_Fasal%20Website%20Revamp%20Banner%20Dec%202024%20copy-17.png"
  ];

  return (
    <section className="py-16 px-4 bg-secondary/20">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-foreground">
          Krishak-Saarathi & SDGs
        </h2>
        <div className="flex flex-wrap justify-center items-center gap-6">
          {sdgImages.map((image, index) => (
            <div 
              key={index}
              className="w-24 h-24 hover:scale-110 transition-transform duration-300"
            >
              <img 
                src={image} 
                alt={`SDG Goal ${index + 1}`}
                className="w-full h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

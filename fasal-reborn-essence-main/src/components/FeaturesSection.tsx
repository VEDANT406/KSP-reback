import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    title: "Sense",
    description: "Our smart sensors check your soil and weather all day, every day. They tell you exactly what your crops need.",
    image: "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/680b652764218f03c0c958df_c947b98624afb0c28aed2d858bf98a55_sense.avif",
    link: "/product-sense"
  },
  {
    title: "Analyze",
    description: "Our app turns farm data into simple advice. Get alerts on your phone telling you when to water, spray, or fertilize.",
    image: "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/680b670088b110a1b448066b_60d29ddfc03ab52d14d4b51e46625e6c_Analyze.png",
    link: "/product-analyze"
  },
  {
    title: "Act",
    description: "Our system automatically waters your crops at the right time. No need to be in the field - it works by itself.",
    image: "https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/680b68b900010317b28ba7dc_d00dedf4fa8ef5696effd4199a547cc4_Act.png",
    link: "/product-act"
  }
];

export const FeaturesSection = () => {
  return (
    <section className="py-16 px-4 bg-secondary/20">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-foreground">
          Making farming easier in 3 steps
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-card"
            >
              <Link to={feature.link}>
                <div className="relative overflow-hidden">
                  <img 
                    src={feature.image} 
                    alt={feature.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {feature.description}
                  </p>
                  <div className="flex items-center text-primary font-semibold group-hover:gap-2 transition-all">
                    Know more <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

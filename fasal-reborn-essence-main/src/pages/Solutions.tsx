import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Leaf, Apple, Grape, Wheat } from "lucide-react";

const Solutions = () => {
  const solutions = [
    {
      icon: <Grape className="w-16 h-16 text-primary" />,
      title: "Horticulture Solutions",
      description: "Specialized solutions for fruits and vegetables, including precision irrigation, disease management, and harvest optimization.",
      crops: ["Grapes", "Pomegranate", "Banana", "Tomato", "Capsicum"]
    },
    {
      icon: <Wheat className="w-16 h-16 text-primary" />,
      title: "Field Crops Solutions",
      description: "Comprehensive management for field crops with focus on water optimization, pest control, and yield maximization.",
      crops: ["Cotton", "Wheat", "Soybean", "Sugarcane", "Maize"]
    },
    {
      icon: <Apple className="w-16 h-16 text-primary" />,
      title: "Orchard Management",
      description: "End-to-end solutions for orchards including soil health monitoring, climate control, and seasonal planning.",
      crops: ["Apple", "Mango", "Orange", "Guava", "Papaya"]
    },
    {
      icon: <Leaf className="w-16 h-16 text-primary" />,
      title: "Plantation Solutions",
      description: "Tailored solutions for plantations focusing on long-term crop health, resource management, and sustainability.",
      crops: ["Tea", "Coffee", "Rubber", "Coconut", "Arecanut"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Crop-Specific Solutions
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Tailored solutions for different crop types, designed to address unique challenges 
              and maximize productivity across diverse agricultural environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <div 
                key={index}
                className="p-8 bg-card rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                <div className="mb-4">{solution.icon}</div>
                <h3 className="text-2xl font-bold text-foreground mb-3">{solution.title}</h3>
                <p className="text-muted-foreground mb-4">{solution.description}</p>
                <div className="flex flex-wrap gap-2">
                  {solution.crops.map((crop, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                    >
                      {crop}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-br from-primary/10 to-secondary rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Need a Custom Solution?</h2>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              Every farm is unique. Our team works closely with you to understand your specific 
              needs and develop customized solutions that deliver results.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Solutions;

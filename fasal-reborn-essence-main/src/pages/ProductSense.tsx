import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Sprout, Cloud, Droplets, LineChart } from "lucide-react";

const ProductSense = () => {
  const features = [
    {
      icon: <Cloud className="w-12 h-12 text-primary" />,
      title: "Weather Intelligence",
      description: "Real-time weather monitoring and forecasting to help farmers make informed decisions about crop management."
    },
    {
      icon: <Droplets className="w-12 h-12 text-primary" />,
      title: "Soil Moisture Tracking",
      description: "Advanced sensors monitor soil moisture levels to optimize irrigation and prevent water wastage."
    },
    {
      icon: <Sprout className="w-12 h-12 text-primary" />,
      title: "Crop Health Monitoring",
      description: "AI-powered insights detect early signs of disease and pest infestation for timely intervention."
    },
    {
      icon: <LineChart className="w-12 h-12 text-primary" />,
      title: "Data Analytics",
      description: "Comprehensive analytics dashboard providing actionable insights for better farm management."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Krishak-Saarathi Sense
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Smart IoT devices that sense and monitor critical farm parameters in real-time, 
              empowering farmers with data-driven insights for optimal crop management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="p-8 bg-card rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-primary/10 to-secondary rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-foreground mb-6">How It Works</h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                Krishak-Saarathi Sense utilizes advanced IoT sensors deployed across your farm to collect 
                real-time data on weather conditions, soil moisture, temperature, humidity, and more.
              </p>
              <p>
                Our intelligent system processes this data using machine learning algorithms to provide 
                you with actionable insights, alerts, and recommendations tailored to your specific crops 
                and local conditions.
              </p>
              <p>
                With 24/7 monitoring and instant notifications, you can stay informed about critical 
                changes in your farm environment and respond quickly to protect your crops.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProductSense;

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PlayCircle, Bell, Settings, CheckCircle } from "lucide-react";

const ProductAct = () => {
  const features = [
    {
      icon: <PlayCircle className="w-12 h-12 text-primary" />,
      title: "Automated Actions",
      description: "Set up automated irrigation schedules, fertilizer applications, and pest control measures based on real-time data."
    },
    {
      icon: <Bell className="w-12 h-12 text-primary" />,
      title: "Smart Alerts",
      description: "Receive instant notifications about critical events requiring immediate attention or action."
    },
    {
      icon: <Settings className="w-12 h-12 text-primary" />,
      title: "Custom Workflows",
      description: "Create personalized automation rules tailored to your specific farming practices and crop requirements."
    },
    {
      icon: <CheckCircle className="w-12 h-12 text-primary" />,
      title: "Action Tracking",
      description: "Monitor and log all farm activities with detailed reports for better farm management and compliance."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Krishak-Saarathi Act
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Take immediate action based on insights and automate routine farm operations 
              to save time, reduce costs, and improve crop outcomes.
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
            <h2 className="text-3xl font-bold text-foreground mb-6">Automation at Your Fingertips</h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                Krishak-Saarathi Act empowers you to automate critical farm operations, reducing manual labor 
                and ensuring timely interventions based on data-driven triggers.
              </p>
              <p>
                From scheduling irrigation based on soil moisture levels to triggering pest control measures 
                when disease risks are detected, our platform helps you act quickly and efficiently.
              </p>
              <p>
                All automated actions are logged and tracked, giving you complete visibility into farm 
                operations and helping you maintain detailed records for compliance and analysis.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProductAct;

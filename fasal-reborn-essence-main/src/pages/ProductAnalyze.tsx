import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Brain, TrendingUp, Target, Zap } from "lucide-react";

const ProductAnalyze = () => {
  const features = [
    {
      icon: <Brain className="w-12 h-12 text-primary" />,
      title: "AI-Powered Insights",
      description: "Advanced machine learning algorithms analyze your farm data to predict crop yields and identify optimization opportunities."
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-primary" />,
      title: "Yield Prediction",
      description: "Accurate forecasting of crop yields based on historical data, weather patterns, and current farm conditions."
    },
    {
      icon: <Target className="w-12 h-12 text-primary" />,
      title: "Risk Assessment",
      description: "Early detection of potential threats including diseases, pests, and adverse weather conditions."
    },
    {
      icon: <Zap className="w-12 h-12 text-primary" />,
      title: "Performance Benchmarking",
      description: "Compare your farm's performance with regional benchmarks and identify areas for improvement."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Krishak-Saarathi Analyze
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Transform raw farm data into actionable intelligence with advanced analytics and 
              machine learning to maximize productivity and profitability.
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
            <h2 className="text-3xl font-bold text-foreground mb-6">Advanced Analytics Dashboard</h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                Krishak-Saarathi Analyze combines data from multiple sources - IoT sensors, satellite imagery, 
                weather stations, and historical records - to provide comprehensive farm intelligence.
              </p>
              <p>
                Our intuitive dashboard presents complex data in easy-to-understand visualizations, helping 
                you spot trends, identify problems early, and make informed decisions about irrigation, 
                fertilization, and pest management.
              </p>
              <p>
                Get personalized recommendations based on your specific crops, soil type, and local climate 
                to optimize resource usage and maximize yields.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProductAnalyze;

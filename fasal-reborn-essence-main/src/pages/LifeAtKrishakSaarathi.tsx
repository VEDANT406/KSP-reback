import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Coffee, Lightbulb, Users, Rocket } from "lucide-react";

const LifeAtKrishakSaarathi = () => {
  const perks = [
    {
      icon: <Coffee className="w-12 h-12 text-primary" />,
      title: "Work-Life Balance",
      description: "Flexible working hours and remote work options to help you maintain a healthy work-life balance."
    },
    {
      icon: <Lightbulb className="w-12 h-12 text-primary" />,
      title: "Innovation Culture",
      description: "Encouraged to experiment, learn, and contribute innovative ideas that shape the future of agriculture."
    },
    {
      icon: <Users className="w-12 h-12 text-primary" />,
      title: "Collaborative Environment",
      description: "Work with passionate, talented individuals who share your vision for transforming agriculture."
    },
    {
      icon: <Rocket className="w-12 h-12 text-primary" />,
      title: "Growth Opportunities",
      description: "Continuous learning programs, mentorship, and clear career progression paths to help you grow."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Life at Krishak-Saarathi
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Join a team that's revolutionizing agriculture through technology and making a 
              real difference in the lives of millions of farmers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {perks.map((perk, index) => (
              <div 
                key={index}
                className="p-8 bg-card rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                <div className="mb-4">{perk.icon}</div>
                <h3 className="text-2xl font-bold text-foreground mb-3">{perk.title}</h3>
                <p className="text-muted-foreground">{perk.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-primary/10 to-secondary rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-foreground mb-6">Why Join Us?</h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                At Krishak-Saarathi, you're not just building software – you're creating solutions 
                that impact millions of farmers and contribute to sustainable agriculture. Every line 
                of code you write, every feature you develop, makes a tangible difference.
              </p>
              <p>
                We believe in fostering a culture of innovation, collaboration, and continuous learning. 
                Our team comprises passionate individuals from diverse backgrounds, all united by a 
                common goal: to transform agriculture through technology.
              </p>
              <p>
                Whether you're an engineer, data scientist, product manager, or agronomist, you'll 
                find opportunities to grow, lead, and make an impact. We invest in our people through 
                training programs, conferences, and mentorship opportunities.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">Ready to Make a Difference?</h3>
            <p className="text-muted-foreground mb-6">
              Explore current openings and join our mission to transform agriculture.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LifeAtKrishakSaarathi;

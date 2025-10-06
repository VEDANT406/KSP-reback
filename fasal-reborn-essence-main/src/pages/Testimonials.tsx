import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Quote, Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Ramesh Kumar",
      location: "Maharashtra",
      crop: "Grapes",
      rating: 5,
      text: "Krishak-Saarathi has completely transformed how I manage my vineyard. The irrigation recommendations have saved me thousands of liters of water while improving my grape quality. My yields are up by 30% this season!"
    },
    {
      name: "Suresh Patel",
      location: "Gujarat",
      crop: "Cotton",
      rating: 5,
      text: "The disease prediction feature is incredible. I received an early warning about pest infestation and was able to take action immediately. This saved my entire crop and I avoided massive losses."
    },
    {
      name: "Lakshmi Devi",
      location: "Karnataka",
      crop: "Tomato",
      rating: 5,
      text: "As a woman farmer, technology seemed daunting at first. But Krishak-Saarathi's app is so easy to use! The real-time alerts help me make quick decisions, and the support team is always there to help."
    },
    {
      name: "Arjun Singh",
      location: "Punjab",
      crop: "Wheat",
      rating: 5,
      text: "The analytics dashboard gives me insights I never had before. I can compare my farm's performance with others in my region and learn from best practices. It's like having an agricultural expert on call 24/7."
    },
    {
      name: "Gopal Reddy",
      location: "Telangana",
      crop: "Cotton & Chilli",
      rating: 5,
      text: "I've been farming for 25 years, but Krishak-Saarathi taught me new ways to optimize my operations. The automated irrigation system has reduced my labor costs significantly, and my crops are healthier than ever."
    },
    {
      name: "Meena Sharma",
      location: "Rajasthan",
      crop: "Vegetables",
      rating: 5,
      text: "The weather forecasts are incredibly accurate. Planning my farming activities has become so much easier. I know exactly when to plant, irrigate, and harvest for best results."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              What Farmers Say
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real stories from farmers who have transformed their agriculture practices with Krishak-Saarathi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="p-6 bg-card rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                <Quote className="w-10 h-10 text-primary mb-4" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">"{testimonial.text}"</p>
                <div className="border-t border-border pt-4">
                  <p className="font-bold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.crop} Farmer</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-br from-primary/10 to-secondary rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Join Thousands of Happy Farmers</h2>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              Start your journey towards smarter, more profitable farming today
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Testimonials;

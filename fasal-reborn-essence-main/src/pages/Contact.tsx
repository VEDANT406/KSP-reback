import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-muted-foreground">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <a 
              href="https://wa.me/+918855086087" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 p-6 bg-card rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <MessageSquare className="w-8 h-8 text-primary flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">WhatsApp</h3>
                <p className="text-muted-foreground">Send us a message on WhatsApp</p>
                <p className="text-primary mt-2">+91 88550 86087</p>
              </div>
            </a>

            <a 
              href="mailto:connect@wolkus.com"
              className="flex items-start gap-4 p-6 bg-card rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <Mail className="w-8 h-8 text-primary flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">Email</h3>
                <p className="text-muted-foreground">Drop us an email anytime</p>
                <p className="text-primary mt-2">connect@wolkus.com</p>
              </div>
            </a>

            <div className="flex items-start gap-4 p-6 bg-card rounded-xl">
              <Phone className="w-8 h-8 text-primary flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">Phone</h3>
                <p className="text-muted-foreground">Call us during business hours</p>
                <p className="text-primary mt-2">+91 88550 86087</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card rounded-xl">
              <MapPin className="w-8 h-8 text-primary flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">Office</h3>
                <p className="text-muted-foreground">Visit our office</p>
                <p className="text-primary mt-2">Bangalore, Karnataka, India</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary/10 to-secondary rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-foreground mb-4 text-center">Enterprise Solutions</h2>
            <p className="text-lg text-muted-foreground text-center mb-6">
              Looking for custom solutions for your organization? Our team can help design 
              and implement tailored agricultural technology solutions.
            </p>
            <div className="text-center">
              <a 
                href="mailto:connect@wolkus.com"
                className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold"
              >
                Contact Enterprise Team
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;

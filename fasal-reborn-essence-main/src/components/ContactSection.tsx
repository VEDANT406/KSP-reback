import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Quote } from "lucide-react";

export const ContactSection = () => {
  return (
    <section className="py-16 px-4 bg-background">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 to-secondary rounded-2xl p-8 md:p-12 text-center">
          <Quote className="w-12 h-12 text-primary mx-auto mb-6" />
          <p className="text-xl md:text-2xl text-foreground mb-8 leading-relaxed">
            Join thousands of farmers benefiting from Krishak-Saarathi's advanced technology. 
            Optimize irrigation, increase yield, and reduce waste with data-driven decisions.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <Link to="/contact">Contact now</Link>
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <a 
            href="https://wa.me/+918855086087" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-6 bg-card rounded-lg hover:shadow-lg transition-shadow"
          >
            <img 
              src="https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/675c006c7e896a9753b3dbd9_whatsapp.png" 
              alt="WhatsApp"
              className="w-12 h-12"
            />
            <div className="text-left">
              <div className="text-sm text-muted-foreground">Send Hi, On</div>
              <div className="font-semibold text-foreground">WhatsApp</div>
            </div>
          </a>

          <a 
            href="mailto:connect@wolkus.com"
            className="flex items-center gap-4 p-6 bg-card rounded-lg hover:shadow-lg transition-shadow"
          >
            <img 
              src="https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/67932052834da1a4ee062a78_gmail.png" 
              alt="Email"
              className="w-12 h-12"
            />
            <div className="text-left">
              <div className="text-sm text-muted-foreground">Write to us at</div>
              <div className="font-semibold text-foreground">connect@wolkus.com</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

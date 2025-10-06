import { CheckCircle } from "lucide-react";

export const HeroSection = () => {
  return (
    <section className="pt-24 pb-12 px-4">
      <div className="container mx-auto text-center">
        <div className="inline-flex items-center gap-3 bg-secondary/50 backdrop-blur-sm px-6 py-3 rounded-full mb-8 animate-fade-in">
          <CheckCircle className="text-primary h-8 w-8" />
          <div className="text-left">
            <div className="text-3xl font-bold text-primary">100 cr</div>
            <div className="text-sm text-foreground">Series A, funding boost</div>
          </div>
        </div>
      </div>
    </section>
  );
};

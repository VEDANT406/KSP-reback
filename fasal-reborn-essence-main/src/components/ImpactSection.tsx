import { useEffect, useState } from "react";

const metrics = [
  { value: 54965, label: "MT GHG Emissions saved", suffix: "" },
  { value: 52, label: "Water saved", suffix: " BN L" },
  { value: 1.27, label: "Low chemical usage", suffix: " Lakh Kg" }
];

const CountUp = ({ end, duration = 2000, suffix = "" }: { end: number; duration?: number; suffix?: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{count.toLocaleString()}{suffix}</span>;
};

export const ImpactSection = () => {
  return (
    <section className="py-16 px-4 bg-background">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-foreground">
          Planet level impact
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {metrics.map((metric, index) => (
            <div 
              key={index}
              className="text-center p-8 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-all duration-300 hover:scale-105"
            >
              <div className="text-4xl md:text-5xl font-bold text-primary mb-3">
                <CountUp end={metric.value} suffix={metric.suffix} />
              </div>
              <div className="text-lg text-muted-foreground">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

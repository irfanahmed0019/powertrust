import { Shield, Star, Award, FileCheck } from "lucide-react";

const TrustStrip = () => {
  const trustItems = [
    {
      icon: FileCheck,
      label: "Licensed",
      value: "EC 12345",
      sublabel: "Verified",
    },
    {
      icon: Shield,
      label: "Insured",
      value: "$20M",
      sublabel: "Public Liability",
    },
    {
      icon: Star,
      label: "Google Rating",
      value: "4.9",
      sublabel: "186 Reviews",
    },
    {
      icon: Award,
      label: "Certified",
      value: "Master Electrician",
      sublabel: "Since 2008",
    },
  ];

  return (
    <section className="border-y border-border bg-trust-bg py-4 md:py-0">
      <div className="container">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-0 md:divide-x md:divide-trust-foreground/10">
          {trustItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3 md:justify-center md:py-5 md:first:justify-start md:last:justify-end"
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-trust-foreground/10">
                <item.icon className="h-5 w-5 text-gold" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-wider text-trust-foreground/60">
                  {item.label}
                </span>
                <span className="font-heading text-sm font-semibold text-trust-foreground">
                  {item.value}
                </span>
                <span className="text-[10px] text-trust-foreground/60">
                  {item.sublabel}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;

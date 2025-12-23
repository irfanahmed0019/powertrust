import { Zap, Home, Building2, ArrowRight, AlertTriangle } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const Services = () => {
  const services = [
    {
      icon: AlertTriangle,
      title: "Emergency Electrical",
      description:
        "24/7 rapid response for power outages, sparking outlets, and electrical emergencies.",
      priority: true,
    },
    {
      icon: Home,
      title: "Residential Electrical",
      description:
        "Complete home electrical services from rewiring to lighting installations and safety inspections.",
      priority: false,
    },
    {
      icon: Building2,
      title: "Commercial Electrical",
      description:
        "Comprehensive electrical solutions for offices, retail spaces, and industrial facilities.",
      priority: false,
    },
  ];

  return (
    <section id="services" className="bg-section-alt py-16 md:py-24">
      <div className="container">
        {/* Section Header */}
        <Reveal>
          <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gold">
              Our Services
            </p>
            <h2 className="font-heading text-3xl font-bold md:text-4xl">
              Electrical Services You Can Trust
            </h2>
            <p className="mt-4 text-muted-foreground">
              From emergency repairs to complete installations, we deliver
              reliable electrical solutions backed by expertise and integrity.
            </p>
          </div>
        </Reveal>

        {/* Services Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={index} delay={index * 100}>
              <div
                className={`group relative overflow-hidden rounded-xl border bg-card p-6 shadow-card transition-all duration-300 hover:shadow-card-hover md:p-8 ${service.priority ? "border-emergency/20" : "border-border"
                  }`}
              >
                {/* Priority Badge */}
                {service.priority && (
                  <div className="absolute right-4 top-4">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emergency/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emergency">
                      <span className="h-1.5 w-1.5 rounded-full bg-emergency animate-pulse" />
                      24/7 Priority
                    </span>
                  </div>
                )}

                {/* Icon */}
                <div
                  className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl ${service.priority
                      ? "bg-emergency/10 text-emergency"
                      : "bg-primary/5 text-primary"
                    }`}
                >
                  <service.icon className="h-7 w-7" />
                </div>

                {/* Content */}
                <h3 className="mb-3 font-heading text-xl font-semibold">
                  {service.title}
                </h3>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>

                {/* Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80"
                >
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

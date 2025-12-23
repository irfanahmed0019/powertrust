import { Phone, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    suburb: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="bg-section-alt py-16 md:py-24">
      <div className="container">
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-8 lg:grid-cols-5">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-elevated md:p-8">
                <div className="mb-8">
                  <h2 className="font-heading text-2xl font-bold md:text-3xl">
                    Request a Callback
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                    Fill out the form below and we'll call you back within 2
                    hours during business hours.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      placeholder="John Smith"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      placeholder="0412 345 678"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="suburb"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Suburb
                    </label>
                    <input
                      type="text"
                      id="suburb"
                      name="suburb"
                      value={formData.suburb}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      placeholder="e.g. Bondi, Surry Hills"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      How can we help?
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full resize-none rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      placeholder="Briefly describe your electrical needs..."
                    />
                  </div>

                  <Button type="submit" variant="cta" size="xl" className="w-full">
                    Request a Callback
                  </Button>

                  <p className="text-center text-xs text-muted-foreground">
                    <Shield className="mr-1 inline h-3 w-3" />
                    Your information is secure and never shared with third
                    parties.
                  </p>
                </form>
              </div>
            </div>

            {/* Emergency CTA */}
            <div className="lg:col-span-2">
              <div className="sticky top-24 space-y-6">
                {/* Emergency Card */}
                <div className="rounded-2xl border-2 border-emergency/20 bg-emergency/5 p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-emergency animate-pulse" />
                    <span className="text-sm font-semibold uppercase tracking-wider text-emergency">
                      Emergency Service
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    Need Help Now?
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    For power outages, sparking, or electrical emergencies, call
                    our 24/7 hotline immediately.
                  </p>
                  <Button
                    variant="emergency"
                    size="lg"
                    className="mt-6 w-full"
                    asChild
                  >
                    <a href="tel:1300000000">
                      <Phone className="mr-2 h-5 w-5" />
                      1300 000 000
                    </a>
                  </Button>
                </div>

                {/* Response Time */}
                <div className="rounded-xl border border-border bg-card p-6 shadow-card">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-success/10">
                      <Clock className="h-5 w-5 text-success" />
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-foreground">
                        Fast Response
                      </h4>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Average callback time under 2 hours. Same-day service
                        available for most jobs.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

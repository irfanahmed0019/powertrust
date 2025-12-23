import { Users, Heart, Shield } from "lucide-react";
import teamPhoto from "@/assets/team-photo.jpg";

const About = () => {
  return (
    <section id="about" className="bg-section-alt py-16 md:py-24">
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-secondary shadow-elevated">
              <img
                src={teamPhoto}
                alt="PowerTrust Electrical team"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-2xl border-2 border-primary/10" />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gold">
                About Us
              </p>
              <h2 className="font-heading text-3xl font-bold md:text-4xl">
                Family-Owned, Safety-First Electricians
              </h2>
            </div>

            <p className="text-lg leading-relaxed text-muted-foreground">
              For over 15 years, PowerTrust Electrical has served Sydney
              families and businesses with reliable, honest electrical
              services. Founded by licensed electrician James Miller, we've
              grown from a one-man operation to a team of certified
              professionals—but our values remain the same.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/5">
                  <Heart className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold">
                    Family-Owned & Operated
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    We treat every home like our own. Personal service, not
                    corporate runaround.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/5">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold">
                    Local Sydney Team
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    We live and work in the communities we serve. Fast response,
                    local knowledge.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/5">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold">
                    Safety-First Approach
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Every job meets or exceeds Australian safety standards. No
                    shortcuts, ever.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

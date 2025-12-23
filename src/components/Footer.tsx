import { Phone, MapPin, Clock, Mail, Instagram, Facebook, Youtube } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="container py-12 md:py-16">
        <Reveal>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-foreground">
                  <svg
                    className="h-6 w-6 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="font-heading text-lg font-bold">
                    PowerTrust
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-primary-foreground/70">
                    Electrical
                  </span>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-primary-foreground/80">
                Licensed, insured, and trusted electrical services for homes and
                businesses across Sydney.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-4">
              <h4 className="font-heading text-sm font-semibold uppercase tracking-wider">
                Contact
              </h4>
              <ul className="space-y-3 text-sm text-primary-foreground/80">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 flex-shrink-0" />
                  <div>
                    <a
                      href="tel:1300000000"
                      className="font-semibold text-primary-foreground hover:underline"
                    >
                      1300 000 000
                    </a>
                    <p className="text-xs text-primary-foreground/60">
                      24/7 Emergency Line
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 flex-shrink-0" />
                  <a
                    href="mailto:info@powertrust.com.au"
                    className="hover:underline"
                  >
                    info@powertrust.com.au
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0" />
                  <span>
                    123 Power Street
                    <br />
                    Sydney NSW 2000
                  </span>
                </li>
              </ul>

              {/* Social Media Icons */}
              <div className="pt-4 space-y-2">
                <p className="text-xs uppercase tracking-wider text-primary-foreground/60">Follow Our Work</p>
                <div className="flex gap-4">
                  <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors" aria-label="Instagram">
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors" aria-label="Facebook">
                    <Facebook className="h-5 w-5" />
                  </a>
                  <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors" aria-label="YouTube">
                    <Youtube className="h-5 w-5" />
                  </a>
                  {/* Custom TikTok Icon as it varies in icon sets */}
                  <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors" aria-label="TikTok">
                    <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" /></svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="space-y-4">
              <h4 className="font-heading text-sm font-semibold uppercase tracking-wider">
                Business Hours
              </h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 flex-shrink-0" />
                  <span>Mon – Fri: 7am – 6pm</span>
                </li>
                <li className="ml-7">Sat: 8am – 4pm</li>
                <li className="ml-7">Sun: Emergency Only</li>
              </ul>
              <p className="text-xs text-primary-foreground/60">
                24/7 emergency services available
              </p>
            </div>

            {/* License Info */}
            <div className="space-y-4">
              <h4 className="font-heading text-sm font-semibold uppercase tracking-wider">
                Credentials
              </h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>
                  <span className="text-xs uppercase tracking-wider text-primary-foreground/60">
                    License No.
                  </span>
                  <br />
                  <span className="font-semibold">EC 12345</span>
                </li>
                <li>
                  <span className="text-xs uppercase tracking-wider text-primary-foreground/60">
                    ABN
                  </span>
                  <br />
                  <span className="font-semibold">12 345 678 901</span>
                </li>
                <li>
                  <span className="text-xs uppercase tracking-wider text-primary-foreground/60">
                    Public Liability
                  </span>
                  <br />
                  <span className="font-semibold">$20M Insured</span>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/10 pt-8 md:flex-row">
          <p className="text-xs text-primary-foreground/60">
            © {currentYear} PowerTrust Electrical Pty Ltd. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-primary-foreground/60">
            <a href="#" className="hover:text-primary-foreground">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary-foreground">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

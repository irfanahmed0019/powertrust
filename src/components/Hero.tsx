import { Phone, Check, ShieldCheck, Star, Award, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-electrician.jpg";
import { Reveal } from "@/components/ui/Reveal";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-white py-12 md:py-20 lg:py-24">
      {/* Background/Overlay elements for premium feel - subtle light gradient */}
      <div className="absolute inset-0 z-0 opacity-30 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100 via-transparent to-transparent"></div>

      <div className="container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column: Content */}
          <div className="flex flex-col items-start space-y-6 text-slate-900">

            <Reveal>
              {/* Headline Group */}
              <div className="space-y-4">
                {/* Eyebrow */}
                <div className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                  <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2 animate-pulse"></span>
                  Sydney’s Trusted Local Electricians
                </div>

                <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
                  On Time, Every Time — <br />
                  <span className="text-blue-600">Or It’s Free.</span>
                </h1>

                {/* Micro-Proof Line */}
                <p className="text-lg font-semibold text-slate-700 border-l-4 border-blue-600 pl-4">
                  If we arrive late, your service call is free. No excuses.
                </p>

                {/* Trust Bar (Single Line) */}
                <div className="text-sm font-medium text-slate-600 py-2">
                  Licensed • $20M Insured • 4.9★ Google Rated • 10,000+ Jobs Completed
                </div>

                {/* Local Coverage */}
                <p className="text-sm text-slate-500 italic">
                  Serving Sydney CBD, Parramatta, Blacktown & surrounding suburbs.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              {/* CTAs */}
              <div className="flex flex-col w-full sm:w-auto gap-4 sm:flex-row pt-2">
                <Button size="xl" variant="destructive" className="w-full sm:w-auto text-lg font-bold shadow-lg shadow-red-500/20 hover:bg-red-700">
                  <Phone className="mr-2 h-5 w-5 animate-pulse" />
                  Call Now — 24/7 Emergency
                </Button>
                <Button size="xl" variant="outline" className="w-full sm:w-auto text-lg border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900">
                  Get a Free Quote
                  <span className="ml-2">→</span>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={400}>
              {/* Visual Trust Icons (Additional "Above Fold" Signals) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 w-full border-t border-slate-100 mt-2">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-900">60 Min</span>
                    <span className="text-xs text-slate-500">Response Time</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-900">Lifetime</span>
                    <span className="text-xs text-slate-500">Workmanship Warranty</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 col-span-2 sm:col-span-1">
                  <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
                    <Check className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-900">Upfront</span>
                    <span className="text-xs text-slate-500">Transparent Pricing</span>
                  </div>
                </div>
              </div>
            </Reveal>

          </div>

          {/* Right Column: Image */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none lg:-mr-12">
            <Reveal delay={600}>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-l-2xl shadow-2xl border-4 border-white bg-slate-100">
                <img
                  src={heroImage}
                  alt="Professional Electrician in Sydney"
                  className="h-full w-full object-cover object-center hover:scale-105 transition-transform duration-700"
                />
              </div>
            </Reveal>
            {/* Removed floating badge as requested - stats integrated into trust bar */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

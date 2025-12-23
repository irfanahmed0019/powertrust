import { Star, Quote } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const Reviews = () => {
  const reviews = [
    {
      name: "Sarah Mitchell",
      location: "Bondi Junction",
      rating: 5,
      text: "Had an emergency with our switchboard at 11pm. They arrived within 45 minutes and had everything sorted. Incredibly professional and fair pricing. Highly recommend.",
      date: "2 weeks ago",
    },
    {
      name: "David Chen",
      location: "Surry Hills",
      rating: 5,
      text: "Complete rewiring of our 1920s terrace. The team was meticulous, clean, and communicated every step. The quote was accurate to the dollar. Will use again.",
      date: "1 month ago",
    },
    {
      name: "Emma Thompson",
      location: "Mosman",
      rating: 5,
      text: "Outstanding service from start to finish. Installed new lighting throughout our home. On time, on budget, and the results are beautiful. True professionals.",
      date: "3 weeks ago",
    },
  ];

  const averageRating = 4.9;
  const totalReviews = 186;

  return (
    <section id="reviews" className="bg-background py-16 md:py-24">
      <div className="container">
        {/* Section Header */}
        <Reveal>
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:mb-16 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gold">
                Customer Reviews
              </p>
              <h2 className="font-heading text-3xl font-bold md:text-4xl">
                What Our Customers Say
              </h2>
            </div>

            {/* Rating Summary */}
            <div className="flex items-center gap-4 rounded-xl border border-border bg-card px-6 py-4 shadow-card">
              <div className="text-center">
                <p className="font-heading text-3xl font-bold text-foreground">
                  {averageRating}
                </p>
                <div className="mt-1 flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-gold text-gold"
                    />
                  ))}
                </div>
              </div>
              <div className="h-12 w-px bg-border" />
              <div className="text-sm">
                <p className="font-semibold text-foreground">{totalReviews} Reviews</p>
                <p className="text-muted-foreground">on Google</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Reviews Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review, index) => (
            <Reveal key={index} delay={index * 100}>
              <div
                className="relative rounded-xl border border-border bg-card p-6 shadow-card md:p-8"
              >
                {/* Quote Icon */}
                <Quote className="absolute right-6 top-6 h-8 w-8 text-muted/50" />

                {/* Rating */}
                <div className="mb-4 flex items-center gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-gold text-gold"
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  "{review.text}"
                </p>

                {/* Reviewer */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-heading text-sm font-semibold text-foreground">
                      {review.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {review.location}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {review.date}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Google Reviews Link */}
        <div className="mt-8 text-center">
          <Reveal delay={400}>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              View all reviews on Google
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Reviews;

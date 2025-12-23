import { FileText, Shield, Award, Download } from "lucide-react";

const Certifications = () => {
  const certifications = [
    {
      icon: FileText,
      title: "Electrical License",
      value: "EC 12345",
      authority: "NSW Fair Trading",
      verifiable: true,
    },
    {
      icon: Shield,
      title: "Public Liability Insurance",
      value: "$20,000,000",
      authority: "QBE Insurance",
      verifiable: false,
    },
    {
      icon: Award,
      title: "Master Electrician",
      value: "MEA Certified",
      authority: "Master Electricians Australia",
      verifiable: true,
    },
  ];

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gold">
            Compliance & Credentials
          </p>
          <h2 className="font-heading text-3xl font-bold md:text-4xl">
            Licensed, Insured & Certified
          </h2>
          <p className="mt-4 text-muted-foreground">
            Full transparency on our qualifications and compliance. All
            credentials are verifiable with the relevant authorities.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-4 md:grid-cols-3">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="rounded-xl border border-border bg-card p-6 text-center shadow-card"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
                  <cert.icon className="h-6 w-6 text-primary" />
                </div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  {cert.title}
                </p>
                <p className="mt-2 font-heading text-xl font-bold text-foreground">
                  {cert.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {cert.authority}
                </p>
                {cert.verifiable && (
                  <a
                    href="#"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                  >
                    Verify online
                    <svg
                      className="h-3 w-3"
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
                )}
              </div>
            ))}
          </div>

          {/* Documents Download */}
          <div className="mt-8 rounded-xl border border-border bg-secondary/50 p-6 md:p-8">
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <div>
                <h4 className="font-heading font-semibold text-foreground">
                  Compliance Documentation
                </h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Download our certificates of insurance and license
                  verification documents.
                </p>
              </div>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-secondary"
              >
                <Download className="h-4 w-4" />
                Download Documents
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;

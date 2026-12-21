import type { Metadata } from "next";
import Link from "next/link";
import terms from "@/lib/terms-of-use.json";
import { breadcrumbJsonLd, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description: "Live Orbit terms of use, subscriptions, cancellation, safety, data sources and contact information.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <article className="minimal-page">
      <JsonLd data={breadcrumbJsonLd([{ name: "Live Orbit", path: "/" }, { name: "Terms of Use", path: "/terms" }])} />
      <header>
        <Link href="/" prefetch={false}>Live Orbit</Link>
        <h1>Terms of Use</h1>
        <p>
          <Link href="/privacy" prefetch={false}>Live Orbit Privacy Policy</Link>
          {" · "}
          <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Apple’s Standard License Agreement</a>
        </p>
      </header>

      <div className="minimal-ledger">
        {terms.sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>
                {paragraph.split(/(founder@appsmadebetter\.com)/).map((part) =>
                  part === "founder@appsmadebetter.com"
                    ? <a key={part} href={`mailto:${part}`}>{part}</a>
                    : part
                )}
              </p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}

import { siteConfig } from "@/lib/config";
import Link from "next/link";

export const metadata = {
  title: "Terms of Service | NATS Lab",
  description: "Terms of Service governing the use of NATS Lab digital products, software consulting, and website services.",
};

export default function TermsOfServicePage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container max-w-4xl">
        
        {/* Header */}
        <div className="mb-12 border-b border-[#deddd6] pb-8">
          <span className="eyebrow block mb-2">Legal Compliance</span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">Terms of Service</h1>
          <p className="text-sm text-[#6d6d68]">
            Last Updated: November 30, 2026 · Effective Date: January 1, 2026
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-slate max-w-none space-y-8 text-[#171717] leading-relaxed">
          
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#171717]">1. Agreement to Terms</h2>
            <p className="text-sm md:text-base text-[#6d6d68]">
              By accessing or using the website of <strong>{siteConfig.companyName}</strong> (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) located at{" "}
              <Link href="/" className="text-[#1e3a8a] hover:underline font-medium">
                {siteConfig.url}
              </Link>, you agree to be bound by these Terms of Service. If you disagree with any part of these terms, you may not access the service.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#171717]">2. Intellectual Property Rights</h2>
            <p className="text-sm md:text-base text-[#6d6d68]">
              Unless otherwise indicated, the website, source code, website design, text, graphics, and official trademarks (including the NATS Lab logo and &lt; / &gt; emblem) are our proprietary property and are protected by copyright and intellectual property laws. Deliverables created for clients under custom software development contracts are transferred pursuant to individual Master Services Agreements (MSAs).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#171717]">3. User Responsibilities &amp; Acceptable Use</h2>
            <p className="text-sm md:text-base text-[#6d6d68]">
              When interacting with our contact forms, AI assistant, or client portal, you agree not to:
            </p>
            <ul className="list-disc pl-6 space-y-1 text-sm md:text-base text-[#6d6d68]">
              <li>Use the website for any unlawful purpose or to solicit others to perform illegal acts.</li>
              <li>Attempt to bypass security measures, probe vulnerabilities, or reverse engineer any software systems.</li>
              <li>Submit false, misleading, or abusive information through automated chatbots or inquiry forms.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#171717]">4. Third-Party Content &amp; Advertising</h2>
            <p className="text-sm md:text-base text-[#6d6d68]">
              Our site may display third-party advertisements served by Google AdSense and links to external resources. We do not control or endorse the content, privacy practices, or goods/services offered by third-party advertisers. Users interact with third-party sites at their own risk.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#171717]">5. Disclaimer of Warranties &amp; Limitation of Liability</h2>
            <p className="text-sm md:text-base text-[#6d6d68]">
              The materials on our website are provided on an &quot;as is&quot; basis. NATS Lab makes no warranties, expressed or implied, and hereby disclaims all other warranties including without limitation, implied warranties of merchantability or fitness for a particular purpose. In no event shall NATS Lab be liable for any indirect, incidental, special, or consequential damages arising out of your access to the site.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#171717]">6. Contact Information</h2>
            <p className="text-sm md:text-base text-[#6d6d68]">
              For any questions regarding these Terms of Service, please contact:
            </p>
            <div className="p-4 bg-white rounded-lg border border-[#deddd6] text-sm space-y-1">
              <div><strong>Email:</strong> <a href={`mailto:${siteConfig.contact.email}`} className="text-[#1e3a8a]">{siteConfig.contact.email}</a></div>
              <div><strong>Website:</strong> {siteConfig.url}</div>
              <div><strong>Founder:</strong> {siteConfig.founder.name}</div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}

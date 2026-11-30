import { siteConfig } from "@/lib/config";
import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | NATS Lab",
  description: "Privacy Policy and cookie disclosures for NATS Lab, outlining data collection, Google AdSense advertising, and user rights.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container max-w-4xl">
        
        {/* Header */}
        <div className="mb-12 border-b border-[#deddd6] pb-8">
          <span className="eyebrow block mb-2">Legal Compliance</span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">Privacy Policy</h1>
          <p className="text-sm text-[#6d6d68]">
            Last Updated: November 30, 2026 · Effective Date: January 1, 2026
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-slate max-w-none space-y-8 text-[#171717] leading-relaxed">
          
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#171717]">1. Introduction</h2>
            <p className="text-sm md:text-base text-[#6d6d68]">
              Welcome to <strong>{siteConfig.companyName}</strong> (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), accessible from{" "}
              <Link href="/" className="text-[#1e3a8a] hover:underline font-medium">
                {siteConfig.url}
              </Link>. We respect your privacy and are committed to protecting the personal data of our visitors and clients. This Privacy Policy explains what information we collect, how it is used, how cookies and advertising networks operate on our site, and your rights regarding your data.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#171717]">2. Information We Collect</h2>
            <p className="text-sm md:text-base text-[#6d6d68]">
              We collect information in the following circumstances:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-sm md:text-base text-[#6d6d68]">
              <li><strong>Contact &amp; Lead Inquiries:</strong> When you submit a project inquiry, contact form, or schedule a consultation, we collect your name, email address, phone number, and project details.</li>
              <li><strong>User Account Data:</strong> If you register an account, we collect authentication credentials (such as email and encrypted password) to secure your dashboard.</li>
              <li><strong>Automated Log Data:</strong> Like most web servers, our infrastructure automatically logs IP addresses, browser types, Internet Service Providers (ISPs), referring/exit pages, operating systems, date/time stamps, and clickstream data.</li>
            </ul>
          </section>

          <section className="space-y-3 bg-[#f7f6f2] p-6 rounded-xl border border-[#deddd6]">
            <h2 className="text-xl font-bold text-[#171717]">3. Google AdSense &amp; Third-Party Advertising Disclosures</h2>
            <p className="text-sm md:text-base text-[#6d6d68]">
              In accordance with Google AdSense program policies, we disclose the following practices regarding advertising and cookies:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm md:text-base text-[#6d6d68]">
              <li>
                <strong>Third-Party Vendor Cookies:</strong> Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites on the Internet.
              </li>
              <li>
                <strong>Personalized Advertising:</strong> Google&apos;s use of advertising cookies enables it and its partners to serve personalized ads to your users based on their visit to our site and/or other sites across the web.
              </li>
              <li>
                <strong>Opt-Out Options:</strong> You may opt out of personalized advertising by visiting{" "}
                <a
                  href="https://adssettings.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1e3a8a] underline font-medium"
                >
                  Google Ads Settings
                </a>. Alternatively, you can opt out of a third-party vendor&apos;s use of cookies for personalized advertising by visiting{" "}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1e3a8a] underline font-medium"
                >
                  www.aboutads.info
                </a>.
              </li>
              <li>
                <strong>DoubleClick DART Cookies:</strong> Google may use DART cookies for ad serving through Google&apos;s DoubleClick, which places a cookie on your computer when you browse the web and visit a site using DoubleClick advertising.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#171717]">4. Cookies and Web Beacons</h2>
            <p className="text-sm md:text-base text-[#6d6d68]">
              NATS Lab uses &quot;cookies&quot; to store information including visitors&apos; preferences and the pages on the website that the visitor accessed or visited. The information is used to optimize the user experience by customizing our web page content based on visitors&apos; browser type and/or other information. You can choose to disable cookies through your individual browser options.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#171717]">5. How We Use Your Information</h2>
            <p className="text-sm md:text-base text-[#6d6d68]">
              We use the collected information to:
            </p>
            <ul className="list-disc pl-6 space-y-1 text-sm md:text-base text-[#6d6d68]">
              <li>Provide, operate, and maintain our digital products and website.</li>
              <li>Communicate with you directly regarding project proposals, technical roadmaps, and software delivery.</li>
              <li>Analyze web traffic patterns to improve site responsiveness, layout, and educational content.</li>
              <li>Prevent fraudulent interactions and enforce security measures.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#171717]">6. CCPA &amp; GDPR Privacy Rights</h2>
            <p className="text-sm md:text-base text-[#6d6d68]">
              Under data protection regulations (including CCPA and GDPR), you have the right to request access to your personal data, request correction of any inaccurate information, request erasure of your data, or restrict data processing. If you make a request, we have one month to respond to you.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#171717]">7. Contact Us</h2>
            <p className="text-sm md:text-base text-[#6d6d68]">
              If you have any questions, concerns, or requests regarding this Privacy Policy, please reach out to us:
            </p>
            <div className="p-4 bg-white rounded-lg border border-[#deddd6] text-sm space-y-1">
              <div><strong>Email:</strong> <a href={`mailto:${siteConfig.contact.email}`} className="text-[#1e3a8a]">{siteConfig.contact.email}</a></div>
              <div><strong>Company:</strong> {siteConfig.companyName}</div>
              <div><strong>Location:</strong> {siteConfig.contact.address}</div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}

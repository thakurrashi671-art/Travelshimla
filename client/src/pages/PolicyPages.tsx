import React, { type ReactNode } from "react";
import { CheckCircle2, ExternalLink, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { openCookiePreferences } from "@/lib/cookieConsent";
import { SEO } from "@/components/SEO";

type PolicySectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

const editingNote = "Replace all bracketed text before treating this page as your final legal notice. This template should be reviewed for your actual processing activities, vendors, retention periods, and jurisdictional requirements.";

function PolicySection({ id, title, children }: PolicySectionProps) {
  return (
    <section id={id} className="scroll-mt-8 border-t border-slate-200 pt-7 first:border-t-0 first:pt-0 dark:border-white/10">
      <h2 className="font-serif text-2xl font-bold text-slate-950 dark:text-white">{title}</h2>
      <div className="mt-3 space-y-3 leading-7 text-slate-700 dark:text-slate-200">{children}</div>
    </section>
  );
}

function PolicyLayout({ title, intro, lastUpdated, children }: { title: string; intro: string; lastUpdated: string; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-stone-50 py-10 sm:py-16 dark:bg-slate-950">
      <SEO
        title={title}
        description={intro}
        canonicalPath={title === "Privacy Policy" ? "/privacy-policy" : "/cookie-policy"}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: title,
          description: intro,
          url: `https://shimlaguide.click${title === "Privacy Policy" ? "/privacy-policy" : "/cookie-policy"}`,
          isPartOf: { "@type": "WebSite", name: "Travel Shimla", url: "https://shimlaguide.click/" },
        }}
      />
      <article className="mx-auto max-w-4xl px-4 sm:px-6">
        <Link href="/" className="text-sm font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-600 dark:text-emerald-200">← Back to Travel Shimla</Link>
        <div className="mt-6 rounded-2xl border border-emerald-950/10 bg-white p-6 shadow-sm sm:p-9 dark:border-white/10 dark:bg-slate-900">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-100" aria-hidden="true"><ShieldCheck className="h-5 w-5" /></span>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">Travel Shimla legal notice</p>
          <h1 className="mt-1 font-serif text-3xl font-bold text-slate-950 sm:text-4xl dark:text-white">{title}</h1>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600 dark:text-slate-300">{intro}</p>
          <p className="mt-3 text-sm font-medium text-slate-500 dark:text-slate-400">Last updated: {lastUpdated}</p>

          <div className="mt-7 rounded-xl border border-amber-300/80 bg-amber-50 p-4 text-sm leading-6 text-amber-950 dark:border-amber-300/30 dark:bg-amber-950/30 dark:text-amber-100">
            <p className="font-semibold">Editable template notice</p>
            <p className="mt-1">{editingNote}</p>
          </div>

          <nav aria-label={`${title} sections`} className="mt-7 rounded-xl bg-stone-100 p-4 dark:bg-white/5">
            <p className="text-sm font-semibold text-slate-950 dark:text-white">On this page</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm text-emerald-800 dark:text-emerald-200">
              {title === "Privacy Policy" ? <>
                <a href="#information" className="underline underline-offset-4">Information</a><a href="#uses" className="underline underline-offset-4">Uses</a><a href="#sharing" className="underline underline-offset-4">Sharing</a><a href="#rights" className="underline underline-offset-4">Your rights</a><a href="#contact" className="underline underline-offset-4">Contact</a>
              </> : <>
                <a href="#what-are-cookies" className="underline underline-offset-4">What they are</a><a href="#categories" className="underline underline-offset-4">Categories</a><a href="#third-parties" className="underline underline-offset-4">Third parties</a><a href="#manage" className="underline underline-offset-4">Manage choices</a>
              </>}
            </div>
          </nav>

          <div className="mt-8 space-y-7">{children}</div>
          <div className="mt-9 rounded-xl bg-emerald-950 p-5 text-white">
            <p className="font-serif text-xl font-bold">Manage optional cookies</p>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-white/75">You can change or withdraw optional cookie categories at any time. Essential storage remains enabled for core site functions.</p>
            <button type="button" onClick={openCookiePreferences} className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-emerald-950 hover:bg-emerald-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-950">Manage Cookie Preferences</button>
          </div>
        </div>
      </article>
    </main>
  );
}

export function PrivacyPolicyPage() {
  return (
    <PolicyLayout title="Privacy Policy" lastUpdated="[Month Day, Year]" intro="This Privacy Policy explains how Travel Shimla collects, uses, stores, and shares personal information when you browse the website, create an account, make a booking enquiry or payment, submit community content, or contact us.">
      <PolicySection id="scope" title="1. Who is responsible for your information">
        <p>For this policy, “Travel Shimla”, “we”, “us”, and “our” means <strong>[legal business name / individual operator]</strong>, operating the Travel Shimla website at <strong>[website domain]</strong>. Our contact details are listed in the Contact section below.</p>
        <p>This policy does not replace the privacy terms of independent websites, hotels, tour operators, payment providers, or maps services that may be linked from Travel Shimla.</p>
      </PolicySection>

      <PolicySection id="information" title="2. Information we collect">
        <p>We collect information you provide directly, information generated by your use of the site, and information supplied by authorised service providers. The categories below are editable examples for the current Travel Shimla features.</p>
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-stone-100 text-slate-950 dark:bg-white/5 dark:text-white"><tr><th className="px-4 py-3 font-semibold">Category</th><th className="px-4 py-3 font-semibold">Examples</th><th className="px-4 py-3 font-semibold">Source</th></tr></thead>
            <tbody className="divide-y divide-slate-200 dark:divide-white/10">
              <tr><td className="px-4 py-3 font-medium">Account and contact details</td><td className="px-4 py-3">Name, email address, phone number, sign-in method.</td><td className="px-4 py-3">You, when you register or contact us.</td></tr>
              <tr><td className="px-4 py-3 font-medium">Booking and payment details</td><td className="px-4 py-3">Travel selections, guest details, booking references, payment status.</td><td className="px-4 py-3">You and configured payment providers.</td></tr>
              <tr><td className="px-4 py-3 font-medium">Community content</td><td className="px-4 py-3">Travel photos, captions, locations, and moderation status.</td><td className="px-4 py-3">You, when you submit content.</td></tr>
              <tr><td className="px-4 py-3 font-medium">Usage and device data</td><td className="px-4 py-3">Cookie choices, browser or device information, feature interactions, and diagnostic logs.</td><td className="px-4 py-3">Your device and consented services.</td></tr>
            </tbody>
          </table>
        </div>
      </PolicySection>

      <PolicySection id="uses" title="3. How we use information">
        <ul className="space-y-2">
          {[
            "Provide requested travel-guide, account, community, and booking-related features.",
            "Process, confirm, support, and administer bookings and payment-status workflows.",
            "Review community photo submissions and display approved contributions in the gallery.",
            "Respond to enquiries, send service messages, and provide customer support.",
            "Protect the website, prevent misuse, troubleshoot errors, and maintain security.",
            "Improve site content and optional experiences where you have enabled the relevant cookie category.",
          ].map(item => <li key={item} className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" aria-hidden="true" /><span>{item}</span></li>)}
        </ul>
        <p>Where applicable, the legal basis for processing may include performance of a contract or requested service, legitimate interests such as website security and improvement, consent for optional cookies or marketing, and compliance with legal obligations. Replace this paragraph with the legal bases that apply to your organisation.</p>
      </PolicySection>

      <PolicySection id="sharing" title="4. When we share information">
        <p>We may share information with vendors that help us operate Travel Shimla, only as needed for the services they provide. Current or anticipated examples may include hosting and storage providers, authentication services, payment processors, email or notification providers, mapping tools, and consented analytics services.</p>
        <p>We may also disclose information where required by law, to protect the rights or safety of Travel Shimla and its users, or in connection with a business transfer. Do not state that you “sell” or “do not sell” personal information unless that statement has been verified against your actual practices and applicable law.</p>
      </PolicySection>

      <PolicySection id="retention" title="5. How long we keep information">
        <p>We retain information only for as long as necessary for the purposes described above, including legal, accounting, security, and dispute-resolution needs. Use the editable retention schedule below as a starting point and replace it with your approved schedule.</p>
        <ul className="list-disc space-y-2 pl-5"><li>Account records: <strong>[while the account is active, plus X months/years]</strong>.</li><li>Booking and payment records: <strong>[X years, or the period required by applicable tax and accounting rules]</strong>.</li><li>Community photos: <strong>[until removed by you, rejected, or the stated retention period ends]</strong>.</li><li>Technical logs: <strong>[X days/months]</strong>.</li></ul>
      </PolicySection>

      <PolicySection id="rights" title="6. Your privacy rights and choices">
        <p>Depending on where you live, you may have rights to request access, correction, deletion, restriction, objection, portability, or information about certain disclosures of personal information. You may also withdraw consent for optional cookies at any time through the preference manager.</p>
        <p>For residents of the EEA, UK, California, or other jurisdictions with specific rights, add your organisation’s verified process for identity verification, authorised agents, response timelines, appeals, and any required regional disclosures here. You may have the right to complain to a relevant data-protection authority.</p>
      </PolicySection>

      <PolicySection id="security" title="7. Security, children, and international transfers">
        <p>We use reasonable administrative, technical, and organisational safeguards designed to protect personal information. No online service can guarantee absolute security, so please avoid sending sensitive information through unprotected channels.</p>
        <p>Travel Shimla is not intended for children under <strong>[13/16 — select the applicable age]</strong> without the permission required by applicable law. If you believe a child has provided personal information, contact us so we can review the request.</p>
        <p>If information is transferred outside your country, add the applicable transfer mechanism and safeguards here, such as contractual protections or adequacy decisions, after confirming your vendor arrangements.</p>
      </PolicySection>

      <PolicySection id="updates" title="8. Changes to this policy">
        <p>We may update this policy when our practices, vendors, products, or legal obligations change. We will post the updated version here and revise the “Last updated” date. Where required, we will provide additional notice or request renewed consent.</p>
      </PolicySection>

      <PolicySection id="contact" title="9. Contact us">
        <p>For privacy questions or requests, contact <strong>[privacy contact name or role]</strong> at <a className="font-semibold text-emerald-800 underline underline-offset-4 dark:text-emerald-200" href="mailto:[privacy-email@example.com]">[privacy-email@example.com]</a>, or write to <strong>[postal business address]</strong>.</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">Travel Shimla’s current public website contact details should be confirmed and inserted here before final publication.</p>
      </PolicySection>
    </PolicyLayout>
  );
}

export function CookiePolicyPage() {
  return (
    <PolicyLayout title="Cookie Policy" lastUpdated="[Month Day, Year]" intro="This Cookie Policy explains how Travel Shimla uses cookies and similar browser storage, how optional categories work, and how you can manage your choices.">
      <PolicySection id="what-are-cookies" title="1. What cookies and similar technologies are">
        <p>Cookies are small data files placed on a browser or device. Similar technologies include local storage, pixels, SDKs, and identifiers that can remember choices or help a website understand how features are used. Travel Shimla currently stores your cookie-consent selection locally in your browser so the banner does not reappear after you make a choice.</p>
      </PolicySection>

      <PolicySection id="categories" title="2. Cookie categories we use or may use">
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10">
          <table className="min-w-full text-left text-sm"><thead className="bg-stone-100 text-slate-950 dark:bg-white/5 dark:text-white"><tr><th className="px-4 py-3 font-semibold">Category</th><th className="px-4 py-3 font-semibold">Purpose</th><th className="px-4 py-3 font-semibold">Default</th></tr></thead><tbody className="divide-y divide-slate-200 dark:divide-white/10">
            <tr><td className="px-4 py-3 font-medium">Essential</td><td className="px-4 py-3">Security, session handling, navigation, form submission, and recording cookie-consent choices.</td><td className="px-4 py-3">Always enabled</td></tr>
            <tr><td className="px-4 py-3 font-medium">Analytics</td><td className="px-4 py-3">Understand visits, feature use, and site performance to improve Travel Shimla.</td><td className="px-4 py-3">Off until enabled</td></tr>
            <tr><td className="px-4 py-3 font-medium">Marketing</td><td className="px-4 py-3">Measure campaigns and support relevant promotional communications.</td><td className="px-4 py-3">Off until enabled</td></tr>
            <tr><td className="px-4 py-3 font-medium">Functional</td><td className="px-4 py-3">Remember optional preferences and enable enhanced non-essential features.</td><td className="px-4 py-3">Off until enabled</td></tr>
          </tbody></table>
        </div>
      </PolicySection>

      <PolicySection id="current-storage" title="3. Current Travel Shimla browser storage">
        <p>The current consent manager uses the following first-party local-storage record: <code className="rounded bg-stone-100 px-1.5 py-0.5 text-sm dark:bg-white/10">travel-shimla.cookie-consent.v1</code>. It stores your selected categories, a version number, and the time the choice was updated. This record is essential because it enables the website to honour your optional-cookie choices.</p>
        <p>Replace or extend this section with an audited list of all cookies, local-storage keys, pixels, SDKs, providers, purposes, and expiry periods used in production.</p>
      </PolicySection>

      <PolicySection id="third-parties" title="4. Third-party technologies">
        <p>Travel Shimla may rely on third-party services for payments, maps, storage, authentication, analytics, advertising, notifications, or embedded media. Those services may set or read their own technologies subject to their policies and your selected category where applicable.</p>
        <p>Add a verified provider list here before publication, for example: <strong>[provider name] — [purpose] — [category] — [privacy policy link] — [retention]</strong>. Do not list a provider unless it is actually enabled on the live site.</p>
      </PolicySection>

      <PolicySection id="retention" title="5. Duration and changes">
        <p>Cookie and storage durations vary by technology. The Travel Shimla consent record remains in your browser until you clear browser storage, reset your preferences, or the implementation changes. Add specific expiry periods for each additional cookie or provider in your audited inventory.</p>
      </PolicySection>

      <PolicySection id="manage" title="6. Managing your choices">
        <p>You can accept all categories, reject non-essential categories, or select individual optional categories through the button below or the Cookie Preferences link in the homepage footer. You can also control many cookies through your browser settings, although blocking essential technologies may affect core website functions.</p>
      </PolicySection>

      <PolicySection id="contact" title="7. Questions about cookies">
        <p>For questions about this Cookie Policy or our consent choices, contact <strong>[privacy contact name or role]</strong> at <a className="font-semibold text-emerald-800 underline underline-offset-4 dark:text-emerald-200" href="mailto:[privacy-email@example.com]">[privacy-email@example.com]</a>. You can also review the <Link href="/privacy-policy" className="font-semibold text-emerald-800 underline underline-offset-4 dark:text-emerald-200">Privacy Policy</Link>.</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">External links and legal contact details should be completed by the Travel Shimla operator before final publication.</p>
      </PolicySection>
    </PolicyLayout>
  );
}

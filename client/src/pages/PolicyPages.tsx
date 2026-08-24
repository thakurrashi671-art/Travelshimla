import { ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { openCookiePreferences } from "@/lib/cookieConsent";

const policySections = [
  { title: "Essential cookies", text: "These support core site functions such as security, navigation, sign-in state, and form submission. They cannot be disabled through the preference tool." },
  { title: "Analytics cookies", text: "When enabled, these help Travel Shimla understand how visitors use pages and features so the site can be improved." },
  { title: "Marketing cookies", text: "When enabled, these may be used to measure travel campaigns and make promotional messages more relevant." },
  { title: "Functional cookies", text: "When enabled, these remember non-essential settings and support optional enhancements to the browsing experience." },
];

function PolicyLayout({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-stone-50 py-10 sm:py-16 dark:bg-slate-950">
      <article className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link href="/" className="text-sm font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-600 dark:text-emerald-200">← Back to Travel Shimla</Link>
        <div className="mt-6 rounded-2xl border border-emerald-950/10 bg-white p-6 shadow-sm sm:p-9 dark:border-white/10 dark:bg-slate-900">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-100"><ShieldCheck className="h-5 w-5" /></span>
          <h1 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">{title}</h1>
          <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{intro}</p>
          <div className="mt-8 space-y-6 text-slate-700 dark:text-slate-200">{children}</div>
          <button type="button" onClick={openCookiePreferences} className="mt-8 inline-flex items-center gap-2 rounded-lg bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2">Manage Cookie Preferences</button>
        </div>
      </article>
    </main>
  );
}

export function PrivacyPolicyPage() {
  return <PolicyLayout title="Privacy Policy" intro="This notice explains how Travel Shimla handles personal information when you use our travel guide, booking, community, and support features.">
    <section><h2 className="text-xl font-bold">Information we process</h2><p className="mt-2 leading-7">Depending on the features you use, this can include contact details, booking selections, account information, submitted community photos, and consent preferences. We use this information to provide requested services, maintain site security, and improve the travel experience.</p></section>
    <section><h2 className="text-xl font-bold">Your choices</h2><p className="mt-2 leading-7">You can manage optional cookie categories at any time using the preference control on this page or in the homepage footer. For privacy questions or requests regarding your personal information, contact Travel Shimla through the site’s listed contact channels.</p></section>
    <section><h2 className="text-xl font-bold">Policy updates</h2><p className="mt-2 leading-7">We may update this notice when site practices or features change. The latest version is always available at this address.</p></section>
  </PolicyLayout>;
}

export function CookiePolicyPage() {
  return <PolicyLayout title="Cookie Policy" intro="Travel Shimla uses essential storage for core functions and asks permission before enabling optional analytics, marketing, or functional cookie categories.">
    {policySections.map(section => <section key={section.title}><h2 className="text-xl font-bold">{section.title}</h2><p className="mt-2 leading-7">{section.text}</p></section>)}
    <section><h2 className="text-xl font-bold">Managing your consent</h2><p className="mt-2 leading-7">Your selection is saved locally in your browser so the consent banner does not reappear unless you open the preference manager. You can change or withdraw optional consent at any time.</p></section>
  </PolicyLayout>;
}

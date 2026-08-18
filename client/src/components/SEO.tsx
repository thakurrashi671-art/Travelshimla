import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalPath?: string;
  ogType?: string;
  ogImage?: string;
  robots?: string;
  structuredData?: object;
}

export function SEO({
  title,
  description,
  keywords,
  canonicalPath,
  ogType = "website",
  ogImage,
  robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  structuredData,
}: SEOProps) {
  const siteName = "Travel Shimla";
  const baseUrl = "https://shimlaguide.click";
  const fullTitle = title ? `${title} | ${siteName}` : `${siteName} | Explore the Queen of Hills`;
  const defaultDescription = "Discover Shimla's charm with expert travel guides, curated itineraries, hotel bookings, and authentic experiences in India's Queen of Hills.";
  const metaDescription = description || defaultDescription;
  const canonicalUrl = canonicalPath ? `${baseUrl}${canonicalPath}` : baseUrl;
  const socialImage = ogImage || "https://d2xsxph8kpxj0f.cloudfront.net/310519663683393078/T8ZC89wFHCNpump5r5SEe7/shimla-hero-main-NicZ3tb6fG7jcPYgRrChMG.png";

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={robots} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:image" content={socialImage} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:image" content={socialImage} />

      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
}

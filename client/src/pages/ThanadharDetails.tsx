import { useEffect, useState } from "react";
import { ArrowLeft, Camera, Clock, Heart, MapPin, Mountain, Sprout, TreePine } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import ImageGallery, { type GalleryImage } from "@/components/ImageGallery";
import { MapView } from "@/components/Map";
import { SEO } from "@/components/SEO";
import { OpenInGoogleMapsButton } from "@/components/OpenInGoogleMapsButton";

const thanadhar = {
  name: "Thanadhar",
  alternateName: "Thanedar",
  coordinates: { lat: 31.32239, lng: 77.490671 },
  altitude: "2,180 m",
  distance: "About 80 km from Shimla",
  bestTime: "March–June & September–November",
};

const galleryImages: GalleryImage[] = [
  {
    id: "spring",
    title: "Apple Blossom Season",
    description: "Spring orchard terraces and clear Himalayan mornings.",
    image: "/manus-storage/thanadhar-apple-orchards-spring_ea0d1721.jpg",
    category: "Spring",
  },
  {
    id: "summer",
    title: "Summer Orchards",
    description: "Green apple country for unhurried walks and photography.",
    image: "/manus-storage/thanadhar-orchards-summer_1255af5a.jpg",
    category: "Summer",
  },
  {
    id: "monsoon",
    title: "Monsoon Mist",
    description: "Lush slopes and cloud-wrapped cedar ridges during the rains.",
    image: "/manus-storage/thanadhar-orchards-monsoon_70f822a8.jpg",
    category: "Monsoon",
  },
  {
    id: "winter",
    title: "Winter Quiet",
    description: "A serene orchard landscape with crisp mountain air.",
    image: "/manus-storage/thanadhar-orchards-winter_88487b84.jpg",
    category: "Winter",
  },
];

const highlights = [
  {
    icon: Sprout,
    title: "Apple-orchard country",
    description: "Walk gently through orchard landscapes and observe the rhythm of a Himalayan horticulture village.",
  },
  {
    icon: Mountain,
    title: "Mountain views",
    description: "Enjoy quiet, wide views of forested ridges and the high Himalayas on clear days.",
  },
  {
    icon: MapPin,
    title: "Tani Jubbar Lake area",
    description: "Plan a relaxed nearby stop for a lakeside walk and alpine scenery; check local road conditions before setting out.",
  },
  {
    icon: Camera,
    title: "Seasonal photography",
    description: "Spring blossom, summer green, harvest tones, and winter light each give the landscape a distinct character.",
  },
];

export default function ThanadharDetails() {
  const [, setLocation] = useLocation();
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]") as string[];
    setIsFavorite(favorites.includes("thanadhar"));
  }, []);

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]") as string[];
    const nextFavorites = isFavorite
      ? favorites.filter((id) => id !== "thanadhar")
      : Array.from(new Set([...favorites, "thanadhar"]));
    localStorage.setItem("favorites", JSON.stringify(nextFavorites));
    setIsFavorite(!isFavorite);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-slate-900">
      <SEO
        title="Thanadhar (Thanedar), Himachal Pradesh"
        description="Explore Thanadhar, also known as Thanedar: a quiet apple-orchard retreat near Narkanda with Himalayan views, seasonal landscapes, and access to the Tani Jubbar Lake area."
        keywords="Thanadhar Himachal Pradesh, Thanedar travel guide, apple orchards near Shimla, Tani Jubbar Lake, Narkanda nearby places"
        canonicalPath="/attraction/thanadhar"
        ogImage="/manus-storage/thanadhar-apple-orchards-spring_ea0d1721.jpg"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "TouristAttraction",
          name: "Thanadhar (Thanedar)",
          description: "An apple-orchard hill retreat near Narkanda in Himachal Pradesh.",
          url: "https://shimlaguide.click/attraction/thanadhar",
          geo: {
            "@type": "GeoCoordinates",
            latitude: thanadhar.coordinates.lat,
            longitude: thanadhar.coordinates.lng,
          },
          containedInPlace: { "@type": "AdministrativeArea", name: "Shimla District, Himachal Pradesh, India" },
        }}
      />

      <header className="sticky top-0 z-50 border-b border-emerald-950/10 bg-white/95 backdrop-blur">
        <div className="container flex min-h-16 items-center justify-between gap-3 py-3">
          <button onClick={() => setLocation("/#attractions")} className="inline-flex min-w-0 items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950">
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className="truncate">Back to Attractions</span>
          </button>
          <Button variant="outline" size="sm" onClick={toggleFavorite} className="shrink-0 gap-2 border-emerald-800/20 text-emerald-900">
            <Heart className={`h-4 w-4 ${isFavorite ? "fill-rose-500 text-rose-500" : ""}`} />
            <span className="hidden sm:inline">{isFavorite ? "Saved" : "Save"}</span>
          </Button>
        </div>
      </header>

      <section className="relative min-h-[440px] overflow-hidden bg-emerald-950">
        <img src={galleryImages[0].image} alt="Apple orchards and Himalayan ridges in Thanadhar" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/85 via-emerald-950/50 to-emerald-950/10" />
        <div className="container relative flex min-h-[440px] items-end py-12 sm:py-16">
          <div className="max-w-2xl text-white">
            <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-100"><TreePine className="h-4 w-4" /> Shimla district</p>
            <h1 className="font-serif text-4xl font-bold sm:text-6xl">Thanadhar</h1>
            <p className="mt-3 text-lg text-emerald-50 sm:text-xl">Apple-orchard country near Narkanda</p>
            <p className="mt-5 max-w-xl leading-relaxed text-emerald-50/90">Often listed as Thanedar, this peaceful Himalayan retreat offers seasonal orchard landscapes, mountain views, and an unhurried base for exploring the nearby Tani Jubbar Lake area.</p>
          </div>
        </div>
      </section>

      <main className="container py-12 sm:py-16">
        <section className="grid gap-4 sm:grid-cols-3">
          {[
            { icon: Mountain, label: "Altitude", value: thanadhar.altitude },
            { icon: MapPin, label: "From Shimla", value: thanadhar.distance },
            { icon: Clock, label: "Best season", value: thanadhar.bestTime },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="border border-emerald-900/10 bg-white p-5">
              <Icon className="mb-4 h-5 w-5 text-emerald-700" />
              <p className="text-sm font-medium text-slate-500">{label}</p>
              <p className="mt-1 font-serif text-xl font-bold text-emerald-950">{value}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">A slower Himalayan stop</p>
            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">About Thanadhar</h2>
            <div className="mt-6 space-y-4 leading-relaxed text-slate-700">
              <p>Thanadhar is a small hill settlement in Shimla district, commonly known as Thanedar. At roughly 2,180 metres, it is associated with apple orchards, quiet village roads, and broad ridge views.</p>
              <p>The destination works best as a gentle nature stop rather than a fast-paced activity hub. Use it to combine orchard scenery with local walks and a visit toward the Tani Jubbar Lake area, allowing extra time for mountain-road conditions.</p>
            </div>
          </div>
          <div className="border border-emerald-900/10 bg-emerald-950 p-7 text-white">
            <h3 className="font-serif text-2xl font-bold">Plan thoughtfully</h3>
            <p className="mt-3 leading-relaxed text-emerald-50/90">Orchard access is privately managed. Enjoy viewpoints and village roads respectfully, seek permission before entering working orchards, and confirm local conditions in monsoon or winter.</p>
          </div>
        </section>

        <section className="py-8">
          <ImageGallery images={galleryImages} title="Thanadhar Through the Seasons" />
        </section>

        <section className="py-14">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">What to enjoy</p>
          <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Simple experiences, memorable scenery</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {highlights.map(({ icon: Icon, title, description }) => (
              <article key={title} className="border border-emerald-900/10 bg-white p-6">
                <Icon className="h-7 w-7 text-emerald-700" />
                <h3 className="mt-5 text-xl font-bold text-emerald-950">{title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-8 border-t border-emerald-900/10 py-14 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">Location</p>
            <h2 className="mt-3 font-serif text-3xl font-bold">Find Thanadhar</h2>
            <p className="mt-4 leading-relaxed text-slate-700">Use the map as an orientation guide, and rely on current local information for final road, parking, and weather decisions.</p>
            <OpenInGoogleMapsButton destination="Thanadhar" latitude={thanadhar.coordinates.lat} longitude={thanadhar.coordinates.lng} className="mt-5" />
          </div>
          <div className="h-80 overflow-hidden border border-emerald-900/10 bg-white sm:h-96">
            <MapView onMapReady={(map) => {
              map.setCenter(thanadhar.coordinates);
              map.setZoom(12);
              new window.google.maps.Marker({ position: thanadhar.coordinates, map, title: "Thanadhar (Thanedar)" });
            }} />
          </div>
        </section>

        <section className="border-t border-emerald-900/10 py-12 text-center">
          <h2 className="font-serif text-3xl font-bold">Add Thanadhar to a slower Shimla itinerary</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">Pair it with Narkanda and other upper-Shimla attractions, with enough time for mountain driving and seasonal stops.</p>
          <Button onClick={() => setLocation("/#quick-booking")} className="mt-6 bg-emerald-800 px-7 text-white hover:bg-emerald-950">Plan a trip</Button>
        </section>
      </main>
    </div>
  );
}

import React from 'react';
import { Download, ExternalLink, QrCode } from 'lucide-react';

const WEBSITE_URL = 'https://shimlaguide.click/';
const QR_IMAGE_URL = '/manus-storage/travel-shimla-website-qr_9b642106.png';

export function WebsiteQRCode() {
  return (
    <section
      id="scan-travel-shimla"
      aria-labelledby="scan-travel-shimla-heading"
      className="bg-stone-100 py-12 sm:py-16 lg:py-20"
    >
      <div className="container max-w-5xl">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
              <QrCode className="h-4 w-4" aria-hidden="true" />
              Keep the guide close
            </p>
            <h2 id="scan-travel-shimla-heading" className="mt-3 font-serif text-3xl font-bold text-foreground sm:text-4xl">
              Scan to open Travel Shimla
            </h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
              Point your phone camera at this code to open the Travel Shimla guide, save it for later, and start planning from anywhere.
            </p>
            <a
              href={WEBSITE_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2"
            >
              Open Travel Shimla
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <p className="mt-4 text-xs leading-5 text-muted-foreground">
              This code opens <span className="font-medium text-foreground">shimlaguide.click</span>.
            </p>
          </div>

          <figure className="mx-auto w-full max-w-[19rem] bg-white p-4 sm:p-5">
            <img
              src={QR_IMAGE_URL}
              alt="Travel Shimla QR code. Scan to open shimlaguide.click."
              width={2401}
              height={2401}
              loading="lazy"
              decoding="async"
              className="aspect-square h-auto w-full"
            />
            <a
              href={QR_IMAGE_URL}
              download="travel-shimla-qr-code.png"
              className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-emerald-800 px-4 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download QR Code
            </a>
            <figcaption className="pt-3 text-center text-xs font-medium text-emerald-950">
              Scan with your phone camera
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

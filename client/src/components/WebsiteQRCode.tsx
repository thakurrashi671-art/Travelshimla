import React, { useState } from 'react';
import { Download, ExternalLink, QrCode, Share2 } from 'lucide-react';

const WEBSITE_URL = 'https://shimlaguide.click/';
const QR_IMAGE_URL = '/manus-storage/travel-shimla-website-qr_9b642106.png';

export function WebsiteQRCode() {
  const [shareStatus, setShareStatus] = useState<'idle' | 'shared' | 'copied' | 'failed'>('idle');
  const [downloadStatus, setDownloadStatus] = useState<'idle' | 'downloading' | 'downloaded' | 'failed'>('idle');

  const handleDownload = async () => {
    setDownloadStatus('downloading');
    try {
      const response = await fetch(QR_IMAGE_URL, { credentials: 'same-origin' });
      if (!response.ok) throw new Error('QR image download failed');
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = objectUrl;
      anchor.download = 'travel-shimla-qr-code.png';
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
      setDownloadStatus('downloaded');
    } catch {
      // A direct same-origin fallback still gives browsers a one-click path if
      // the fetch is blocked by a transient network or storage response.
      const fallbackAnchor = document.createElement('a');
      fallbackAnchor.href = QR_IMAGE_URL;
      fallbackAnchor.download = 'travel-shimla-qr-code.png';
      fallbackAnchor.click();
      setDownloadStatus('failed');
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Travel Shimla',
      text: 'Explore the Queen of Hills with Travel Shimla.',
      url: WEBSITE_URL,
    };

    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        await navigator.share(shareData);
        setShareStatus('shared');
      } else if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(WEBSITE_URL);
        setShareStatus('copied');
      } else {
        setShareStatus('failed');
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setShareStatus('failed');
    }
  };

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
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleDownload}
                disabled={downloadStatus === 'downloading'}
                aria-label="Download QR Code"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-emerald-800 px-3 py-3 text-center text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{downloadStatus === 'downloading' ? 'Saving…' : 'Download'}</span>
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-emerald-800 px-3 py-3 text-center text-sm font-semibold text-emerald-900 transition-colors duration-150 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2"
              >
                <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Share</span>
              </button>
            </div>
            <p aria-live="polite" className="min-h-5 pt-2 text-center text-xs text-emerald-800">
              {downloadStatus === 'downloaded' && 'QR code download started.'}
              {downloadStatus === 'failed' && 'Direct download opened. Save the image if your browser asks.'}
              {shareStatus === 'shared' && 'Share sheet opened.'}
              {shareStatus === 'copied' && 'Link copied. Paste it into any social app.'}
              {shareStatus === 'failed' && 'Sharing was unavailable. Please copy the website link above.'}
            </p>
            <figcaption className="pt-1 text-center text-xs font-medium text-emerald-950">
              Scan with your phone camera
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

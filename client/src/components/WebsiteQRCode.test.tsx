import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { WebsiteQRCode } from './WebsiteQRCode';

afterEach(cleanup);

describe('WebsiteQRCode', () => {
  it('publishes the verified Travel Shimla QR code with a direct web fallback and download action', () => {
    render(<WebsiteQRCode />);

    expect(screen.getByRole('heading', { name: /scan to open travel shimla/i })).toBeTruthy();
    expect(screen.getByRole('img', { name: /travel shimla qr code/i }).getAttribute('src')).toBe('/manus-storage/travel-shimla-website-qr_9b642106.png');
    expect(screen.getByRole('link', { name: /open travel shimla/i }).getAttribute('href')).toBe('https://shimlaguide.click/');
    expect(screen.getByRole('button', { name: /download qr code/i })).toBeTruthy();
    expect(screen.getByText('Scan with your phone camera')).toBeTruthy();
  });

  it('downloads the QR image with one click and starts a named PNG download', async () => {
    const blob = new Blob(['qr-code'], { type: 'image/png' });
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, blob: async () => blob });
    const createObjectURL = vi.fn().mockReturnValue('blob:travel-shimla-qr');
    const revokeObjectURL = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    vi.stubGlobal('URL', { createObjectURL, revokeObjectURL });

    render(<WebsiteQRCode />);
    fireEvent.click(screen.getByRole('button', { name: /download qr code/i }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith('/manus-storage/travel-shimla-website-qr_9b642106.png', { credentials: 'same-origin' });
      expect(createObjectURL).toHaveBeenCalledWith(blob);
      expect(screen.getByText('QR code download started.')).toBeTruthy();
    });

    vi.unstubAllGlobals();
  });

  it('opens the native share sheet with the Travel Shimla destination when available', async () => {
    const nativeShare = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'share', {
      configurable: true,
      writable: true,
      value: nativeShare,
    });

    render(<WebsiteQRCode />);
    fireEvent.click(screen.getByRole('button', { name: /^share$/i }));

    await waitFor(() => {
      expect(nativeShare).toHaveBeenCalledWith({
        title: 'Travel Shimla',
        text: 'Explore the Queen of Hills with Travel Shimla.',
        url: 'https://shimlaguide.click/',
      });
    });

    Reflect.deleteProperty(navigator, 'share');
  });
});

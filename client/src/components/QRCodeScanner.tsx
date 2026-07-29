import React, { useEffect, useRef, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { X, Camera } from 'lucide-react';
import { toast } from 'sonner';

interface QRCodeScannerProps {
  onScanSuccess: (decodedText: string) => void;
  onClose: () => void;
}

export default function QRCodeScanner({ onScanSuccess, onClose }: QRCodeScannerProps) {
  const [isScanning, setIsScanning] = useState(true);
  const [hasCamera, setHasCamera] = useState(true);
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if device has camera
    navigator.mediaDevices
      .enumerateDevices()
      .then((devices) => {
        const hasVideoInput = devices.some((device) => device.kind === 'videoinput');
        setHasCamera(hasVideoInput);

        if (!hasVideoInput) {
          toast.error('No camera found on this device');
          return;
        }

        // Initialize scanner
        const scanner = new Html5QrcodeScanner(
          'qr-reader',
          {
            fps: 10,
            qrbox: { width: 250, height: 250 },
            aspectRatio: 1.0,
            disableFlip: false,
          },
          false
        );

        scannerRef.current = scanner;

        scanner.render(
          (decodedText) => {
            // Success callback
            setIsScanning(false);
            scanner.clear();
            onScanSuccess(decodedText);
            toast.success('QR code scanned successfully!');
          },
          (error) => {
            // Error callback - ignore scanning errors
            console.debug('QR code scanning error:', error);
          }
        );
      })
      .catch((error) => {
        console.error('Error checking camera:', error);
        setHasCamera(false);
        toast.error('Unable to access camera');
      });

    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().catch((error) => {
          console.error('Error clearing scanner:', error);
        });
      }
    };
  }, [onScanSuccess]);

  const handleClose = () => {
    if (scannerRef.current) {
      scannerRef.current.clear().catch((error) => {
        console.error('Error clearing scanner:', error);
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md bg-white shadow-2xl">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Camera className="w-5 h-5 text-purple-600" />
              <h2 className="text-lg font-bold text-foreground">Scan QR Code</h2>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Scanner Container */}
          {hasCamera ? (
            <div className="space-y-4">
              <div
                ref={containerRef}
                id="qr-reader"
                className="w-full rounded-lg overflow-hidden bg-gray-900"
                style={{ minHeight: '300px' }}
              />
              <p className="text-sm text-muted-foreground text-center">
                Position the QR code within the frame to scan
              </p>
            </div>
          ) : (
            <div className="bg-red-50 border border-red-200 p-4 rounded-lg text-center">
              <p className="text-sm text-red-900 font-semibold mb-2">Camera Not Available</p>
              <p className="text-xs text-red-800">
                This device doesn't have a camera or camera access is denied. Please use the manual
                verification code entry instead.
              </p>
            </div>
          )}

          {/* Footer */}
          <div className="mt-6 flex gap-3">
            <Button
              variant="outline"
              onClick={handleClose}
              className="flex-1 border-gray-300 text-foreground hover:bg-gray-50"
            >
              Cancel
            </Button>
            {!hasCamera && (
              <Button
                onClick={handleClose}
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
              >
                Use Manual Entry
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import { Check, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

type InstallChoice = { outcome: "accepted" | "dismissed"; platform: string };

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<InstallChoice>;
}

export default function InstallAppButton() {
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [status, setStatus] = useState<"ready" | "installed" | "help">("ready");
  const [supportsManualInstall, setSupportsManualInstall] = useState(false);

  useEffect(() => {
    const isStandalone = (typeof window.matchMedia === "function" && window.matchMedia("(display-mode: standalone)").matches) ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (isStandalone) setStatus("installed");
    setSupportsManualInstall(/iPad|iPhone|iPod/.test(window.navigator.userAgent));

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPromptEvent);
    };
    const handleInstalled = () => {
      setInstallPrompt(null);
      setStatus("installed");
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  const installApp = async () => {
    if (!installPrompt) {
      setStatus("help");
      return;
    }
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    setStatus(choice.outcome === "accepted" ? "installed" : "ready");
    if (choice.outcome === "accepted") setInstallPrompt(null);
  };

  if (status === "installed") {
    return <span className="hidden sm:flex items-center gap-1 text-xs font-medium text-primary" aria-live="polite"><Check className="h-4 w-4" /> Installed</span>;
  }

  return (
    <div className="relative flex items-center">
      <Button type="button" variant="outline" size="sm" onClick={installApp} className="gap-1.5 max-[360px]:h-9 max-[360px]:w-9 max-[360px]:justify-center max-[360px]:px-0" aria-label="Install App" aria-describedby={status === "help" ? "install-app-help" : undefined}>
        <Download className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">Install App</span>
        <span className="max-[360px]:hidden sm:hidden">Install</span>
      </Button>
      {status === "help" && (
        <span id="install-app-help" role="status" className="absolute right-0 top-full mt-2 w-56 rounded-md bg-popover p-2 text-xs text-popover-foreground shadow-lg">
          {supportsManualInstall
            ? 'Use your browser menu and choose “Add to Home Screen” to install Travel Shimla.'
            : 'Use your browser menu to install Travel Shimla when installation is available.'}
        </span>
      )}
    </div>
  );
}

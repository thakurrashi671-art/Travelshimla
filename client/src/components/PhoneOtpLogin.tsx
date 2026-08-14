import React, { useState } from "react";
import { KeyRound, Loader2, Phone } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";

export function PhoneOtpLogin({ onSuccess }: { onSuccess?: () => void }) {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [requested, setRequested] = useState(false);
  const [developmentCode, setDevelopmentCode] = useState<string | null>(null);
  const requestOtp = trpc.auth.phoneOtp.request.useMutation();
  const verifyOtp = trpc.auth.phoneOtp.verify.useMutation();

  const handleRequest = async () => {
    if (phone.replace(/\D/g, "").length < 10) {
      toast.error("Enter a valid mobile number");
      return;
    }

    try {
      const result = await requestOtp.mutateAsync({ phone });
      setRequested(true);
      setDevelopmentCode(result.developmentCode ?? null);
      toast.success("Verification code requested");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to request a verification code");
    }
  };

  const handleVerify = async () => {
    if (!/^\d{6}$/.test(otp)) {
      toast.error("Enter the 6-digit verification code");
      return;
    }

    try {
      const result = await verifyOtp.mutateAsync({ phone, otp });
      toast.success(result.message);
      onSuccess?.();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Verification failed");
    }
  };

  return (
    <section className="space-y-3 rounded-lg border border-border bg-muted/30 p-4" aria-label="Mobile OTP sign in">
      <div className="flex items-start gap-3">
        <KeyRound className="mt-0.5 size-5 text-primary" aria-hidden="true" />
        <div>
          <p className="text-sm font-semibold text-foreground">Sign in with mobile OTP</p>
          <p className="text-xs text-muted-foreground">Request a one-time verification code for your registered mobile number.</p>
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative min-w-0 flex-1">
          <Phone className="pointer-events-none absolute left-3 top-3 size-4 text-muted-foreground" aria-hidden="true" />
          <Input
            type="tel"
            inputMode="tel"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className="min-h-11 pl-9"
            disabled={requestOtp.isPending || verifyOtp.isPending}
            aria-label="Mobile number for OTP"
          />
        </div>
        <Button type="button" className="min-h-11 w-full sm:w-auto" onClick={handleRequest} disabled={requestOtp.isPending || verifyOtp.isPending}>
          {requestOtp.isPending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
          {requested ? "Resend code" : "Get OTP"}
        </Button>
      </div>

      {requested && (
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            placeholder="6-digit OTP"
            value={otp}
            onChange={(event) => setOtp(event.target.value.replace(/\D/g, ""))}
            className="min-h-11 flex-1 tracking-[0.3em]"
            aria-label="One-time password"
            disabled={verifyOtp.isPending}
          />
          <Button type="button" className="min-h-11 w-full sm:w-auto" onClick={handleVerify} disabled={verifyOtp.isPending}>
            {verifyOtp.isPending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
            Verify & sign in
          </Button>
        </div>
      )}

      {developmentCode && (
        <p className="rounded-md bg-amber-50 p-3 text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
          Development mode only — test OTP: <strong>{developmentCode}</strong>. Production never displays verification codes; configure MSG91 before going live.
        </p>
      )}
    </section>
  );
}

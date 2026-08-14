import React from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const requestOtp = vi.fn();
const verifyOtp = vi.fn();

vi.mock("@/lib/trpc", () => ({
  trpc: {
    auth: {
      phoneOtp: {
        request: { useMutation: () => ({ mutateAsync: requestOtp, isPending: false }) },
        verify: { useMutation: () => ({ mutateAsync: verifyOtp, isPending: false }) },
      },
    },
  },
}));

import { PhoneOtpLogin } from "./PhoneOtpLogin";

afterEach(() => {
  cleanup();
  requestOtp.mockReset();
  verifyOtp.mockReset();
});

describe("PhoneOtpLogin", () => {
  it("requests a mobile OTP and shows the development-only code when supplied by the server", async () => {
    requestOtp.mockResolvedValue({ success: true, developmentCode: "123456" });
    render(<PhoneOtpLogin />);

    fireEvent.change(screen.getByLabelText("Mobile number for OTP"), { target: { value: "9876543210" } });
    fireEvent.click(screen.getByRole("button", { name: "Get OTP" }));

    await waitFor(() => expect(requestOtp).toHaveBeenCalledWith({ phone: "9876543210" }));
    expect(await screen.findByText(/Development mode only/i)).toBeTruthy();
    expect(screen.getByLabelText("One-time password")).toBeTruthy();
  });

  it("submits a six-digit OTP and reports sign-in success through its callback", async () => {
    requestOtp.mockResolvedValue({ success: true, developmentCode: undefined });
    verifyOtp.mockResolvedValue({ success: true, message: "Signed in" });
    const onSuccess = vi.fn();
    render(<PhoneOtpLogin onSuccess={onSuccess} />);

    fireEvent.change(screen.getByLabelText("Mobile number for OTP"), { target: { value: "9876543210" } });
    fireEvent.click(screen.getByRole("button", { name: "Get OTP" }));
    await screen.findByLabelText("One-time password");
    fireEvent.change(screen.getByLabelText("One-time password"), { target: { value: "123456" } });
    fireEvent.click(screen.getByRole("button", { name: "Verify & sign in" }));

    await waitFor(() => expect(verifyOtp).toHaveBeenCalledWith({ phone: "9876543210", otp: "123456" }));
    expect(onSuccess).toHaveBeenCalledTimes(1);
  });
});

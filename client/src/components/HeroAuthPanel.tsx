import React from "react";

export function HeroAuthPanel({ children, surface = true }: { children: React.ReactNode; surface?: boolean }) {
  return (
    <div id="auth-section" className="mx-auto w-full max-w-md pb-20 sm:pb-0 lg:mx-0 lg:justify-self-end">
      <div className={surface ? "rounded-2xl bg-white p-4 shadow-2xl sm:p-6 lg:p-8" : "w-full"}>{children}</div>
    </div>
  );
}

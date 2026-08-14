import React from "react";

export function HeroAuthPanel({ children }: { children: React.ReactNode }) {
  return (
    <div id="auth-section" className="mx-auto w-full max-w-md lg:mx-0 lg:justify-self-end">
      <div className="rounded-2xl bg-white p-4 shadow-2xl sm:p-6 lg:p-8">{children}</div>
    </div>
  );
}

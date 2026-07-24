import { Button } from "@/components/ui/button";
import { Github } from "lucide-react";
import { useState } from "react";

interface SocialLoginButtonsProps {
  isLoading?: boolean;
  onGoogleClick?: () => void;
  onGithubClick?: () => void;
}

/**
 * Google icon component - simple G representation
 */
function GoogleIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <div className={`${className} text-blue-600 font-bold flex items-center justify-center rounded bg-blue-100`}>
      G
    </div>
  );
}

/**
 * Social login buttons component with smooth hover effects
 * Supports Google and GitHub OAuth providers
 */
export function SocialLoginButtons({
  isLoading = false,
  onGoogleClick,
  onGithubClick,
}: SocialLoginButtonsProps) {
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);
  const [loadingButton, setLoadingButton] = useState<string | null>(null);

  const handleGoogleClick = async () => {
    setLoadingButton("google");
    try {
      onGoogleClick?.();
    } finally {
      setLoadingButton(null);
    }
  };

  const handleGithubClick = async () => {
    setLoadingButton("github");
    try {
      onGithubClick?.();
    } finally {
      setLoadingButton(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Divider with text */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-3 bg-white text-muted-foreground font-medium">
            Or continue with
          </span>
        </div>
      </div>

      {/* Social Login Buttons */}
      <div className="grid grid-cols-2 gap-3">
        {/* Google Button */}
        <Button
          type="button"
          variant="outline"
          className={`relative h-11 transition-all duration-300 transform ${
            hoveredButton === "google" 
              ? "border-blue-400 shadow-lg shadow-blue-200 scale-105" 
              : "border-border hover:border-blue-300"
          } ${
            loadingButton === "google" 
              ? "opacity-70 cursor-not-allowed" 
              : ""
          }`}
          onMouseEnter={() => !isLoading && setHoveredButton("google")}
          onMouseLeave={() => setHoveredButton(null)}
          onClick={handleGoogleClick}
          disabled={isLoading || loadingButton === "google"}
        >
          <div className="flex items-center justify-center gap-2 w-full">
            <div className={`transition-transform duration-300 ${
              hoveredButton === "google" ? "scale-110" : "scale-100"
            }`}>
              {loadingButton === "google" ? (
                <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
              ) : (
                <GoogleIcon />
              )}
            </div>
            <span className={`font-medium text-sm transition-opacity duration-300 ${
              hoveredButton === "google" ? "opacity-100" : "opacity-90"
            }`}>
              Google
            </span>
          </div>

          {/* Hover glow effect */}
          {hoveredButton === "google" && (
            <div className="absolute inset-0 rounded-md bg-blue-50 opacity-0 -z-10 animate-pulse" />
          )}
        </Button>

        {/* GitHub Button */}
        <Button
          type="button"
          variant="outline"
          className={`relative h-11 transition-all duration-300 transform ${
            hoveredButton === "github" 
              ? "border-gray-700 shadow-lg shadow-gray-300 scale-105" 
              : "border-border hover:border-gray-600"
          } ${
            loadingButton === "github" 
              ? "opacity-70 cursor-not-allowed" 
              : ""
          }`}
          onMouseEnter={() => !isLoading && setHoveredButton("github")}
          onMouseLeave={() => setHoveredButton(null)}
          onClick={handleGithubClick}
          disabled={isLoading || loadingButton === "github"}
        >
          <div className="flex items-center justify-center gap-2 w-full">
            <div className={`transition-transform duration-300 ${
              hoveredButton === "github" ? "scale-110" : "scale-100"
            }`}>
              {loadingButton === "github" ? (
                <div className="w-5 h-5 border-2 border-gray-700 border-t-transparent rounded-full animate-spin" />
              ) : (
                <Github className="w-5 h-5 text-gray-700" />
              )}
            </div>
            <span className={`font-medium text-sm transition-opacity duration-300 ${
              hoveredButton === "github" ? "opacity-100" : "opacity-90"
            }`}>
              GitHub
            </span>
          </div>

          {/* Hover glow effect */}
          {hoveredButton === "github" && (
            <div className="absolute inset-0 rounded-md bg-gray-100 opacity-0 -z-10 animate-pulse" />
          )}
        </Button>
      </div>

      {/* Info text */}
      <p className="text-xs text-center text-muted-foreground animate-in fade-in duration-500">
        Your data is secure. We only use your email for authentication.
      </p>
    </div>
  );
}

/**
 * Compact version of social login buttons for sidebars or limited space
 */
export function SocialLoginButtonsCompact({
  isLoading = false,
  onGoogleClick,
  onGithubClick,
}: SocialLoginButtonsProps) {
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);

  return (
    <div className="flex gap-2 justify-center">
      {/* Google Button */}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className={`transition-all duration-300 ${
          hoveredButton === "google" 
            ? "border-blue-400 shadow-md shadow-blue-200 bg-blue-50" 
            : ""
        }`}
        onMouseEnter={() => !isLoading && setHoveredButton("google")}
        onMouseLeave={() => setHoveredButton(null)}
        onClick={onGoogleClick}
        disabled={isLoading}
        title="Sign in with Google"
      >
        <GoogleIcon className="w-4 h-4 text-xs" />
      </Button>

      {/* GitHub Button */}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className={`transition-all duration-300 ${
          hoveredButton === "github" 
            ? "border-gray-700 shadow-md shadow-gray-300 bg-gray-100" 
            : ""
        }`}
        onMouseEnter={() => !isLoading && setHoveredButton("github")}
        onMouseLeave={() => setHoveredButton(null)}
        onClick={onGithubClick}
        disabled={isLoading}
        title="Sign in with GitHub"
      >
        <Github className={`w-4 h-4 text-gray-700 transition-transform duration-300 ${
          hoveredButton === "github" ? "scale-110" : ""
        }`} />
      </Button>
    </div>
  );
}

/**
 * Social login button with full-width layout
 */
export function SocialLoginButtonsFullWidth({
  isLoading = false,
  onGoogleClick,
  onGithubClick,
}: SocialLoginButtonsProps) {
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);
  const [loadingButton, setLoadingButton] = useState<string | null>(null);

  const handleGoogleClick = async () => {
    setLoadingButton("google");
    try {
      onGoogleClick?.();
    } finally {
      setLoadingButton(null);
    }
  };

  const handleGithubClick = async () => {
    setLoadingButton("github");
    try {
      onGithubClick?.();
    } finally {
      setLoadingButton(null);
    }
  };

  return (
    <div className="space-y-3">
      {/* Google Button - Full Width */}
      <Button
        type="button"
        variant="outline"
        className={`w-full h-12 relative transition-all duration-300 ${
          hoveredButton === "google" 
            ? "border-blue-400 shadow-lg shadow-blue-200 bg-blue-50" 
            : "border-border"
        } ${loadingButton === "google" ? "opacity-70" : ""}`}
        onMouseEnter={() => !isLoading && setHoveredButton("google")}
        onMouseLeave={() => setHoveredButton(null)}
        onClick={handleGoogleClick}
        disabled={isLoading || loadingButton === "google"}
      >
        <div className="flex items-center justify-center gap-3 w-full">
          <div className={`transition-transform duration-300 ${
            hoveredButton === "google" ? "scale-110 rotate-12" : ""
          }`}>
            {loadingButton === "google" ? (
              <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
            ) : (
              <GoogleIcon />
            )}
          </div>
          <span className="font-semibold text-sm">Continue with Google</span>
        </div>
      </Button>

      {/* GitHub Button - Full Width */}
      <Button
        type="button"
        variant="outline"
        className={`w-full h-12 relative transition-all duration-300 ${
          hoveredButton === "github" 
            ? "border-gray-700 shadow-lg shadow-gray-300 bg-gray-100" 
            : "border-border"
        } ${loadingButton === "github" ? "opacity-70" : ""}`}
        onMouseEnter={() => !isLoading && setHoveredButton("github")}
        onMouseLeave={() => setHoveredButton(null)}
        onClick={handleGithubClick}
        disabled={isLoading || loadingButton === "github"}
      >
        <div className="flex items-center justify-center gap-3 w-full">
          <div className={`transition-transform duration-300 ${
            hoveredButton === "github" ? "scale-110 rotate-12" : ""
          }`}>
            {loadingButton === "github" ? (
              <div className="w-5 h-5 border-2 border-gray-700 border-t-transparent rounded-full animate-spin" />
            ) : (
              <Github className="w-5 h-5 text-gray-700" />
            )}
          </div>
          <span className="font-semibold text-sm">Continue with GitHub</span>
        </div>
      </Button>
    </div>
  );
}

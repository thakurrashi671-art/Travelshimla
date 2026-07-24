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
      // Get Google OAuth URL from backend
      const response = await fetch("/api/oauth/google/login");
      const data = await response.json();
      
      if (data.authUrl) {
        // Redirect to Google OAuth
        window.location.href = data.authUrl;
      } else {
        console.error("Failed to get Google OAuth URL");
      }
      onGoogleClick?.();
    } catch (error) {
      console.error("Google login error:", error);
    } finally {
      setLoadingButton(null);
    }
  };

  const handleGithubClick = async () => {
    setLoadingButton("github");
    try {
      // GitHub OAuth implementation
      // TODO: Implement GitHub OAuth similar to Google
      console.log("GitHub login not yet implemented");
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
    </div>
  );
}

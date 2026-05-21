import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mountain, Mail, Lock, ArrowRight } from "lucide-react";
import { getLoginUrl } from "@/const";
import { useEffect } from "react";
import { useLocation } from "wouter";

export default function Login() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  // Redirect to home if already authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      setLocation("/");
    }
  }, [isAuthenticated, user, setLocation]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-primary/5 via-white to-secondary/5">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container py-4 flex items-center gap-2">
          <Mountain className="w-8 h-8 text-primary" />
          <span className="text-xl font-bold text-primary" style={{ fontFamily: "Georgia, serif" }}>
            Travel Shimla
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          {/* Welcome Section */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
              Welcome Back
            </h1>
            <p className="text-muted-foreground">
              Sign in to your Travel Shimla account to access exclusive features and manage your bookings.
            </p>
          </div>

          {/* Login Card */}
          <Card className="p-8 border-border shadow-lg">
            <div className="space-y-6">
              {/* Benefits Section */}
              <div className="space-y-4 mb-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary/10 text-primary">
                      <Mail className="w-5 h-5" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Secure Access</h3>
                    <p className="text-sm text-muted-foreground">Protected by Manus OAuth authentication</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary/10 text-primary">
                      <Lock className="w-5 h-5" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Your Data</h3>
                    <p className="text-sm text-muted-foreground">Save preferences and booking history</p>
                  </div>
                </div>
              </div>

              {/* Login Button */}
              <Button
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-6"
                onClick={() => {
                  window.location.href = getLoginUrl();
                }}
              >
                <span>Sign In with Manus</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-muted-foreground">or</span>
                </div>
              </div>

              {/* Back to Home */}
              <Button
                variant="outline"
                size="lg"
                className="w-full border-border hover:bg-secondary/5"
                onClick={() => setLocation("/")}
              >
                Back to Home
              </Button>
            </div>
          </Card>

          {/* Info Section */}
          <div className="mt-8 p-6 bg-secondary/5 rounded-lg border border-border">
            <h3 className="font-semibold text-foreground mb-2">Don't have an account?</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Create one instantly when you sign in for the first time. It takes just a few seconds!
            </p>
            <Button
              variant="outline"
              size="lg"
              className="w-full border-primary text-primary hover:bg-primary/5 font-semibold"
              onClick={() => setLocation("/#signup")}
            >
              Sign Up Now
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-white/50 backdrop-blur-sm">
        <div className="container py-6 text-center text-sm text-muted-foreground">
          <p>
            By signing in, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </footer>
    </div>
  );
}

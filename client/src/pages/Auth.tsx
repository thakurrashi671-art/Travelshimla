import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Mail, Phone, Loader2, CheckCircle, AlertCircle, Mountain } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { SEO } from "@/components/SEO";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [nameError, setNameError] = useState("");
  const [, setLocation] = useLocation();

  const loginMutation = trpc.emailAuth.login.useMutation();
  const signupMutation = trpc.emailAuth.signup.useMutation();

  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Phone validation regex (10-15 digits)
  const phoneRegex = /^\d{10,15}$/;

  // Validate email on change
  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (value && !emailRegex.test(value)) {
      setEmailError("Please enter a valid email address");
    } else {
      setEmailError("");
    }
  };

  // Validate phone on change
  const handlePhoneChange = (value: string) => {
    setPhone(value);
    const digitsOnly = value.replace(/\D/g, "");
    if (value && digitsOnly.length > 0 && digitsOnly.length < 10) {
      setPhoneError("Phone number must be at least 10 digits");
    } else if (value && digitsOnly.length > 15) {
      setPhoneError("Phone number must be at most 15 digits");
    } else {
      setPhoneError("");
    }
  };

  // Validate name on change
  const handleNameChange = (value: string) => {
    setName(value);
    if (value && value.trim().length < 2) {
      setNameError("Name must be at least 2 characters");
    } else {
      setNameError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Clear previous errors
    setEmailError("");
    setPhoneError("");
    setNameError("");

    if (!email || !phone) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (isSignUp && !name) {
      setNameError("Name is required");
      toast.error("Name is required for sign up");
      return;
    }

    // Validate email
    if (!emailRegex.test(email)) {
      setEmailError("Please enter a valid email address");
      toast.error("Please enter a valid email address");
      return;
    }

    // Validate phone
    const digitsOnly = phone.replace(/\D/g, "");
    if (!phoneRegex.test(digitsOnly)) {
      setPhoneError("Phone number must be 10-15 digits");
      toast.error("Please enter a valid phone number (10-15 digits)");
      return;
    }

    // Validate name for signup
    if (isSignUp && name.trim().length < 2) {
      setNameError("Name must be at least 2 characters");
      toast.error("Name must be at least 2 characters");
      return;
    }

    setIsLoading(true);
    try {
      if (isSignUp) {
        const result = await signupMutation.mutateAsync({
          email,
          phone,
          password: "", // Empty password for passwordless auth
          name,
        });
        setSuccessMessage(result.message);
        setShowSuccess(true);
        toast.success(result.message);
        // Reset form after 2 seconds
        setTimeout(() => {
          setEmail("");
          setPhone("");
          setName("");
          setIsSignUp(false);
          setShowSuccess(false);
          setLocation("/");
        }, 2000);
      } else {
        const result = await loginMutation.mutateAsync({
          email,
          phone,
          password: "", // Empty password for passwordless auth
        });
        setSuccessMessage(result.message);
        setShowSuccess(true);
        toast.success(result.message);
        // Call success callback after 2 seconds
        setTimeout(() => {
          setEmail("");
          setPhone("");
          setShowSuccess(false);
          setLocation("/");
        }, 2000);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Authentication failed";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Login - Travel Shimla"
        description="Sign in or create an account to explore Shimla and book your adventure."
        canonicalPath="/auth"
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white border-b border-border z-50 shadow-sm">
        <div className="container flex min-h-16 items-center justify-between gap-3 py-3 sm:py-4">
          <button
            onClick={() => setLocation("/")}
            className="flex min-w-0 items-center gap-1.5 transition-opacity hover:opacity-80 sm:gap-2"
          >
            <Mountain className="h-6 w-6 shrink-0 text-primary sm:h-8 sm:w-8" />
            <span className="truncate text-base font-bold text-primary sm:text-xl" style={{ fontFamily: "Georgia, serif" }}>
              Travel Shimla
            </span>
          </button>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => setLocation("/")}
              className="h-9 px-2 text-sm text-foreground hover:text-primary sm:px-4"
            >
              Back to Home
            </Button>
          </div>
        </div>
      </nav>

      {/* Auth Section */}
      <section className="flex min-h-screen items-center justify-center pb-10 pt-20 sm:pb-16 sm:pt-24">
        <div className="container max-w-md">
          <Card className="border-border p-5 shadow-lg sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
              <div className="mb-5 text-center sm:mb-6">
                <h2 className="mb-2 text-2xl font-bold text-foreground sm:text-3xl" style={{ fontFamily: "Georgia, serif" }}>
                  {isSignUp ? "Create Account" : "Welcome Back"}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {isSignUp
                    ? "Sign up to explore Shimla and manage your bookings"
                    : "Sign in to your Travel Shimla account"}
                </p>
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => handleEmailChange(e.target.value)}
                    className={`pl-10 ${
                      emailError ? "border-red-500 focus:ring-red-500" : ""
                    }`}
                    disabled={isLoading}
                  />
                </div>
                {emailError && (
                  <div className="flex items-center gap-2 mt-2 text-red-600">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <p className="text-sm">{emailError}</p>
                  </div>
                )}
              </div>

              {/* Phone Field */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    className={`pl-10 ${
                      phoneError ? "border-red-500 focus:ring-red-500" : ""
                    }`}
                    disabled={isLoading}
                  />
                </div>
                {phoneError && (
                  <div className="flex items-center gap-2 mt-2 text-red-600">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <p className="text-sm">{phoneError}</p>
                  </div>
                )}
              </div>

              {/* Name Field (Sign Up Only) */}
              {isSignUp && (
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <Input
                      type="text"
                      placeholder="Your Full Name"
                      value={name}
                      onChange={(e) => handleNameChange(e.target.value)}
                      className={`pl-3 ${
                        nameError ? "border-red-500 focus:ring-red-500" : ""
                      }`}
                      disabled={isLoading}
                    />
                  </div>
                  {nameError && (
                    <div className="flex items-center gap-2 mt-2 text-red-600">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <p className="text-sm">{nameError}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Success Message */}
              {showSuccess && (
                <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-green-800">{successMessage}</p>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-white font-semibold"
                disabled={isLoading || showSuccess}
              >
                {isLoading && (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                )}
                {isLoading
                  ? isSignUp
                    ? "Creating Account..."
                    : "Signing In..."
                  : isSignUp
                  ? "Create Account"
                  : "Sign In"}
              </Button>

              {/* Toggle Sign Up / Login */}
              <div className="text-center pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground mb-2">
                  {isSignUp
                    ? "Already have an account?"
                    : "Don't have an account?"}
                </p>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => {
                    setIsSignUp(!isSignUp);
                    setEmail("");
                    setPhone("");
                    setName("");
                    setEmailError("");
                    setPhoneError("");
                    setNameError("");
                  }}
                  className="text-primary hover:text-primary/80 font-semibold"
                >
                  {isSignUp ? "Sign In" : "Sign Up"}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </section>
    </div>
  );
}

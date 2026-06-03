import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Mail, Lock, Phone, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

interface AuthFormProps {
  onAuthSuccess?: () => void;
}

export default function AuthForm({ onAuthSuccess }: AuthFormProps) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const loginMutation = trpc.emailAuth.login.useMutation();
  const signupMutation = trpc.emailAuth.signup.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (isSignUp && !phone) {
      toast.error("Phone number is required for sign up");
      return;
    }

    if (isSignUp && !name) {
      toast.error("Name is required for sign up");
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    // Basic phone validation (10-15 digits)
    if (isSignUp && phone) {
      const phoneRegex = /^\d{10,15}$/;
      if (!phoneRegex.test(phone.replace(/\D/g, ""))) {
        toast.error("Please enter a valid phone number (10-15 digits)");
        return;
      }
    }

    setIsLoading(true);
    try {
      if (isSignUp) {
        const result = await signupMutation.mutateAsync({
          email,
          phone,
          password,
          name,
        });
        toast.success(result.message);
        setEmail("");
        setPhone("");
        setPassword("");
        setName("");
        setIsSignUp(false);
      } else {
        const result = await loginMutation.mutateAsync({
          email,
          password,
        });
        toast.success(result.message);
        setEmail("");
        setPassword("");
        onAuthSuccess?.();
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Authentication failed";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="p-8 border-border shadow-lg">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-2">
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
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10"
              disabled={isLoading}
            />
          </div>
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
                onChange={(e) => setName(e.target.value)}
                className="pl-3"
                disabled={isLoading}
              />
            </div>
          </div>
        )}

        {/* Phone Field (Sign Up Only) */}
        {isSignUp && (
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
                onChange={(e) => setPhone(e.target.value)}
                className="pl-10"
                disabled={isLoading}
              />
            </div>
          </div>
        )}

        {/* Password Field */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10 pr-10"
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
              disabled={isLoading}
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          size="lg"
          className="w-full bg-primary hover:bg-primary/90 text-white font-semibold"
          disabled={isLoading}
        >
          {isLoading
            ? isSignUp
              ? "Creating Account..."
              : "Signing In..."
            : isSignUp
            ? "Create Account"
            : "Sign In"}
        </Button>

        {/* Toggle Sign Up / Login */}
        <div className="text-center text-sm text-muted-foreground">
          {isSignUp ? (
            <>
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(false);
                  setEmail("");
                  setPhone("");
                  setPassword("");
                }}
                className="text-primary hover:text-primary/80 font-semibold"
              >
                Sign In
              </button>
            </>
          ) : (
            <>
              Don't have an account?{" "}
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(true);
                  setEmail("");
                  setPassword("");
                }}
                className="text-primary hover:text-primary/80 font-semibold"
              >
                Sign Up
              </button>
            </>
          )}
        </div>


      </form>
    </Card>
  );
}

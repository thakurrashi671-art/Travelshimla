import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Mail, Phone, Loader2, CheckCircle, AlertCircle, Info, Check, X } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { validateEmailRealTime, validatePhoneRealTime, ValidationResult } from "@/lib/validation";
import { ValidationIndicator, FieldValidationIcon } from "./ValidationIndicator";

import { ForgotPasswordModal } from "./ForgotPasswordModal";
import { PhoneOtpLogin } from "./PhoneOtpLogin";

interface AuthFormProps {
  onAuthSuccess?: () => void;
}

interface ErrorState {
  email: string;
  phone: string;
  name: string;
  general: string;
}

type ErrorType = 'invalid_credentials' | 'network_error' | 'validation_error' | 'server_error' | 'unknown';

export default function AuthFormEnhanced({ onAuthSuccess }: AuthFormProps) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errors, setErrors] = useState<ErrorState>({
    email: "",
    phone: "",
    name: "",
    general: "",
  });
  const [lastErrorType, setLastErrorType] = useState<ErrorType | null>(null);
  const [attemptCount, setAttemptCount] = useState(0);
  const [fieldFocused, setFieldFocused] = useState<string | null>(null);
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
  const [showOtpLogin, setShowOtpLogin] = useState(false);

  // Real-time validation states
  const [emailValidation, setEmailValidation] = useState<ValidationResult>({
    status: 'idle',
    message: '',
    isValid: false,
  });
  const [phoneValidation, setPhoneValidation] = useState<ValidationResult>({
    status: 'idle',
    message: '',
    isValid: false,
  });

  const loginMutation = trpc.emailAuth.login.useMutation();
  const signupMutation = trpc.emailAuth.signup.useMutation();

  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Phone validation regex (10-15 digits)
  const phoneRegex = /^\d{10,15}$/;

  // Map error messages based on error type
  const getErrorMessage = (errorType: ErrorType, fieldName?: string): string => {
    const messages: Record<ErrorType, string> = {
      invalid_credentials: "Invalid email or phone number. Please check and try again.",
      network_error: "Network connection error. Please check your internet and try again.",
      validation_error: "Please fill in all required fields correctly.",
      server_error: "Server error. Please try again later.",
      unknown: "An unexpected error occurred. Please try again.",
    };
    return messages[errorType];
  };

  // Clear errors for a specific field
  const clearFieldError = (field: keyof ErrorState) => {
    setErrors(prev => ({
      ...prev,
      [field]: ""
    }));
  };

  // Real-time email validation with debouncing
  const handleEmailChange = useCallback((value: string) => {
    setEmail(value);
    
    if (!value) {
      setEmailValidation({
        status: 'idle',
        message: '',
        isValid: false,
      });
      clearFieldError("email");
      return;
    }

    // Show validating state immediately
    setEmailValidation({
      status: 'validating',
      message: 'Checking email...',
      isValid: false,
    });

    // Debounce the actual validation
    const timeoutId = setTimeout(() => {
      const result = validateEmailRealTime(value);
      setEmailValidation(result);

      // Update error state if invalid
      if (!result.isValid) {
        setErrors(prev => ({
          ...prev,
          email: result.message
        }));
      } else {
        clearFieldError("email");
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, []);

  // Real-time phone validation with debouncing
  const handlePhoneChange = useCallback((value: string) => {
    setPhone(value);

    if (!value) {
      setPhoneValidation({
        status: 'idle',
        message: '',
        isValid: false,
      });
      clearFieldError("phone");
      return;
    }

    // Show validating state immediately
    setPhoneValidation({
      status: 'validating',
      message: 'Checking phone...',
      isValid: false,
    });

    // Debounce the actual validation
    const timeoutId = setTimeout(() => {
      const result = validatePhoneRealTime(value);
      setPhoneValidation(result);

      // Update error state if invalid
      if (!result.isValid) {
        setErrors(prev => ({
          ...prev,
          phone: result.message
        }));
      } else {
        clearFieldError("phone");
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, []);

  // Validate name on change
  const handleNameChange = (value: string) => {
    setName(value);
    if (value && value.trim().length < 2) {
      setErrors(prev => ({
        ...prev,
        name: "Name must be at least 2 characters"
      }));
    } else {
      clearFieldError("name");
    }
  };

  // Determine error type from error message
  const determineErrorType = (error: unknown): ErrorType => {
    const errorMessage = error instanceof Error ? error.message.toLowerCase() : "";
    
    if (errorMessage.includes('network') || errorMessage.includes('fetch')) {
      return 'network_error';
    } else if (errorMessage.includes('invalid') || errorMessage.includes('not found')) {
      return 'invalid_credentials';
    } else if (errorMessage.includes('validation') || errorMessage.includes('required')) {
      return 'validation_error';
    } else if (errorMessage.includes('server') || errorMessage.includes('500')) {
      return 'server_error';
    }
    return 'unknown';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Clear previous general error
    setErrors(prev => ({
      ...prev,
      general: ""
    }));
    
    if (!email || !phone) {
      setErrors(prev => ({
        ...prev,
        general: "Please fill in all required fields"
      }));
      toast.error("Please fill in all required fields");
      return;
    }

    if (isSignUp && !name) {
      setErrors(prev => ({
        ...prev,
        name: "Name is required"
      }));
      toast.error("Name is required for sign up");
      return;
    }

    // Validate email
    if (!emailRegex.test(email)) {
      setErrors(prev => ({
        ...prev,
        email: "Please enter a valid email address (e.g., user@example.com)"
      }));
      toast.error("Please enter a valid email address");
      return;
    }

    // Validate phone
    const digitsOnly = phone.replace(/\D/g, "");
    if (!phoneRegex.test(digitsOnly)) {
      setErrors(prev => ({
        ...prev,
        phone: "Phone number must be 10-15 digits"
      }));
      toast.error("Please enter a valid phone number (10-15 digits)");
      return;
    }

    // Validate name for signup
    if (isSignUp && name.trim().length < 2) {
      setErrors(prev => ({
        ...prev,
        name: "Name must be at least 2 characters"
      }));
      toast.error("Name must be at least 2 characters");
      return;
    }

    setIsLoading(true);
    setAttemptCount(prev => prev + 1);
    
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
        setLastErrorType(null);
        setAttemptCount(0);
        toast.success(result.message);
        // Reset form after 2 seconds
        setTimeout(() => {
          setEmail("");
          setPhone("");
          setName("");
          setIsSignUp(false);
          setShowSuccess(false);
        }, 2000);
      } else {
        const result = await loginMutation.mutateAsync({
          email,
          phone,
          password: "", // Empty password for passwordless auth
        });
        setSuccessMessage(result.message);
        setShowSuccess(true);
        setLastErrorType(null);
        setAttemptCount(0);
        toast.success(result.message);
        // Call success callback after 2 seconds
        setTimeout(() => {
          setEmail("");
          setPhone("");
          setShowSuccess(false);
          onAuthSuccess?.();
        }, 2000);
      }
    } catch (error) {
      const errorType = determineErrorType(error);
      setLastErrorType(errorType);
      const errorMessage = getErrorMessage(errorType);
      
      setErrors(prev => ({
        ...prev,
        general: errorMessage
      }));
      
      toast.error(errorMessage);
      
      // Log error for debugging
      console.error(`[Auth Error - ${errorType}]`, error);
    } finally {
      setIsLoading(false);
    }
  };

  // Determine if we should show retry suggestion
  const shouldShowRetryHint = attemptCount >= 2 && lastErrorType === 'invalid_credentials';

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

        {/* General Error Message with Animation */}
        {errors.general && (
          <div className="animate-in fade-in slide-in-from-top-2 duration-300 flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-red-800">{errors.general}</p>
              {shouldShowRetryHint && (
                <p className="text-xs text-red-700 mt-1">
                  💡 Tip: Double-check your email and phone number, then try again.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Email Field with Real-Time Validation */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium text-foreground">
              Email Address
            </label>
            {emailValidation.status === 'valid' && (
              <span className="text-xs text-green-600 font-medium">✓ Valid</span>
            )}
          </div>
          <div className="relative">
            <Mail className="absolute left-3 top-3 w-5 h-5 text-muted-foreground pointer-events-none" />
            <Input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => handleEmailChange(e.target.value)}
              onFocus={() => setFieldFocused("email")}
              onBlur={() => setFieldFocused(null)}
              className={`pl-10 pr-10 transition-all duration-200 ${
                emailValidation.status === 'valid'
                  ? "border-green-500 focus:ring-green-500 bg-green-50/30"
                  : errors.email 
                  ? "border-red-500 focus:ring-red-500 bg-red-50/30" 
                  : fieldFocused === "email"
                  ? "border-primary focus:ring-primary"
                  : ""
              }`}
              disabled={isLoading}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {emailValidation.status !== 'idle' && (
              <FieldValidationIcon status={emailValidation.status} />
            )}
          </div>
          {emailValidation.status !== 'idle' && (
            <ValidationIndicator 
              status={emailValidation.status} 
              message={emailValidation.message}
              showMessage={true}
            />
          )}
          {errors.email && emailValidation.status !== 'valid' && (
            <div 
              id="email-error"
              className="animate-in fade-in slide-in-from-top-1 duration-200 flex items-center gap-2 text-red-600"
            >
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <p className="text-sm">{errors.email}</p>
            </div>
          )}
        </div>

        {/* Phone Field with Real-Time Validation */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium text-foreground">
              Phone Number
            </label>
            {phoneValidation.status === 'valid' && (
              <span className="text-xs text-green-600 font-medium">✓ Valid</span>
            )}
          </div>
          <div className="relative">
            <Phone className="absolute left-3 top-3 w-5 h-5 text-muted-foreground pointer-events-none" />
            <Input
              type="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => handlePhoneChange(e.target.value)}
              onFocus={() => setFieldFocused("phone")}
              onBlur={() => setFieldFocused(null)}
              className={`pl-10 pr-10 transition-all duration-200 ${
                phoneValidation.status === 'valid'
                  ? "border-green-500 focus:ring-green-500 bg-green-50/30"
                  : errors.phone 
                  ? "border-red-500 focus:ring-red-500 bg-red-50/30" 
                  : fieldFocused === "phone"
                  ? "border-primary focus:ring-primary"
                  : ""
              }`}
              disabled={isLoading}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
            />
            {phoneValidation.status !== 'idle' && (
              <FieldValidationIcon status={phoneValidation.status} />
            )}
          </div>
          {phoneValidation.status !== 'idle' && (
            <ValidationIndicator 
              status={phoneValidation.status} 
              message={phoneValidation.message}
              showMessage={true}
            />
          )}
          {errors.phone && phoneValidation.status !== 'valid' && (
            <div 
              id="phone-error"
              className="animate-in fade-in slide-in-from-top-1 duration-200 flex items-center gap-2 text-red-600"
            >
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <p className="text-sm">{errors.phone}</p>
            </div>
          )}
        </div>

        {/* Name Field (Sign Up Only) */}
        {isSignUp && (
          <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
            <label className="block text-sm font-medium text-foreground">
              Full Name
            </label>
            <div className="relative">
              <Input
                type="text"
                placeholder="Your Full Name"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                onFocus={() => setFieldFocused("name")}
                onBlur={() => setFieldFocused(null)}
                className={`pl-3 transition-all duration-200 ${
                  errors.name 
                    ? "border-red-500 focus:ring-red-500 bg-red-50/30" 
                    : fieldFocused === "name"
                    ? "border-primary focus:ring-primary"
                    : ""
                }`}
                disabled={isLoading}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
            </div>
            {errors.name && (
              <div 
                id="name-error"
                className="animate-in fade-in slide-in-from-top-1 duration-200 flex items-center gap-2 text-red-600"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <p className="text-sm">{errors.name}</p>
              </div>
            )}
          </div>
        )}

        {/* Success Message with Animation */}
        {showSuccess && (
          <div className="animate-in fade-in slide-in-from-top-2 duration-300 flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 animate-pulse" />
            <div className="flex-1">
              <p className="text-sm font-medium text-green-800">{successMessage}</p>
              <p className="text-xs text-green-700 mt-1">Redirecting you now...</p>
            </div>
          </div>
        )}

        {/* Loading Progress Indicator */}
        {isLoading && (
          <div className="animate-in fade-in duration-300 space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>
                {isSignUp ? "Creating your account..." : "Verifying credentials..."}
              </span>
            </div>
            {/* Loading progress bar */}
            <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full animate-pulse" style={{
                animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite"
              }} />
            </div>
          </div>
        )}

        {/* Submit Button with Enhanced States */}
        <Button
          type="submit"
          size="lg"
          className="w-full bg-primary hover:bg-primary/90 text-white font-semibold transition-all duration-200 transform hover:scale-105 active:scale-95"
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

        {!isSignUp && !showSuccess && (
          <div className="border-t border-border pt-4">
            <Button
              type="button"
              variant="ghost"
              className="min-h-11 w-full text-primary hover:text-primary/80"
              onClick={() => setShowOtpLogin((visible) => !visible)}
            >
              {showOtpLogin ? "Hide mobile OTP sign in" : "Use mobile OTP instead"}
            </Button>
            {showOtpLogin && <PhoneOtpLogin onSuccess={onAuthSuccess} />}
          </div>
        )}

        {/* Error Recovery Info */}
        {lastErrorType && !showSuccess && (
          <div className="animate-in fade-in duration-300 p-3 bg-blue-50 border border-blue-200 rounded-lg flex gap-3">
            <Info className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-blue-800">
              {lastErrorType === 'network_error' && (
                <>
                  <p className="font-medium mb-1">Network Connection Issue</p>
                  <p>Please check your internet connection and try again.</p>
                </>
              )}
              {lastErrorType === 'invalid_credentials' && (
                <>
                  <p className="font-medium mb-1">Verification Failed</p>
                  <p>The email or phone number you entered doesn't match our records. Please double-check and try again.</p>
                </>
              )}
              {lastErrorType === 'server_error' && (
                <>
                  <p className="font-medium mb-1">Server Error</p>
                  <p>Our servers are experiencing issues. Please try again in a few moments.</p>
                </>
              )}
              {lastErrorType === 'unknown' && (
                <>
                  <p className="font-medium mb-1">Unexpected Error</p>
                  <p>Something went wrong. Please try again or contact support if the issue persists.</p>
                </>
              )}
            </div>
          </div>
        )}



        {/* Forgot Password Link - Only show in login mode */}
        {!isSignUp && !isLoading && !showSuccess && (
          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => setShowForgotPasswordModal(true)}
              className="text-sm text-primary hover:underline transition-colors"
            >
              Forgot password?
            </button>
          </div>
        )}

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
              setErrors({
                email: "",
                phone: "",
                name: "",
                general: ""
              });
              setLastErrorType(null);
              setAttemptCount(0);
              setEmailValidation({
                status: 'idle',
                message: '',
                isValid: false,
              });
              setPhoneValidation({
                status: 'idle',
                message: '',
                isValid: false,
              });
            }}
            className="text-primary hover:text-primary/80 font-semibold transition-colors duration-200"
          >
            {isSignUp ? "Sign In Instead" : "Create New Account"}
          </Button>
        </div>
      </form>

      {/* Forgot Password Modal */}
      <ForgotPasswordModal
        isOpen={showForgotPasswordModal}
        onClose={() => setShowForgotPasswordModal(false)}
      />
    </Card>
  );
}

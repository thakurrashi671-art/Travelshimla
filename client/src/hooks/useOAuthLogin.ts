import { useState, useCallback } from 'react';
import {
  OAUTH_PROVIDERS,
  initiateOAuthLogin,
  handleOAuthCallback,
  getOAuthErrorMessage,
  isOAuthProviderConfigured,
} from '@/lib/oauth-config';

interface UseOAuthLoginOptions {
  onSuccess?: (provider: string, code: string) => void;
  onError?: (provider: string, error: string) => void;
}

/**
 * Custom hook for managing OAuth login flows
 */
export function useOAuthLogin(options: UseOAuthLoginOptions = {}) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [provider, setProvider] = useState<string | null>(null);

  const handleGoogleLogin = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setProvider('google');

    try {
      const googleProvider = OAUTH_PROVIDERS.google;
      
      if (!isOAuthProviderConfigured(googleProvider)) {
        throw new Error('Google OAuth is not configured. Please contact support.');
      }

      initiateOAuthLogin(googleProvider);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to initiate Google login';
      setError(errorMessage);
      options.onError?.('google', errorMessage);
      setIsLoading(false);
    }
  }, [options]);

  const handleGithubLogin = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setProvider('github');

    try {
      const githubProvider = OAUTH_PROVIDERS.github;
      
      if (!isOAuthProviderConfigured(githubProvider)) {
        throw new Error('GitHub OAuth is not configured. Please contact support.');
      }

      initiateOAuthLogin(githubProvider);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to initiate GitHub login';
      setError(errorMessage);
      options.onError?.('github', errorMessage);
      setIsLoading(false);
    }
  }, [options]);

  const handleCallback = useCallback(() => {
    const { code, state, error: callbackError } = handleOAuthCallback();

    if (callbackError) {
      const errorMessage = getOAuthErrorMessage(callbackError);
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }

    if (!code) {
      const errorMessage = 'No authorization code received';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }

    return { success: true, code, state };
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const reset = useCallback(() => {
    setIsLoading(false);
    setError(null);
    setProvider(null);
  }, []);

  return {
    isLoading,
    error,
    provider,
    handleGoogleLogin,
    handleGithubLogin,
    handleCallback,
    clearError,
    reset,
  };
}

/**
 * Hook for handling OAuth callback on redirect page
 */
export function useOAuthCallback() {
  const [callbackData, setCallbackData] = useState<{
    code: string | null;
    state: string | null;
    error: string | null;
  } | null>(null);
  const [isProcessing, setIsProcessing] = useState(true);

  const { handleCallback } = useOAuthLogin();

  // Process callback on mount
  React.useEffect(() => {
    try {
      const data = handleCallback();
      setCallbackData({
        code: data.code || null,
        state: data.state || null,
        error: data.error || null,
      });
    } finally {
      setIsProcessing(false);
    }
  }, [handleCallback]);

  return {
    callbackData,
    isProcessing,
  };
}

// Import React for useEffect
import React from 'react';

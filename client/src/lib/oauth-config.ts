/**
 * OAuth configuration for social login providers
 * Supports Google and GitHub authentication
 */

export interface OAuthProvider {
  name: string;
  id: string;
  clientId: string;
  authorizationUrl: string;
  scopes: string[];
  icon: string;
}

/**
 * OAuth provider configurations
 * Note: clientId should be set from environment variables in production
 */
export const OAUTH_PROVIDERS: Record<string, OAuthProvider> = {
  google: {
    name: 'Google',
    id: 'google',
    clientId: import.meta.env.VITE_GOOGLE_CLIENT_ID || '',
    authorizationUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
    scopes: ['openid', 'profile', 'email'],
    icon: 'chrome',
  },
  github: {
    name: 'GitHub',
    id: 'github',
    clientId: import.meta.env.VITE_GITHUB_CLIENT_ID || '',
    authorizationUrl: 'https://github.com/login/oauth/authorize',
    scopes: ['user:email'],
    icon: 'github',
  },
};

/**
 * Generate OAuth authorization URL
 */
export function generateOAuthUrl(
  provider: OAuthProvider,
  redirectUri: string,
  state?: string
): string {
  const params = new URLSearchParams({
    client_id: provider.clientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: provider.scopes.join(' '),
    ...(state && { state }),
  });

  return `${provider.authorizationUrl}?${params.toString()}`;
}

/**
 * Get OAuth redirect URI
 * Uses current window origin for dynamic redirect handling
 */
export function getOAuthRedirectUri(provider: string): string {
  if (typeof window === 'undefined') {
    return '';
  }

  const origin = window.location.origin;
  return `${origin}/api/oauth/callback/${provider}`;
}

/**
 * Generate OAuth state for CSRF protection
 */
export function generateOAuthState(): string {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * Store OAuth state in session storage
 */
export function storeOAuthState(state: string, provider: string): void {
  sessionStorage.setItem(`oauth_state_${provider}`, state);
}

/**
 * Retrieve and verify OAuth state
 */
export function verifyOAuthState(state: string, provider: string): boolean {
  const storedState = sessionStorage.getItem(`oauth_state_${provider}`);
  if (!storedState) {
    return false;
  }

  sessionStorage.removeItem(`oauth_state_${provider}`);
  return storedState === state;
}

/**
 * Initiate OAuth login flow
 */
export function initiateOAuthLogin(provider: OAuthProvider): void {
  try {
    const redirectUri = getOAuthRedirectUri(provider.id);
    const state = generateOAuthState();
    
    storeOAuthState(state, provider.id);
    
    const authUrl = generateOAuthUrl(provider, redirectUri, state);
    window.location.href = authUrl;
  } catch (error) {
    console.error(`Failed to initiate ${provider.name} OAuth login:`, error);
    throw error;
  }
}

/**
 * Handle OAuth callback
 * Extract authorization code and state from URL
 */
export function handleOAuthCallback(): {
  code: string | null;
  state: string | null;
  error: string | null;
} {
  const params = new URLSearchParams(window.location.search);
  
  return {
    code: params.get('code'),
    state: params.get('state'),
    error: params.get('error'),
  };
}

/**
 * Check if OAuth provider is configured
 */
export function isOAuthProviderConfigured(provider: OAuthProvider): boolean {
  return !!provider.clientId;
}

/**
 * Get configured OAuth providers
 */
export function getConfiguredOAuthProviders(): OAuthProvider[] {
  return Object.values(OAUTH_PROVIDERS).filter(isOAuthProviderConfigured);
}

/**
 * OAuth error messages
 */
export const OAUTH_ERROR_MESSAGES: Record<string, string> = {
  access_denied: 'You denied access to your account. Please try again.',
  invalid_scope: 'Invalid scope requested. Please contact support.',
  server_error: 'OAuth provider server error. Please try again later.',
  temporarily_unavailable: 'OAuth provider is temporarily unavailable. Please try again later.',
  invalid_request: 'Invalid OAuth request. Please try again.',
  unsupported_response_type: 'Unsupported response type. Please contact support.',
  invalid_client: 'Invalid client configuration. Please contact support.',
};

/**
 * Get user-friendly error message for OAuth error
 */
export function getOAuthErrorMessage(error: string): string {
  return OAUTH_ERROR_MESSAGES[error] || 'An error occurred during authentication. Please try again.';
}

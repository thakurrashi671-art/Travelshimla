import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  generateOAuthUrl,
  getOAuthRedirectUri,
  generateOAuthState,
  storeOAuthState,
  verifyOAuthState,
  handleOAuthCallback,
  isOAuthProviderConfigured,
  getConfiguredOAuthProviders,
  getOAuthErrorMessage,
  OAUTH_PROVIDERS,
  OAUTH_ERROR_MESSAGES,
} from './oauth-config';

describe('OAuth Configuration', () => {
  describe('generateOAuthUrl', () => {
    it('should generate a valid OAuth authorization URL', () => {
      const provider = OAUTH_PROVIDERS.google;
      const redirectUri = 'http://localhost:3000/callback';
      const state = 'test-state-123';

      const url = generateOAuthUrl(provider, redirectUri, state);

      expect(url).toContain(provider.authorizationUrl);
      expect(url).toContain(`client_id=${provider.clientId}`);
      expect(url).toContain(`redirect_uri=${encodeURIComponent(redirectUri)}`);
      expect(url).toContain('response_type=code');
      expect(url).toContain('scope=');
      expect(url).toContain(`state=${state}`);
    });

    it('should include all required scopes', () => {
      const provider = OAUTH_PROVIDERS.google;
      const redirectUri = 'http://localhost:3000/callback';

      const url = generateOAuthUrl(provider, redirectUri);

      provider.scopes.forEach(scope => {
        expect(url).toContain(encodeURIComponent(scope));
      });
    });

    it('should handle URL encoding properly', () => {
      const provider = OAUTH_PROVIDERS.github;
      const redirectUri = 'http://localhost:3000/api/oauth/callback?test=1';

      const url = generateOAuthUrl(provider, redirectUri);

      expect(url).toContain(encodeURIComponent(redirectUri));
    });

    it('should work without state parameter', () => {
      const provider = OAUTH_PROVIDERS.google;
      const redirectUri = 'http://localhost:3000/callback';

      const url = generateOAuthUrl(provider, redirectUri);

      expect(url).not.toContain('state=');
    });
  });

  describe('generateOAuthState', () => {
    it('should generate a non-empty state string', () => {
      const state = generateOAuthState();
      expect(state).toBeTruthy();
      expect(typeof state).toBe('string');
    });

    it('should generate different states on each call', () => {
      const state1 = generateOAuthState();
      const state2 = generateOAuthState();

      expect(state1).not.toBe(state2);
    });

    it('should generate a 64-character hex string', () => {
      const state = generateOAuthState();
      expect(state).toMatch(/^[0-9a-f]{64}$/);
    });
  });

  describe('State Storage and Verification', () => {
    beforeEach(() => {
      sessionStorage.clear();
    });

    it('should store OAuth state in session storage', () => {
      const state = 'test-state-123';
      storeOAuthState(state, 'google');

      const stored = sessionStorage.getItem('oauth_state_google');
      expect(stored).toBe(state);
    });

    it('should verify correct OAuth state', () => {
      const state = 'test-state-123';
      storeOAuthState(state, 'google');

      const isValid = verifyOAuthState(state, 'google');
      expect(isValid).toBe(true);
    });

    it('should reject incorrect OAuth state', () => {
      const state = 'test-state-123';
      storeOAuthState(state, 'google');

      const isValid = verifyOAuthState('wrong-state', 'google');
      expect(isValid).toBe(false);
    });

    it('should clear state after verification', () => {
      const state = 'test-state-123';
      storeOAuthState(state, 'google');

      verifyOAuthState(state, 'google');

      const stored = sessionStorage.getItem('oauth_state_google');
      expect(stored).toBeNull();
    });

    it('should reject verification if state not stored', () => {
      const isValid = verifyOAuthState('any-state', 'google');
      expect(isValid).toBe(false);
    });

    it('should handle different providers separately', () => {
      const googleState = 'google-state-123';
      const githubState = 'github-state-456';

      storeOAuthState(googleState, 'google');
      storeOAuthState(githubState, 'github');

      expect(verifyOAuthState(googleState, 'google')).toBe(true);
      expect(verifyOAuthState(githubState, 'github')).toBe(true);
    });
  });

  describe('OAuth Callback Handling', () => {
    it('should extract authorization code from URL', () => {
      const originalLocation = window.location;
      delete (window as any).location;
      window.location = {
        ...originalLocation,
        search: '?code=auth-code-123&state=state-123',
      } as any;

      const { code, state, error } = handleOAuthCallback();

      expect(code).toBe('auth-code-123');
      expect(state).toBe('state-123');
      expect(error).toBeNull();

      window.location = originalLocation;
    });

    it('should extract error from OAuth callback', () => {
      const originalLocation = window.location;
      delete (window as any).location;
      window.location = {
        ...originalLocation,
        search: '?error=access_denied',
      } as any;

      const { code, state, error } = handleOAuthCallback();

      expect(code).toBeNull();
      expect(state).toBeNull();
      expect(error).toBe('access_denied');

      window.location = originalLocation;
    });

    it('should handle empty callback', () => {
      const originalLocation = window.location;
      delete (window as any).location;
      window.location = {
        ...originalLocation,
        search: '',
      } as any;

      const { code, state, error } = handleOAuthCallback();

      expect(code).toBeNull();
      expect(state).toBeNull();
      expect(error).toBeNull();

      window.location = originalLocation;
    });
  });

  describe('Provider Configuration', () => {
    it('should have Google provider configured', () => {
      expect(OAUTH_PROVIDERS.google).toBeDefined();
      expect(OAUTH_PROVIDERS.google.name).toBe('Google');
      expect(OAUTH_PROVIDERS.google.id).toBe('google');
    });

    it('should have GitHub provider configured', () => {
      expect(OAUTH_PROVIDERS.github).toBeDefined();
      expect(OAUTH_PROVIDERS.github.name).toBe('GitHub');
      expect(OAUTH_PROVIDERS.github.id).toBe('github');
    });

    it('should have correct authorization URLs', () => {
      expect(OAUTH_PROVIDERS.google.authorizationUrl).toContain('google.com');
      expect(OAUTH_PROVIDERS.github.authorizationUrl).toContain('github.com');
    });

    it('should have required scopes', () => {
      expect(OAUTH_PROVIDERS.google.scopes.length).toBeGreaterThan(0);
      expect(OAUTH_PROVIDERS.github.scopes.length).toBeGreaterThan(0);
    });
  });

  describe('Provider Configuration Check', () => {
    it('should check if provider is configured', () => {
      const provider = { ...OAUTH_PROVIDERS.google, clientId: 'test-client-id' };
      expect(isOAuthProviderConfigured(provider)).toBe(true);
    });

    it('should return false for unconfigured provider', () => {
      const provider = { ...OAUTH_PROVIDERS.google, clientId: '' };
      expect(isOAuthProviderConfigured(provider)).toBe(false);
    });

    it('should get configured providers', () => {
      const configured = getConfiguredOAuthProviders();
      expect(Array.isArray(configured)).toBe(true);
    });
  });

  describe('Error Messages', () => {
    it('should have error messages for common OAuth errors', () => {
      expect(OAUTH_ERROR_MESSAGES.access_denied).toBeTruthy();
      expect(OAUTH_ERROR_MESSAGES.server_error).toBeTruthy();
      expect(OAUTH_ERROR_MESSAGES.invalid_request).toBeTruthy();
    });

    it('should get user-friendly error message', () => {
      const message = getOAuthErrorMessage('access_denied');
      expect(message).toBeTruthy();
      expect(message).toContain('denied');
    });

    it('should provide default message for unknown error', () => {
      const message = getOAuthErrorMessage('unknown_error_code');
      expect(message).toBeTruthy();
      expect(message).toContain('error');
    });

    it('should have error messages for all common OAuth error codes', () => {
      const commonErrors = [
        'access_denied',
        'invalid_scope',
        'server_error',
        'temporarily_unavailable',
        'invalid_request',
      ];

      commonErrors.forEach(error => {
        const message = getOAuthErrorMessage(error);
        expect(message).toBeTruthy();
        expect(message.length).toBeGreaterThan(0);
      });
    });
  });
});

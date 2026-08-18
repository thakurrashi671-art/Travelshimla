# Account Creation Validation Record

## Resolved failure mode

Account creation now normalizes email addresses and phone numbers before checking duplicates or persisting credentials. Generated email-user identifiers use a compact hashed format that remains within the `users.openId` schema limit, including for long valid email addresses. Passwordless session tokens now include the account holder's name so they pass session verification after signup.

The sign-up form also normalizes submitted values, refreshes authenticated homepage state after successful registration, and provides a specific recovery message when the email address or phone number is already registered instead of presenting a generic unexpected-error notice.

## Verification evidence

| Check | Result |
|---|---|
| Router-level `emailAuth.signup` test | Formatted phone input and mixed-case, whitespace-padded email normalize correctly; credential creation and secure session cookie issuance are asserted. |
| Long-email regression | Compact generated identifiers are asserted to fit the schema limit. |
| Live signup API smoke test | The public `emailAuth.signup` endpoint returned a successful account-creation response and issued an application session cookie. |
| Authenticated session reuse | A follow-up `auth.me` request using that new session cookie returned the newly created email-authenticated user record. |
| Full validation | 32 test files and 365 tests passed; TypeScript and the production build passed. |

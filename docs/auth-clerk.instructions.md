# Clerk Authentication Instructions

All authentication in this app must use Clerk.

## Required Rules
- Use Clerk as the only authentication provider.
- Do not add or use any alternate auth method (custom JWT, NextAuth, session-only auth, OAuth implementations outside Clerk, or basic auth).
- Keep sign-in and sign-up flows powered by Clerk components.

## Route Protection
- `/dashboard` is a protected route and must require an authenticated user.
- Unauthenticated users attempting to access `/dashboard` must be redirected to the Clerk sign-in flow.

## Homepage Redirect Behavior
- If an authenticated user visits `/`, redirect them to `/dashboard`.
- If an unauthenticated user visits `/`, show the public homepage experience.

## Modal Requirement
- Sign-in and sign-up interactions must launch as Clerk modals.
- Do not replace these modal actions with full-page auth forms unless explicitly requested.

## Implementation Notes
- Keep route protection aligned with middleware/proxy route matchers.
- Keep auth-state UI branching consistent with the project Clerk patterns.

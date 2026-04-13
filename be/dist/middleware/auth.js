// TODO: Replace with real Supabase JWT verification later
export function requireAuth(req, res, next) {
    // For now, skip auth during development
    // Later: verify Supabase JWT from cookie/Authorization header
    next();
}
//# sourceMappingURL=auth.js.map
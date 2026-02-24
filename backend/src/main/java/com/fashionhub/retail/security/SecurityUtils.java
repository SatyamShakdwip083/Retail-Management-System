package com.fashionhub.retail.security;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

/**
 * Utility to access current authenticated user from SecurityContext.
 */
public final class SecurityUtils {

    private SecurityUtils() {}

    public static UserPrincipal getCurrentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || !(auth.getPrincipal() instanceof UserPrincipal up)) {
            return null;
        }
        return up;
    }

    public static Long getCurrentUserId() {
        UserPrincipal u = getCurrentUser();
        return u != null ? u.getUserId() : null;
    }

    public static Role getCurrentRole() {
        UserPrincipal u = getCurrentUser();
        return u != null ? u.getRole() : null;
    }

    public static boolean isAuthenticated() {
        return getCurrentUser() != null;
    }
}

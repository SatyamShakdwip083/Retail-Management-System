package com.fashionhub.retail.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Date;

@Component
public class JwtTokenProvider {

    public static final String CLAIM_USER_ID = "uid";
    public static final String CLAIM_ROLE = "role";

    @Value("${app.jwt.secret:9a2f8c4e6b0d71f3e8b9c0d1a2f3e4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1}")
    private String jwtSecret;

    @Value("${app.jwt.expiration-ms:86400000}")
    private int jwtExpirationMs;

    private Key key() {
        return Keys.hmacShaKeyFor(jwtSecret.getBytes());
    }

    public String generateToken(Authentication authentication) {
        String username = authentication.getName();
        Long userId = null;
        String role = null;
        if (authentication.getPrincipal() instanceof UserPrincipal up) {
            userId = up.getUserId();
            role = up.getRole().name();
        }
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + jwtExpirationMs);

        var builder = Jwts.builder()
                .setSubject(username)
                .setIssuedAt(now)
                .setExpiration(expiryDate);
        if (userId != null) builder.claim(CLAIM_USER_ID, userId);
        if (role != null) builder.claim(CLAIM_ROLE, role);
        return builder.signWith(key(), SignatureAlgorithm.HS256).compact();
    }

    public String getUsernameFromJWT(String token) {
        return getClaims(token).getSubject();
    }

    public Long getUserIdFromJWT(String token) {
        Object uid = getClaims(token).get(CLAIM_USER_ID);
        if (uid instanceof Number n) return n.longValue();
        return null;
    }

    public String getRoleFromJWT(String token) {
        Object r = getClaims(token).get(CLAIM_ROLE);
        return r != null ? r.toString() : null;
    }

    private Claims getClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(key())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    public boolean validateToken(String authToken) {
        try {
            Jwts.parserBuilder().setSigningKey(key()).build().parseClaimsJws(authToken);
            return true;
        } catch (JwtException | IllegalArgumentException e) {
            // Log error
        }
        return false;
    }
}

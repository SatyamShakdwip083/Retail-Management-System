package com.fashionhub.retail.security;

import lombok.Getter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.Stream;

/**
 * Custom UserDetails holding userId, role, and optional store IDs for store-scoped access.
 */
@Getter
public class UserPrincipal implements UserDetails {

    private final Long userId;
    private final String email;
    private final String password;
    private final Role role;
    private final List<Long> assignedStoreIds;

    public UserPrincipal(Long userId, String email, String password, Role role, List<Long> assignedStoreIds) {
        this.userId = userId;
        this.email = email;
        this.password = password != null ? password : "";
        this.role = role != null ? role : Role.CUSTOMER;
        this.assignedStoreIds = assignedStoreIds != null ? assignedStoreIds : List.of();
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return Stream.of(role.authority())
                .map(SimpleGrantedAuthority::new)
                .collect(Collectors.toList());
    }

    @Override
    public String getPassword() { return password; }

    @Override
    public String getUsername() { return email; }

    @Override
    public boolean isAccountNonExpired() { return true; }

    @Override
    public boolean isAccountNonLocked() { return true; }

    @Override
    public boolean isCredentialsNonExpired() { return true; }

    @Override
    public boolean isEnabled() { return true; }

    public boolean hasRole(Role r) { return this.role == r; }
}

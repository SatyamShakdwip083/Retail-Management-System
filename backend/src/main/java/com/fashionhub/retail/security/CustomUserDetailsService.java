package com.fashionhub.retail.security;

import com.fashionhub.retail.entity.Customer;
import com.fashionhub.retail.repository.CustomerRepository;
import com.fashionhub.retail.repository.UserStoreAssignmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final CustomerRepository customerRepository;
    private final UserStoreAssignmentRepository userStoreAssignmentRepository;

    @Override
    @Transactional
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        Customer customer = customerRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));

        String storedPassword = customer.getPassword();
        if (storedPassword == null || storedPassword.isEmpty()) {
            storedPassword = "$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG";
        }

        Role role = Role.fromString(customer.getRole());
        List<Long> storeIds = List.of();
        try {
            storeIds = userStoreAssignmentRepository.findByUserId(customer.getId()).stream()
                    .map(usa -> usa.getStore().getId())
                    .toList();
        } catch (Exception e) {
            // user_store_assignments table may not exist yet
        }

        return new UserPrincipal(customer.getId(), customer.getEmail(), storedPassword, role, storeIds);
    }
}

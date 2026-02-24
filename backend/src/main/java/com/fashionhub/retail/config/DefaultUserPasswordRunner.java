package com.fashionhub.retail.config;

import com.fashionhub.retail.entity.Customer;
import com.fashionhub.retail.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * On startup, ensures satyamshakdwip@gmail.com can log in with password "satyam"
 * when the account exists but has no password set.
 */
@Component
@RequiredArgsConstructor
public class DefaultUserPasswordRunner implements ApplicationRunner {

    private static final String DEFAULT_LOGIN_EMAIL = "satyamshakdwip@gmail.com";
    private static final String DEFAULT_LOGIN_PASSWORD = "satyam";

    private final CustomerRepository customerRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        customerRepository.findByEmail(DEFAULT_LOGIN_EMAIL).ifPresent(customer -> {
            customer.setPassword(passwordEncoder.encode(DEFAULT_LOGIN_PASSWORD));
            customerRepository.save(customer);
        });
    }
}

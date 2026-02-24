package com.fashionhub.retail.controller;

import com.fashionhub.retail.dto.auth.JwtResponse;
import com.fashionhub.retail.dto.auth.LoginRequest;
import com.fashionhub.retail.dto.auth.MessageResponse;
import com.fashionhub.retail.dto.auth.SignupRequest;
import com.fashionhub.retail.entity.Customer;
import com.fashionhub.retail.repository.CustomerRepository;
import com.fashionhub.retail.security.JwtTokenProvider;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import java.util.HashMap;
import java.util.Map;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final CustomerRepository customerRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    @PostMapping("/login")
    public ResponseEntity<JwtResponse> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginRequest.getEmail(),
                        loginRequest.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtTokenProvider.generateToken(authentication);

        Customer customer = customerRepository.findByEmail(loginRequest.getEmail()).orElseThrow();

        ResponseEntity<JwtResponse> response = ResponseEntity.ok(new JwtResponse(
                jwt,
                "Bearer",
                customer.getId(),
                customer.getEmail(),
                customer.getFirstName(),
                customer.getLastName(),
                customer.getRole()));

        System.out.println("User authenticated successfully: " + customer.getEmail());
        return response;
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@Valid @RequestBody SignupRequest signUpRequest) {
        if (customerRepository.existsByEmail(signUpRequest.getEmail())) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Email is already in use!"));
        }

        // Create new user's account
        System.out.println("Registering user: " + signUpRequest.getEmail());
        String encodedPassword = passwordEncoder.encode(signUpRequest.getPassword());
        System.out.println("Encoded password length: " + encodedPassword.length());

        Customer customer = Customer.builder()
                .firstName(signUpRequest.getFirstName())
                .lastName(signUpRequest.getLastName())
                .email(signUpRequest.getEmail())
                .email(signUpRequest.getEmail())
                .password(encodedPassword)
                .role(signUpRequest.getRole() != null ? signUpRequest.getRole() : "CUSTOMER")
                .phone(signUpRequest.getPhone())
                .build();

        System.out.println("Customer object created. Password field: "
                + (customer.getPassword() != null ? customer.getPassword().substring(0, 5) + "..." : "NULL"));

        customerRepository.save(customer);
        System.out.println("Customer saved to DB.");

        return ResponseEntity.ok(new MessageResponse("User registered successfully!"));
    }

    @GetMapping("/test/user/{email}")
    public ResponseEntity<?> getUserDetails(@PathVariable String email) {
        return customerRepository.findByEmail(email)
                .map(c -> {
                    Map<String, Object> details = new HashMap<>();
                    details.put("email", c.getEmail());
                    details.put("passwordLength", c.getPassword() != null ? c.getPassword().length() : 0);
                    details.put("passwordStart",
                            c.getPassword() != null && c.getPassword().length() > 5 ? c.getPassword().substring(0, 5)
                                    : "too_short");
                    details.put("role", c.getRole());
                    return ResponseEntity.ok(details);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/test/user/{email}/delete")
    public ResponseEntity<?> deleteUser(@PathVariable String email) {
        return customerRepository.findByEmail(email)
                .map(c -> {
                    customerRepository.delete(c);
                    return ResponseEntity.ok(new MessageResponse("User deleted"));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}

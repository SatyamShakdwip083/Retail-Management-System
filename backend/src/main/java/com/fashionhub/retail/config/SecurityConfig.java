package com.fashionhub.retail.config;

import com.fashionhub.retail.security.CustomUserDetailsService;
import com.fashionhub.retail.security.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import java.util.List;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final CustomUserDetailsService userDetailsService;
    private final JwtAuthenticationFilter jwtAuthFilter;
    private final RateLimitFilter rateLimitFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .cors(cors -> cors.configurationSource(request -> {
                    var corsConfiguration = new org.springframework.web.cors.CorsConfiguration();
                    corsConfiguration.setAllowedOriginPatterns(List.of(
                            "http://localhost:5173",
                            "http://127.0.0.1:5173",
                            "https://*.ngrok-free.dev",
                            "https://*.ngrok.io",
                            "https://*.ngrok-free.app"
                    ));
                    corsConfiguration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));
                    corsConfiguration.setAllowedHeaders(List.of("*"));
                    corsConfiguration.setAllowCredentials(true);
                    return corsConfiguration;
                }))
                .csrf(AbstractHttpConfigurer::disable)
                .authorizeHttpRequests(auth -> auth
                        // Swagger / OpenAPI
                        .requestMatchers("/v3/api-docs/**", "/swagger-ui/**", "/swagger-ui.html").permitAll()
                        // Public
                        .requestMatchers("/api/auth/**").permitAll()
                        .requestMatchers(HttpMethod.POST, "/api/track/visit", "/api/track/joined").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/products/**").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/stores/**").permitAll()
                        // Admin only
                        .requestMatchers("/api/admin/**").hasRole("IT_ADMIN")
                        // Product write: IT_ADMIN only
                        .requestMatchers(HttpMethod.POST, "/api/products").hasRole("IT_ADMIN")
                        .requestMatchers(HttpMethod.PUT, "/api/products/**").hasRole("IT_ADMIN")
                        .requestMatchers(HttpMethod.DELETE, "/api/products/**").hasRole("IT_ADMIN")
                        // Inventory: GET = STORE_MANAGER, SALES_TEAM, WAREHOUSE_TEAM, IT_ADMIN; PUT = STORE_MANAGER, WAREHOUSE_TEAM, IT_ADMIN
                        .requestMatchers(HttpMethod.GET, "/api/inventory/**").hasAnyRole("STORE_MANAGER", "SALES_TEAM", "WAREHOUSE_TEAM", "IT_ADMIN")
                        .requestMatchers(HttpMethod.PUT, "/api/inventory/**").hasAnyRole("STORE_MANAGER", "WAREHOUSE_TEAM", "IT_ADMIN")
                        // Shipping: GET = CUSTOMER (own order), staff; PATCH = WAREHOUSE_TEAM, IT_ADMIN
                        .requestMatchers(HttpMethod.GET, "/api/shipping/**").hasAnyRole("CUSTOMER", "STORE_MANAGER", "SALES_TEAM", "WAREHOUSE_TEAM", "IT_ADMIN")
                        .requestMatchers(HttpMethod.PATCH, "/api/shipping/**").hasAnyRole("WAREHOUSE_TEAM", "IT_ADMIN")
                        // Orders: GET = CUSTOMER(own), STORE_MANAGER, SALES_TEAM, WAREHOUSE_TEAM, IT_ADMIN; POST create = CUSTOMER, SALES_TEAM, IT_ADMIN; PATCH status & POST cancel = STORE_MANAGER, SALES_TEAM, WAREHOUSE_TEAM, IT_ADMIN (+ CUSTOMER cancel own in controller)
                        .requestMatchers(HttpMethod.GET, "/api/orders", "/api/orders/**").hasAnyRole("CUSTOMER", "STORE_MANAGER", "SALES_TEAM", "WAREHOUSE_TEAM", "IT_ADMIN")
                        .requestMatchers(HttpMethod.POST, "/api/orders").hasAnyRole("CUSTOMER", "SALES_TEAM", "IT_ADMIN")
                        .requestMatchers(HttpMethod.PATCH, "/api/orders/**").hasAnyRole("STORE_MANAGER", "SALES_TEAM", "WAREHOUSE_TEAM", "IT_ADMIN")
                        .requestMatchers(HttpMethod.POST, "/api/orders/*/cancel").hasAnyRole("CUSTOMER", "STORE_MANAGER", "SALES_TEAM", "WAREHOUSE_TEAM", "IT_ADMIN")
                        // Analytics: STORE_MANAGER, IT_ADMIN, TOP_MANAGEMENT
                        .requestMatchers("/api/analytics/**").hasAnyRole("STORE_MANAGER", "IT_ADMIN", "TOP_MANAGEMENT")
                        // Track stats
                        .requestMatchers("/api/track/stats").hasAnyRole("STORE_MANAGER", "IT_ADMIN", "TOP_MANAGEMENT")
                        // Customers: list = STORE_MANAGER, SALES_TEAM, IT_ADMIN; create = SALES_TEAM, IT_ADMIN; GET by id / PUT / DELETE per spec
                        .requestMatchers(HttpMethod.GET, "/api/customers").hasAnyRole("STORE_MANAGER", "SALES_TEAM", "IT_ADMIN")
                        .requestMatchers(HttpMethod.POST, "/api/customers").hasAnyRole("SALES_TEAM", "IT_ADMIN")
                        .requestMatchers(HttpMethod.GET, "/api/customers/**").hasAnyRole("STORE_MANAGER", "SALES_TEAM", "IT_ADMIN", "CUSTOMER")
                        .requestMatchers(HttpMethod.PUT, "/api/customers/**").hasAnyRole("IT_ADMIN", "CUSTOMER")
                        .requestMatchers(HttpMethod.DELETE, "/api/customers/**").hasRole("IT_ADMIN")
                        .anyRequest().authenticated())
                .sessionManagement(session -> session
                        .sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authenticationProvider(authenticationProvider())
                .addFilterBefore(rateLimitFilter, UsernamePasswordAuthenticationFilter.class)
                .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider authProvider = new DaoAuthenticationProvider();
        authProvider.setUserDetailsService(userDetailsService);
        authProvider.setPasswordEncoder(passwordEncoder());
        return authProvider;
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}

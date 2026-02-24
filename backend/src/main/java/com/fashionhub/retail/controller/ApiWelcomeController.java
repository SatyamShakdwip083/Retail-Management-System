package com.fashionhub.retail.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class ApiWelcomeController {

    @GetMapping
    public ResponseEntity<Map<String, String>> welcome() {
        return ResponseEntity.ok(Map.of(
            "message", "FashionHub Retail API",
            "status", "running",
            "endpoints", "GET /api/products, /api/orders, /api/customers, /api/stores, /api/inventory, /api/shipping, /api/analytics/order-summary"
        ));
    }
}

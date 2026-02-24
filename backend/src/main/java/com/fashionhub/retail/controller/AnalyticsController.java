package com.fashionhub.retail.controller;

import com.fashionhub.retail.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
@CrossOrigin
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/sales-trends")
    public ResponseEntity<List<Map<String, Object>>> getSalesTrends(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) Instant startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) Instant endDate) {
        return ResponseEntity.ok(analyticsService.getSalesTrends(startDate, endDate));
    }

    @GetMapping("/product-performance")
    public ResponseEntity<List<Map<String, Object>>> getProductPerformance(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) Instant startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) Instant endDate) {
        return ResponseEntity.ok(analyticsService.getProductPerformance(startDate, endDate));
    }

    @GetMapping("/order-summary")
    public ResponseEntity<Map<String, Object>> getOrderSummary() {
        return ResponseEntity.ok(analyticsService.getOrderSummary());
    }
}

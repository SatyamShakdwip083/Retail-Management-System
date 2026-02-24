package com.fashionhub.retail.service;

import com.fashionhub.retail.entity.Order.OrderStatus;
import com.fashionhub.retail.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AnalyticsService {

    private final OrderRepository orderRepository;

    @Transactional(readOnly = true)
    public List<Map<String, Object>> getSalesTrends(Instant startDate, Instant endDate) {
        var orders = orderRepository.findByOrderDateBetween(startDate, endDate,
                org.springframework.data.domain.Pageable.unpaged()).getContent();
        Map<String, Map<String, Object>> byDay = new LinkedHashMap<>();
        Instant current = startDate;
        while (!current.isAfter(endDate)) {
            String key = current.toString().substring(0, 10);
            byDay.put(key, new HashMap<>(Map.of(
                    "date", key,
                    "orderCount", 0,
                    "totalAmount", 0.0
            )));
            current = current.plus(1, ChronoUnit.DAYS);
        }
        for (var order : orders) {
            if (order.getOrderDate() == null || order.getStatus() == OrderStatus.CANCELLED) continue;
            String key = order.getOrderDate().toString().substring(0, 10);
            byDay.computeIfPresent(key, (k, v) -> {
                v.put("orderCount", (Integer) v.get("orderCount") + 1);
                v.put("totalAmount", ((Number) v.get("totalAmount")).doubleValue()
                        + order.getTotalAmount().doubleValue());
                return v;
            });
        }
        return new ArrayList<>(byDay.values());
    }

    @Transactional(readOnly = true)
    public List<Map<String, Object>> getProductPerformance(Instant startDate, Instant endDate) {
        List<com.fashionhub.retail.entity.Order> orders;
        if (startDate != null && endDate != null) {
            orders = orderRepository.findByOrderDateBetweenWithItems(startDate, endDate);
        } else {
            orders = orderRepository.findAll();
        }
        Map<Long, Map<String, Object>> byProduct = new HashMap<>();
        for (var order : orders) {
            if (order.getStatus() == OrderStatus.CANCELLED) continue;
            if (startDate != null && order.getOrderDate() != null && order.getOrderDate().isBefore(startDate)) continue;
            if (endDate != null && order.getOrderDate() != null && order.getOrderDate().isAfter(endDate)) continue;
            for (var item : order.getOrderItems()) {
                Long pid = item.getProduct().getId();
                byProduct.computeIfAbsent(pid, k -> new HashMap<>(Map.of(
                        "productId", pid,
                        "productName", item.getProduct().getName(),
                        "productSku", item.getProduct().getSku(),
                        "quantitySold", 0,
                        "revenue", 0.0
                )));
                Map<String, Object> m = byProduct.get(pid);
                m.put("quantitySold", (Integer) m.get("quantitySold") + item.getQuantity());
                m.put("revenue", ((Number) m.get("revenue")).doubleValue() + item.getLineTotal().doubleValue());
            }
        }
        return byProduct.values().stream()
                .sorted((a, b) -> Double.compare(((Number) b.get("revenue")).doubleValue(), ((Number) a.get("revenue")).doubleValue()))
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getOrderSummary() {
        long total = orderRepository.count();
        long pending = orderRepository.findByStatus(OrderStatus.PENDING, org.springframework.data.domain.Pageable.unpaged()).getTotalElements();
        long confirmed = orderRepository.findByStatus(OrderStatus.CONFIRMED, org.springframework.data.domain.Pageable.unpaged()).getTotalElements();
        long processing = orderRepository.findByStatus(OrderStatus.PROCESSING, org.springframework.data.domain.Pageable.unpaged()).getTotalElements();
        long shipped = orderRepository.findByStatus(OrderStatus.SHIPPED, org.springframework.data.domain.Pageable.unpaged()).getTotalElements();
        long delivered = orderRepository.findByStatus(OrderStatus.DELIVERED, org.springframework.data.domain.Pageable.unpaged()).getTotalElements();
        long cancelled = orderRepository.findByStatus(OrderStatus.CANCELLED, org.springframework.data.domain.Pageable.unpaged()).getTotalElements();
        return Map.of(
                "totalOrders", total,
                "pending", pending,
                "confirmed", confirmed,
                "processing", processing,
                "shipped", shipped,
                "delivered", delivered,
                "cancelled", cancelled
        );
    }
}

package com.fashionhub.retail.controller;

import com.fashionhub.retail.dto.CreateOrderRequest;
import com.fashionhub.retail.dto.OrderDto;
import com.fashionhub.retail.entity.Order.OrderStatus;
import com.fashionhub.retail.exception.ResourceNotFoundException;
import com.fashionhub.retail.security.Role;
import com.fashionhub.retail.security.SecurityUtils;
import com.fashionhub.retail.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@CrossOrigin
public class OrderController {

    private final OrderService orderService;

    @GetMapping
    public ResponseEntity<Page<OrderDto>> findAll(
            @PageableDefault(size = 20) Pageable pageable,
            @RequestParam(required = false) Long customerId,
            @RequestParam(required = false) OrderStatus status) {
        var principal = SecurityUtils.getCurrentUser();
        if (principal != null && principal.getRole() == Role.CUSTOMER) {
            // CUSTOMER can only see own orders
            return ResponseEntity.ok(orderService.findByCustomerId(principal.getUserId(), pageable));
        }
        if (customerId != null) {
            return ResponseEntity.ok(orderService.findByCustomerId(customerId, pageable));
        }
        if (status != null) {
            return ResponseEntity.ok(orderService.findByStatus(status, pageable));
        }
        return ResponseEntity.ok(orderService.findAll(pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<OrderDto> findById(@PathVariable Long id) {
        var principal = SecurityUtils.getCurrentUser();
        OrderDto dto = orderService.findById(id);
        if (principal != null && principal.getRole() == Role.CUSTOMER) {
            if (!dto.getCustomerId().equals(principal.getUserId())) {
                throw new ResourceNotFoundException("Order", id);
            }
        }
        return ResponseEntity.ok(dto);
    }

    @GetMapping("/number/{orderNumber}")
    public ResponseEntity<OrderDto> findByOrderNumber(@PathVariable String orderNumber) {
        OrderDto dto = orderService.findByOrderNumber(orderNumber);
        var principal = SecurityUtils.getCurrentUser();
        if (principal != null && principal.getRole() == Role.CUSTOMER) {
            if (!dto.getCustomerId().equals(principal.getUserId())) {
                throw new ResourceNotFoundException("Order not found: " + orderNumber);
            }
        }
        return ResponseEntity.ok(dto);
    }

    @PostMapping
    public ResponseEntity<OrderDto> createOrder(@Valid @RequestBody CreateOrderRequest request) {
        var principal = SecurityUtils.getCurrentUser();
        if (principal != null && principal.getRole() == Role.CUSTOMER) {
            // CUSTOMER can only create orders for themselves
            request.setCustomerId(principal.getUserId());
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(orderService.createOrder(request));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<OrderDto> updateStatus(@PathVariable Long id, @RequestParam OrderStatus status) {
        var principal = SecurityUtils.getCurrentUser();
        OrderDto existing = orderService.findById(id);
        if (principal != null && principal.getRole() == Role.CUSTOMER) {
            throw new ResourceNotFoundException("Order", id); // CUSTOMER cannot update status
        }
        return ResponseEntity.ok(orderService.updateStatus(id, status));
    }

    @PostMapping("/{id}/cancel")
    public ResponseEntity<OrderDto> cancelOrder(@PathVariable Long id) {
        var principal = SecurityUtils.getCurrentUser();
        OrderDto existing = orderService.findById(id);
        if (principal != null && principal.getRole() == Role.CUSTOMER
                && !existing.getCustomerId().equals(principal.getUserId())) {
            throw new ResourceNotFoundException("Order", id);
        }
        return ResponseEntity.ok(orderService.cancelOrder(id));
    }
}

package com.fashionhub.retail.controller;

import com.fashionhub.retail.dto.ShippingDto;
import com.fashionhub.retail.entity.Shipping.ShippingStatus;
import com.fashionhub.retail.exception.ResourceNotFoundException;
import com.fashionhub.retail.repository.OrderRepository;
import com.fashionhub.retail.security.Role;
import com.fashionhub.retail.security.SecurityUtils;
import com.fashionhub.retail.service.ShippingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/shipping")
@RequiredArgsConstructor
@CrossOrigin
public class ShippingController {

    private final ShippingService shippingService;
    private final OrderRepository orderRepository;

    private void ensureCustomerCanAccessOrder(Long orderId) {
        var principal = SecurityUtils.getCurrentUser();
        if (principal != null && principal.getRole() == Role.CUSTOMER) {
            Long customerId = orderRepository.findById(orderId)
                    .map(o -> o.getCustomer().getId())
                    .orElseThrow(() -> new ResourceNotFoundException("Order", orderId));
            if (!customerId.equals(principal.getUserId())) {
                throw new ResourceNotFoundException("Shipping", orderId);
            }
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<ShippingDto> findById(@PathVariable Long id) {
        ShippingDto dto = shippingService.findById(id);
        if (dto.getOrderId() != null) ensureCustomerCanAccessOrder(dto.getOrderId());
        return ResponseEntity.ok(dto);
    }

    @GetMapping("/order/{orderId}")
    public ResponseEntity<ShippingDto> findByOrderId(@PathVariable Long orderId) {
        ensureCustomerCanAccessOrder(orderId);
        return ResponseEntity.ok(shippingService.findByOrderId(orderId));
    }

    @GetMapping("/tracking/{trackingNumber}")
    public ResponseEntity<ShippingDto> findByTrackingNumber(@PathVariable String trackingNumber) {
        ShippingDto dto = shippingService.findByTrackingNumber(trackingNumber);
        if (dto.getOrderId() != null) ensureCustomerCanAccessOrder(dto.getOrderId());
        return ResponseEntity.ok(dto);
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<ShippingDto>> findByStatus(@PathVariable ShippingStatus status) {
        var principal = SecurityUtils.getCurrentUser();
        if (principal != null && principal.getRole() == Role.CUSTOMER) {
            throw new ResourceNotFoundException("Access denied: customers cannot list shipping by status");
        }
        return ResponseEntity.ok(shippingService.findByStatus(status));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ShippingDto> updateStatus(@PathVariable Long id, @RequestParam ShippingStatus status) {
        return ResponseEntity.ok(shippingService.updateStatus(id, status));
    }

    @PatchMapping("/{id}/tracking")
    public ResponseEntity<ShippingDto> updateTracking(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(shippingService.updateTracking(
                id,
                body.get("carrier"),
                body.get("trackingNumber")));
    }
}

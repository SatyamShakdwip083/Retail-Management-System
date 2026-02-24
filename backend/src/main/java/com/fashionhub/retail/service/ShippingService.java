package com.fashionhub.retail.service;

import com.fashionhub.retail.dto.ShippingDto;
import com.fashionhub.retail.entity.Order;
import com.fashionhub.retail.entity.Shipping;
import com.fashionhub.retail.exception.ResourceNotFoundException;
import com.fashionhub.retail.repository.OrderRepository;
import com.fashionhub.retail.repository.ShippingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ShippingService {

    private final ShippingRepository shippingRepository;
    private final OrderRepository orderRepository;

    @Transactional(readOnly = true)
    public ShippingDto findById(Long id) {
        return toDto(shippingRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Shipping", id)));
    }

    @Transactional(readOnly = true)
    public ShippingDto findByOrderId(Long orderId) {
        return shippingRepository.findByOrderId(orderId)
            .map(this::toDto)
            .orElseThrow(() -> new ResourceNotFoundException("Shipping not found for order: " + orderId));
    }

    @Transactional(readOnly = true)
    public ShippingDto findByTrackingNumber(String trackingNumber) {
        return shippingRepository.findByTrackingNumber(trackingNumber)
            .map(this::toDto)
            .orElseThrow(() -> new ResourceNotFoundException("Shipping not found for tracking: " + trackingNumber));
    }

    @Transactional(readOnly = true)
    public List<ShippingDto> findByStatus(Shipping.ShippingStatus status) {
        return shippingRepository.findByStatus(status).stream()
            .map(this::toDto)
            .collect(Collectors.toList());
    }

    /**
     * Create shipping record when order is placed.
     */
    @Transactional
    public ShippingDto createShippingForOrder(Long orderId, LocalDate estimatedDelivery, String carrier) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new ResourceNotFoundException("Order", orderId));
        if (shippingRepository.findByOrderId(orderId).isPresent()) {
            throw new IllegalArgumentException("Shipping already exists for order " + orderId);
        }
        String trackingNumber = "FH" + System.currentTimeMillis();
        Shipping shipping = Shipping.builder()
            .order(order)
            .carrier(carrier != null ? carrier : "Standard Delivery")
            .trackingNumber(trackingNumber)
            .status(Shipping.ShippingStatus.PENDING)
            .estimatedDeliveryDate(estimatedDelivery)
            .build();
        shipping = shippingRepository.save(shipping);
        return toDto(shipping);
    }

    /**
     * Update shipping status (e.g. PICKED_UP, IN_TRANSIT, OUT_FOR_DELIVERY, DELIVERED).
     */
    @Transactional
    public ShippingDto updateStatus(Long id, Shipping.ShippingStatus status) {
        Shipping shipping = shippingRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Shipping", id));
        shipping.setStatus(status);
        if (status == Shipping.ShippingStatus.IN_TRANSIT && shipping.getShippedAt() == null) {
            shipping.setShippedAt(Instant.now());
        }
        if (status == Shipping.ShippingStatus.DELIVERED) {
            shipping.setActualDeliveryDate(Instant.now());
            orderRepository.findById(shipping.getOrder().getId()).ifPresent(o -> {
                o.setStatus(Order.OrderStatus.DELIVERED);
                orderRepository.save(o);
            });
        }
        return toDto(shippingRepository.save(shipping));
    }

    @Transactional
    public ShippingDto updateStatusByOrderId(Long orderId, Shipping.ShippingStatus status) {
        Shipping shipping = shippingRepository.findByOrderId(orderId)
            .orElseThrow(() -> new ResourceNotFoundException("Shipping for order", orderId));
        return updateStatus(shipping.getId(), status);
    }

    @Transactional
    public ShippingDto markDeliveredByOrderId(Long orderId) {
        return updateStatusByOrderId(orderId, Shipping.ShippingStatus.DELIVERED);
    }

    @Transactional
    public ShippingDto updateTracking(Long id, String carrier, String trackingNumber) {
        Shipping shipping = shippingRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Shipping", id));
        if (carrier != null) shipping.setCarrier(carrier);
        if (trackingNumber != null) shipping.setTrackingNumber(trackingNumber);
        return toDto(shippingRepository.save(shipping));
    }

    private ShippingDto toDto(Shipping s) {
        return ShippingDto.builder()
            .id(s.getId())
            .orderId(s.getOrder().getId())
            .orderNumber(s.getOrder().getOrderNumber())
            .carrier(s.getCarrier())
            .trackingNumber(s.getTrackingNumber())
            .status(s.getStatus())
            .estimatedDeliveryDate(s.getEstimatedDeliveryDate())
            .actualDeliveryDate(s.getActualDeliveryDate())
            .shippedAt(s.getShippedAt())
            .notes(s.getNotes())
            .build();
    }
}

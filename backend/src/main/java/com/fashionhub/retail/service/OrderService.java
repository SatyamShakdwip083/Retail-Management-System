package com.fashionhub.retail.service;

import com.fashionhub.retail.dto.*;
import com.fashionhub.retail.entity.*;
import com.fashionhub.retail.exception.InsufficientInventoryException;
import com.fashionhub.retail.exception.ResourceNotFoundException;
import com.fashionhub.retail.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final CustomerService customerService;
    private final ProductService productService;
    private final InventoryService inventoryService;
    private final ShippingService shippingService;

    /** GST 18% (India) */
    private static final BigDecimal GST_RATE = new BigDecimal("0.18");
    /** Flat delivery charge in INR; free over 5000 */
    private static final BigDecimal FLAT_SHIPPING_INR = new BigDecimal("99.00");
    private static final BigDecimal FREE_SHIPPING_THRESHOLD = new BigDecimal("5000.00");

    /**
     * Process new order: validate inventory, create order, decrease inventory, create shipping record.
     */
    @Transactional
    public OrderDto createOrder(CreateOrderRequest request) {
        Customer customer = customerService.getEntityById(request.getCustomerId());

        List<OrderItem> items = new ArrayList<>();
        BigDecimal subtotal = BigDecimal.ZERO;

        for (CreateOrderRequest.OrderItemRequest itemReq : request.getItems()) {
            Product product = productService.getEntityById(itemReq.getProductId());
            long available = inventoryService.getAvailableQuantityByProduct(product.getId());
            if (available < itemReq.getQuantity()) {
                throw new InsufficientInventoryException(
                    product.getId(), itemReq.getQuantity(), available);
            }
            BigDecimal unitPrice = product.getUnitPrice();
            BigDecimal lineTotal = unitPrice.multiply(BigDecimal.valueOf(itemReq.getQuantity()));
            subtotal = subtotal.add(lineTotal);
            OrderItem item = OrderItem.builder()
                .product(product)
                .quantity(itemReq.getQuantity())
                .unitPrice(unitPrice)
                .lineTotal(lineTotal)
                .build();
            items.add(item);
        }

        BigDecimal gstAmount = subtotal.multiply(GST_RATE).setScale(2, java.math.RoundingMode.HALF_UP);
        BigDecimal shippingCost = subtotal.compareTo(FREE_SHIPPING_THRESHOLD) >= 0
            ? BigDecimal.ZERO
            : FLAT_SHIPPING_INR;
        BigDecimal totalAmount = subtotal.add(gstAmount).add(shippingCost);

        String orderNumber = "FH-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();

        Order order = Order.builder()
            .orderNumber(orderNumber)
            .customer(customer)
            .status(Order.OrderStatus.CONFIRMED)
            .subtotal(subtotal)
            .taxAmount(gstAmount)
            .shippingCost(shippingCost)
            .totalAmount(totalAmount)
            .shippingAddressLine1(request.getShippingAddressLine1())
            .shippingAddressLine2(request.getShippingAddressLine2())
            .shippingCity(request.getShippingCity())
            .shippingState(request.getShippingState())
            .shippingZip(request.getShippingZip())
            .shippingCountry(request.getShippingCountry())
            .notes(request.getNotes())
            .build();

        for (OrderItem item : items) {
            item.setOrder(order);
            order.getOrderItems().add(item);
        }

        order = orderRepository.save(order);

        // Business logic: decrease inventory when order is confirmed
        for (OrderItem item : order.getOrderItems()) {
            inventoryService.decreaseInventory(item.getProduct().getId(), item.getQuantity());
        }

        // Create shipping record
        shippingService.createShippingForOrder(order.getId(),
            LocalDate.now().plusDays(5),
            "Standard Delivery");

        return findById(order.getId());
    }

    @Transactional(readOnly = true)
    public Page<OrderDto> findAll(Pageable pageable) {
        return orderRepository.findAll(pageable).map(this::toDto);
    }

    @Transactional(readOnly = true)
    public Page<OrderDto> findByCustomerId(Long customerId, Pageable pageable) {
        return orderRepository.findByCustomerId(customerId, pageable).map(this::toDto);
    }

    @Transactional(readOnly = true)
    public Page<OrderDto> findByStatus(Order.OrderStatus status, Pageable pageable) {
        return orderRepository.findByStatus(status, pageable).map(this::toDto);
    }

    @Transactional(readOnly = true)
    public OrderDto findById(Long id) {
        Order order = orderRepository.findByIdWithItems(id)
            .orElseThrow(() -> new ResourceNotFoundException("Order", id));
        return toDto(order);
    }

    @Transactional(readOnly = true)
    public OrderDto findByOrderNumber(String orderNumber) {
        Order order = orderRepository.findByOrderNumber(orderNumber)
            .orElseThrow(() -> new ResourceNotFoundException("Order not found: " + orderNumber));
        return toDto(orderRepository.findByIdWithItems(order.getId()).orElse(order));
    }

    /**
     * Update order status (e.g. PENDING -> CONFIRMED -> PROCESSING -> SHIPPED -> DELIVERED).
     */
    @Transactional
    public OrderDto updateStatus(Long id, Order.OrderStatus newStatus) {
        Order order = orderRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Order", id));
        order.setStatus(newStatus);
        order = orderRepository.save(order);

        if (newStatus == Order.OrderStatus.SHIPPED) {
            shippingService.updateStatusByOrderId(id, Shipping.ShippingStatus.IN_TRANSIT);
        } else if (newStatus == Order.OrderStatus.DELIVERED) {
            shippingService.markDeliveredByOrderId(id);
        }

        return findById(id);
    }

    /**
     * Cancel order: restore inventory (business logic).
     */
    @Transactional
    public OrderDto cancelOrder(Long id) {
        Order order = orderRepository.findByIdWithItems(id)
            .orElseThrow(() -> new ResourceNotFoundException("Order", id));
        if (order.getStatus() == Order.OrderStatus.CANCELLED) {
            throw new IllegalArgumentException("Order is already cancelled");
        }
        if (order.getStatus() == Order.OrderStatus.SHIPPED || order.getStatus() == Order.OrderStatus.DELIVERED) {
            throw new IllegalArgumentException("Cannot cancel shipped or delivered order");
        }

        // Restore inventory
        for (OrderItem item : order.getOrderItems()) {
            inventoryService.restoreInventory(item.getProduct().getId(), item.getQuantity());
        }

        order.setStatus(Order.OrderStatus.CANCELLED);
        orderRepository.save(order);
        return findById(id);
    }

    private OrderDto toDto(Order o) {
        List<OrderItemDto> itemDtos = o.getOrderItems().stream()
            .map(oi -> OrderItemDto.builder()
                .id(oi.getId())
                .productId(oi.getProduct().getId())
                .productName(oi.getProduct().getName())
                .productSku(oi.getProduct().getSku())
                .quantity(oi.getQuantity())
                .unitPrice(oi.getUnitPrice())
                .lineTotal(oi.getLineTotal())
                .build())
            .collect(Collectors.toList());

        String customerName = o.getCustomer().getFirstName() + " " + o.getCustomer().getLastName();

        return OrderDto.builder()
            .id(o.getId())
            .orderNumber(o.getOrderNumber())
            .customerId(o.getCustomer().getId())
            .customerName(customerName)
            .orderDate(o.getOrderDate())
            .status(o.getStatus())
            .subtotal(o.getSubtotal())
            .taxAmount(o.getTaxAmount())
            .shippingCost(o.getShippingCost())
            .totalAmount(o.getTotalAmount())
            .shippingAddressLine1(o.getShippingAddressLine1())
            .shippingAddressLine2(o.getShippingAddressLine2())
            .shippingCity(o.getShippingCity())
            .shippingState(o.getShippingState())
            .shippingZip(o.getShippingZip())
            .shippingCountry(o.getShippingCountry())
            .notes(o.getNotes())
            .orderItems(itemDtos)
            .build();
    }
}

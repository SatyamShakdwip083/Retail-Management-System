package com.fashionhub.retail.dto;

import com.fashionhub.retail.entity.Shipping.ShippingStatus;
import jakarta.validation.constraints.Size;
import lombok.*;

import java.time.Instant;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ShippingDto {

    private Long id;
    private Long orderId;
    private String orderNumber;
    @Size(max = 80)
    private String carrier;
    @Size(max = 100)
    private String trackingNumber;
    private ShippingStatus status;
    private LocalDate estimatedDeliveryDate;
    private Instant actualDeliveryDate;
    private Instant shippedAt;
    private String notes;
}

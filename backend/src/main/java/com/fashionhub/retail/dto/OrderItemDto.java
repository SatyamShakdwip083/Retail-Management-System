package com.fashionhub.retail.dto;

import jakarta.validation.constraints.*;
import lombok.*;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderItemDto {

    private Long id;
    @NotNull
    private Long productId;
    private String productName;
    private String productSku;
    @NotNull
    @Min(1)
    private Integer quantity;
    @NotNull
    @DecimalMin(value = "0", inclusive = true)
    private BigDecimal unitPrice;
    private BigDecimal lineTotal;
}

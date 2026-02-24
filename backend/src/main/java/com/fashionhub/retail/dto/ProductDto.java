package com.fashionhub.retail.dto;

import jakarta.validation.constraints.*;
import lombok.*;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductDto {

    private Long id;
    @NotBlank(message = "SKU is required")
    @Size(max = 50)
    private String sku;
    @NotBlank(message = "Name is required")
    @Size(max = 200)
    private String name;
    private String description;
    @NotBlank(message = "Category is required")
    @Size(max = 80)
    private String category;
    @NotNull
    @DecimalMin(value = "0", inclusive = true)
    private BigDecimal unitPrice;
    @DecimalMin(value = "0", inclusive = true)
    private BigDecimal costPrice;
    @Size(max = 20)
    private String size;
    @Size(max = 50)
    private String color;
    @Size(max = 80)
    private String brand;
    @Size(max = 500)
    private String imageUrl;
    private Boolean isActive;
}

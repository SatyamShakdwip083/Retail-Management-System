package com.fashionhub.retail.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InventoryDto {

    private Long id;
    private Long productId;
    private String productName;
    private String productSku;
    private Long storeId;
    private String storeName;
    private Integer quantity;
    private Integer reservedQuantity;
    private Integer availableQuantity;
}

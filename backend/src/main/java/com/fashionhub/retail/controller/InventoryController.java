package com.fashionhub.retail.controller;

import com.fashionhub.retail.dto.InventoryDto;
import com.fashionhub.retail.service.InventoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/inventory")
@RequiredArgsConstructor
@CrossOrigin
public class InventoryController {

    private final InventoryService inventoryService;

    @GetMapping("/product/{productId}")
    public ResponseEntity<List<InventoryDto>> findByProductId(@PathVariable Long productId) {
        return ResponseEntity.ok(inventoryService.findByProductId(productId));
    }

    @GetMapping("/product/{productId}/available")
    public ResponseEntity<Long> getAvailableQuantity(@PathVariable Long productId) {
        return ResponseEntity.ok(inventoryService.getAvailableQuantityByProduct(productId));
    }

    @GetMapping("/store/{storeId}")
    public ResponseEntity<List<InventoryDto>> findByStoreId(@PathVariable Long storeId) {
        return ResponseEntity.ok(inventoryService.findByStoreId(storeId));
    }

    @GetMapping("/product/{productId}/store/{storeId}")
    public ResponseEntity<InventoryDto> findByProductAndStore(
            @PathVariable Long productId,
            @PathVariable Long storeId) {
        return ResponseEntity.ok(inventoryService.findByProductAndStore(productId, storeId));
    }

    @PutMapping("/product/{productId}/store/{storeId}")
    public ResponseEntity<InventoryDto> updateQuantity(
            @PathVariable Long productId,
            @PathVariable Long storeId,
            @RequestBody Map<String, Integer> body) {
        Integer quantity = body.get("quantity");
        if (quantity == null) {
            return ResponseEntity.badRequest().build();
        }
        return ResponseEntity.ok(inventoryService.updateQuantity(productId, storeId, quantity));
    }
}

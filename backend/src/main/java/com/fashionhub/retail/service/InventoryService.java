package com.fashionhub.retail.service;

import com.fashionhub.retail.dto.InventoryDto;
import com.fashionhub.retail.entity.Inventory;
import com.fashionhub.retail.entity.Product;
import com.fashionhub.retail.entity.Store;
import com.fashionhub.retail.exception.ResourceNotFoundException;
import com.fashionhub.retail.repository.InventoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class InventoryService {

    private final InventoryRepository inventoryRepository;
    private final ProductService productService;
    private final StoreService storeService;

    /**
     * Real-time total available quantity across all stores for a product.
     */
    @Transactional(readOnly = true)
    public Long getAvailableQuantityByProduct(Long productId) {
        Long sum = inventoryRepository.sumAvailableQuantityByProductId(productId);
        return sum != null ? sum : 0L;
    }

    @Transactional(readOnly = true)
    public List<InventoryDto> findByProductId(Long productId) {
        productService.getEntityById(productId);
        return inventoryRepository.findByProductId(productId).stream()
            .map(this::toDto)
            .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<InventoryDto> findByStoreId(Long storeId) {
        storeService.getEntityById(storeId);
        return inventoryRepository.findByStoreId(storeId).stream()
            .map(this::toDto)
            .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public InventoryDto findByProductAndStore(Long productId, Long storeId) {
        Inventory inv = inventoryRepository.findByProductIdAndStoreId(productId, storeId)
            .orElseThrow(() -> new ResourceNotFoundException(
                "Inventory not found for product " + productId + " and store " + storeId));
        return toDto(inv);
    }

    /**
     * Update stock level for a product at a store (warehouse team).
     */
    @Transactional
    public InventoryDto updateQuantity(Long productId, Long storeId, int quantity) {
        if (quantity < 0) {
            throw new IllegalArgumentException("Quantity cannot be negative");
        }
        Product product = productService.getEntityById(productId);
        Store store = storeService.getEntityById(storeId);
        Inventory inv = inventoryRepository.findByProductIdAndStoreId(productId, storeId)
            .orElse(Inventory.builder()
                .product(product)
                .store(store)
                .quantity(0)
                .reservedQuantity(0)
                .build());
        inv.setQuantity(quantity);
        return toDto(inventoryRepository.save(inv));
    }

    /**
     * Decrease inventory when order is confirmed (business logic).
     */
    @Transactional
    public void decreaseInventory(Long productId, int quantity) {
        List<Inventory> inventories = inventoryRepository.findByProductId(productId);
        int remaining = quantity;
        for (Inventory inv : inventories) {
            int available = inv.getAvailableQuantity();
            if (available <= 0) continue;
            int deduct = Math.min(remaining, available);
            inv.setQuantity(inv.getQuantity() - deduct);
            remaining -= deduct;
            if (remaining <= 0) break;
        }
        if (remaining > 0) {
            throw new com.fashionhub.retail.exception.InsufficientInventoryException(
                productId, quantity, quantity - remaining);
        }
        inventories.forEach(inventoryRepository::save);
    }

    /**
     * Restore inventory when order is cancelled.
     */
    @Transactional
    public void restoreInventory(Long productId, int quantity) {
        List<Inventory> inventories = inventoryRepository.findByProductId(productId);
        if (inventories.isEmpty()) return;
        // Restore to first store for simplicity
        Inventory first = inventories.get(0);
        first.setQuantity(first.getQuantity() + quantity);
        inventoryRepository.save(first);
    }

    /**
     * Increase reserved quantity when order is pending (optional: for advanced reservation).
     */
    @Transactional
    public void reserveQuantity(Long productId, Long storeId, int quantity) {
        Inventory inv = inventoryRepository.findByProductIdAndStoreId(productId, storeId)
            .orElseThrow(() -> new ResourceNotFoundException("Inventory", 0L));
        int available = inv.getAvailableQuantity();
        if (available < quantity) {
            throw new com.fashionhub.retail.exception.InsufficientInventoryException(
                productId, quantity, available);
        }
        inv.setReservedQuantity(inv.getReservedQuantity() + quantity);
        inventoryRepository.save(inv);
    }

    @Transactional
    public void releaseReservation(Long productId, Long storeId, int quantity) {
        Inventory inv = inventoryRepository.findByProductIdAndStoreId(productId, storeId)
            .orElseThrow(() -> new ResourceNotFoundException("Inventory", 0L));
        inv.setReservedQuantity(Math.max(0, inv.getReservedQuantity() - quantity));
        inventoryRepository.save(inv);
    }

    private InventoryDto toDto(Inventory e) {
        return InventoryDto.builder()
            .id(e.getId())
            .productId(e.getProduct().getId())
            .productName(e.getProduct().getName())
            .productSku(e.getProduct().getSku())
            .storeId(e.getStore().getId())
            .storeName(e.getStore().getName())
            .quantity(e.getQuantity())
            .reservedQuantity(e.getReservedQuantity())
            .availableQuantity(e.getAvailableQuantity())
            .build();
    }
}

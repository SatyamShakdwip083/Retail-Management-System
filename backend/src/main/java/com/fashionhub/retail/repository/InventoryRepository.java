package com.fashionhub.retail.repository;

import com.fashionhub.retail.entity.Inventory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InventoryRepository extends JpaRepository<Inventory, Long> {

    Optional<Inventory> findByProductIdAndStoreId(Long productId, Long storeId);

    List<Inventory> findByProductId(Long productId);

    List<Inventory> findByStoreId(Long storeId);

    @Query("SELECT COALESCE(SUM(i.quantity - i.reservedQuantity), 0) FROM Inventory i WHERE i.product.id = :productId")
    Long sumAvailableQuantityByProductId(Long productId);
}

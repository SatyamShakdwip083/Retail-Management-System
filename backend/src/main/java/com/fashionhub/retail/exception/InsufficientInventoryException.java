package com.fashionhub.retail.exception;

public class InsufficientInventoryException extends RuntimeException {

    public InsufficientInventoryException(String message) {
        super(message);
    }

    public InsufficientInventoryException(Long productId, int requested, long available) {
        super(String.format("Insufficient inventory for product %d: requested %d, available %d", productId, requested, available));
    }
}

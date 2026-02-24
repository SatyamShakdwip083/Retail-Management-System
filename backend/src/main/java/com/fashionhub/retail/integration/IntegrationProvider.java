package com.fashionhub.retail.integration;

/**
 * Pluggable integration interface for payment, shipping, notifications, etc.
 * Implement and register as @Component to add new integrations.
 */
public interface IntegrationProvider {

    String getName();

    default boolean isEnabled() {
        return true;
    }
}

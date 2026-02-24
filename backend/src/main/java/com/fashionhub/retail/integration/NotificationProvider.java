package com.fashionhub.retail.integration;

/**
 * Pluggable notification provider (email, SMS, push).
 * Implement and register to send order confirmations, shipping updates, etc.
 */
public interface NotificationProvider extends IntegrationProvider {

    void send(String to, String subject, String body);
}

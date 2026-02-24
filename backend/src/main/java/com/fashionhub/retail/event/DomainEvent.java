package com.fashionhub.retail.event;

import lombok.Getter;
import org.springframework.context.ApplicationEvent;

import java.time.Instant;

/**
 * Base domain event for extensible event-driven architecture.
 */
@Getter
public abstract class DomainEvent extends ApplicationEvent {

    private final Instant occurredAt;

    protected DomainEvent(Object source) {
        super(source);
        this.occurredAt = Instant.now();
    }

    public abstract String getType();
}

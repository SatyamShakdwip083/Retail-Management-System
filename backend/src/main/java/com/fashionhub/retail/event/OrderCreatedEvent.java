package com.fashionhub.retail.event;

import com.fashionhub.retail.entity.Order;
import lombok.Getter;

@Getter
public class OrderCreatedEvent extends DomainEvent {

    private final Order order;

    public OrderCreatedEvent(Object source, Order order) {
        super(source);
        this.order = order;
    }

    @Override
    public String getType() {
        return "ORDER_CREATED";
    }
}

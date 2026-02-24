package com.fashionhub.retail.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;

@Entity
@Table(name = "link_visits")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LinkVisit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "visited_at", nullable = false)
    private Instant visitedAt;

    @Column(length = 100)
    private String source;

    @Column(length = 200)
    private String ref;

    @Column(name = "visitor_key", nullable = false, length = 100)
    private String visitorKey;

    @Column(name = "user_id")
    private Long userId;
}

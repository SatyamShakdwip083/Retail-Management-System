package com.fashionhub.retail.service;

import com.fashionhub.retail.entity.LinkVisit;
import com.fashionhub.retail.repository.LinkVisitRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class LinkVisitService {

    private final LinkVisitRepository repository;

    @Transactional
    public void recordVisit(String visitorKey, String source, String ref) {
        LinkVisit visit = LinkVisit.builder()
                .visitedAt(Instant.now())
                .source(source != null ? source : "share_link")
                .ref(ref)
                .visitorKey(visitorKey)
                .userId(null)
                .build();
        repository.save(visit);
    }

    @Transactional
    public void recordJoined(String visitorKey, Long userId) {
        LinkVisit visit = LinkVisit.builder()
                .visitedAt(Instant.now())
                .source("share_link")
                .ref(null)
                .visitorKey(visitorKey)
                .userId(userId)
                .build();
        repository.save(visit);
    }

    public Map<String, Long> getStats() {
        Map<String, Long> stats = new HashMap<>();
        stats.put("totalClicks", repository.count());
        stats.put("uniqueVisitors", repository.countUniqueVisitors());
        stats.put("totalJoined", repository.countJoined());
        return stats;
    }
}

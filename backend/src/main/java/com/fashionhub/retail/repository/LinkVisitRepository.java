package com.fashionhub.retail.repository;

import com.fashionhub.retail.entity.LinkVisit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface LinkVisitRepository extends JpaRepository<LinkVisit, Long> {

    List<LinkVisit> findByVisitorKeyOrderByVisitedAtDesc(String visitorKey, org.springframework.data.domain.Pageable pageable);

    @Query("SELECT COUNT(DISTINCT v.visitorKey) FROM LinkVisit v")
    long countUniqueVisitors();

    @Query("SELECT COUNT(DISTINCT v.userId) FROM LinkVisit v WHERE v.userId IS NOT NULL")
    long countJoined();
}

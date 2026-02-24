package com.fashionhub.retail.repository;

import com.fashionhub.retail.entity.UserStoreAssignment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UserStoreAssignmentRepository extends JpaRepository<UserStoreAssignment, Long> {

    List<UserStoreAssignment> findByUserId(Long userId);
}

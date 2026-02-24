package com.fashionhub.retail.repository;

import com.fashionhub.retail.entity.Customer;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, Long> {

    Optional<Customer> findByEmail(String email);

    boolean existsByEmail(String email);

    Page<Customer> findByLastNameContainingIgnoreCaseOrFirstNameContainingIgnoreCase(String last, String first, Pageable pageable);
}

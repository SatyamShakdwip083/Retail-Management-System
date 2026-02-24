package com.fashionhub.retail.controller;

import com.fashionhub.retail.dto.CustomerDto;
import com.fashionhub.retail.exception.ResourceNotFoundException;
import com.fashionhub.retail.security.Role;
import com.fashionhub.retail.security.SecurityUtils;
import com.fashionhub.retail.service.CustomerService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/customers")
@RequiredArgsConstructor
@CrossOrigin
public class CustomerController {

    private final CustomerService customerService;

    @GetMapping
    public ResponseEntity<Page<CustomerDto>> findAll(@PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(customerService.findAll(pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<CustomerDto> findById(@PathVariable Long id) {
        var principal = SecurityUtils.getCurrentUser();
        if (principal != null && principal.getRole() == Role.CUSTOMER && !id.equals(principal.getUserId())) {
            throw new ResourceNotFoundException("Customer", id);
        }
        return ResponseEntity.ok(customerService.findById(id));
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<CustomerDto> findByEmail(@PathVariable String email) {
        return ResponseEntity.ok(customerService.findByEmail(email));
    }

    @PostMapping
    public ResponseEntity<CustomerDto> create(@Valid @RequestBody CustomerDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(customerService.create(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CustomerDto> update(@PathVariable Long id, @Valid @RequestBody CustomerDto dto) {
        var principal = SecurityUtils.getCurrentUser();
        if (principal != null && principal.getRole() == Role.CUSTOMER && !id.equals(principal.getUserId())) {
            throw new ResourceNotFoundException("Customer", id);
        }
        return ResponseEntity.ok(customerService.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        customerService.delete(id);
        return ResponseEntity.noContent().build();
    }
}

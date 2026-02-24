package com.fashionhub.retail.service;

import com.fashionhub.retail.dto.CustomerDto;
import com.fashionhub.retail.entity.Customer;
import com.fashionhub.retail.exception.ResourceNotFoundException;
import com.fashionhub.retail.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CustomerService {

    private final CustomerRepository customerRepository;
    private final PasswordEncoder passwordEncoder;

    /** Default password for admin-created customers (no password collected in Add customer form). */
    private static final String DEFAULT_CUSTOMER_PASSWORD = "changeme";

    @Transactional(readOnly = true)
    public Page<CustomerDto> findAll(Pageable pageable) {
        return customerRepository.findAll(pageable).map(this::toDto);
    }

    @Transactional(readOnly = true)
    public CustomerDto findById(Long id) {
        return toDto(customerRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Customer", id)));
    }

    @Transactional(readOnly = true)
    public CustomerDto findByEmail(String email) {
        return customerRepository.findByEmail(email)
            .map(this::toDto)
            .orElseThrow(() -> new ResourceNotFoundException("Customer not found with email: " + email));
    }

    @Transactional
    public CustomerDto create(CustomerDto dto) {
        if (customerRepository.existsByEmail(dto.getEmail())) {
            throw new IllegalArgumentException("Customer with email " + dto.getEmail() + " already exists");
        }
        Customer entity = toEntity(dto);
        entity.setId(null);
        entity.setPassword(passwordEncoder.encode(DEFAULT_CUSTOMER_PASSWORD));
        entity.setRole("CUSTOMER");
        return toDto(customerRepository.save(entity));
    }

    @Transactional
    public CustomerDto update(Long id, CustomerDto dto) {
        Customer existing = customerRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Customer", id));
        existing.setFirstName(dto.getFirstName());
        existing.setLastName(dto.getLastName());
        existing.setPhone(dto.getPhone());
        existing.setAddressLine1(dto.getAddressLine1());
        existing.setAddressLine2(dto.getAddressLine2());
        existing.setCity(dto.getCity());
        existing.setState(dto.getState());
        existing.setZip(dto.getZip());
        existing.setCountry(dto.getCountry() != null ? dto.getCountry() : "USA");
        existing.setCommunicationPreferences(dto.getCommunicationPreferences());
        return toDto(customerRepository.save(existing));
    }

    @Transactional
    public void delete(Long id) {
        if (!customerRepository.existsById(id)) {
            throw new ResourceNotFoundException("Customer", id);
        }
        customerRepository.deleteById(id);
    }

    Customer getEntityById(Long id) {
        return customerRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Customer", id));
    }

    private CustomerDto toDto(Customer e) {
        return CustomerDto.builder()
            .id(e.getId())
            .email(e.getEmail())
            .firstName(e.getFirstName())
            .lastName(e.getLastName())
            .phone(e.getPhone())
            .addressLine1(e.getAddressLine1())
            .addressLine2(e.getAddressLine2())
            .city(e.getCity())
            .state(e.getState())
            .zip(e.getZip())
            .country(e.getCountry())
            .communicationPreferences(e.getCommunicationPreferences())
            .build();
    }

    private Customer toEntity(CustomerDto dto) {
        return Customer.builder()
            .email(dto.getEmail())
            .firstName(dto.getFirstName())
            .lastName(dto.getLastName())
            .phone(dto.getPhone())
            .addressLine1(dto.getAddressLine1())
            .addressLine2(dto.getAddressLine2())
            .city(dto.getCity())
            .state(dto.getState())
            .zip(dto.getZip())
            .country(dto.getCountry() != null ? dto.getCountry() : "USA")
            .communicationPreferences(dto.getCommunicationPreferences())
            .build();
    }
}

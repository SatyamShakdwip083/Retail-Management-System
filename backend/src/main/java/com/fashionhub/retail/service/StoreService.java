package com.fashionhub.retail.service;

import com.fashionhub.retail.dto.StoreDto;
import com.fashionhub.retail.entity.Store;
import com.fashionhub.retail.exception.ResourceNotFoundException;
import com.fashionhub.retail.repository.StoreRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class StoreService {

    private final StoreRepository storeRepository;

    @Transactional(readOnly = true)
    public List<StoreDto> findAll() {
        return storeRepository.findAll().stream().map(this::toDto).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<StoreDto> findActiveStores() {
        return storeRepository.findByIsActiveTrue().stream().map(this::toDto).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public StoreDto findById(Long id) {
        return toDto(storeRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Store", id)));
    }

    @Transactional
    public StoreDto create(StoreDto dto) {
        Store entity = toEntity(dto);
        entity.setId(null);
        return toDto(storeRepository.save(entity));
    }

    @Transactional
    public StoreDto update(Long id, StoreDto dto) {
        Store existing = storeRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Store", id));
        existing.setName(dto.getName());
        existing.setAddress(dto.getAddress());
        existing.setCity(dto.getCity());
        existing.setState(dto.getState());
        existing.setZip(dto.getZip());
        existing.setCountry(dto.getCountry() != null ? dto.getCountry() : "USA");
        existing.setPhone(dto.getPhone());
        if (dto.getIsActive() != null) existing.setIsActive(dto.getIsActive());
        return toDto(storeRepository.save(existing));
    }

    Store getEntityById(Long id) {
        return storeRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Store", id));
    }

    private StoreDto toDto(Store e) {
        return StoreDto.builder()
            .id(e.getId())
            .name(e.getName())
            .address(e.getAddress())
            .city(e.getCity())
            .state(e.getState())
            .zip(e.getZip())
            .country(e.getCountry())
            .phone(e.getPhone())
            .isActive(e.getIsActive())
            .build();
    }

    private Store toEntity(StoreDto dto) {
        return Store.builder()
            .name(dto.getName())
            .address(dto.getAddress())
            .city(dto.getCity())
            .state(dto.getState())
            .zip(dto.getZip())
            .country(dto.getCountry() != null ? dto.getCountry() : "USA")
            .phone(dto.getPhone())
            .isActive(dto.getIsActive() != null ? dto.getIsActive() : true)
            .build();
    }
}

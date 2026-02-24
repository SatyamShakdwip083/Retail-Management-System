package com.fashionhub.retail.service;

import com.fashionhub.retail.dto.ProductDto;
import com.fashionhub.retail.entity.Product;
import com.fashionhub.retail.exception.ResourceNotFoundException;
import com.fashionhub.retail.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;

    @Transactional(readOnly = true)
    public Page<ProductDto> findAll(Pageable pageable) {
        return productRepository.findByIsActiveTrue(pageable).map(this::toDto);
    }

    @Transactional(readOnly = true)
    public Page<ProductDto> findByCategory(String category, Pageable pageable) {
        return productRepository.findByCategory(category, pageable).map(this::toDto);
    }

    @Transactional(readOnly = true)
    public Page<ProductDto> searchByName(String name, Pageable pageable) {
        return productRepository.findByNameContainingIgnoreCase(name, pageable).map(this::toDto);
    }

    @Transactional(readOnly = true)
    public ProductDto findById(Long id) {
        return toDto(productRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Product", id)));
    }

    @Transactional(readOnly = true)
    public ProductDto findBySku(String sku) {
        return productRepository.findBySku(sku)
            .map(this::toDto)
            .orElseThrow(() -> new ResourceNotFoundException("Product not found with SKU: " + sku));
    }

    @Transactional
    public ProductDto create(ProductDto dto) {
        if (productRepository.findBySku(dto.getSku()).isPresent()) {
            throw new IllegalArgumentException("Product with SKU " + dto.getSku() + " already exists");
        }
        Product entity = toEntity(dto);
        entity.setId(null);
        return toDto(productRepository.save(entity));
    }

    @Transactional
    public ProductDto update(Long id, ProductDto dto) {
        Product existing = productRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Product", id));
        existing.setName(dto.getName());
        existing.setDescription(dto.getDescription());
        existing.setCategory(dto.getCategory());
        existing.setUnitPrice(dto.getUnitPrice());
        existing.setCostPrice(dto.getCostPrice());
        existing.setSize(dto.getSize());
        existing.setColor(dto.getColor());
        existing.setBrand(dto.getBrand());
        existing.setImageUrl(dto.getImageUrl());
        if (dto.getIsActive() != null) existing.setIsActive(dto.getIsActive());
        return toDto(productRepository.save(existing));
    }

    @Transactional
    public void delete(Long id) {
        if (!productRepository.existsById(id)) {
            throw new ResourceNotFoundException("Product", id);
        }
        productRepository.deleteById(id);
    }

    Product getEntityById(Long id) {
        return productRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Product", id));
    }

    private ProductDto toDto(Product e) {
        return ProductDto.builder()
            .id(e.getId())
            .sku(e.getSku())
            .name(e.getName())
            .description(e.getDescription())
            .category(e.getCategory())
            .unitPrice(e.getUnitPrice())
            .costPrice(e.getCostPrice())
            .size(e.getSize())
            .color(e.getColor())
            .brand(e.getBrand())
            .imageUrl(e.getImageUrl())
            .isActive(e.getIsActive())
            .build();
    }

    private Product toEntity(ProductDto dto) {
        return Product.builder()
            .sku(dto.getSku())
            .name(dto.getName())
            .description(dto.getDescription())
            .category(dto.getCategory())
            .unitPrice(dto.getUnitPrice())
            .costPrice(dto.getCostPrice())
            .size(dto.getSize())
            .color(dto.getColor())
            .brand(dto.getBrand())
            .imageUrl(dto.getImageUrl())
            .isActive(dto.getIsActive() != null ? dto.getIsActive() : true)
            .build();
    }
}

package com.fashionhub.retail.service;

import com.fashionhub.retail.entity.Product;
import com.fashionhub.retail.exception.ResourceNotFoundException;
import com.fashionhub.retail.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.ClassPathResource;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.io.InputStream;
import java.util.Optional;

/**
 * Serves product images via the API so the frontend avoids CORS/referrer issues.
 * Supports: (1) Local paths under /images/ (e.g. /images/products/43.png) loaded from classpath static,
 * (2) External URLs fetched via HTTP.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class ProductImageService {

    private static final String LOCAL_IMAGES_PREFIX = "/images/";
    private static final String CLASSPATH_STATIC_PREFIX = "static";

    private final ProductRepository productRepository;
    private final RestTemplate restTemplate;

    /**
     * Returns image bytes and content type for a product, or empty if no image URL or fetch failed.
     */
    public Optional<ImageResult> getImage(Long productId) {
        Product product = productRepository.findById(productId)
            .orElseThrow(() -> new ResourceNotFoundException("Product", productId));
        String imageUrl = product.getImageUrl();
        if (imageUrl == null || imageUrl.isBlank()) {
            return Optional.empty();
        }
        // Local path: load from classpath static (e.g. /images/products/43.png -> static/images/products/43.png)
        if (imageUrl.startsWith(LOCAL_IMAGES_PREFIX)) {
            String resourcePath = CLASSPATH_STATIC_PREFIX + imageUrl;
            try {
                ClassPathResource resource = new ClassPathResource(resourcePath);
                if (resource.exists()) {
                    try (InputStream in = resource.getInputStream()) {
                        byte[] bytes = in.readAllBytes();
                        if (bytes.length > 0) {
                            MediaType contentType = imageUrl.endsWith(".png") ? MediaType.IMAGE_PNG
                                : imageUrl.endsWith(".jpg") || imageUrl.endsWith(".jpeg") ? MediaType.IMAGE_JPEG
                                : MediaType.IMAGE_PNG;
                            return Optional.of(new ImageResult(bytes, contentType));
                        }
                    }
                }
            } catch (Exception e) {
                log.warn("Failed to load local product image for id {} from {}: {}", productId, imageUrl, e.getMessage());
            }
            return Optional.empty();
        }
        // External URL: fetch via HTTP
        try {
            HttpHeaders headers = new HttpHeaders();
            headers.set("User-Agent", "FashionHub-Retail/1.0");
            HttpEntity<Void> entity = new HttpEntity<>(headers);
            ResponseEntity<byte[]> resp = restTemplate.exchange(
                imageUrl,
                HttpMethod.GET,
                entity,
                byte[].class
            );
            if (resp.getStatusCode().is2xxSuccessful() && resp.getBody() != null && resp.getBody().length > 0) {
                MediaType contentType = resp.getHeaders().getContentType();
                if (contentType == null) {
                    contentType = MediaType.IMAGE_PNG;
                }
                return Optional.of(new ImageResult(resp.getBody(), contentType));
            }
        } catch (Exception e) {
            log.warn("Failed to fetch product image for id {} from {}: {}", productId, imageUrl, e.getMessage());
        }
        return Optional.empty();
    }

    public record ImageResult(byte[] bytes, MediaType contentType) {}
}

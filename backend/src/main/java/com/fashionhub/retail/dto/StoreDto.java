package com.fashionhub.retail.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StoreDto {

    private Long id;
    @NotBlank(message = "Store name is required")
    @Size(max = 100)
    private String name;
    @NotBlank
    @Size(max = 255)
    private String address;
    @NotBlank
    @Size(max = 80)
    private String city;
    @Size(max = 50)
    private String state;
    @Size(max = 20)
    private String zip;
    @Size(max = 50)
    private String country;
    @Size(max = 30)
    private String phone;
    private Boolean isActive;
}

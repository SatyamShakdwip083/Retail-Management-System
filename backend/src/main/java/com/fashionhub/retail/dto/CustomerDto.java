package com.fashionhub.retail.dto;

import jakarta.validation.constraints.*;
import lombok.*;

import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CustomerDto {

    private Long id;
    @NotBlank(message = "Email is required")
    @Email
    @Size(max = 150)
    private String email;
    @NotBlank(message = "First name is required")
    @Size(max = 80)
    private String firstName;
    @NotBlank(message = "Last name is required")
    @Size(max = 80)
    private String lastName;
    @Size(max = 30)
    private String phone;
    @Size(max = 255)
    private String addressLine1;
    @Size(max = 255)
    private String addressLine2;
    @Size(max = 80)
    private String city;
    @Size(max = 50)
    private String state;
    @Size(max = 20)
    private String zip;
    @Size(max = 50)
    private String country;
    private Map<String, Object> communicationPreferences;
}

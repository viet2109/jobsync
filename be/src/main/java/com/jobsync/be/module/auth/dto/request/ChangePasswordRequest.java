package com.jobsync.be.module.auth.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ChangePasswordRequest {

    @NotBlank
    private String oldPassword;

    @NotBlank
//    @Size(min = 8, message = "Password must be at least 8 characters")
    private String newPassword;
}
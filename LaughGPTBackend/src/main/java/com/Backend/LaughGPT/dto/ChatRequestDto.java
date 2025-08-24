package com.Backend.LaughGPT.dto;

import lombok.*;
import jakarta.validation.constraints.NotBlank;

import java.util.List;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Data
public class ChatRequestDto {
    private String model;
    @NotBlank
    private List<MessageDto> messages;

    private Boolean steam;
}

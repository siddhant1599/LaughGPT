package com.Backend.LaughGPT.dto;

import lombok.*;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Data
public class ChatResponseDto {
    private String conversationId;
    private String role;
    private String content;
}

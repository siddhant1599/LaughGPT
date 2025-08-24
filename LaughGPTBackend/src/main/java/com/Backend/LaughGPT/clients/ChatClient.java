package com.Backend.LaughGPT.clients;

import com.Backend.LaughGPT.dto.ChatResponseDto;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import com.Backend.LaughGPT.dto.ChatRequestDto;

@Service
@RequiredArgsConstructor
public class ChatClient {

    private final RestClient restClient;
    @Value("${OpenAI_API_KEY}")
    private String OpenAIApiKey;
    private final String endPointUrl = "https://openrouter.ai/api/v1/chat/completions";

    public ChatResponseDto getChatFromClient(ChatRequestDto chatRequest, String modelId){

        String rawResponse = restClient.post()
                .uri(endPointUrl)
                .header("Authorization", "Bearer " + OpenAIApiKey)
                .header("Content-Type", "application/json")
                .body(chatRequest)
                .retrieve()
                .body(new ParameterizedTypeReference<String>() {
                });

        return parseOpenRouterResponse(rawResponse);
    }

    private ChatResponseDto parseOpenRouterResponse(String rawJson) {
        ChatResponseDto dto = new ChatResponseDto();
        try {
            ObjectMapper mapper = new ObjectMapper();
            JsonNode root = mapper.readTree(rawJson);

            JsonNode firstChoice = root.path("choices").get(0).path("message");
            dto.setRole(firstChoice.path("role").asText(""));
            dto.setContent(firstChoice.path("content").asText(""));

        } catch (Exception e) {
            e.printStackTrace();
            dto.setContent("Failed to parse response");
            dto.setRole("assistant");
        }

        return dto;
    }
}

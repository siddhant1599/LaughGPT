package com.Backend.LaughGPT.services;

import com.Backend.LaughGPT.clients.ChatClient;
import com.Backend.LaughGPT.enums.AiModel;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import com.Backend.LaughGPT.dto.*;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@Service
@RequiredArgsConstructor
public class ChatService {

    private final ChatClient chatClient;
    private final ModelMapper modelMapper;
    private static final Map<String, List<MessageDto>> sessionConversations = new ConcurrentHashMap<>();
    private static final int MAX_HISTORY = 12;
    @Value("${System_Prompt}")
    private String SystemPrompt;

    public ChatResponseDto getChatResponse(String prompt, String modelName, String sessionId) {
         String modelId = "";
         if(modelName.equals(AiModel.DEEPSEEK.name().toLowerCase())){
             modelId = AiModel.DEEPSEEK.getModelId();
         }
         else if(modelName.equals(AiModel.CHATGPT.name().toLowerCase())){
             modelId = AiModel.CHATGPT.getModelId();
         }
         else if(modelName.equals(AiModel.GEMINI.name().toLowerCase())){
             modelId = AiModel.GEMINI.getModelId();
         }

        List<MessageDto> history = sessionConversations.getOrDefault(sessionId, new ArrayList<>());
        history.add(MessageDto.builder().role("user").content(prompt).build());
        history.add(MessageDto.builder().role("system").content(SystemPrompt).build());

        if (history.size() > MAX_HISTORY) {
            history.removeFirst();
        }
        sessionConversations.put(sessionId,history);

        ChatRequestDto chatRequest = new ChatRequestDto(
                modelId,
                history,
                true
        );

        ChatResponseDto chatResponseDto = chatClient.getChatFromClient(chatRequest, modelId);
        chatResponseDto.setConversationId(sessionId);
        return chatResponseDto;
    }
}

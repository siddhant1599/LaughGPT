package com.Backend.LaughGPT.controllers;

import com.Backend.LaughGPT.dto.ChatResponseDto;
import com.Backend.LaughGPT.services.ChatService;
import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import static org.springframework.web.bind.annotation.RequestMethod.*;

@RestController()
@RequestMapping("/chat")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173", methods = {GET, POST, PUT, DELETE, OPTIONS}, allowCredentials = "true")
public class ChatController {

    public final ChatService chatService;

    @PostMapping("/{modelName}")
    public ResponseEntity<ChatResponseDto> getChatResponse(@RequestBody String prompt, @PathVariable String modelName, HttpSession session){
        return ResponseEntity.ok(chatService.getChatResponse(prompt, modelName, session.getId()));
    }

}

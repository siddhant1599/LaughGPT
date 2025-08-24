package com.Backend.LaughGPT.enums;

public enum AiModel {
    CHATGPT("openai/gpt-oss-20b:free"),
    DEEPSEEK("tngtech/deepseek-r1t2-chimera:free"),
    GEMINI("google/gemini-2.0-flash-exp:free");


    private final String modelId;

    AiModel(String modelId) {
        this.modelId = modelId;
    }

    public String getModelId() {
        return modelId;
    }
}

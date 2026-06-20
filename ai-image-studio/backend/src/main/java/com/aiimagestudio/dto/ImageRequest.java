package com.aiimagestudio.dto;

import jakarta.validation.constraints.NotBlank;

public class ImageRequest {

    @NotBlank(message = "Prompt must not be empty")
    private String prompt;

    private String style = "realistic";

    private String size = "1024x1024";

    public ImageRequest() {
    }

    public ImageRequest(String prompt, String style, String size) {
        this.prompt = prompt;
        this.style = style;
        this.size = size;
    }

    public String getPrompt() {
        return prompt;
    }

    public void setPrompt(String prompt) {
        this.prompt = prompt;
    }

    public String getStyle() {
        return style;
    }

    public void setStyle(String style) {
        this.style = style;
    }

    public String getSize() {
        return size;
    }

    public void setSize(String size) {
        this.size = size;
    }
}

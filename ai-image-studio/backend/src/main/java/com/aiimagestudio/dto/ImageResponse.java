package com.aiimagestudio.dto;

public class ImageResponse {

    private boolean success;
    private String imageUrl;
    private String base64Image;
    private String message;
    private String revisedPrompt;

    public ImageResponse() {
    }

    public static ImageResponse success(String imageUrl, String base64Image, String revisedPrompt) {
        ImageResponse response = new ImageResponse();
        response.success = true;
        response.imageUrl = imageUrl;
        response.base64Image = base64Image;
        response.revisedPrompt = revisedPrompt;
        response.message = "Image generated successfully";
        return response;
    }

    public static ImageResponse error(String message) {
        ImageResponse response = new ImageResponse();
        response.success = false;
        response.message = message;
        return response;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public String getBase64Image() {
        return base64Image;
    }

    public void setBase64Image(String base64Image) {
        this.base64Image = base64Image;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getRevisedPrompt() {
        return revisedPrompt;
    }

    public void setRevisedPrompt(String revisedPrompt) {
        this.revisedPrompt = revisedPrompt;
    }
}

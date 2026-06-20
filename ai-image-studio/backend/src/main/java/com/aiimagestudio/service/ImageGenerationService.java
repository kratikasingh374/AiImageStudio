package com.aiimagestudio.service;

import com.aiimagestudio.config.HuggingFaceConfig;
import com.aiimagestudio.dto.ImageRequest;
import com.aiimagestudio.dto.ImageResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.RestTemplate;

import java.util.Base64;
import java.util.HashMap;
import java.util.Map;

@Service
public class ImageGenerationService {

    private static final Logger log = LoggerFactory.getLogger(ImageGenerationService.class);

    private final RestTemplate restTemplate;
    private final HuggingFaceConfig huggingFaceConfig;

    public ImageGenerationService(RestTemplate restTemplate, HuggingFaceConfig huggingFaceConfig) {
        this.restTemplate = restTemplate;
        this.huggingFaceConfig = huggingFaceConfig;
    }

    /**
     * Maps the UI style selector value to a descriptive suffix that is appended
     * to the user's prompt to steer the model's output style.
     */
    private String buildStyledPrompt(String prompt, String style) {
        if (style == null) {
            return prompt;
        }
        String suffix = switch (style.toLowerCase()) {
            case "anime" -> ", anime style, vibrant colors, manga inspired, studio quality";
            case "3d render", "3d" -> ", 3D render, octane render, cinematic lighting, highly detailed";
            case "digital art", "digital-art" -> ", digital art, trending on artstation, intricate detail, concept art";
            case "cartoon" -> ", cartoon style, bold outlines, flat colors, playful illustration";
            case "realistic" -> ", photorealistic, ultra detailed, professional photography, sharp focus";
            default -> "";
        };
        return prompt + suffix;
    }

    public ImageResponse generateImage(ImageRequest request) {
        if (huggingFaceConfig.getApiKey() == null || huggingFaceConfig.getApiKey().isBlank()) {
            log.error("Hugging Face API key is not configured");
            return ImageResponse.error("Server is missing Hugging Face API key configuration. Please set HUGGINGFACE_API_KEY.");
        }

        try {
            String finalPrompt = buildStyledPrompt(request.getPrompt(), request.getStyle());

            int[] dims = parseSize(request.getSize());

            Map<String, Object> parameters = new HashMap<>();
            parameters.put("width", dims[0]);
            parameters.put("height", dims[1]);

            Map<String, Object> body = new HashMap<>();
            body.put("inputs", finalPrompt);
            body.put("parameters", parameters);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setBearerAuth(huggingFaceConfig.getApiKey());
            headers.setAccept(java.util.List.of(MediaType.ALL));

            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);

            ResponseEntity<byte[]> response = restTemplate.exchange(
                    huggingFaceConfig.getApiUrl(),
                    HttpMethod.POST,
                    entity,
                    byte[].class
            );

            MediaType contentType = response.getHeaders().getContentType();
            byte[] payload = response.getBody();

            if (payload == null) {
                return ImageResponse.error("No image data returned from the model.");
            }

            // Hugging Face returns JSON (not an image) when the model is still loading or an error occurred
            if (contentType != null && contentType.includes(MediaType.APPLICATION_JSON)) {
                String json = new String(payload);
                log.error("Hugging Face returned non-image response: {}", json);
                if (json.contains("estimated_time")) {
                    return ImageResponse.error("The model is warming up on Hugging Face's servers. Please try again in 20-30 seconds.");
                }
                return ImageResponse.error("Hugging Face error: " + extractErrorMessage(json));
            }

            String base64Image = Base64.getEncoder().encodeToString(payload);
            return ImageResponse.success(null, base64Image, finalPrompt);

        } catch (HttpClientErrorException e) {
            log.error("Hugging Face client error: {}", e.getResponseBodyAsString());
            if (e.getStatusCode() == HttpStatus.UNAUTHORIZED || e.getStatusCode() == HttpStatus.FORBIDDEN) {
                return ImageResponse.error("Invalid Hugging Face API token. Please check your server configuration.");
            }
            if (e.getStatusCode() == HttpStatus.TOO_MANY_REQUESTS) {
                return ImageResponse.error("Rate limit exceeded on the free Hugging Face tier. Please wait a moment and try again.");
            }
            String msg = extractErrorMessage(e.getResponseBodyAsString());
            return ImageResponse.error(msg != null ? msg : "Request to Hugging Face failed. Please check your prompt and try again.");
        } catch (HttpServerErrorException e) {
            log.error("Hugging Face server error: {}", e.getResponseBodyAsString());
            return ImageResponse.error("Hugging Face service is currently unavailable. Please try again later.");
        } catch (Exception e) {
            log.error("Unexpected error generating image", e);
            return ImageResponse.error("Something went wrong while generating the image. Please try again.");
        }
    }

    private int[] parseSize(String size) {
        // Hugging Face diffusion models work best at multiples of 8, capped to keep free-tier requests fast
        if (size == null) return new int[]{1024, 1024};
        try {
            String[] parts = size.toLowerCase().split("x");
            int w = Integer.parseInt(parts[0].trim());
            int h = Integer.parseInt(parts[1].trim());
            return new int[]{w, h};
        } catch (Exception e) {
            return new int[]{1024, 1024};
        }
    }

    private String extractErrorMessage(String responseBody) {
        try {
            if (responseBody == null || responseBody.isBlank()) return null;
            com.fasterxml.jackson.databind.ObjectMapper mapper = new com.fasterxml.jackson.databind.ObjectMapper();
            com.fasterxml.jackson.databind.JsonNode node = mapper.readTree(responseBody);
            if (node.has("error")) {
                return node.get("error").asText();
            }
            if (node.has("message")) {
                return node.get("message").asText();
            }
            return null;
        } catch (Exception ex) {
            return null;
        }
    }
}

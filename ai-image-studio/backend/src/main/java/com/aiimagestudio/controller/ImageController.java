package com.aiimagestudio.controller;

import com.aiimagestudio.dto.ImageRequest;
import com.aiimagestudio.dto.ImageResponse;
import com.aiimagestudio.service.ImageGenerationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/images")
public class ImageController {

    private final ImageGenerationService imageGenerationService;

    public ImageController(ImageGenerationService imageGenerationService) {
        this.imageGenerationService = imageGenerationService;
    }

    @PostMapping("/generate")
    public ResponseEntity<ImageResponse> generateImage(@Valid @RequestBody ImageRequest request) {
        ImageResponse response = imageGenerationService.generateImage(request);
        if (!response.isSuccess()) {
            return ResponseEntity.status(HttpStatus.BAD_GATEWAY).body(response);
        }
        return ResponseEntity.ok(response);
    }

    @GetMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("AI Image Studio backend is running");
    }
}

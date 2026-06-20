package com.aiimagestudio.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestTemplate;

@Configuration
public class HuggingFaceConfig {

    @Value("${huggingface.api.key:}")
    private String apiKey;

    @Value("${huggingface.api.model:black-forest-labs/FLUX.1-schnell}")
    private String model;

    @Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }

    public String getApiKey() {
        return apiKey;
    }

    public String getModel() {
        return model;
    }

    public String getApiUrl() {
        return "https://router.huggingface.co/hf-inference/models/" + model;
    }
}

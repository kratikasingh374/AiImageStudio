# AI Image Studio

A full-stack AI image generator. Users type a text prompt, pick a style and size, and the app calls **Hugging Face's free Inference API** (Stable Diffusion / FLUX models) through a Spring Boot backend to create an image, displayed in a modern pink/white glassmorphism UI built with React.

```
ai-image-studio/
├── backend/      Spring Boot REST API (Java 17, Maven)
└── frontend/     React + Vite single page app
```

---

## 1. Prerequisites

- Java 17+
- Maven 3.8+
- Node.js 18+ and npm
- A free Hugging Face account + API token (no credit card required) — https://huggingface.co/join

---

## 2. Backend — Spring Boot

### 2.1 Get a free Hugging Face API token

1. Sign up at https://huggingface.co/join (free, no card needed).
2. Go to https://huggingface.co/settings/tokens
3. Click **"New token"** → give it a name → Role: **Read** is enough → Create.
4. Copy the token (starts with `hf_...`).

### 2.2 Set the token securely

**Never commit your token to source control or paste it directly into `application.properties`.** The app reads it from an environment variable:

**macOS / Linux:**
```bash
export HUGGINGFACE_API_KEY="hf_xxxxxxxxxxxxxxxxxxxx"
```

**Windows (PowerShell) — set for current session:**
```powershell
$env:HUGGINGFACE_API_KEY="hf_xxxxxxxxxxxxxxxxxxxx"
```

**Windows — set permanently (new terminals only):**
```powershell
setx HUGGINGFACE_API_KEY "hf_xxxxxxxxxxxxxxxxxxxx"
```

Optional variables:
- `HUGGINGFACE_MODEL` — defaults to `black-forest-labs/FLUX.1-schnell` (fast, good quality, free tier friendly). Other options to try: `stabilityai/stable-diffusion-2-1`, `runwayml/stable-diffusion-v1-5`.
- `CORS_ALLOWED_ORIGINS` — comma separated list of allowed frontend origins, defaults to `http://localhost:5173,http://localhost:3000`

### 2.3 Run the backend

```bash
cd backend
mvn spring-boot:run
```

The API will start on **http://localhost:8080**.

To build a runnable jar instead:
```bash
mvn clean package
java -jar target/ai-image-studio-backend-1.0.0.jar
```

### 2.4 Backend project structure

```
backend/src/main/java/com/aiimagestudio/
├── AiImageStudioApplication.java
├── controller/ImageController.java         REST endpoint
├── service/ImageGenerationService.java      Hugging Face API integration + error handling
├── dto/ImageRequest.java                    Incoming request body
├── dto/ImageResponse.java                   Outgoing response body
└── config/
    ├── CorsConfig.java                      CORS setup for the React app
    ├── HuggingFaceConfig.java                RestTemplate + Hugging Face settings
    └── GlobalExceptionHandler.java          Validation/error handling
```

---

## 3. Frontend — React

### 3.1 Install dependencies

```bash
cd frontend
npm install
```

### 3.2 Configure the API base URL (optional)

Copy `.env.example` to `.env` if your backend runs somewhere other than `http://localhost:8080`:

```bash
cp .env.example .env
```

```
VITE_API_BASE_URL=http://localhost:8080/api
```

### 3.3 Run the frontend

```bash
npm run dev
```

Visit the URL Vite prints (usually **http://localhost:5173**).

### 3.4 Build for production

```bash
npm run build
npm run preview
```

---

## 4. Example API request / response

**Request**
```http
POST http://localhost:8080/api/images/generate
Content-Type: application/json

{
  "prompt": "A cute corgi wearing sunglasses, riding a skateboard on the beach",
  "style": "realistic",
  "size": "1024x1024"
}
```

**Success response**
```json
{
  "success": true,
  "imageUrl": null,
  "base64Image": "iVBORw0KGgoAAAANSUhEUgAA...",
  "message": "Image generated successfully",
  "revisedPrompt": "A cute corgi wearing sunglasses, riding a skateboard on the beach, photorealistic, ultra detailed, professional photography, sharp focus"
}
```

**Error response**
```json
{
  "success": false,
  "imageUrl": null,
  "base64Image": null,
  "message": "The model is warming up on Hugging Face's servers. Please try again in 20-30 seconds.",
  "revisedPrompt": null
}
```

---

## 5. Troubleshooting

| Problem | Likely cause | Fix |
|---|---|---|
| `UnknownHostException: api-inference.huggingface.co` | Hugging Face retired this domain; this project now uses `router.huggingface.co` | Already fixed in this version — if you still see this, re-download/re-extract the project, you may have an old copy |
| "Server is missing Hugging Face API key configuration" | `HUGGINGFACE_API_KEY` not set | Set the env var in the same terminal you run `mvn spring-boot:run` from, then restart |
| "Invalid Hugging Face API token" (401/403) | Token wrong, expired, or revoked | Generate a new token at https://huggingface.co/settings/tokens |
| "The model is warming up..." | Free-tier models unload when idle and take ~20-30s to "cold start" | Wait 20-30 seconds and click Generate again — it'll be fast after that |
| "Rate limit exceeded on the free Hugging Face tier" | Too many requests in a short window | Wait a minute between generations, or apply for a Pro Hugging Face account for higher limits |
| CORS error in browser console | Frontend origin not whitelisted | Set `CORS_ALLOWED_ORIGINS` to include your frontend URL, restart backend |
| `ECONNREFUSED` / "Unable to reach the server" in UI | Backend not running or wrong port | Confirm backend is up on port 8080 and `VITE_API_BASE_URL` matches |
| `'vite' is not recognized...` | `npm install` wasn't run, or failed | Delete `node_modules` + `package-lock.json`, run `npm install` again |
| White screen with no errors visible | Check browser console (F12) for a red error — usually a bad import | Fix the import named in the error and the page will hot-reload |
| `mvn` not recognized | Maven not installed/not on PATH | Install Maven or use your IDE's built-in Maven support |
| 400 "Prompt must not be empty" | Empty prompt submitted | Enter a prompt before clicking Generate |

---

## 6. Notes

- This project uses Hugging Face's **free** Inference API — no billing required, but it is rate-limited and models can "cold start" (first request after idle time takes longer).
- The backend never logs or returns your API token.
- Image style selection rewrites the prompt server-side by appending a descriptive suffix (e.g. "anime style, vibrant colors...") before sending it to the model.
- The "Recent Creations" gallery is stored only in the browser session (component state) and resets on page reload.
- Want higher quality / faster responses without rate limits? You can swap in a paid provider later (OpenAI DALL·E, Stability AI paid tier, Replicate, etc.) by editing only `ImageGenerationService.java` and `HuggingFaceConfig.java` — the rest of the app (controller, DTOs, frontend) doesn't need to change.

# Cace AI API

AI chat API powered by Google Gemini with streaming responses.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```env
GOOGLE_API_KEY=your_google_api_key_here
GEMINI_MODEL=gemini-2.5-pro
```

3. Build the project:
```bash
npm run build
```

4. Start the server:
```bash
npm start
```

The API will run on port 2024.

## Usage

### Send a message to AI

**Endpoint:** `POST /chat`

**Request body:**
```json
{
  "message": "Your message here",
  "history": []  // optional
}
```

**Response:** Streaming text response from the AI

### Example with curl

```bash
curl -X POST http://localhost:2024/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello, how are you?"}'
```

### Example with conversation history

```bash
curl -X POST http://localhost:2024/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What did I just ask?",
    "history": [
      {"role": "user", "parts": [{"text": "Hello, how are you?"}]},
      {"role": "model", "parts": [{"text": "I am doing well, thank you!"}]}
    ]
  }'
```

## API Information

Visit `http://localhost:2024/` to see available endpoints.

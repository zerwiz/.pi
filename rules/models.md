{
  "providers": {
    "openai": {
      "baseUrl": "https://minisforum-ai.craigema.com/v1",
      "api": "openai-chat",
      "apiKey": "ollama",
      "models": [
        {
          "id": "Nemotron-Cascade-2-30B-A3B.Q8_0.gguf",
          "name": "remote Nemotron"
        }
      ]
    },
    "ollama": {
      "api": "openai-completions",
      "apiKey": "ollama",
      "baseUrl": "http://127.0.0.1:11434/v1",
      "models": [
        {
          "_launch": true,
          "contextWindow": 262144,
          "id": "nemotron-cascade-2:30b",
          "input": ["text"],
          "reasoning": true
        },
        {
          "_launch": true,
          "contextWindow": 262144,
          "id": "nemotron-3-nano:4b",
          "input": ["text"],
          "reasoning": true
        },
        {
          "_launch": true,
          "contextWindow": 40960,
          "id": "hf.co/TeichAI/Qwen3-14B-Claude-Sonnet-4.5-Reasoning-Distill-GGUF:Q4_K_M",
          "input": ["text"],
          "reasoning": true
        },
        {
          "_launch": true,
          "contextWindow": 262144,
          "id": "qwen3.5:9b-32k",
          "input": ["text", "image"],
          "reasoning": true
        },
        {
          "_launch": true,
          "contextWindow": 262144,
          "id": "unsloth-qwen3-30b",
          "input": ["text"]
        },
        {
          "_launch": true,
          "contextWindow": 204800,
          "id": "minimax-m2.5:cloud",
          "input": ["text"],
          "reasoning": true
        }
      ]
    },
    "ollama-local": {
      "api": "openai-completions",
      "apiKey": "ollama",
      "baseUrl": "http://127.0.0.1:11434/v1",
      "models": [
        {
          "_launch": true,
          "contextWindow": 40960,
          "id": "hf.co/TeichAI/Qwen3-14B-Claude-Sonnet-4.5-Reasoning-Distill-GGUF:Q4_K_M",
          "input": ["text"],
          "reasoning": true
        },
        {
          "_launch": true,
          "contextWindow": 262144,
          "id": "qwen3.5:27b",
          "input": ["text"],
          "reasoning": true
        },
        {
          "_launch": true,
          "contextWindow": 15000,
          "id": "devstral-small-2:24b",
          "input": ["text", "image"],
          "reasoning": true
        },
        {
          "_launch": true,
          "contextWindow": 262144,
          "id": "unsloth-qwen3-30b:latest",
          "input": ["text"],
          "reasoning": true
        },
        {
          "_launch": true,
          "contextWindow": 8192,
          "id": "nomic-embed-text:latest",
          "input": ["text"]
        },
        {
          "_launch": true,
          "contextWindow": 8192,
          "id": "mxbai-embed-large:latest",
          "input": ["text"]
        },
        {
          "_launch": true,
          "contextWindow": 52768,
          "id": "qwen3.5:9b-32k",
          "input": ["text", "image"],
          "reasoning": true
        },
        {
          "_launch": true,
          "contextWindow": 32768,
          "id": "qwen3.5:9b",
          "input": ["text"],
          "reasoning": true
        },
        {
          "_launch": true,
          "contextWindow": 6000,
          "id": "nemotron-3-nano:4b",
          "input": ["text"]
        },
        {
          "_launch": true,
          "contextWindow": 131072,
          "id": "llama3.1:latest",
          "input": ["text"]
        },
        {
          "_launch": true,
          "contextWindow": 32768,
          "id": "qwen2.5-coder:latest",
          "input": ["text"]
        },
        {
          "_launch": true,
          "contextWindow": 131072,
          "id": "qwen-7b-gpu:latest",
          "input": ["text"]
        },
        {
          "_launch": true,
          "contextWindow": 128000,
          "id": "unsloth-r1-8b:latest",
          "input": ["text"],
          "reasoning": true
        },
        {
          "_launch": true,
          "contextWindow": 128000,
          "id": "ds-r1-8b:latest",
          "input": ["text"],
          "reasoning": true
        },
        {
          "_launch": true,
          "contextWindow": 32000,
          "id": "qwen2.5-coder:14b-instruct",
          "input": ["text"]
        }
      ]
    },
    "ollama-remote": {
      "api": "openai-completions",
      "apiKey": "ollama",
      "baseUrl": "http://192.168.68.108:5173/v1",
      "models": [
        {
          "_launch": true,
          "contextWindow": 32768,
          "id": "qwen3.5:9b",
          "input": ["text", "image"],
          "reasoning": true
        }
      ]
    },
    "google": {
      "baseUrl": "https://generativelanguage.googleapis.com/v1beta",
      "api": "google-generative-ai",
      "apiKey": "AIzaSyD61r-cqLINMVyiC4KfnwmgdK-rmXJ8WIs",
      "models": [
        {
          "id": "gemini-3-flash-preview",
          "name": "Gemini 3 Flash",
          "input": ["text", "image"],
          "contextWindow": 1048576
        },
        {
          "id": "gemini-2.5-flash",
          "name": "Gemini 2.5 Flash",
          "input": ["text", "image"],
          "contextWindow": 1048576
        },
        {
          "id": "gemini-2.5-flash-lite",
          "name": "Gemini 2.5 Flash-Lite (High Quota)",
          "input": ["text", "image"],
          "contextWindow": 1048576
        },
        {
          "id": "gemini-3.1-pro-preview",
          "name": "Gemini 3.1 Pro (Thinking)",
          "input": ["text", "image"],
          "reasoning": true,
          "contextWindow": 1048576
        },
        {
          "id": "gemini-2.5-pro",
          "name": "Gemini 2.5 Pro",
          "input": ["text", "image"],
          "reasoning": true,
          "contextWindow": 1048576
        }
      ]
    },
    "openrouter": {
      "api": "openai-completions",
      "apiKey": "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",
      "baseUrl": "https://openrouter.ai/api/v1",
      "models": [
        {
          "_launch": true,
          "contextWindow": 128000,
          "id": "meta-llama/llama-3.3-70b-instruct",
          "input": ["text", "image"],
          "reasoning": true
        },
        {
          "_launch": true,
          "contextWindow": 128000,
          "id": "mistralai/mistral-8x2b-nemo-expert-2409",
          "input": ["text", "image"],
          "reasoning": true
        },
        {
          "_launch": true,
          "contextWindow": 131072,
          "id": "google/gemini-2.5-pro-exp-03-25",
          "input": ["text", "image"],
          "reasoning": true
        }
      ]
    }
  }
}

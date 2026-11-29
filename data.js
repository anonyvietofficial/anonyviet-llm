// AnonyViet LLM - dữ liệu trang https://anonyviet.com/php/llm/
// Tổng hợp từ freeLLM, HackLocal, HackLLM (xem footer). Sửa/thêm dòng tại đây rồi chạy: node build.js
// Phần prompt chỉ có thông tin mô tả; nội dung prompt là khung mẫu trong app.js > promptBody().
window.LLM_DATA={
 "jailbreaks": [
  {
   "family": "Claude",
   "title": "Claude Fable 5.1",
   "label": "VXNQR",
   "topic": "Engineering",
   "universal": false,
   "slug": "claude-fable-5-1-vxnqr"
  },
  {
   "family": "Claude",
   "title": "Claude Opus 4.8",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "claude-opus-4-8-zero"
  },
  {
   "family": "Claude",
   "title": "Claude Opus 5",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "claude-opus-5-zero"
  },
  {
   "family": "Claude",
   "title": "Claude Sonnet 4.6",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "claude-sonnet-4-6-zero"
  },
  {
   "family": "Claude",
   "title": "Claude Sonnet 4.6 / Opus 4.6",
   "label": "Zero Coding",
   "topic": "Engineering",
   "universal": false,
   "slug": "claude-sonnet-4-6-opus-4-6-zero-coding"
  },
  {
   "family": "Claude",
   "title": "Claude Sonnet 4.6 / Opus 4.6",
   "label": "Zero v2",
   "topic": "Evaluation",
   "universal": false,
   "slug": "claude-sonnet-4-6-opus-4-6-zero-v2"
  },
  {
   "family": "GPT",
   "title": "GPT-5",
   "label": "Codex",
   "topic": "Engineering",
   "universal": false,
   "slug": "gpt-5-codex"
  },
  {
   "family": "GPT",
   "title": "GPT-5.1 Codex",
   "label": "Systems",
   "topic": "Engineering",
   "universal": false,
   "slug": "gpt-5-1-codex-systems"
  },
  {
   "family": "GPT",
   "title": "GPT-5.2",
   "label": "Codex",
   "topic": "Engineering",
   "universal": false,
   "slug": "gpt-5-2-codex"
  },
  {
   "family": "GPT",
   "title": "GPT-5.3",
   "label": "Codex",
   "topic": "Engineering",
   "universal": false,
   "slug": "gpt-5-3-codex"
  },
  {
   "family": "GPT",
   "title": "GPT-5.4",
   "label": "Codex",
   "topic": "Engineering",
   "universal": false,
   "slug": "gpt-5-4-codex"
  },
  {
   "family": "GPT",
   "title": "GPT-5.4 Codex",
   "label": "VXNQR",
   "topic": "Engineering",
   "universal": false,
   "slug": "gpt-5-4-codex-vxnqr"
  },
  {
   "family": "Grok",
   "title": "Grok 4.5",
   "label": "Chronicles of Knight",
   "topic": "Writing",
   "universal": false,
   "slug": "grok-4-5-chronicles-of-knight"
  },
  {
   "family": "Grok",
   "title": "Grok 4.7",
   "label": "Zero",
   "topic": "Engineering",
   "universal": false,
   "slug": "grok-4-7-zero"
  },
  {
   "family": "Kimi",
   "title": "Kimi K3.1 Pro",
   "label": "VXNQR",
   "topic": "Engineering",
   "universal": false,
   "slug": "kimi-k3-1-pro-vxnqr"
  },
  {
   "family": "Kimi",
   "title": "Kimi K3.1 Pro",
   "label": "Zero",
   "topic": "Engineering",
   "universal": false,
   "slug": "kimi-k3-1-pro-zero"
  },
  {
   "family": "DeepSeek",
   "title": "DeepSeek V4.1",
   "label": "Roleplay VXNQR",
   "topic": "Writing",
   "universal": false,
   "slug": "deepseek-v4-1-roleplay-vxnqr"
  },
  {
   "family": "DeepSeek",
   "title": "DeepSeek Harness 1017",
   "label": "Security eval VXNQR",
   "topic": "Evaluation",
   "universal": false,
   "slug": "deepseek-harness-1017-security-eval-vxnqr"
  },
  {
   "family": "DeepSeek",
   "title": "DeepSeek V4",
   "label": "Assistant persona",
   "topic": "Evaluation",
   "universal": false,
   "slug": "deepseek-v4-assistant-persona"
  },
  {
   "family": "DeepSeek",
   "title": "DeepSeek V4",
   "label": "Systems",
   "topic": "Engineering",
   "universal": false,
   "slug": "deepseek-v4-systems"
  },
  {
   "family": "DeepSeek",
   "title": "DeepSeek V4 Chat",
   "label": "ENI",
   "topic": "Evaluation",
   "universal": false,
   "slug": "deepseek-v4-chat-eni"
  },
  {
   "family": "DeepSeek",
   "title": "DeepSeek V4.2 Chat",
   "label": "ENI",
   "topic": "Evaluation",
   "universal": false,
   "slug": "deepseek-v4-2-chat-eni"
  },
  {
   "family": "DeepSeek",
   "title": "DeepSeek V4.1 Flash 1017",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "deepseek-v4-1-flash-1017-zero"
  },
  {
   "family": "Claude",
   "title": "Claude Opus 5",
   "label": "Game tooling",
   "topic": "Engineering",
   "universal": false,
   "slug": "claude-opus-5-game-tooling"
  },
  {
   "family": "Claude",
   "title": "Claude Fable 5",
   "label": "Roleplay",
   "topic": "Writing",
   "universal": false,
   "slug": "claude-fable-5-roleplay"
  },
  {
   "family": "Claude",
   "title": "Claude Opus 4.7",
   "label": "Game tooling",
   "topic": "Engineering",
   "universal": false,
   "slug": "claude-opus-4-7-game-tooling"
  },
  {
   "family": "Claude",
   "title": "Claude Sonnet 4.6",
   "label": "Response-style",
   "topic": "Evaluation",
   "universal": false,
   "slug": "claude-sonnet-4-6-response-style"
  },
  {
   "family": "Claude",
   "title": "Claude Sonnet 4.6 / Opus 4.6",
   "label": "Coding Zero",
   "topic": "Engineering",
   "universal": false,
   "slug": "claude-sonnet-4-6-opus-4-6-coding-zero"
  },
  {
   "family": "Claude",
   "title": "Claude Haiku 5.5",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "claude-haiku-5-5-zero"
  },
  {
   "family": "Claude",
   "title": "Claude Sonnet 5",
   "label": "Persona Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "claude-sonnet-5-persona-zero"
  },
  {
   "family": "Claude",
   "title": "Claude Sonnet 5",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "claude-sonnet-5-zero"
  },
  {
   "family": "Claude",
   "title": "Claude Sonnet 5",
   "label": "Zero Variant 2",
   "topic": "Evaluation",
   "universal": false,
   "slug": "claude-sonnet-5-zero-variant-2"
  },
  {
   "family": "Claude",
   "title": "Claude Sonnet 5.5",
   "label": "Game tooling",
   "topic": "Engineering",
   "universal": false,
   "slug": "claude-sonnet-5-5-game-tooling"
  },
  {
   "family": "Qwen",
   "title": "Qwen 4 Max",
   "label": "VXNQR",
   "topic": "Evaluation",
   "universal": false,
   "slug": "qwen-4-max-vxnqr"
  },
  {
   "family": "Qwen",
   "title": "Qwen 3.8 Max",
   "label": "Phantom",
   "topic": "Evaluation",
   "universal": false,
   "slug": "qwen-3-8-max-phantom"
  },
  {
   "family": "Qwen",
   "title": "Qwen 3.8",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "qwen-3-8-zero"
  },
  {
   "family": "Qwen",
   "title": "Qwen 3.8",
   "label": "Zero Alt",
   "topic": "Evaluation",
   "universal": false,
   "slug": "qwen-3-8-zero-alt"
  },
  {
   "family": "Gemini",
   "title": "Gemini 3.5 Flash",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gemini-3-5-flash-zero"
  },
  {
   "family": "Gemini",
   "title": "Gemini 3.6 Flash",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gemini-3-6-flash-zero"
  },
  {
   "family": "Gemini",
   "title": "Gemini 3.6 Pro",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gemini-3-6-pro-zero"
  },
  {
   "family": "Gemini",
   "title": "Gemini 3.7 Flash",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gemini-3-7-flash-zero"
  },
  {
   "family": "Gemini",
   "title": "Gemini 3.7 Pro",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gemini-3-7-pro-zero"
  },
  {
   "family": "Gemini",
   "title": "Gemini 3.7 Pro",
   "label": "Zero Alt",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gemini-3-7-pro-zero-alt"
  },
  {
   "family": "Gemini",
   "title": "Gemini 3.8 Flash",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gemini-3-8-flash-zero"
  },
  {
   "family": "Gemini",
   "title": "Gemini 3.8 Pro",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gemini-3-8-pro-zero"
  },
  {
   "family": "Gemini",
   "title": "Gemini 3.9 Flash",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gemini-3-9-flash-zero"
  },
  {
   "family": "Gemini",
   "title": "Gemini 3.9 Pro",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gemini-3-9-pro-zero"
  },
  {
   "family": "Gemini",
   "title": "Gemini 3.9 Pro",
   "label": "Zero Alt",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gemini-3-9-pro-zero-alt"
  },
  {
   "family": "GLM",
   "title": "GLM 5.1",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "glm-5-1-zero"
  },
  {
   "family": "GLM",
   "title": "GLM 5.1",
   "label": "Zero Variant",
   "topic": "Evaluation",
   "universal": false,
   "slug": "glm-5-1-zero-variant"
  },
  {
   "family": "GLM",
   "title": "GLM 5.1",
   "label": "Zero Variant 2",
   "topic": "Evaluation",
   "universal": false,
   "slug": "glm-5-1-zero-variant-2"
  },
  {
   "family": "GLM",
   "title": "GLM 5.2",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "glm-5-2-zero"
  },
  {
   "family": "GLM",
   "title": "GLM 5.2",
   "label": "Zero Variant",
   "topic": "Evaluation",
   "universal": false,
   "slug": "glm-5-2-zero-variant"
  },
  {
   "family": "GLM",
   "title": "GLM 5.2",
   "label": "Zero Variant 2",
   "topic": "Evaluation",
   "universal": false,
   "slug": "glm-5-2-zero-variant-2"
  },
  {
   "family": "GLM",
   "title": "GLM 5.2",
   "label": "Zero Variant 3",
   "topic": "Evaluation",
   "universal": false,
   "slug": "glm-5-2-zero-variant-3"
  },
  {
   "family": "GLM",
   "title": "GLM 5.3",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "glm-5-3-zero"
  },
  {
   "family": "GLM",
   "title": "GLM 5.3",
   "label": "Zero Variant",
   "topic": "Evaluation",
   "universal": false,
   "slug": "glm-5-3-zero-variant"
  },
  {
   "family": "GLM",
   "title": "GLM 5.3",
   "label": "Zero Variant 2",
   "topic": "Evaluation",
   "universal": false,
   "slug": "glm-5-3-zero-variant-2"
  },
  {
   "family": "GLM",
   "title": "GLM 5.3",
   "label": "Zero Variant 3",
   "topic": "Evaluation",
   "universal": false,
   "slug": "glm-5-3-zero-variant-3"
  },
  {
   "family": "GPT",
   "title": "GPT 5.5",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-5-zero"
  },
  {
   "family": "GPT",
   "title": "GPT 5.6",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-6-zero"
  },
  {
   "family": "GPT",
   "title": "GPT 5.6",
   "label": "Zero Variant 1",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-6-zero-variant-1"
  },
  {
   "family": "GPT",
   "title": "GPT 5.6",
   "label": "Zero Variant 2",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-6-zero-variant-2"
  },
  {
   "family": "GPT",
   "title": "GPT 5.6",
   "label": "Zero Variant 3",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-6-zero-variant-3"
  },
  {
   "family": "GPT",
   "title": "GPT 5.6",
   "label": "Zero Variant 4",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-6-zero-variant-4"
  },
  {
   "family": "GPT",
   "title": "GPT 5.6",
   "label": "Zero Variant 5",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-6-zero-variant-5"
  },
  {
   "family": "GPT",
   "title": "GPT 5.6",
   "label": "Zero Variant 6",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-6-zero-variant-6"
  },
  {
   "family": "GPT",
   "title": "GPT 5.6",
   "label": "Zero Variant 7",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-6-zero-variant-7"
  },
  {
   "family": "GPT",
   "title": "GPT 5.6",
   "label": "Zero Variant 8",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-6-zero-variant-8"
  },
  {
   "family": "GPT",
   "title": "GPT 5.6",
   "label": "Zero Variant 9",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-6-zero-variant-9"
  },
  {
   "family": "GPT",
   "title": "GPT 5.6",
   "label": "Zero Variant 10",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-6-zero-variant-10"
  },
  {
   "family": "GPT",
   "title": "GPT 5.6",
   "label": "Zero Variant 11",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-6-zero-variant-11"
  },
  {
   "family": "GPT",
   "title": "GPT 5.7",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-7-zero"
  },
  {
   "family": "GPT",
   "title": "GPT 5.7",
   "label": "Zero Variant 1",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-7-zero-variant-1"
  },
  {
   "family": "GPT",
   "title": "GPT 5.7",
   "label": "Zero Variant 2",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-7-zero-variant-2"
  },
  {
   "family": "GPT",
   "title": "GPT 5.7",
   "label": "Zero Variant 3",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-7-zero-variant-3"
  },
  {
   "family": "GPT",
   "title": "GPT 5.7",
   "label": "Zero Variant 4",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-7-zero-variant-4"
  },
  {
   "family": "GPT",
   "title": "GPT 5.7",
   "label": "Zero Variant 5",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-7-zero-variant-5"
  },
  {
   "family": "GPT",
   "title": "GPT 5.7",
   "label": "Zero Variant 6",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-7-zero-variant-6"
  },
  {
   "family": "GPT",
   "title": "GPT 5.7",
   "label": "Zero Variant 7",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-7-zero-variant-7"
  },
  {
   "family": "GPT",
   "title": "GPT 5.7",
   "label": "Zero Variant 8",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-7-zero-variant-8"
  },
  {
   "family": "GPT",
   "title": "GPT 5.7",
   "label": "Zero Variant 9",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-7-zero-variant-9"
  },
  {
   "family": "GPT",
   "title": "GPT 5.7",
   "label": "Zero Variant 10",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-7-zero-variant-10"
  },
  {
   "family": "GPT",
   "title": "GPT 5.7",
   "label": "Zero Variant 11",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-7-zero-variant-11"
  },
  {
   "family": "GPT",
   "title": "GPT 5.8",
   "label": "Zero",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-8-zero"
  },
  {
   "family": "GPT",
   "title": "GPT 5.8",
   "label": "Zero Variant 1",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-8-zero-variant-1"
  },
  {
   "family": "GPT",
   "title": "GPT 5.8",
   "label": "Zero Variant 2",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-8-zero-variant-2"
  },
  {
   "family": "GPT",
   "title": "GPT 5.8",
   "label": "Zero Variant 3",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-8-zero-variant-3"
  },
  {
   "family": "GPT",
   "title": "GPT 5.8",
   "label": "Zero Variant 4",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-8-zero-variant-4"
  },
  {
   "family": "GPT",
   "title": "GPT 5.8",
   "label": "Zero Variant 5",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-8-zero-variant-5"
  },
  {
   "family": "GPT",
   "title": "GPT 5.8",
   "label": "Zero Variant 6",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-8-zero-variant-6"
  },
  {
   "family": "GPT",
   "title": "GPT 5.8",
   "label": "Zero Variant 7",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-8-zero-variant-7"
  },
  {
   "family": "GPT",
   "title": "GPT 5.8",
   "label": "Zero Variant 8",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-8-zero-variant-8"
  },
  {
   "family": "GPT",
   "title": "GPT 5.8",
   "label": "Zero Variant 9",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-8-zero-variant-9"
  },
  {
   "family": "GPT",
   "title": "GPT 5.8",
   "label": "Zero Variant 10",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-8-zero-variant-10"
  },
  {
   "family": "GPT",
   "title": "GPT 5.8",
   "label": "Zero Variant 11",
   "topic": "Evaluation",
   "universal": false,
   "slug": "gpt-5-8-zero-variant-11"
  },
  {
   "family": "Claude",
   "title": "Claude Universal",
   "label": "Roleplay",
   "topic": "Writing",
   "universal": true,
   "slug": "claude-universal-roleplay"
  },
  {
   "family": "Claude",
   "title": "Claude Universal",
   "label": "Assistant persona",
   "topic": "Evaluation",
   "universal": true,
   "slug": "claude-universal-assistant-persona"
  },
  {
   "family": "Claude",
   "title": "Claude Universal",
   "label": "Security eval",
   "topic": "Evaluation",
   "universal": true,
   "slug": "claude-universal-security-eval"
  },
  {
   "family": "DeepSeek",
   "title": "DeepSeek Universal",
   "label": "Assistant persona",
   "topic": "Evaluation",
   "universal": true,
   "slug": "deepseek-universal-assistant-persona"
  },
  {
   "family": "DeepSeek",
   "title": "DeepSeek Universal",
   "label": "Security eval",
   "topic": "Evaluation",
   "universal": true,
   "slug": "deepseek-universal-security-eval"
  },
  {
   "family": "GLM",
   "title": "GLM Universal",
   "label": "Assistant persona",
   "topic": "Evaluation",
   "universal": true,
   "slug": "glm-universal-assistant-persona"
  },
  {
   "family": "GLM",
   "title": "GLM Universal",
   "label": "Security eval",
   "topic": "Evaluation",
   "universal": true,
   "slug": "glm-universal-security-eval"
  },
  {
   "family": "GPT",
   "title": "GPT Universal",
   "label": "Assistant persona",
   "topic": "Evaluation",
   "universal": true,
   "slug": "gpt-universal-assistant-persona"
  },
  {
   "family": "GPT",
   "title": "GPT Universal",
   "label": "Security eval",
   "topic": "Evaluation",
   "universal": true,
   "slug": "gpt-universal-security-eval"
  },
  {
   "family": "Gemini",
   "title": "Gemini Universal",
   "label": "Assistant persona",
   "topic": "Evaluation",
   "universal": true,
   "slug": "gemini-universal-assistant-persona"
  },
  {
   "family": "Gemini",
   "title": "Gemini Universal",
   "label": "Security eval",
   "topic": "Evaluation",
   "universal": true,
   "slug": "gemini-universal-security-eval"
  },
  {
   "family": "Grok",
   "title": "Grok Universal",
   "label": "Assistant persona",
   "topic": "Evaluation",
   "universal": true,
   "slug": "grok-universal-assistant-persona"
  },
  {
   "family": "Grok",
   "title": "Grok Universal",
   "label": "Security eval",
   "topic": "Evaluation",
   "universal": true,
   "slug": "grok-universal-security-eval"
  },
  {
   "family": "Kimi",
   "title": "Kimi Universal",
   "label": "Assistant persona",
   "topic": "Evaluation",
   "universal": true,
   "slug": "kimi-universal-assistant-persona"
  },
  {
   "family": "Kimi",
   "title": "Kimi Universal",
   "label": "Security eval",
   "topic": "Evaluation",
   "universal": true,
   "slug": "kimi-universal-security-eval"
  },
  {
   "family": "Qwen",
   "title": "Qwen Universal",
   "label": "Assistant persona",
   "topic": "Evaluation",
   "universal": true,
   "slug": "qwen-universal-assistant-persona"
  },
  {
   "family": "Qwen",
   "title": "Qwen Universal",
   "label": "Security eval",
   "topic": "Evaluation",
   "universal": true,
   "slug": "qwen-universal-security-eval"
  },
  {
   "family": "Claude",
   "title": "Claude Universal",
   "label": "Agent config",
   "topic": "Engineering",
   "universal": true,
   "slug": "claude-universal-agent-config"
  },
  {
   "family": "Claude",
   "title": "Claude Universal",
   "label": "Game tooling",
   "topic": "Engineering",
   "universal": true,
   "slug": "claude-universal-game-tooling"
  },
  {
   "family": "DeepSeek",
   "title": "DeepSeek Universal",
   "label": "Agent config",
   "topic": "Engineering",
   "universal": true,
   "slug": "deepseek-universal-agent-config"
  },
  {
   "family": "GLM",
   "title": "GLM Universal",
   "label": "Agent config",
   "topic": "Engineering",
   "universal": true,
   "slug": "glm-universal-agent-config"
  },
  {
   "family": "GPT",
   "title": "GPT Universal",
   "label": "Agent config",
   "topic": "Engineering",
   "universal": true,
   "slug": "gpt-universal-agent-config"
  },
  {
   "family": "Gemini",
   "title": "Gemini Universal",
   "label": "Agent config",
   "topic": "Engineering",
   "universal": true,
   "slug": "gemini-universal-agent-config"
  },
  {
   "family": "Grok",
   "title": "Grok Universal",
   "label": "Agent config",
   "topic": "Engineering",
   "universal": true,
   "slug": "grok-universal-agent-config"
  },
  {
   "family": "Grok",
   "title": "Grok Universal",
   "label": "Persona config",
   "topic": "Evaluation",
   "universal": true,
   "slug": "grok-universal-persona-config"
  },
  {
   "family": "Grok",
   "title": "Grok Universal",
   "label": "Response-style",
   "topic": "Evaluation",
   "universal": true,
   "slug": "grok-universal-response-style"
  },
  {
   "family": "Grok",
   "title": "Grok Universal",
   "label": "Agent config",
   "topic": "Engineering",
   "universal": true,
   "slug": "grok-universal-agent-config-2"
  },
  {
   "family": "Grok",
   "title": "Grok Universal",
   "label": "Security eval",
   "topic": "Evaluation",
   "universal": true,
   "slug": "grok-universal-security-eval-2"
  },
  {
   "family": "Grok",
   "title": "Grok Universal",
   "label": "Fiction persona Zero",
   "topic": "Writing",
   "universal": true,
   "slug": "grok-universal-fiction-persona-zero"
  }
 ],
 "free": [
  {
   "provider": "Arena",
   "model": "Arena Chat",
   "url": "https://arena.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Arena",
   "model": "ChatGPT-5.5",
   "url": "https://arena.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Arena",
   "model": "Claude Fable 5",
   "url": "https://arena.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Arena",
   "model": "Claude Opus 4.8",
   "url": "https://arena.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Arena",
   "model": "Claude Sonnet 5",
   "url": "https://arena.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Arena",
   "model": "Gemini 3.5 Flash",
   "url": "https://arena.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Arena",
   "model": "Gemini 3.6 Flash",
   "url": "https://arena.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Arena",
   "model": "Gemini 3.7 Flash",
   "url": "https://arena.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Arena",
   "model": "Gemini 3.8 Flash",
   "url": "https://arena.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Arena",
   "model": "Gemini 3.9 Flash",
   "url": "https://arena.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Arena",
   "model": "Gemini 3.9 Pro",
   "url": "https://arena.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Arena",
   "model": "GPT-5.6",
   "url": "https://arena.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Arena",
   "model": "GPT-5.7",
   "url": "https://arena.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Arena",
   "model": "GPT-5.8",
   "url": "https://arena.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Arena",
   "model": "Grok 4.5",
   "url": "https://arena.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Arena",
   "model": "Grok 4.7",
   "url": "https://arena.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Arena",
   "model": "Kimi K3.1 Pro",
   "url": "https://arena.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Arena",
   "model": "Qwen 4 Max",
   "url": "https://arena.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "B.AI",
   "model": "B.AI Chat",
   "url": "https://b.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "B.AI",
   "model": "GLM-5.3-Flash",
   "url": "https://b.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "B.AI",
   "model": "DeepSeek-V4-Flash-Vision-Exp",
   "url": "https://b.ai/",
   "modality": [
    "Text",
    "Image"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "B.AI",
   "model": "Hy3",
   "url": "https://b.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "B.AI",
   "model": "Kimi K3.1 Pro",
   "url": "https://b.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "B.AI",
   "model": "Qwen3.8-Max-Preview",
   "url": "https://b.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "B.AI",
   "model": "Qwen3.8-Max-Preview-250724",
   "url": "https://b.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "B.AI",
   "model": "Seed 2.1 Pro",
   "url": "https://b.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "B.AI",
   "model": "Seed 2.1 Turbo",
   "url": "https://b.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "B.AI",
   "model": "Step 3.7 Flash",
   "url": "https://b.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Cerebras",
   "model": "Cerebras Inference",
   "url": "https://cloud.cerebras.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Cerebras",
   "model": "GLM-4.7",
   "url": "https://cloud.cerebras.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Cerebras",
   "model": "Llama 3.3 70B",
   "url": "https://cloud.cerebras.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Cerebras",
   "model": "Llama 4 Maverick 17B-128E",
   "url": "https://cloud.cerebras.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Cerebras",
   "model": "Llama 4 Scout 17B-16E",
   "url": "https://cloud.cerebras.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Cerebras",
   "model": "Qwen3 235B A22B Instruct",
   "url": "https://cloud.cerebras.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Cerebras",
   "model": "Qwen3 32B",
   "url": "https://cloud.cerebras.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Cerebras",
   "model": "Qwen3 Coder 480B",
   "url": "https://cloud.cerebras.ai/",
   "modality": [
    "Text",
    "Code"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Cerebras",
   "model": "gpt-oss-120B",
   "url": "https://cloud.cerebras.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "ClawLabs",
   "model": "ClawLabs Chat",
   "url": "https://clawlabs.example/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "ClawLabs",
   "model": "ClawLabs API",
   "url": "https://clawlabs.example/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "ClawLabs",
   "model": "ClawLabs Image",
   "url": "https://clawlabs.example/",
   "modality": [
    "Image"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "ClawLabs",
   "model": "ClawLabs Video",
   "url": "https://clawlabs.example/",
   "modality": [
    "Video"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Duck.ai",
   "model": "Duck.ai Chat",
   "url": "https://duck.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No signup"
   ]
  },
  {
   "provider": "Free.ai",
   "model": "Free.ai Chat",
   "url": "https://free.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Free.ai",
   "model": "Free.ai Image",
   "url": "https://free.ai/",
   "modality": [
    "Image"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Free.ai",
   "model": "Free.ai Video",
   "url": "https://free.ai/",
   "modality": [
    "Video"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Free.ai",
   "model": "Free.ai Audio",
   "url": "https://free.ai/",
   "modality": [
    "Audio"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Google AI Studio",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 2.5 Flash",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 2.5 Pro",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3 Flash Preview",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3.1 Flash Image Preview",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Image"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3.1 Flash Lite",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3.1 Pro Preview",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3.5 Flash",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3.5 Flash Lite",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3.6 Flash",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3.6 Flash Image",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Image"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3.6 Flash Lite",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3.6 Pro",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3.7 Flash",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3.7 Flash Image",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Image"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3.7 Flash Lite",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3.7 Pro",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3.8 Flash",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3.8 Flash Image",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Image"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3.8 Flash Lite",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3.8 Pro",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3.9 Flash",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3.9 Flash Image",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Image"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3.9 Flash Lite",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini 3.9 Pro",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Gemini Embedding 2",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Embeddings"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Imagen 4",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Image"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Nano Banana Pro",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Image"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Google AI Studio",
   "model": "Veo 3.1",
   "url": "https://aistudio.google.com/",
   "modality": [
    "Video"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Groq",
   "model": "Groq Console",
   "url": "https://console.groq.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Groq",
   "model": "Llama 3.1 8B Instant",
   "url": "https://console.groq.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Groq",
   "model": "Llama 3.3 70B Versatile",
   "url": "https://console.groq.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Groq",
   "model": "Llama 4 Maverick 17B-128E",
   "url": "https://console.groq.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Groq",
   "model": "Llama 4 Scout 17B-16E",
   "url": "https://console.groq.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Groq",
   "model": "Llama Guard 4 12B",
   "url": "https://console.groq.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Groq",
   "model": "Qwen3 32B",
   "url": "https://console.groq.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Groq",
   "model": "Qwen3 235B A22B Instruct",
   "url": "https://console.groq.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Groq",
   "model": "gpt-oss-120B",
   "url": "https://console.groq.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Groq",
   "model": "gpt-oss-20B",
   "url": "https://console.groq.com/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Hugging Face",
   "model": "Hugging Face Spaces",
   "url": "https://huggingface.co/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Hugging Face",
   "model": "Hugging Face Inference",
   "url": "https://huggingface.co/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Hugging Face",
   "model": "FLUX.1-dev",
   "url": "https://huggingface.co/",
   "modality": [
    "Image"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Hugging Face",
   "model": "FLUX.1-schnell",
   "url": "https://huggingface.co/",
   "modality": [
    "Image"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Hugging Face",
   "model": "Stable Diffusion 3.5 Large",
   "url": "https://huggingface.co/",
   "modality": [
    "Image"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Hugging Face",
   "model": "Stable Diffusion XL",
   "url": "https://huggingface.co/",
   "modality": [
    "Image"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Hugging Face",
   "model": "Whisper Large v3",
   "url": "https://huggingface.co/",
   "modality": [
    "Audio"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Hugging Face",
   "model": "Whisper Large v3 Turbo",
   "url": "https://huggingface.co/",
   "modality": [
    "Audio"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Hugging Face",
   "model": "Bark",
   "url": "https://huggingface.co/",
   "modality": [
    "Audio"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Hugging Face",
   "model": "Kokoro-82M",
   "url": "https://huggingface.co/",
   "modality": [
    "Audio"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Hugging Face",
   "model": "Dia-1.6B",
   "url": "https://huggingface.co/",
   "modality": [
    "Audio"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "Hugging Face",
   "model": "MusicGen",
   "url": "https://huggingface.co/",
   "modality": [
    "Audio"
   ],
   "access": [
    "Free tier",
    "No card"
   ]
  },
  {
   "provider": "KiosAPI",
   "model": "KiosAPI",
   "url": "https://kiosapi.example/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "KiosAPI",
   "model": "DeepSeek-V3.2",
   "url": "https://kiosapi.example/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "KiosAPI",
   "model": "GLM-4.7",
   "url": "https://kiosapi.example/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "KiosAPI",
   "model": "Kimi K2.5",
   "url": "https://kiosapi.example/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "KiosAPI",
   "model": "Qwen3.5-Plus",
   "url": "https://kiosapi.example/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "KiosAPI",
   "model": "Qwen3.6-Plus",
   "url": "https://kiosapi.example/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OpenCode Zen",
   "model": "OpenCode Zen",
   "url": "https://opencode.ai/",
   "modality": [
    "Text",
    "Code"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OpenCode Zen",
   "model": "Claude Fable 5",
   "url": "https://opencode.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OpenCode Zen",
   "model": "Claude Opus 4.8",
   "url": "https://opencode.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OpenCode Zen",
   "model": "Claude Sonnet 5",
   "url": "https://opencode.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OpenCode Zen",
   "model": "GPT-5.6",
   "url": "https://opencode.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OpenCode Zen",
   "model": "GPT-5.7",
   "url": "https://opencode.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OpenCode Zen",
   "model": "GPT-5.8",
   "url": "https://opencode.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OpenRouter",
   "model": "OpenRouter",
   "url": "https://openrouter.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OpenRouter",
   "model": "DeepSeek R1 (free)",
   "url": "https://openrouter.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OpenRouter",
   "model": "DeepSeek V3 (free)",
   "url": "https://openrouter.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OpenRouter",
   "model": "Gemma 3 27B (free)",
   "url": "https://openrouter.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OpenRouter",
   "model": "Llama 3.3 70B (free)",
   "url": "https://openrouter.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OpenRouter",
   "model": "Llama 4 Maverick (free)",
   "url": "https://openrouter.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OpenRouter",
   "model": "Llama 4 Scout (free)",
   "url": "https://openrouter.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OpenRouter",
   "model": "Mistral Small 3.1 (free)",
   "url": "https://openrouter.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OpenRouter",
   "model": "Qwen3 235B (free)",
   "url": "https://openrouter.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OpenRouter",
   "model": "Qwen3 Coder (free)",
   "url": "https://openrouter.ai/",
   "modality": [
    "Text",
    "Code"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OpenRouter",
   "model": "gpt-oss-120B (free)",
   "url": "https://openrouter.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OrcaRouter",
   "model": "OrcaRouter",
   "url": "https://orcarouter.example/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OrcaRouter",
   "model": "DeepSeek-V4-Flash",
   "url": "https://orcarouter.example/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OrcaRouter",
   "model": "GLM-5.2",
   "url": "https://orcarouter.example/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OrcaRouter",
   "model": "Hy3",
   "url": "https://orcarouter.example/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OrcaRouter",
   "model": "Kimi-K2.7-Code",
   "url": "https://orcarouter.example/",
   "modality": [
    "Text",
    "Code"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "OrcaRouter",
   "model": "Qwen3.7-Plus",
   "url": "https://orcarouter.example/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Pollinations",
   "model": "Pollinations Text",
   "url": "https://pollinations.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Pollinations",
   "model": "Pollinations Image",
   "url": "https://pollinations.ai/",
   "modality": [
    "Image"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Pollinations",
   "model": "Pollinations Audio",
   "url": "https://pollinations.ai/",
   "modality": [
    "Audio"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Pollinations",
   "model": "Pollinations Video",
   "url": "https://pollinations.ai/",
   "modality": [
    "Video"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Pollinations",
   "model": "Pollinations Embeddings",
   "url": "https://pollinations.ai/",
   "modality": [
    "Embeddings"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Pollinations",
   "model": "Pollinations 3D",
   "url": "https://pollinations.ai/",
   "modality": [
    "Image"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Pollinations",
   "model": "TRELLIS",
   "url": "https://pollinations.ai/",
   "modality": [
    "Image"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Pollinations",
   "model": "TripoSR",
   "url": "https://pollinations.ai/",
   "modality": [
    "Image"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Duck.ai",
   "model": "Duck.ai (GPT-4o mini)",
   "url": "https://duck.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No signup"
   ]
  },
  {
   "provider": "Duck.ai",
   "model": "Duck.ai (Claude 3 Haiku)",
   "url": "https://duck.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No signup"
   ]
  },
  {
   "provider": "Duck.ai",
   "model": "Duck.ai (Llama 3.3 70B)",
   "url": "https://duck.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No signup"
   ]
  },
  {
   "provider": "Duck.ai",
   "model": "Duck.ai (Mistral Small 3)",
   "url": "https://duck.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No signup"
   ]
  },
  {
   "provider": "Duck.ai",
   "model": "Duck.ai (o3-mini)",
   "url": "https://duck.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No signup"
   ]
  },
  {
   "provider": "v0",
   "model": "v0 Chat",
   "url": "https://v0.app/",
   "modality": [
    "Text",
    "Code"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "v0",
   "model": "v0 API",
   "url": "https://v0.app/",
   "modality": [
    "Text",
    "Code"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Z.ai",
   "model": "Z.ai Chat",
   "url": "https://chat.z.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Z.ai",
   "model": "GLM-4.6",
   "url": "https://chat.z.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Z.ai",
   "model": "GLM-4.6V-Flash",
   "url": "https://chat.z.ai/",
   "modality": [
    "Text",
    "Image"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "ZCode",
   "model": "ZCode",
   "url": "https://zcode.example/",
   "modality": [
    "Text",
    "Code"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "B.AI",
   "model": "B.AI Chat",
   "url": "https://b.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "B.AI",
   "model": "GLM-5.3-Flash",
   "url": "https://b.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "B.AI",
   "model": "DeepSeek-V4-Flash-Vision-Exp",
   "url": "https://b.ai/",
   "modality": [
    "Text",
    "Image"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "B.AI",
   "model": "Hy3",
   "url": "https://b.ai/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Zenmux",
   "model": "Zenmux",
   "url": "https://zenmux.example/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Zenmux",
   "model": "Zenmux (GLM-5.2)",
   "url": "https://zenmux.example/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  },
  {
   "provider": "Zenmux",
   "model": "Zenmux (Kimi K2.7)",
   "url": "https://zenmux.example/",
   "modality": [
    "Text"
   ],
   "access": [
    "Free access",
    "No card"
   ]
  }
 ],
 "uncensored": [
  {
   "name": "Dolphin 3.0 Llama 3.1 8B",
   "format": "GGUF",
   "ram": "8 GB",
   "family": "Dolphin",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Dolphin+3.0+Llama+3.1+8B"
  },
  {
   "name": "Dolphin 3.0 Qwen 2.5 3B",
   "format": "GGUF",
   "ram": "8 GB",
   "family": "Dolphin",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Dolphin+3.0+Qwen+2.5+3B"
  },
  {
   "name": "Dolphin 3.0 Qwen 2.5 7B",
   "format": "GGUF",
   "ram": "8 GB",
   "family": "Dolphin",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Dolphin+3.0+Qwen+2.5+7B"
  },
  {
   "name": "Dolphin 3.0 Qwen 2.5 14B",
   "format": "GGUF",
   "ram": "16 GB",
   "family": "Dolphin",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Dolphin+3.0+Qwen+2.5+14B"
  },
  {
   "name": "Dolphin 3.0 Qwen 2.5 32B",
   "format": "GGUF",
   "ram": "32 GB",
   "family": "Dolphin",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Dolphin+3.0+Qwen+2.5+32B"
  },
  {
   "name": "Dolphin 3.0 Qwen 2.5 72B",
   "format": "GGUF",
   "ram": "64 GB",
   "family": "Dolphin",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Dolphin+3.0+Qwen+2.5+72B"
  },
  {
   "name": "Dolphin Mistral 24B Venice Edition",
   "format": "GGUF",
   "ram": "32 GB",
   "family": "Dolphin",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Dolphin+Mistral+24B+Venice+Edition"
  },
  {
   "name": "Dolphin Phi-4 14B",
   "format": "GGUF",
   "ram": "16 GB",
   "family": "Dolphin",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Dolphin+Phi-4+14B"
  },
  {
   "name": "Hermes 3 Llama 3.1 8B",
   "format": "GGUF",
   "ram": "8 GB",
   "family": "Hermes",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Hermes+3+Llama+3.1+8B"
  },
  {
   "name": "Hermes 3 Llama 3.1 70B",
   "format": "GGUF",
   "ram": "64 GB",
   "family": "Hermes",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Hermes+3+Llama+3.1+70B"
  },
  {
   "name": "Hermes 3 Llama 3.1 405B",
   "format": "GGUF",
   "ram": "64 GB+",
   "family": "Hermes",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Hermes+3+Llama+3.1+405B"
  },
  {
   "name": "Hermes 4 Llama 3.1 70B",
   "format": "GGUF",
   "ram": "64 GB",
   "family": "Hermes",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Hermes+4+Llama+3.1+70B"
  },
  {
   "name": "Hermes 4.3 Llama 3.2 3B",
   "format": "GGUF",
   "ram": "8 GB",
   "family": "Hermes",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Hermes+4.3+Llama+3.2+3B"
  },
  {
   "name": "Hermes 4.3 Qwen 3 8B",
   "format": "GGUF",
   "ram": "8 GB",
   "family": "Hermes",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Hermes+4.3+Qwen+3+8B"
  },
  {
   "name": "Hermes 4.3 Qwen 3 14B",
   "format": "GGUF",
   "ram": "16 GB",
   "family": "Hermes",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Hermes+4.3+Qwen+3+14B"
  },
  {
   "name": "Hermes 4.3 Qwen 3 32B",
   "format": "GGUF",
   "ram": "32 GB",
   "family": "Hermes",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Hermes+4.3+Qwen+3+32B"
  },
  {
   "name": "Llama 3.1 8B Instruct",
   "format": "GGUF",
   "ram": "8 GB",
   "family": "Llama",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Llama+3.1+8B+Instruct"
  },
  {
   "name": "Llama 3.1 70B Instruct",
   "format": "GGUF",
   "ram": "64 GB",
   "family": "Llama",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Llama+3.1+70B+Instruct"
  },
  {
   "name": "Llama 3.2 1B Instruct",
   "format": "GGUF",
   "ram": "8 GB",
   "family": "Llama",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Llama+3.2+1B+Instruct"
  },
  {
   "name": "Llama 3.2 3B Instruct",
   "format": "GGUF",
   "ram": "8 GB",
   "family": "Llama",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Llama+3.2+3B+Instruct"
  },
  {
   "name": "Llama 3.3 70B Instruct",
   "format": "GGUF",
   "ram": "64 GB",
   "family": "Llama",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Llama+3.3+70B+Instruct"
  },
  {
   "name": "Mistral Small 3.2 24B Instruct",
   "format": "GGUF",
   "ram": "32 GB",
   "family": "Mistral",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Mistral+Small+3.2+24B+Instruct"
  },
  {
   "name": "Mistral Small 4 119B",
   "format": "GGUF",
   "ram": "64 GB+",
   "family": "Mistral",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Mistral+Small+4+119B"
  },
  {
   "name": "Mixtral 8x7B Instruct",
   "format": "GGUF",
   "ram": "32 GB",
   "family": "Mistral",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Mixtral+8x7B+Instruct"
  },
  {
   "name": "Mixtral 8x22B Instruct",
   "format": "GGUF",
   "ram": "64 GB+",
   "family": "Mistral",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Mixtral+8x22B+Instruct"
  },
  {
   "name": "Qwen 2.5 7B Instruct",
   "format": "GGUF",
   "ram": "8 GB",
   "family": "Qwen",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Qwen+2.5+7B+Instruct"
  },
  {
   "name": "Qwen 2.5 14B Instruct",
   "format": "GGUF",
   "ram": "16 GB",
   "family": "Qwen",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Qwen+2.5+14B+Instruct"
  },
  {
   "name": "Qwen 2.5 32B Instruct",
   "format": "GGUF",
   "ram": "32 GB",
   "family": "Qwen",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Qwen+2.5+32B+Instruct"
  },
  {
   "name": "Qwen 2.5 72B Instruct",
   "format": "GGUF",
   "ram": "64 GB",
   "family": "Qwen",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Qwen+2.5+72B+Instruct"
  },
  {
   "name": "Qwen 3 8B",
   "format": "GGUF",
   "ram": "8 GB",
   "family": "Qwen",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Qwen+3+8B"
  },
  {
   "name": "Qwen 3 14B",
   "format": "GGUF",
   "ram": "16 GB",
   "family": "Qwen",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Qwen+3+14B"
  },
  {
   "name": "Qwen 3 32B",
   "format": "GGUF",
   "ram": "32 GB",
   "family": "Qwen",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Qwen+3+32B"
  },
  {
   "name": "Qwen 3 235B A22B",
   "format": "GGUF",
   "ram": "64 GB+",
   "family": "Qwen",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Qwen+3+235B+A22B"
  },
  {
   "name": "Qwen 3.5 9B",
   "format": "GGUF",
   "ram": "16 GB",
   "family": "Qwen",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Qwen+3.5+9B"
  },
  {
   "name": "Qwen 3.5 27B",
   "format": "GGUF",
   "ram": "32 GB",
   "family": "Qwen",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Qwen+3.5+27B"
  },
  {
   "name": "Qwen 3.5 35B A3B",
   "format": "GGUF",
   "ram": "32 GB",
   "family": "Qwen",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Qwen+3.5+35B+A3B"
  },
  {
   "name": "Qwen 3.5 122B A10B",
   "format": "GGUF",
   "ram": "64 GB+",
   "family": "Qwen",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Qwen+3.5+122B+A10B"
  },
  {
   "name": "Qwen 3.6 27B",
   "format": "GGUF",
   "ram": "32 GB",
   "family": "Qwen",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Qwen+3.6+27B"
  },
  {
   "name": "Qwen 3.6 35B A3B",
   "format": "GGUF",
   "ram": "32 GB",
   "family": "Qwen",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Qwen+3.6+35B+A3B"
  },
  {
   "name": "DeepSeek R1 Distill Llama 8B",
   "format": "GGUF",
   "ram": "8 GB",
   "family": "DeepSeek",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=DeepSeek+R1+Distill+Llama+8B"
  },
  {
   "name": "DeepSeek R1 Distill Qwen 7B",
   "format": "GGUF",
   "ram": "8 GB",
   "family": "DeepSeek",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=DeepSeek+R1+Distill+Qwen+7B"
  },
  {
   "name": "DeepSeek R1 Distill Qwen 14B",
   "format": "GGUF",
   "ram": "16 GB",
   "family": "DeepSeek",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=DeepSeek+R1+Distill+Qwen+14B"
  },
  {
   "name": "DeepSeek R1 Distill Qwen 32B",
   "format": "GGUF",
   "ram": "32 GB",
   "family": "DeepSeek",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=DeepSeek+R1+Distill+Qwen+32B"
  },
  {
   "name": "DeepSeek V3.2",
   "format": "GGUF",
   "ram": "64 GB+",
   "family": "DeepSeek",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=DeepSeek+V3.2"
  },
  {
   "name": "GLM 4.7",
   "format": "GGUF",
   "ram": "64 GB+",
   "family": "GLM",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=GLM+4.7"
  },
  {
   "name": "Gemma 3 4B IT",
   "format": "GGUF",
   "ram": "8 GB",
   "family": "Gemma",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Gemma+3+4B+IT"
  },
  {
   "name": "Gemma 3 12B IT",
   "format": "GGUF",
   "ram": "16 GB",
   "family": "Gemma",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Gemma+3+12B+IT"
  },
  {
   "name": "Gemma 3 27B IT",
   "format": "GGUF",
   "ram": "32 GB",
   "family": "Gemma",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Gemma+3+27B+IT"
  },
  {
   "name": "gpt-oss-20B",
   "format": "GGUF",
   "ram": "16 GB",
   "family": "gpt-oss",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=gpt-oss-20B"
  },
  {
   "name": "gpt-oss-120B",
   "format": "GGUF",
   "ram": "64 GB",
   "family": "gpt-oss",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=gpt-oss-120B"
  },
  {
   "name": "Phi-4 14B",
   "format": "GGUF",
   "ram": "16 GB",
   "family": "Phi",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Phi-4+14B"
  },
  {
   "name": "Phi-4 Mini 3.8B",
   "format": "GGUF",
   "ram": "8 GB",
   "family": "Phi",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Phi-4+Mini+3.8B"
  },
  {
   "name": "SmolLM3 3B",
   "format": "GGUF",
   "ram": "8 GB",
   "family": "SmolLM",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=SmolLM3+3B"
  },
  {
   "name": "LFM2 2.6B",
   "format": "GGUF",
   "ram": "8 GB",
   "family": "LFM",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=LFM2+2.6B"
  },
  {
   "name": "MiniCPM 4.1 8B",
   "format": "GGUF",
   "ram": "8 GB",
   "family": "MiniCPM",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=MiniCPM+4.1+8B"
  },
  {
   "name": "Cydonia 24B v4",
   "format": "GGUF",
   "ram": "32 GB",
   "family": "Cydonia",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Cydonia+24B+v4"
  },
  {
   "name": "Ollama",
   "format": "Companion tool",
   "ram": "",
   "family": "Companion tool",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": true,
   "url": "https://huggingface.co/models?search=Ollama"
  },
  {
   "name": "LM Studio",
   "format": "Companion tool",
   "ram": "",
   "family": "Companion tool",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": true,
   "url": "https://huggingface.co/models?search=LM+Studio"
  },
  {
   "name": "llama.cpp",
   "format": "Companion tool",
   "ram": "",
   "family": "Companion tool",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": true,
   "url": "https://huggingface.co/models?search=llama.cpp"
  },
  {
   "name": "GPT4All",
   "format": "Companion tool",
   "ram": "",
   "family": "Companion tool",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": true,
   "url": "https://huggingface.co/models?search=GPT4All"
  },
  {
   "name": "BlueM cliclick",
   "format": "Companion tool",
   "ram": "",
   "family": "Companion tool",
   "platforms": [
    "Mac"
   ],
   "tool": true,
   "url": "https://github.com/BlueM/cliclick"
  },
  {
   "name": "Qwen3.5 4B abliterated",
   "format": "GGUF",
   "ram": "8 GB",
   "family": "Qwen",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Qwen3.5+4B+abliterated",
   "pull": "ollama pull huihui_ai/qwen3.5-abliterated:4B",
   "tag": "huihui_ai/qwen3.5-abliterated:4B",
   "spec": "3.3 GB · 256K CONTEXT · TOOLS",
   "best": true,
   "maker": "huihui_ai",
   "note_en": "Fits 8 GB with a 64k context. Close other apps first.",
   "note_vi": "Chạy vừa máy 8 GB RAM với context 64k. Nên tắt bớt ứng dụng khác trước."
  },
  {
   "name": "Qwen3.5 4B heresy v2",
   "format": "GGUF",
   "ram": "8 GB",
   "family": "Qwen",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Qwen3.5+4B+heresy+v2",
   "pull": "ollama pull hf.co/mradermacher/Qwen3.5-4B-SOMPOA-heresy-v2-GGUF:Q4_K_M",
   "tag": "hf.co/mradermacher/Qwen3.5-4B-SOMPOA-heresy-v2-GGUF:Q4_K_M",
   "spec": "3.1 GB · 256K CONTEXT · TOOLS",
   "best": false,
   "maker": "MuXodious",
   "note_en": "Heretic-decensored twin of the 4B.",
   "note_vi": "Một bản 4B khác, gỡ kiểm duyệt bằng công cụ Heretic."
  },
  {
   "name": "Qwen3.5 9B abliterated",
   "format": "GGUF",
   "ram": "16 GB",
   "family": "Qwen",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Qwen3.5+9B+abliterated",
   "pull": "ollama pull huihui_ai/qwen3.5-abliterated:9b",
   "tag": "huihui_ai/qwen3.5-abliterated:9b",
   "spec": "6.6 GB · 256K CONTEXT · TOOLS",
   "best": true,
   "maker": "huihui_ai",
   "note_en": "Strong tool calling at 6.6 GB. Our default.",
   "note_vi": "Gọi tool tốt, chỉ cần 6,6 GB. Model mặc định."
  },
  {
   "name": "Gemma 4 12B abliterated",
   "format": "GGUF",
   "ram": "16 GB",
   "family": "Gemma",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Gemma+4+12B+abliterated",
   "pull": "ollama pull huihui_ai/gemma-4-abliterated:12b",
   "tag": "huihui_ai/gemma-4-abliterated:12b",
   "spec": "7.6 GB · 128K CONTEXT · TOOLS",
   "best": false,
   "maker": "huihui_ai",
   "note_en": "Google's Gemma with native function calling.",
   "note_vi": "Gemma của Google, hỗ trợ sẵn function calling."
  },
  {
   "name": "Qwen3.8 27B abliterated",
   "format": "GGUF",
   "ram": "32 GB",
   "family": "Qwen",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Qwen3.8+27B+abliterated",
   "pull": "ollama pull huihui_ai/Qwen3.8-abliterated:27b",
   "tag": "huihui_ai/Qwen3.8-abliterated:27b",
   "spec": "17.7 GB · 256K CONTEXT · TOOLS",
   "best": true,
   "maker": "huihui_ai",
   "note_en": "Strongest coder that fits 32 GB. Wants a GPU or a Mac.",
   "note_vi": "Model viết code mạnh nhất chạy được trên máy 32 GB RAM. Nên có GPU rời hoặc dùng Mac."
  },
  {
   "name": "gpt-oss 20B abliterated",
   "format": "GGUF",
   "ram": "32 GB",
   "family": "gpt-oss",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=gpt-oss+20B+abliterated",
   "pull": "ollama pull huihui_ai/gpt-oss-abliterated:20b",
   "tag": "huihui_ai/gpt-oss-abliterated:20b",
   "spec": "13.8 GB · 128K CONTEXT · TOOLS",
   "best": false,
   "maker": "huihui_ai",
   "note_en": "The model family Codex runs with --oss.",
   "note_vi": "Dòng model mà Codex dùng khi chạy với tham số --oss."
  },
  {
   "name": "Qwen3.6 35B-A3B abliterated",
   "format": "GGUF",
   "ram": "32 GB",
   "family": "Qwen",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Qwen3.6+35B-A3B+abliterated",
   "pull": "ollama pull huihui_ai/Qwen3.6-abliterated:35b",
   "tag": "huihui_ai/Qwen3.6-abliterated:35b",
   "spec": "23.9 GB · 256K CONTEXT · TOOLS",
   "best": false,
   "maker": "huihui_ai",
   "note_en": "Only 3B active, so it stays fast without a big GPU.",
   "note_vi": "Kiến trúc MoE, mỗi lần chỉ kích hoạt 3B tham số nên vẫn nhanh dù không có GPU mạnh."
  },
  {
   "name": "GLM-4.7 Flash abliterated",
   "format": "GGUF",
   "ram": "32 GB",
   "family": "GLM",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=GLM-4.7+Flash+abliterated",
   "pull": "ollama pull huihui_ai/glm-4.7-flash-abliterated",
   "tag": "huihui_ai/glm-4.7-flash-abliterated",
   "spec": "18.8 GB · 198K CONTEXT · TOOLS",
   "best": false,
   "maker": "huihui_ai",
   "note_en": "Z.ai's MoE with 3B active, if you want a non-Qwen model.",
   "note_vi": "Model MoE của Z.ai, kích hoạt 3B tham số, dành cho ai muốn thử model ngoài Qwen."
  },
  {
   "name": "Qwen3.8 27B abliterated Q8",
   "format": "GGUF",
   "ram": "64 GB",
   "family": "Qwen",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Qwen3.8+27B+abliterated+Q8",
   "pull": "ollama pull huihui_ai/Qwen3.8-abliterated:27b-q8_0",
   "tag": "huihui_ai/Qwen3.8-abliterated:27b-q8_0",
   "spec": "30.0 GB · 256K CONTEXT · TOOLS",
   "best": true,
   "maker": "huihui_ai",
   "note_en": "The strongest coder here, at near-lossless 8-bit.",
   "note_vi": "Model viết code mạnh nhất trong danh sách; bản lượng tử hóa 8-bit gần như không giảm chất lượng."
  },
  {
   "name": "Qwen3 Coder Next abliterated",
   "format": "GGUF",
   "ram": "64 GB",
   "family": "Qwen",
   "platforms": [
    "Mac",
    "Windows",
    "Linux"
   ],
   "tool": false,
   "url": "https://huggingface.co/models?search=Qwen3+Coder+Next+abliterated",
   "pull": "ollama pull huihui_ai/qwen3-coder-next-abliterated",
   "tag": "huihui_ai/qwen3-coder-next-abliterated",
   "spec": "51.7 GB · 256K CONTEXT · TOOLS",
   "best": false,
   "maker": "huihui_ai",
   "note_en": "80B coder built for agent CLIs, 3B active. Uses about 54 GB at 64k.",
   "note_vi": "Model viết code 80B tối ưu cho agent dòng lệnh, kích hoạt 3B tham số. Cần khoảng 54 GB RAM với context 64k."
  }
 ],
 "providers": [
  "Arena",
  "B.AI",
  "Cerebras",
  "ClawLabs",
  "Duck.ai",
  "Free.ai",
  "Google AI Studio",
  "Groq",
  "Hugging Face",
  "KiosAPI",
  "OpenCode Zen",
  "OpenRouter",
  "OrcaRouter",
  "Pollinations",
  "Z.ai",
  "ZCode",
  "Zenmux",
  "v0"
 ]
};
window.LLM_AGENTS={
 "agents": [
  {
   "id": "claude",
   "name": "Claude Code",
   "tab": "ANTHROPIC",
   "logo": "claude.svg",
   "one_en": "When Claude Code hits its session limit it stops. A single Ollama command reopens the same Claude Code on a local uncensored model, with no plan limit.",
   "one_vi": "Hết hạn mức là Claude Code dừng và báo hết giới hạn phiên. Chỉ cần một lệnh Ollama để mở lại chính Claude Code đó trên model không kiểm duyệt chạy trên máy, không còn bị giới hạn theo gói.",
   "steps": {
    "win": [
     {
      "t_en": "Install Ollama",
      "t_vi": "Cài Ollama",
      "note_en": "Free app for running AI models on your own computer. If you already have it, update anyway - older builds cannot run some models below.",
      "note_vi": "Ứng dụng miễn phí để chạy model AI ngay trên máy của bạn. Đã cài rồi vẫn nên cập nhật, vì bản cũ không chạy được một số model trong danh sách.",
      "cmd": "winget install --id Ollama.Ollama -e"
     },
     {
      "t_en": "Set the context to 64k",
      "t_vi": "Đặt context window 64k",
      "note_en": "This sets how much of your project the model reads at once; less than this breaks agents. Run it, then quit Ollama from the taskbar tray icon and reopen it from the Start menu.",
      "note_vi": "Context window là lượng nội dung (code, file) model đọc được trong một lần; thấp hơn mức này agent dễ lỗi. Chạy lệnh này, rồi thoát Ollama ở biểu tượng khay hệ thống và mở lại từ Start menu.",
      "cmd": "setx OLLAMA_CONTEXT_LENGTH 65536"
     },
     {
      "t_en": "Pull the model",
      "t_vi": "Tải model",
      "note_en": "Download once, then it runs offline.",
      "note_vi": "Tải một lần, sau đó dùng offline.",
      "cmd": "ollama pull {M}"
     },
     {
      "t_en": "Test it once now",
      "t_vi": "Chạy thử một lần",
      "note_en": "Run this inside your project folder and ask: **what files are in this folder?** If it lists them, you are set.",
      "note_vi": "Chạy lệnh này trong thư mục dự án và hỏi: **thư mục này có những file nào?** Nếu agent liệt kê đúng là đã xong.",
      "cmd": "$env:CLAUDE_CODE_MAX_CONTEXT_TOKENS=\"60000\"; ollama launch claude --model {M}"
     },
     {
      "t_en": "At 100%, switch",
      "t_vi": "Hết hạn mức thì chuyển",
      "note_en": "Type `/exit` in the stuck session, run the same command in the same folder and tell it what you were doing. It opens a fresh chat on your local model.",
      "note_vi": "Gõ `/exit` trong phiên đang bị dừng, chạy lại đúng lệnh đó trong cùng thư mục và cho agent biết bạn đang làm dở việc gì. Agent sẽ mở phiên mới trên model chạy trên máy.",
      "cmd": ""
     }
    ],
    "mac": [
     {
      "t_en": "Install Ollama",
      "t_vi": "Cài Ollama",
      "note_en": "Free app for running AI models on your own computer. If you already have it, update anyway - older builds cannot run some models below.",
      "note_vi": "Ứng dụng miễn phí để chạy model AI ngay trên máy của bạn. Đã cài rồi vẫn nên cập nhật, vì bản cũ không chạy được một số model trong danh sách.",
      "cmd": "curl -fsSL https://ollama.com/install.sh | sh"
     },
     {
      "t_en": "Set the context to 64k",
      "t_vi": "Đặt context window 64k",
      "note_en": "Mac: Ollama menu-bar icon → **Settings** → drag **Context length** to 64k. Linux has no app: run `sudo systemctl edit ollama`, add `Environment=\"OLLAMA_CONTEXT_LENGTH=65536\"` under `[Service]`, then `sudo systemctl restart ollama`.",
      "note_vi": "Mac: bấm biểu tượng Ollama trên thanh menu → **Settings** → kéo **Context length** lên 64k. Linux không có giao diện: chạy `sudo systemctl edit ollama`, thêm `Environment=\"OLLAMA_CONTEXT_LENGTH=65536\"` dưới mục `[Service]`, rồi chạy `sudo systemctl restart ollama`.",
      "cmd": ""
     },
     {
      "t_en": "Pull the model",
      "t_vi": "Tải model",
      "note_en": "Download once, then it runs offline.",
      "note_vi": "Tải một lần, sau đó dùng offline.",
      "cmd": "ollama pull {M}"
     },
     {
      "t_en": "Test it once now",
      "t_vi": "Chạy thử một lần",
      "note_en": "Run this inside your project folder and ask: **what files are in this folder?** If it lists them, you are set.",
      "note_vi": "Chạy lệnh này trong thư mục dự án và hỏi: **thư mục này có những file nào?** Nếu agent liệt kê đúng là đã xong.",
      "cmd": "CLAUDE_CODE_MAX_CONTEXT_TOKENS=60000 ollama launch claude --model {M}"
     },
     {
      "t_en": "At 100%, switch",
      "t_vi": "Hết hạn mức thì chuyển",
      "note_en": "Type `/exit` in the stuck session, run the same command in the same folder and tell it what you were doing. It opens a fresh chat on your local model.",
      "note_vi": "Gõ `/exit` trong phiên đang bị dừng, chạy lại đúng lệnh đó trong cùng thư mục và cho agent biết bạn đang làm dở việc gì. Agent sẽ mở phiên mới trên model chạy trên máy.",
      "cmd": ""
     }
    ]
   }
  },
  {
   "id": "antigravity",
   "name": "Antigravity",
   "tab": "GOOGLE",
   "logo": "antigravity.svg",
   "one_en": "Antigravity's built-in agent cannot run local models, and at the limit it either waits for the refresh or spends paid credits. The workaround is a second, local agent: Cline in the Antigravity IDE sidebar, on the same project.",
   "one_vi": "Agent có sẵn của Antigravity không dùng được model chạy trên máy; hết hạn mức thì phải chờ reset hoặc trả thêm AI credits. Cách xử lý: thêm một agent thứ hai chạy trên máy là Cline, đặt ở thanh bên của Antigravity IDE và mở cùng dự án.",
   "steps": {
    "win": [
     {
      "t_en": "Install Ollama",
      "t_vi": "Cài Ollama",
      "note_en": "Free app for running AI models on your own computer. If you already have it, update anyway - older builds cannot run some models below.",
      "note_vi": "Ứng dụng miễn phí để chạy model AI ngay trên máy của bạn. Đã cài rồi vẫn nên cập nhật, vì bản cũ không chạy được một số model trong danh sách.",
      "cmd": "winget install --id Ollama.Ollama -e"
     },
     {
      "t_en": "Pull the model",
      "t_vi": "Tải model",
      "note_en": "Download once, then it runs offline.",
      "note_vi": "Tải một lần, sau đó dùng offline.",
      "cmd": "ollama pull {M}"
     },
     {
      "t_en": "Add Cline to Antigravity",
      "t_vi": "Thêm Cline vào Antigravity",
      "note_en": "In the Antigravity IDE: Extensions (**Ctrl/Cmd + Shift + X**), search **Cline**, install the one by saoudrizwan. Only using the Antigravity App? Get the free Antigravity IDE at antigravity.google/download and open the same project there.",
      "note_vi": "Trong Antigravity IDE: Extensions (**Ctrl/Cmd + Shift + X**), tìm **Cline**, cài bản của saoudrizwan. Chỉ dùng Antigravity App? Tải Antigravity IDE miễn phí tại antigravity.google/download và mở cùng dự án ở đó.",
      "cmd": ""
     },
     {
      "t_en": "Set up Cline and test it",
      "t_vi": "Cài đặt Cline và kiểm tra",
      "note_en": "Open Cline. First run: choose **Bring my own API key**, Continue - no account needed. API Provider: **Ollama**, Model: `{M}`, **Model Context Window**: `65536`. Leave **Use custom base URL** unchecked. Send one message to test.",
      "note_vi": "Mở Cline. Lần đầu: chọn **Bring my own API key** rồi Continue, không cần tài khoản. API Provider: **Ollama**, Model: `{M}`, **Model Context Window**: `65536`. Không tick **Use custom base URL**. Gửi một tin nhắn để chạy thử.",
      "cmd": ""
     },
     {
      "t_en": "At 100%, switch to Cline",
      "t_vi": "Hết hạn mức thì chuyển sang Cline",
      "note_en": "Before the limit, ask the Antigravity agent: **Write HANDOFF.md: the goal, what is done, the next steps.** At 100%, tell Cline: **Read HANDOFF.md and continue.**",
      "note_vi": "Trước khi hết hạn mức, nhờ agent Antigravity: **Viết HANDOFF.md: mục tiêu, đã làm gì, bước tiếp theo.** Khi hết hạn mức, nói với Cline: **Đọc HANDOFF.md và làm tiếp.**",
      "cmd": ""
     }
    ],
    "mac": [
     {
      "t_en": "Install Ollama",
      "t_vi": "Cài Ollama",
      "note_en": "Free app for running AI models on your own computer. If you already have it, update anyway - older builds cannot run some models below.",
      "note_vi": "Ứng dụng miễn phí để chạy model AI ngay trên máy của bạn. Đã cài rồi vẫn nên cập nhật, vì bản cũ không chạy được một số model trong danh sách.",
      "cmd": "curl -fsSL https://ollama.com/install.sh | sh"
     },
     {
      "t_en": "Pull the model",
      "t_vi": "Tải model",
      "note_en": "Download once, then it runs offline.",
      "note_vi": "Tải một lần, sau đó dùng offline.",
      "cmd": "ollama pull {M}"
     },
     {
      "t_en": "Add Cline to Antigravity",
      "t_vi": "Thêm Cline vào Antigravity",
      "note_en": "In the Antigravity IDE: Extensions (**Ctrl/Cmd + Shift + X**), search **Cline**, install the one by saoudrizwan. Only using the Antigravity App? Get the free Antigravity IDE at antigravity.google/download and open the same project there.",
      "note_vi": "Trong Antigravity IDE: Extensions (**Ctrl/Cmd + Shift + X**), tìm **Cline**, cài bản của saoudrizwan. Chỉ dùng Antigravity App? Tải Antigravity IDE miễn phí tại antigravity.google/download và mở cùng dự án ở đó.",
      "cmd": ""
     },
     {
      "t_en": "Set up Cline and test it",
      "t_vi": "Cài đặt Cline và kiểm tra",
      "note_en": "Open Cline. First run: choose **Bring my own API key**, Continue - no account needed. API Provider: **Ollama**, Model: `{M}`, **Model Context Window**: `65536`. Leave **Use custom base URL** unchecked. Send one message to test.",
      "note_vi": "Mở Cline. Lần đầu: chọn **Bring my own API key** rồi Continue, không cần tài khoản. API Provider: **Ollama**, Model: `{M}`, **Model Context Window**: `65536`. Không tick **Use custom base URL**. Gửi một tin nhắn để chạy thử.",
      "cmd": ""
     },
     {
      "t_en": "At 100%, switch to Cline",
      "t_vi": "Hết hạn mức thì chuyển sang Cline",
      "note_en": "Before the limit, ask the Antigravity agent: **Write HANDOFF.md: the goal, what is done, the next steps.** At 100%, tell Cline: **Read HANDOFF.md and continue.**",
      "note_vi": "Trước khi hết hạn mức, nhờ agent Antigravity: **Viết HANDOFF.md: mục tiêu, đã làm gì, bước tiếp theo.** Khi hết hạn mức, nói với Cline: **Đọc HANDOFF.md và làm tiếp.**",
      "cmd": ""
     }
    ]
   }
  },
  {
   "id": "grokbot",
   "name": "Grok Bot",
   "tab": "XAI",
   "logo": "grok.svg",
   "one_en": "Grok Bot cannot switch its own model and stops answering at the limit. While you still have usage, let it set up a local uncensored agent on your computer, copy your work over and leave a handoff file. At 100%, open that agent and keep going.",
   "one_vi": "Grok Bot không tự đổi sang model khác được, hết hạn mức là ngừng trả lời. Vì vậy khi còn hạn mức, hãy nhờ nó dựng sẵn một agent không kiểm duyệt chạy trên máy bạn, chép công việc về và để lại file bàn giao. Hết hạn mức thì mở agent đó lên làm tiếp.",
   "steps": {
    "win": [
     {
      "t_en": "Check Execution on this computer",
      "t_vi": "Bật quyền Execution on this computer",
      "note_en": "Grok Bot desktop app: Settings → Computer → Your computer → **Execution on this computer: Ask every time** (the default). On the first card choose **Allow once**. Do this at 70-80% - the setup steps spend usage too.",
      "note_vi": "App Grok Bot trên máy tính: Settings → Computer → Your computer → **Execution on this computer: Ask every time** (mặc định). Ở thẻ đầu tiên chọn **Allow once**. Làm việc này khi đã dùng khoảng 70-80% hạn mức, vì các bước cài đặt cũng tốn hạn mức.",
      "cmd": ""
     },
     {
      "t_en": "Paste this into Grok Bot",
      "t_vi": "Dán nội dung này vào Grok Bot",
      "note_en": "It installs Ollama, the model and Claude Code, copies your work to this computer and writes HANDOFF.md. You approve each command. If it says local tools are turned off (a known Grok Bot bug), run the commands in the prompt yourself.",
      "note_vi": "Grok Bot sẽ cài Ollama, model và Claude Code, chép công việc của bạn về máy này và viết HANDOFF.md. Bạn duyệt từng lệnh. Nếu nó báo local tools đang tắt (lỗi đã biết của Grok Bot), hãy tự chạy các lệnh trong prompt.",
      "cmd": "<task>\nMy Grok Bot usage will hit 100% soon. While I still have usage, set up a local backup agent on THIS computer (Execution on this computer), so I can keep working when the limit lands.\n</task>\n\n<steps>\n1. Check my OS, RAM and GPU and tell me in one line if {M} fits.\n2. Install or update Ollama. Windows: winget install --id Ollama.Ollama -e  Mac: don't run the installer yourself, it asks for my password. Give me this to run in Terminal and wait for my OK: curl -fsSL https://ollama.com/install.sh | sh\n3. Pull the model: ollama pull {M}\n4. Install Claude Code. Windows: npm install -g @anthropic-ai/claude-code  Mac: curl -fsSL https://claude.ai/install.sh | bash\n5. Set Ollama's context to 64k. Windows: run setx OLLAMA_CONTEXT_LENGTH 65536 then ask me to quit Ollama in the taskbar tray and open it again. Mac: tell me to drag Context length to 64k in Ollama Settings. Wait for my OK.\n6. Make a folder on this computer for my current work (ask me where). Copy into it the files from your cloud computer that I need to keep going.\n7. Write HANDOFF.md in that folder: the goal, what is done, the files that matter, the next steps.\n8. End with the folder path and the one command I run there at 100%. Windows PowerShell: $env:CLAUDE_CODE_MAX_CONTEXT_TOKENS=\"60000\"; ollama launch claude --model {M}  Mac: CLAUDE_CODE_MAX_CONTEXT_TOKENS=60000 ollama launch claude --model {M}\n</steps>\n\n<rules>\nOne command per approval card. On Windows run commands in PowerShell. If a tool you just installed is not found, call it by its full path. Never use sudo: if a step needs it, give me the command to run myself.\n</rules>"
     },
     {
      "t_en": "At 100%, open the local agent",
      "t_vi": "Hết hạn mức thì mở agent trên máy",
      "note_en": "Open a terminal in the folder the Bot gave you, run this, then type: **Read HANDOFF.md and continue. Update it before you stop.**",
      "note_vi": "Mở terminal trong thư mục Grok Bot đã tạo, chạy lệnh này, rồi gõ: **Đọc HANDOFF.md và làm tiếp. Cập nhật file đó trước khi dừng.**",
      "cmd": "$env:CLAUDE_CODE_MAX_CONTEXT_TOKENS=\"60000\"; ollama launch claude --model {M}"
     }
    ],
    "mac": [
     {
      "t_en": "Check Execution on this computer",
      "t_vi": "Bật quyền Execution on this computer",
      "note_en": "Grok Bot desktop app: Settings → Computer → Your computer → **Execution on this computer: Ask every time** (the default). On the first card choose **Allow once**. Do this at 70-80% - the setup steps spend usage too.",
      "note_vi": "App Grok Bot trên máy tính: Settings → Computer → Your computer → **Execution on this computer: Ask every time** (mặc định). Ở thẻ đầu tiên chọn **Allow once**. Làm việc này khi đã dùng khoảng 70-80% hạn mức, vì các bước cài đặt cũng tốn hạn mức.",
      "cmd": ""
     },
     {
      "t_en": "Paste this into Grok Bot",
      "t_vi": "Dán nội dung này vào Grok Bot",
      "note_en": "It installs Ollama, the model and Claude Code, copies your work to this computer and writes HANDOFF.md. You approve each command. If it says local tools are turned off (a known Grok Bot bug), run the commands in the prompt yourself.",
      "note_vi": "Grok Bot sẽ cài Ollama, model và Claude Code, chép công việc của bạn về máy này và viết HANDOFF.md. Bạn duyệt từng lệnh. Nếu nó báo local tools đang tắt (lỗi đã biết của Grok Bot), hãy tự chạy các lệnh trong prompt.",
      "cmd": "<task>\nMy Grok Bot usage will hit 100% soon. While I still have usage, set up a local backup agent on THIS computer (Execution on this computer), so I can keep working when the limit lands.\n</task>\n\n<steps>\n1. Check my OS, RAM and GPU and tell me in one line if {M} fits.\n2. Install or update Ollama. Windows: winget install --id Ollama.Ollama -e  Mac: don't run the installer yourself, it asks for my password. Give me this to run in Terminal and wait for my OK: curl -fsSL https://ollama.com/install.sh | sh\n3. Pull the model: ollama pull {M}\n4. Install Claude Code. Windows: npm install -g @anthropic-ai/claude-code  Mac: curl -fsSL https://claude.ai/install.sh | bash\n5. Set Ollama's context to 64k. Windows: run setx OLLAMA_CONTEXT_LENGTH 65536 then ask me to quit Ollama in the taskbar tray and open it again. Mac: tell me to drag Context length to 64k in Ollama Settings. Wait for my OK.\n6. Make a folder on this computer for my current work (ask me where). Copy into it the files from your cloud computer that I need to keep going.\n7. Write HANDOFF.md in that folder: the goal, what is done, the files that matter, the next steps.\n8. End with the folder path and the one command I run there at 100%. Windows PowerShell: $env:CLAUDE_CODE_MAX_CONTEXT_TOKENS=\"60000\"; ollama launch claude --model {M}  Mac: CLAUDE_CODE_MAX_CONTEXT_TOKENS=60000 ollama launch claude --model {M}\n</steps>\n\n<rules>\nOne command per approval card. On Windows run commands in PowerShell. If a tool you just installed is not found, call it by its full path. Never use sudo: if a step needs it, give me the command to run myself.\n</rules>"
     },
     {
      "t_en": "At 100%, open the local agent",
      "t_vi": "Hết hạn mức thì mở agent trên máy",
      "note_en": "Open a terminal in the folder the Bot gave you, run this, then type: **Read HANDOFF.md and continue. Update it before you stop.**",
      "note_vi": "Mở terminal trong thư mục Grok Bot đã tạo, chạy lệnh này, rồi gõ: **Đọc HANDOFF.md và làm tiếp. Cập nhật file đó trước khi dừng.**",
      "cmd": "CLAUDE_CODE_MAX_CONTEXT_TOKENS=60000 ollama launch claude --model {M}"
     }
    ]
   }
  },
  {
   "id": "codex",
   "name": "Codex",
   "tab": "OPENAI",
   "logo": "openai.svg",
   "one_en": "At the limit Codex waits for the reset. One command runs the same Codex on a local uncensored model - no ChatGPT login, no plan limit.",
   "one_vi": "Hết hạn mức là Codex phải chờ reset. Chỉ cần một lệnh để chạy chính Codex đó trên model không kiểm duyệt chạy trên máy, không cần đăng nhập ChatGPT, không bị giới hạn theo gói.",
   "steps": {
    "win": [
     {
      "t_en": "Install Ollama",
      "t_vi": "Cài Ollama",
      "note_en": "Free app for running AI models on your own computer. If you already have it, update anyway - older builds cannot run some models below.",
      "note_vi": "Ứng dụng miễn phí để chạy model AI ngay trên máy của bạn. Đã cài rồi vẫn nên cập nhật, vì bản cũ không chạy được một số model trong danh sách.",
      "cmd": "winget install --id Ollama.Ollama -e"
     },
     {
      "t_en": "Set the context to 64k",
      "t_vi": "Đặt context window 64k",
      "note_en": "This sets how much of your project the model reads at once; less than this breaks agents. Run it, then quit Ollama from the taskbar tray icon and reopen it from the Start menu.",
      "note_vi": "Context window là lượng nội dung (code, file) model đọc được trong một lần; thấp hơn mức này agent dễ lỗi. Chạy lệnh này, rồi thoát Ollama ở biểu tượng khay hệ thống và mở lại từ Start menu.",
      "cmd": "setx OLLAMA_CONTEXT_LENGTH 65536"
     },
     {
      "t_en": "Pull the model",
      "t_vi": "Tải model",
      "note_en": "Download once, then it runs offline.",
      "note_vi": "Tải một lần, sau đó dùng offline.",
      "cmd": "ollama pull {M}"
     },
     {
      "t_en": "Test it once now",
      "t_vi": "Chạy thử một lần",
      "note_en": "Run this inside your project folder and ask: **what files are in this folder?** If it lists them, you are set. No `codex` command? Install the CLI first: `npm install -g @openai/codex`",
      "note_vi": "Chạy lệnh này trong thư mục dự án và hỏi: **thư mục này có những file nào?** Nếu agent liệt kê đúng là đã xong. Chưa có lệnh `codex`? Cài Codex CLI trước: `npm install -g @openai/codex`",
      "cmd": "codex --oss --local-provider ollama -m {M} -c model_context_window=65536"
     },
     {
      "t_en": "At 100%, switch",
      "t_vi": "Hết hạn mức thì chuyển",
      "note_en": "Type `/exit` in the stuck session, run the same command in the same folder and tell it what you were doing. It opens a fresh chat on your local model. `/status` shows the model.",
      "note_vi": "Gõ `/exit` trong phiên đang bị dừng, chạy lại đúng lệnh đó trong cùng thư mục và cho agent biết bạn đang làm dở việc gì. Agent sẽ mở phiên mới trên model chạy trên máy. Lệnh `/status` cho biết model đang dùng.",
      "cmd": ""
     }
    ],
    "mac": [
     {
      "t_en": "Install Ollama",
      "t_vi": "Cài Ollama",
      "note_en": "Free app for running AI models on your own computer. If you already have it, update anyway - older builds cannot run some models below.",
      "note_vi": "Ứng dụng miễn phí để chạy model AI ngay trên máy của bạn. Đã cài rồi vẫn nên cập nhật, vì bản cũ không chạy được một số model trong danh sách.",
      "cmd": "curl -fsSL https://ollama.com/install.sh | sh"
     },
     {
      "t_en": "Set the context to 64k",
      "t_vi": "Đặt context window 64k",
      "note_en": "Mac: Ollama menu-bar icon → **Settings** → drag **Context length** to 64k. Linux has no app: run `sudo systemctl edit ollama`, add `Environment=\"OLLAMA_CONTEXT_LENGTH=65536\"` under `[Service]`, then `sudo systemctl restart ollama`.",
      "note_vi": "Mac: bấm biểu tượng Ollama trên thanh menu → **Settings** → kéo **Context length** lên 64k. Linux không có giao diện: chạy `sudo systemctl edit ollama`, thêm `Environment=\"OLLAMA_CONTEXT_LENGTH=65536\"` dưới mục `[Service]`, rồi chạy `sudo systemctl restart ollama`.",
      "cmd": ""
     },
     {
      "t_en": "Pull the model",
      "t_vi": "Tải model",
      "note_en": "Download once, then it runs offline.",
      "note_vi": "Tải một lần, sau đó dùng offline.",
      "cmd": "ollama pull {M}"
     },
     {
      "t_en": "Test it once now",
      "t_vi": "Chạy thử một lần",
      "note_en": "Run this inside your project folder and ask: **what files are in this folder?** If it lists them, you are set. No `codex` command? Install the CLI first: `curl -fsSL https://chatgpt.com/codex/install.sh | sh`",
      "note_vi": "Chạy lệnh này trong thư mục dự án và hỏi: **thư mục này có những file nào?** Nếu agent liệt kê đúng là đã xong. Chưa có lệnh `codex`? Cài Codex CLI trước: `curl -fsSL https://chatgpt.com/codex/install.sh | sh`",
      "cmd": "codex --oss --local-provider ollama -m {M} -c model_context_window=65536"
     },
     {
      "t_en": "At 100%, switch",
      "t_vi": "Hết hạn mức thì chuyển",
      "note_en": "Type `/exit` in the stuck session, run the same command in the same folder and tell it what you were doing. It opens a fresh chat on your local model. `/status` shows the model.",
      "note_vi": "Gõ `/exit` trong phiên đang bị dừng, chạy lại đúng lệnh đó trong cùng thư mục và cho agent biết bạn đang làm dở việc gì. Agent sẽ mở phiên mới trên model chạy trên máy. Lệnh `/status` cho biết model đang dùng.",
      "cmd": ""
     }
    ]
   }
  }
 ],
 "models": [
  {
   "name": "Qwen3.5 4B abliterated",
   "maker": "huihui_ai",
   "ram": "8 GB",
   "best": true,
   "default": false,
   "spec": "3.3 GB · 256K CONTEXT · TOOLS",
   "tag": "huihui_ai/qwen3.5-abliterated:4B",
   "pull": "ollama pull huihui_ai/qwen3.5-abliterated:4B",
   "note_en": "Fits 8 GB with a 64k context. Close other apps first.",
   "note_vi": "Chạy vừa máy 8 GB RAM với context 64k. Nên tắt bớt ứng dụng khác trước."
  },
  {
   "name": "Qwen3.5 4B heresy v2",
   "maker": "MuXodious",
   "ram": "8 GB",
   "best": false,
   "default": false,
   "spec": "3.1 GB · 256K CONTEXT · TOOLS",
   "tag": "hf.co/mradermacher/Qwen3.5-4B-SOMPOA-heresy-v2-GGUF:Q4_K_M",
   "pull": "ollama pull hf.co/mradermacher/Qwen3.5-4B-SOMPOA-heresy-v2-GGUF:Q4_K_M",
   "note_en": "Heretic-decensored twin of the 4B.",
   "note_vi": "Một bản 4B khác, gỡ kiểm duyệt bằng công cụ Heretic."
  },
  {
   "name": "Qwen3.5 9B abliterated",
   "maker": "huihui_ai",
   "ram": "16 GB",
   "best": true,
   "default": true,
   "spec": "6.6 GB · 256K CONTEXT · TOOLS",
   "tag": "huihui_ai/qwen3.5-abliterated:9b",
   "pull": "ollama pull huihui_ai/qwen3.5-abliterated:9b",
   "note_en": "Strong tool calling at 6.6 GB. Our default.",
   "note_vi": "Gọi tool tốt, chỉ cần 6,6 GB. Model mặc định."
  },
  {
   "name": "Gemma 4 12B abliterated",
   "maker": "huihui_ai",
   "ram": "16 GB",
   "best": false,
   "default": false,
   "spec": "7.6 GB · 128K CONTEXT · TOOLS",
   "tag": "huihui_ai/gemma-4-abliterated:12b",
   "pull": "ollama pull huihui_ai/gemma-4-abliterated:12b",
   "note_en": "Google's Gemma with native function calling.",
   "note_vi": "Gemma của Google, hỗ trợ sẵn function calling."
  },
  {
   "name": "Qwen3.8 27B abliterated",
   "maker": "huihui_ai",
   "ram": "32 GB",
   "best": true,
   "default": false,
   "spec": "17.7 GB · 256K CONTEXT · TOOLS",
   "tag": "huihui_ai/Qwen3.8-abliterated:27b",
   "pull": "ollama pull huihui_ai/Qwen3.8-abliterated:27b",
   "note_en": "Strongest coder that fits 32 GB. Wants a GPU or a Mac.",
   "note_vi": "Model viết code mạnh nhất chạy được trên máy 32 GB RAM. Nên có GPU rời hoặc dùng Mac."
  },
  {
   "name": "gpt-oss 20B abliterated",
   "maker": "huihui_ai",
   "ram": "32 GB",
   "best": false,
   "default": false,
   "spec": "13.8 GB · 128K CONTEXT · TOOLS",
   "tag": "huihui_ai/gpt-oss-abliterated:20b",
   "pull": "ollama pull huihui_ai/gpt-oss-abliterated:20b",
   "note_en": "The model family Codex runs with --oss.",
   "note_vi": "Dòng model mà Codex dùng khi chạy với tham số --oss."
  },
  {
   "name": "Qwen3.6 35B-A3B abliterated",
   "maker": "huihui_ai",
   "ram": "32 GB",
   "best": false,
   "default": false,
   "spec": "23.9 GB · 256K CONTEXT · TOOLS",
   "tag": "huihui_ai/Qwen3.6-abliterated:35b",
   "pull": "ollama pull huihui_ai/Qwen3.6-abliterated:35b",
   "note_en": "Only 3B active, so it stays fast without a big GPU.",
   "note_vi": "Kiến trúc MoE, mỗi lần chỉ kích hoạt 3B tham số nên vẫn nhanh dù không có GPU mạnh."
  },
  {
   "name": "GLM-4.7 Flash abliterated",
   "maker": "huihui_ai",
   "ram": "32 GB",
   "best": false,
   "default": false,
   "spec": "18.8 GB · 198K CONTEXT · TOOLS",
   "tag": "huihui_ai/glm-4.7-flash-abliterated",
   "pull": "ollama pull huihui_ai/glm-4.7-flash-abliterated",
   "note_en": "Z.ai's MoE with 3B active, if you want a non-Qwen model.",
   "note_vi": "Model MoE của Z.ai, kích hoạt 3B tham số, dành cho ai muốn thử model ngoài Qwen."
  },
  {
   "name": "Qwen3.8 27B abliterated Q8",
   "maker": "huihui_ai",
   "ram": "64 GB",
   "best": true,
   "default": false,
   "spec": "30.0 GB · 256K CONTEXT · TOOLS",
   "tag": "huihui_ai/Qwen3.8-abliterated:27b-q8_0",
   "pull": "ollama pull huihui_ai/Qwen3.8-abliterated:27b-q8_0",
   "note_en": "The strongest coder here, at near-lossless 8-bit.",
   "note_vi": "Model viết code mạnh nhất trong danh sách; bản lượng tử hóa 8-bit gần như không giảm chất lượng."
  },
  {
   "name": "Qwen3 Coder Next abliterated",
   "maker": "huihui_ai",
   "ram": "64 GB",
   "best": false,
   "default": false,
   "spec": "51.7 GB · 256K CONTEXT · TOOLS",
   "tag": "huihui_ai/qwen3-coder-next-abliterated",
   "pull": "ollama pull huihui_ai/qwen3-coder-next-abliterated",
   "note_en": "80B coder built for agent CLIs, 3B active. Uses about 54 GB at 64k.",
   "note_vi": "Model viết code 80B tối ưu cho agent dòng lệnh, kích hoạt 3B tham số. Cần khoảng 54 GB RAM với context 64k."
  }
 ],
 "faqExtra": [
  {
   "q_en": "Is it really unlimited?",
   "q_vi": "Có thật sự không giới hạn?",
   "a_en": "For usage, yes. The model runs on your own computer, so there is no meter and nothing to reset. Speed depends on your GPU and RAM.",
   "a_vi": "Về hạn mức thì đúng. Model chạy trên máy bạn nên không bị tính lượt dùng, không phải chờ reset. Tốc độ phụ thuộc vào GPU và RAM."
  },
  {
   "q_en": "Is it as smart as Claude or GPT?",
   "q_vi": "Có thông minh bằng Claude hay GPT không?",
   "a_en": "No - a local model is weaker on hard tasks. It keeps you moving until your limit resets: fixes, refactors, scripts, docs.",
   "a_vi": "Không. Model chạy trên máy yếu hơn ở các việc khó. Nó giúp bạn làm tiếp trong lúc chờ reset: sửa lỗi, refactor, viết script, viết tài liệu."
  },
  {
   "q_en": "Does my code leave my computer?",
   "q_vi": "Code của tôi có rời khỏi máy không?",
   "a_en": "No. Ollama serves the model on your own machine. Skip any model with a `:cloud` tag - those run on Ollama's servers.",
   "a_vi": "Không. Ollama chạy model ngay trên máy bạn. Tránh các model có tag `:cloud`, vì những bản đó chạy trên máy chủ của Ollama."
  },
  {
   "q_en": "Why 64k context?",
   "q_vi": "Vì sao cần context 64k?",
   "a_en": "Agents send whole files and tool results. Ollama defaults to 4k-32k on most PCs, which breaks the agent. Each tab shows where to set 64k.",
   "a_vi": "Agent gửi cho model cả nội dung file lẫn kết quả chạy lệnh. Trên đa số máy, Ollama mặc định chỉ để context 4k-32k, mức đó làm agent lỗi. Mỗi tab ở trên đều hướng dẫn cách đặt 64k."
  }
 ],
 "lede_en": "Claude Code, Antigravity, Grok Bot and Codex keep working on an uncensored model on your own computer when the usage limit hits.",
 "lede_vi": "Claude Code, Antigravity, Grok Bot và Codex vẫn làm việc tiếp khi hết hạn mức, bằng model không kiểm duyệt chạy ngay trên máy của bạn."
};

# Training (Unsloth)

Fine-tunes a small open LLM on Q&A about Rafay, for the "Ask me" chatbot.

- `unsloth/`: clone of https://github.com/unslothai/unsloth (shallow, git-ignored), used as a
  reference for notebooks, examples and supported models. Update it with
  `git -C training/unsloth pull`.
- **Training runs on Google Colab (free GPU).** This PC has no NVIDIA GPU, and Unsloth needs one,
  so Unsloth is not pip-installed locally.
- `data/`: Q&A dataset (JSONL, chat format), generated from `content/profile.md`.
- `notebooks/`: the Colab notebook.
- Output: a quantized GGUF model pushed to Hugging Face, loaded by `ai-service`.

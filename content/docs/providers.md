# Connect a Groq or OpenRouter API key

[User guide](README.md) · [AI providers and models](models.md) · [Troubleshooting](troubleshooting.md)

Brain OS uses Groq and OpenRouter to provide AI services. Enter an API key from either supported provider. Brain OS checks the key and selects compatible models automatically. You do not need to choose a model.

## Where do I get an API key?

| Provider | Open the provider dashboard | What to do there |
| --- | --- | --- |
| Groq | [GroqCloud API Keys](https://console.groq.com/keys) | Sign in, select the intended project, create an API key, and copy it. |
| OpenRouter | [OpenRouter Keys](https://openrouter.ai/settings/keys) | Sign in, create an API key for Brain OS, and copy it. |

If you use a work account, check that you have permission to create and use a key.

## How do I connect a key?

1. On first launch, open **Connect your AI providers**. Later, choose **AI providers** in the main window.
2. Paste your Groq or OpenRouter API key into the API key field. Paste only the key, without quotes or the word `Bearer`.
3. Select **Verify and save** and wait for confirmation.

Brain OS handles provider and model setup after the key is saved. You do not need to select a model or configure model assignments.

## What does key verification do?

Brain OS sends a verification request directly to the selected provider. It does not send a chat question or file as part of the key check. A successful check confirms the provider accepted that request; it does not guarantee that every AI service will be available to the account.

## How do I replace or remove a key?

Open **AI providers** and use the controls for the saved key. To disable new AI requests, remove the key or use the available AI controls in the app. Removing a key does not delete local chats, memories, activity, or indexed files.

## Are provider requests charged?

Groq and OpenRouter may charge for requests according to your account and their current terms. Review provider pricing and usage in your provider account. See [AI providers and automatic model selection](models.md) for what Brain OS may send when an AI feature runs.

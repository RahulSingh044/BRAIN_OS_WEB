# AI providers and automatic model selection

[User guide](README.md) · [Provider keys](providers.md)

Brain OS uses Groq and OpenRouter to provide AI services. Enter an API key from either supported provider. Brain OS selects a compatible model automatically; you do not need to choose or configure a model.

## Which providers can I connect?

Brain OS supports API keys from **Groq** and **OpenRouter**. Enter a key from either provider. You can skip provider setup and use the app without connecting a key, though AI-powered features will not be available.

## How does model selection work?

Brain OS chooses a compatible model automatically for the AI service it needs. Model availability can depend on the provider, the key, and changes made by the provider. The app may update its model choice as compatibility changes. There is no model dropdown in the user setup flow.

## What does the app send to the provider?

The information sent depends on the AI feature being used. A request can include a question and relevant search results, recent chat turns, a file name and selected text, an image for description, or activity details for a timeline summary. Read [What BrainOS records and sends](privacy.md) for the full list.

## Do providers charge for requests?

Groq and OpenRouter may charge for requests according to your account and their pricing. Check your provider account and terms. Testing a key sends a verification request directly to that provider; it does not send a chat question or file.

## What if the key or provider does not work?

Confirm that the key belongs to the provider you selected, is entered without quotes or a `Bearer` prefix, and is accepted by that provider. A successful key check does not guarantee that every provider service is available to your account. See [provider setup troubleshooting](troubleshooting.md#provider-setup).

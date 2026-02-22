# Discord AI Bot

A simple Discord bot powered by [Discord.js](https://discord.js.org/) and [OpenRouter](https://openrouter.ai/) (OpenAI compatible API).

## Features
- Responds to messages using AI models via OpenRouter.
- Simple `ping` command for testing.

## Prerequisites
- [Node.js](https://nodejs.org/) (v16.9.0 or newer)
- [pnpm](https://pnpm.io/) (Package manager)
- A Discord Bot Token (from [Discord Developer Portal](https://discord.com/developers/applications))
- An OpenRouter API Key (from [OpenRouter](https://openrouter.ai/))

## Setup

### Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/raghavdwd/discord-bot
   cd discord-bot
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Configure environment variables:
   Copy the `.env.example` file to `.env` and fill in your tokens:
   ```bash
   cp .env.example .env
   ```

4. Start the bot:
   ```bash
   pnpm start
   ```
   For development with auto-reload:
   ```bash
   pnpm dev
   ```

### Docker Deployment

1. Build the Docker image:
   ```bash
   docker build -t discord-bot .
   ```

2. Run the container (make sure your `.env` file is configured):
   ```bash
   docker run -d --name my-discord-bot --env-file .env discord-bot
   ```

## License
ISC

# Discord Weather Bot

A Discord bot built with Discord.js v14 that provides weather forecasts and astronomical information for any location using the WeatherAPI.com service.

## Features

- 🌤️ **Weather Forecasts**: Get 5-day weather forecasts for any location with temperature data in Celsius or Fahrenheit
- 🌙 **Astronomical Data**: View sunrise, sunset, moonrise, and moonset times for any location
- 🎯 **Slash Commands**: Modern Discord slash command interface
- 📍 **Location Support**: Search by city name, zip/postal code, or coordinates

## Commands

### `/ping`
A simple ping command that replies with "Pong!" - useful for testing bot connectivity.

**Usage:**
```
/ping
```

### `/forecast`
Get a 5-day weather forecast for a specified location.

**Options:**
- `location` (required): The location to get the forecast for (e.g., "New York", "90210", or "40.7128,-74.0060")
- `units` (optional): Temperature units - "Celsius" or "Fahrenheit" (default: Celsius)

**Usage:**
```
/forecast location:London units:Celsius
/forecast location:90210 units:Fahrenheit
```

**Example Output:**
- Displays a formatted embed with:
  - Location name and country
  - 5-day forecast with minimum and maximum temperatures
  - Temperature units (°C or °F)

### `/astro`
Get astronomical information (sunrise, sunset, moonrise, moonset) for a specified location.

**Options:**
- `location` (required): The location to get astronomical data for

**Usage:**
```
/astro location:Tokyo
/astro location:51.5074,-0.1278
```

**Example Output:**
- Displays a formatted embed with:
  - Location name and country
  - 5-day astronomical forecast showing:
    - 🌅 Sunrise times
    - 🌇 Sunset times
    - 🌔 Moonrise times
    - 🌘 Moonset times

## Prerequisites

- Node.js (v16.9.0 or higher recommended)
- npm or yarn package manager
- A Discord Bot Token ([How to create a Discord bot](https://discord.com/developers/docs/getting-started))
- A WeatherAPI.com API key ([Get your API key](https://www.weatherapi.com/signup.aspx))

## Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd discord-bot
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory with the following variables:
   ```env
   TOKEN=your_discord_bot_token
   CLIENT_ID=your_discord_client_id
   GUILD_ID=your_discord_guild_id
   WEATHER_API_KEY=your_weatherapi_key
   ```

   **How to get these values:**
   - **TOKEN**: Found in your Discord Application's "Bot" section
   - **CLIENT_ID**: Found in your Discord Application's "General Information" section
   - **GUILD_ID**: Right-click your Discord server → "Copy Server ID" (Developer Mode must be enabled)
   - **WEATHER_API_KEY**: Sign up at [WeatherAPI.com](https://www.weatherapi.com/signup.aspx) and get your free API key

4. **Run the bot:**
   ```bash
   npm start
   ```

   For development with auto-restart on file changes:
   ```bash
   npm run dev
   ```

## Project Structure

```
discord-bot/
├── app.js                 # Main application entry point
├── commands/              # Slash command modules
│   ├── ping.js           # Ping command
│   ├── forecast.js       # Weather forecast command
│   └── astro.js          # Astronomical data command
├── events/               # Discord event handlers
│   ├── clientready.js    # Handles bot ready event and command registration
│   └── interactionhandler.js  # Handles slash command interactions
├── requests/             # External API request handlers
│   └── forecasts.js      # WeatherAPI.com integration
├── package.json          # Project dependencies and scripts
├── .env                  # Environment variables (not in git)
└── README.md            # This file
```

## Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `TOKEN` | Discord bot token from Discord Developer Portal | Yes |
| `CLIENT_ID` | Discord application client ID | Yes |
| `GUILD_ID` | Discord server (guild) ID for command registration | Yes |
| `WEATHER_API_KEY` | WeatherAPI.com API key | Yes |

### Bot Permissions

The bot requires the following permissions in your Discord server:
- **Send Messages**
- **Use Slash Commands**
- **Embed Links** (for formatted forecast displays)

## Development

### Available Scripts

- `npm start` - Start the bot in production mode
- `npm run dev` - Start the bot in development mode with nodemon (auto-restart on changes)
- `npm test` - Run tests (currently not implemented)

### Adding New Commands

1. Create a new file in the `commands/` directory
2. Export a `data` property (SlashCommandBuilder) and an `execute` function
3. Register the command in `app.js`:
   ```javascript
   const new_command = require("./commands/newcommand")
   client.commands.set(new_command.data.name, new_command)
   ```

**Example command structure:**
```javascript
const { SlashCommandBuilder } = require("discord.js")

const data = new SlashCommandBuilder()
    .setName("commandname")
    .setDescription("Command description")

const execute = async (interaction) => {
    await interaction.reply("Command response")
}

module.exports = {
    data,
    execute,
}
```

### Error Handling

The bot includes error handling for:
- Command execution errors
- API request failures
- Invalid locations
- Missing environment variables

Errors are logged to the console and users receive friendly error messages via Discord.

## API Information

This bot uses the [WeatherAPI.com](https://www.weatherapi.com/) service for weather data. The free tier includes:
- 1 million calls per month
- Current weather and forecasts
- Astronomical data
- Historical weather data

## Troubleshooting

### Bot doesn't respond to commands
- Verify the bot token is correct in `.env`
- Check that the bot is online in your Discord server
- Ensure the bot has proper permissions
- Verify commands are registered (check console logs on startup)

### "Error fetching weather data" message
- Verify your `WEATHER_API_KEY` is correct
- Check your API key usage limits on WeatherAPI.com
- Ensure the location format is valid

### Commands not appearing in Discord
- Make sure `CLIENT_ID` and `GUILD_ID` are correct
- Commands may take a few minutes to appear after registration
- Try restarting the bot

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

ISC

## Acknowledgments

- [Discord.js](https://discord.js.org/) - Discord API wrapper
- [WeatherAPI.com](https://www.weatherapi.com/) - Weather data provider
- [Axios](https://axios-http.com/) - HTTP client

## Support

For issues, questions, or contributions, please open an issue on the GitHub repository.

---

**Note**: Make sure to keep your `.env` file secure and never commit it to version control. The `.gitignore` file is configured to exclude it automatically.



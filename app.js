require("dotenv").config()
const {
	Events,
	REST,
	Client,
	Collection,
	GatewayIntentBits,
} = require("discord.js")
const { client_ready_handler } = require("./events/clientready")

const ping_command = require("./commands/ping")
const forecast_command = require("./commands/forecast")
const astro_command = require("./commands/astro")

const { interaction_handler } = require("./events/interactionhandler")

const client = new Client({
	intents: [GatewayIntentBits.Guilds],
})

client.commands = new Collection()

client.commands.set(ping_command.data.name, ping_command)
client.commands.set(forecast_command.data.name, forecast_command)
client.commands.set(astro_command.data.name, astro_command)

client.once(Events.ClientReady, client_ready_handler)

client.on(Events.InteractionCreate, interaction_handler)

client.login(process.env.TOKEN)

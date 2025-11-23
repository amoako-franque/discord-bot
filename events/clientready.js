const { REST, Routes } = require("discord.js")
const getForecasts = require("../requests/forecasts")

const rest = new REST({ version: "10" }).setToken(process.env.TOKEN)

const client_ready_handler = async (client) => {
	console.log(`Logged in as ${client.user.tag}!`)

	try {
		console.log(`Registering commands... ${client.commands.size}`)

		const data = await rest.put(
			Routes.applicationGuildCommands(
				process.env.CLIENT_ID,
				process.env.GUILD_ID
			),
			{ body: client.commands.map((command) => command.data.toJSON()) }
		)

		console.log(`Success ${data.length} commands!`)
	} catch (error) {
		console.error({ error })
	}
}

module.exports = {
	client_ready_handler,
}

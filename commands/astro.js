const { SlashCommandBuilder, EmbedBuilder } = require("discord.js")
const getForecasts = require("../requests/forecasts")

const data = new SlashCommandBuilder()
	.setName("astro")
	.setDescription("Returns the astrological information for a given location")
	.addStringOption((option) => {
		option
			.setName("location")
			.setDescription(
				"The location to get the forecast for (e.g. city, zip/postal code, or latitude)"
			)
			.setRequired(true)
		return option
	})

const execute = async (interaction) => {
	await interaction.deferReply()
	const location = interaction.options.getString("location")

	try {
		const { forecasts, location_name } = await getForecasts(location)

		const embed = new EmbedBuilder()
			.setColor(0x22a53c)
			.setTitle(`Astronomical Forecast for ${location_name}... `)
			.setTimestamp()
			.setFooter({
				text: "Forecast data provided by Weatherapi.com API",
			})

		console.log(forecasts)

		for (const forecast of forecasts) {
			embed.addFields({
				name: forecast.date,
				value: `🌅Sunrise ${forecast.sunrise} \n  🌇 Sunset ${forecast.sunset} \n 🌔 Moonrise ${forecast.moonrise} \n 🌘Moonset ${forecast.moonset} `,
			})
		}

		await interaction.editReply({ embeds: [embed] })
	} catch (error) {
		console.error(error)

		await interaction.editReply({
			error,
		})
	}
}

module.exports = {
	data,
	execute,
}

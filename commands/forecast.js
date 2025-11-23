const { SlashCommandBuilder, EmbedBuilder } = require("discord.js")
const getForecasts = require("../requests/forecasts")

const data = new SlashCommandBuilder()
	.setName("forecast")
	.setDescription("Get the weather forecast for a given location")
	.addStringOption((option) => {
		option
			.setName("location")
			.setDescription(
				"The location to get the forecast for (e.g. city, zip/postal code, or latitude)"
			)
			.setRequired(true)
		return option
	})
	.addStringOption((option) => {
		option
			.setName("units")
			.setDescription(
				"The units to use for temperature (e.g. Celsius, Fahrenheit)"
			)
			.setRequired(false)
			.addChoices(
				{ name: "Celsius", value: "metric" },
				{ name: "Fahrenheit", value: "imperial" }
			)
		return option
	})

const execute = async (interaction) => {
	await interaction.deferReply()
	const location = interaction.options.getString("location")
	const units = interaction.options.getString("units") || "Celsius"

	const isCelsius = units === "Celsius"
	const unit_sign = isCelsius ? "°C" : "°F"

	try {
		const { forecasts, location_name } = await getForecasts(location, units)

		const embed = new EmbedBuilder()
			.setColor("#3498db")
			.setTitle(`Weather Forecast for ${location_name}... `)
			.setDescription(`Forecast for the next 5 days using ${units} system`)
			.setTimestamp()
			.setFooter({
				text: "Forecast data provided by Weatherapi.com API",
			})

		// set each data on new line in embed

		for (const forecast of forecasts) {
			const min_temperature = isCelsius
				? forecast.temperatureMinC
				: forecast.temperatureMinF
			const max_temperature = isCelsius
				? forecast.temperatureMaxC
				: forecast.temperatureMaxF
			embed.addFields({
				name: forecast.date,
				value: `** ⬇️ Min:** ${min_temperature}${unit_sign} \n** ⬆️ Max:** ${max_temperature}${unit_sign} \n`,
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

const { default: axios } = require("axios")

const url = " https://api.weatherapi.com/v1/v1/forecast.json"
const api_key = process.env.WEATHER_API_KEY
const forecasts_days = 5

/**
 * @description Get the weather forecast for a given location
 * @param {string} city
 * @returns {object}
 */
const getForecasts = async (city) => {
	return await axios({
		url: url,
		method: "get",
		params: {
			q: city,
			days: forecasts_days,
			key: api_key,
		},
		responseType: "json",
	})
		.then((res) => {
			const city = res.data.location.name
			const country = res.data.location.country
			const forecasts = res.data.forecast.forecastday.map((forecasts_day) => {
				const date = forecasts_day.date
				const temperatureMaxC = forecasts_day.day.maxtemp_c
				const temperatureMinC = forecasts_day.day.mintemp_c
				const temperatureMaxF = forecasts_day.day.maxtemp_f
				const temperatureMinF = forecasts_day.day.mintemp_f

				// astro
				const sunrise = forecasts_day.astro.sunrise
				const sunset = forecasts_day.astro.sunset
				const moonrise = forecasts_day.astro.moonrise
				const moonset = forecasts_day.astro.moonset

				const condition = forecasts_day.day.condition.text
				const icon = forecasts_day.day.condition.icon
				return {
					date,
					temperatureMaxC,
					temperatureMinC,
					temperatureMaxF,
					temperatureMinF,
					sunrise,
					sunset,
					moonrise,
					moonset,
					condition,
					icon,
				}
			})

			const location_name = `${city}, ${country}`
			const data = {
				forecasts,
				location_name,
			}
			return data
		})
		.catch((error) => {
			console.error(error)
			throw new Error(`Error fetching weather data for ${location_name}`)
		})
}

module.exports = getForecasts

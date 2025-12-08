import rl from "readline-sync";
import dotenv from "dotenv";
dotenv.config();
import chalk from "chalk";
import axios from "axios";
import figlet from "figlet"

console.log(chalk.magenta(figlet.textSync("Weather CLI", {horizontalLayout: "full"})));

async function weatherAPI():Promise<void>
{
    try {
        let city:string = rl.question(chalk.blueBright("\n\nEnter the city name: "));
        const API_KEY:number = Number(process.env.WEATHER_API);

        const URL:string = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`;

        let response = await axios.get(URL);
        // console.log(response.data);
        let details = {
            Temperature: (response.data.main.temp - 273.15).toFixed(2),
            FeelsLike: (response.data.main.feels_like - 273.15).toFixed(2),
            Pressure: response.data.main.pressure,
            Humidity: response.data.main.humidity,
            City: response.data.name,
            WindSpeed: response.data.wind.speed
        };
        console.log("\n\nCity:",chalk.hex("#1086b4ff")(details.City),"\nTemperature:",chalk.hex("##1086b4ff")(details.Temperature,"°C"),"\nFeels Like:",chalk.hex("##1086b4ff")(details.FeelsLike,"°C"),"\nHumidity:",chalk.hex("##1086b4ff")(details.Humidity),"\nWind Speed:",chalk.hex("##1086b4ff")(details.WindSpeed,"m/s\n\n"));
    } catch (error) {
        console.log(error);
    }
}

weatherAPI();
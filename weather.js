const http = require("http");
const fs = require("fs");
const axios = require("axios");
require("dotenv").config();

const apiKey = process.env.API_KEY;

const server = http.createServer(async (req, res) => {
  if (req.url === "/") {
    fs.readFile("index.html", (err, data) => {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.write(data);
      res.end();
    });
  }

  else if (req.url.startsWith("/weather")) {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const city = url.searchParams.get("city");

    try {
      const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
      const response = await axios.get(weatherUrl);

      const weatherData = response.data;

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({
        city: weatherData.name,
        temperature: weatherData.main.temp,
        description: weatherData.weather[0].description
      }));
    } catch (error) {
      res.writeHead(404);
      res.end("City not found");
    }
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
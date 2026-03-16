using Microsoft.AspNetCore.Mvc;
using System.Text.Json;

namespace WeatherApp.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class WeatherController : ControllerBase
    {
        private readonly IHttpClientFactory _httpClientFactory;
        private const string ApiKey = "88c143151374acf727c65ea659652b0d";

        public WeatherController(IHttpClientFactory httpClientFactory)
        {
            _httpClientFactory = httpClientFactory;
        }

        //[HttpGet("{location}")]
        //public async Task<IActionResult> GetForecast(string location)
        //{
        //    var client = _httpClientFactory.CreateClient();
        //    var url = $"https://api.openweathermap.org/data/2.5/weather?q={location}&appid={ApiKey}&units=imperial";

        //    var response = await client.GetAsync(url);

        //    if (!response.IsSuccessStatusCode)
        //        return NotFound(new { message = "Location not found. Please check your input." });

        //    var json = await response.Content.ReadAsStringAsync();
        //    var data = JsonSerializer.Deserialize<JsonElement>(json);

        //    var result = new
        //    {
        //        city = data.GetProperty("name").GetString(),
        //        country = data.GetProperty("sys").GetProperty("country").GetString(),
        //        temperature = data.GetProperty("main").GetProperty("temp").GetDouble(),
        //        feelsLike = data.GetProperty("main").GetProperty("feels_like").GetDouble(),
        //        humidity = data.GetProperty("main").GetProperty("humidity").GetInt32(),
        //        description = data.GetProperty("weather")[0].GetProperty("description").GetString(),
        //        windSpeed = data.GetProperty("wind").GetProperty("speed").GetDouble()
        //    };

        //    return Ok(result);
        //}

        [HttpGet("forecast/{location}")]
        public async Task<IActionResult> GetForecast(string location)
        {
            var client = _httpClientFactory.CreateClient();
            var url = $"https://api.openweathermap.org/data/2.5/forecast?q={location}&appid={ApiKey}&units=imperial";

            var response = await client.GetAsync(url);
            if (!response.IsSuccessStatusCode)
                return NotFound(new { message = "Location not found. Please check your input." });

            var json = await response.Content.ReadAsStringAsync();
            var data = JsonSerializer.Deserialize<JsonElement>(json);

            var city = data.GetProperty("city").GetProperty("name").GetString();

            var forecasts = data.GetProperty("list").EnumerateArray().Select(item => new
            {
                dtTxt = item.GetProperty("dt_txt").GetString(),
                temp = item.GetProperty("main").GetProperty("temp").GetDouble(),
                feelsLike = item.GetProperty("main").GetProperty("feels_like").GetDouble(),
                humidity = item.GetProperty("main").GetProperty("humidity").GetInt32(),
                weatherMain = item.GetProperty("weather")[0].GetProperty("main").GetString(),
                description = item.GetProperty("weather")[0].GetProperty("description").GetString(),
                windSpeed = item.GetProperty("wind").GetProperty("speed").GetDouble(),
                visibility = item.TryGetProperty("visibility", out var vis) ? vis.GetDouble() : 0,
                pop = item.TryGetProperty("pop", out var p) ? p.GetDouble() : 0
            }).ToList();

            return Ok(new { city, forecasts });
        }
    }
}

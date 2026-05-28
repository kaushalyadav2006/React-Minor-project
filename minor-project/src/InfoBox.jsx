import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";

export default function InfoBox() {
  const intialURL =
    "https://plus.unsplash.com/premium_photo-1733259691737-6b9a4f78c6c6?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  let weatherInfo = {
    city: "Delhi",
    feelsLike: 283.42,
    humidity: 87,
    temp: 284.01,
    tempMax: 285.1,
    tempMin: 282.09,
    weather: "broken clouds",
  };
  return (
    <div className="InfoBox">
      <h1>Weather Info - {weatherInfo.weather}</h1>
      <Card sx={{ maxWidth: 345 }}>
        <CardMedia
          sx={{ height: 140 }}
          image={intialURL}
          title="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {weatherInfo.city}
          </Typography>
          <Typography variant="body2" component="div" sx={{ color: "text.secondary"}}>
               <p>Temperature: {(weatherInfo.temp - 273.15).toFixed(2)} °C</p>
                <p>Min Temperature: {(weatherInfo.tempMin - 273.15).toFixed(2)} °C</p>
                <p>Max Temperature: {(weatherInfo.tempMax - 273.15).toFixed(2)} °C</p>
                <p>Humidity: {weatherInfo.humidity}%</p>
                <p>Feels Like: {(weatherInfo.feelsLike - 273.15).toFixed(2)} °C and weather can be described as <b>{weatherInfo.weather}</b></p>
        </Typography>
        </CardContent>
      </Card>
    </div>
  );
}

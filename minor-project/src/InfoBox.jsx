import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";

export default function InfoBox({ info }) {
  const intialURL =
    "https://plus.unsplash.com/premium_photo-1733259691737-6b9a4f78c6c6?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const hotURL =
    "https://images.unsplash.com/photo-1447601932606-2b63e2e64331?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGhvdCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
  const coldURL =
    "https://plus.unsplash.com/premium_photo-1700852003618-a113c6e777bf?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y29sZCUyMHVybHxlbnwwfHwwfHx8MA%3D%3D";
  const rainyURL =
    "https://images.unsplash.com/photo-1619260584294-8a4e63f5ade5?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHJhaW55JTIwc2Vhc29ufGVufDB8fDB8fHww";
  return (
    <div className="InfoBox">
      <h1>Weather Info - {info.weather}</h1>
      <div className="card-container">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={
              info.humidity > 80
                ? rainyURL
                : info.temp > 25 && info.temp <= 40
                  ? hotURL
                  : coldURL
            }
            title="green iguana"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}
            </Typography>
            <Typography
              variant="body2"
              component="div"
              sx={{ color: "text.secondary" }}
            >
              <p>Temperature: {info.temp} °C</p>
              <p>Min Temperature: {info.tempMin} °C</p>
              <p>Max Temperature: {info.tempMax} °C</p>
              <p>Humidity: {info.humidity}%</p>
              <p>
                Feels Like: {info.feelsLike} °C and weather can be described as{" "}
                <b>{info.weather}</b>
              </p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

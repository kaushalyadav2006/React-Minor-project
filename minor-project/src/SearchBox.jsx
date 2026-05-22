import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";

export default function SearchBox() {
  let [city, setCity] = useState("");

  let handleChange = (evt) => {
    setCity(evt.target.value);
  };

  let handlesubmit = (evt) => {
    evt.preventDefault();
    console.log(city);
    setCity("");
  }
  return (
    <div className="searchBox ">
      <h3>Search for the weather</h3>
      <form action="" onSubmit={handlesubmit}>
        <TextField
          id="outlined-basic"
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />
        <br /> <br />
        <Button type="submit" variant="contained">
          Search
        </Button>
      </form>
    </div>
  );
}

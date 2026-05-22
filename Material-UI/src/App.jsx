import Button from "@mui/material/Button";
// import DeleteIcon from "@mui/icons-material/Delete";
// import SendIcon from "@mui/icons-material/Send";
import Alert from '@mui/material/Alert';
function App() {
  let handleClick = () => {
    console.log("Button was clicked");
  };

  return (
    <>
      <h1>Material UI Demo</h1>
      <Button variant="contained" size="small" onClick={handleClick}>
        Click Me!
      </Button>
     <Alert severity="error">This is an error Alert.</Alert>
    </>
  );
}

export default App;

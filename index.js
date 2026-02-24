import express from "express";
import bodyParser from "body-parser";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));

// We attach the password to the 'req' object, making it unique to this specific request
function SecretPass(req, res, next) {
  console.log(req.body);
  req.userPassword = req.body["password"]; 
  next();
}

app.use(SecretPass);

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.post("/check", (req, res) => {
  // We check the password attached to THIS specific request
  if(req.userPassword === "ILoveProgramming"){
    res.sendFile(__dirname + "/public/secret.html");
  } else {
    res.sendFile(__dirname + "/public/index.html");
  }
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
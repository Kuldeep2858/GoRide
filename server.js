import express from "express";
import session from "express-session";
import cookieParser from "cookie-parser";
import dotenv from "dotenv"
import connectdb from "./db.js";
import signupRoute from "./router/signupRoute.js";
import ridesRoute from "./router/ridesRoute.js"

dotenv.config();
const app = express();
await connectdb();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static("public"));
app.use(cookieParser());


app.use(session({
  secret: "ehjfyu4fby42utt6387687dg2yuf2",
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false }
}));


app.use("/user", signupRoute);
app.use("/rides",ridesRoute);

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});

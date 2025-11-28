const  express = require("express");
const app = express();
const calculateRoute = require("./routes/calculate");

app.use(express.json());
app.use("/calculate", calculateRoute);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
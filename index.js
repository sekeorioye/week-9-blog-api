const express = require("express");
const app = express();
const cors = require("cors");
const connectDB = require("./database/connectDB");
const articleRoutes = require("./routes/article-routes");
const errorHandler = require("./middlewares/errorHandler");
const logger = require("./middlewares/logger");
const userRoutes = require("./routes/user-routes");
c

app.use(logger);
require("dotenv").config();

connectDB();

app.use(express.json());

app.use(cors("*"));


app.use(articleRoutes);
app.use(userRoutes);



app.use(errorHandler);

port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
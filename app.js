//external modules
const express = require("express");
const { default: mongoose } = require("mongoose");

//local modules
const homeRouter = require("./routes/homeRouter");
const productRouter = require("./routes/productRouter");

const app = express();

app.set("view engine", "ejs");
app.set("views", "views");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", homeRouter);
app.use("/products", productRouter);

mongoURL =
  "mongodb+srv://root:root123@shoppingplatform.uydedqa.mongodb.net/shopping?appName=ShoppingPlatform";

const PORT = 3000;
mongoose
  .connect(mongoURL)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server connected http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });

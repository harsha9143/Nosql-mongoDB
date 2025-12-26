const express = require("express");

const productController = require("../controllers/productController");

const productRouter = express.Router();

productRouter.get("/add-product", productController.addProductPage);
productRouter.post("/add-product", productController.postAddProduct);
productRouter.get("/", productController.getProducts);
productRouter.get("/edit/:prodId", productController.getEditPage);
productRouter.post("/edit", productController.postEditProduct);

module.exports = productRouter;

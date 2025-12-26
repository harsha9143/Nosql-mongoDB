const express = require("express");

const homeController = require("../controllers/homeController");

const homeRouter = express.Router();

homeRouter.get("/", homeController.userPage);
homeRouter.post("/", homeController.postUser);
homeRouter.post("/add-to-cart/:prodId", homeController.addToCart);
homeRouter.get("/cart/:id", homeController.getCart);
homeRouter.post("/remove-from-cart/:prodId", homeController.removeFromCart);
homeRouter.post("/place-order/:userId", homeController.placeOrder);
homeRouter.get("/orders/:userId", homeController.getOrders);

module.exports = homeRouter;

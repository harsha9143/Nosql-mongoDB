const { default: mongoose } = require("mongoose");
const Order = require("../models/Order");
const Product = require("../models/Product");
const User = require("../models/User");
const mongodb = require("mongodb");

exports.userPage = (req, res) => {
  res.render("signup", {
    pageTitle: "Signup User",
  });
};
exports.postUser = async (req, res) => {
  try {
    const { username, email, phone, password } = req.body;

    const user = new User({ username, email, phone, password });
    await user.save();

    res.redirect("/products");
  } catch (error) {
    console.log(error.message);
  }
};

exports.getCart = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate(
      "cart.items.productId"
    );
    //const userCartItems = userCart.cart.items;
    console.log(user.cart.items[0].productId);
    // const productIdsInCart = [];

    // userCartItems.forEach((item) =>
    //   productIdsInCart.push(item.productId.toString())
    // );

    // const cartProducts = await Product.find({ _id: { $in: productIdsInCart } });

    // const cartItemswithQuantity = cartProducts.map((item) => {
    //   const userCartItem = userCartItems.find(
    //     (i) => i.productId.toString() === item._id.toString()
    //   );

    //   const updatedItem = {
    //     ...item.toObject(),
    //     quantity: userCartItem.quantity,
    //   };

    //   return updatedItem;
    // });

    //console.log(cartItemswithQuantity);

    res.render("cart", {
      pageTitle: "Cart",
      cartItems: user.cart.items,
    });
  } catch (error) {
    console.log("error>>>>", error.message);
    res.redirect("/cart/694e044d6a2119a61a62e0bc");
  }
};

exports.addToCart = async (req, res) => {
  try {
    const user = await User.findById(req.body.userId);
    const prodId = req.params.prodId;

    const reqProduct = user.cart.items.find(
      (item) => item.productId.toString() === prodId.toString()
    );

    if (!reqProduct) {
      user.cart.items.push({
        productId: new mongodb.ObjectId(prodId),
        quantity: 1,
      });
    } else {
      user.cart.items.map((item) => {
        if (item.productId.toString() === prodId.toString()) {
          item.quantity += 1;
        }
      });
    }

    await user.save();
    res.redirect("/cart/694e044d6a2119a61a62e0bc");
  } catch (error) {
    console.log(error);
    res.redirect("/cart/694e044d6a2119a61a62e0bc");
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const user = await User.findById(req.body.userId);
    user.cart.items = user.cart.items.filter(
      (item) => item.productId.toString() !== req.params.prodId
    );

    await user.save();
    res.redirect(`/cart/${req.body.userId.toString()}`);
  } catch (error) {
    console.log(error);
    res.redirect(`/cart/${req.body.userId.toString()}`);
  }
};

exports.placeOrder = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    const cartItems = user.cart.items;
    const updatedCartItems = [];
    for (let i = 0; i < cartItems.length; i++) {
      updatedCartItems.push({
        productId: cartItems[i].productId,
        quantity: cartItems[i].quantity,
      });
    }
    console.log("required>>>>>>>", updatedCartItems);
    const order = new Order({
      items: updatedCartItems,
      totalPrice: req.body.totalPrice,
      userId: new mongodb.ObjectId(req.params.userId),
    });
    await order.save();
    user.cart.items = [];
    await user.save();

    res.redirect("/orders/694e044d6a2119a61a62e0bc");
  } catch (error) {
    res.redirect("/orders/694e044d6a2119a61a62e0bc");
    console.log(error.message);
  }
};

exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      userId: req.params.userId,
    }).populate("items.productId");

    console.log(orders);
    res.render("orders", {
      pageTitle: "Orders",
      orders,
    });
  } catch (error) {
    console.log(error.message);
  }
};

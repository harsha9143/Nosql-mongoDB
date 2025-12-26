const Product = require("../models/Product");

exports.addProductPage = (req, res) => {
  res.render("addProduct", {
    pageTitle: "Add product",
  });
};

exports.postAddProduct = async (req, res) => {
  try {
    const { name, price, description, imageUrl } = req.body;

    const product = new Product({ name, price, description, imageUrl });
    await product.save();

    res.redirect("/products");
  } catch (error) {
    console.log(error.message);
    res.redirect("/products");
  }
};

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();

    res.render("products", {
      pageTitle: "Products",
      products,
    });
  } catch (error) {
    console.log(error.message);
    res.redirect("/products");
  }
};

exports.getEditPage = async (req, res) => {
  try {
    const product = await Product.findById(req.params.prodId);

    res.render("editProduct", {
      pageTitle: "Edit Product",
      product,
    });
  } catch (error) {
    console.log(error.message);
  }
};

exports.postEditProduct = async (req, res) => {
  try {
    const { _id, name, price, description, imageUrl } = req.body;

    const product = await Product.findById(_id);
    product.name = name;
    product.price = price;
    product.description = description;
    product.imageUrl = imageUrl;
    await product.save();

    res.redirect("/products");
  } catch (error) {
    console.log(error.message);
    res.redirect("/products");
  }
};

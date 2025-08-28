const { Cart } = require("../models/cartModel");
const { Product } = require("../models/productModel");
const { User } = require("../models/userModel");
const { resHandler } = require("../utilities/resHandler");
const { Wishlist } = require("../models/wishlistModel"); // destructure exactly



exports.addToWishlist = async (req, res) => {
  try {
    const userId = req.userId;
    const { productId } = req.params;

    if (!userId || !productId) {
      return resHandler(res, 400, "No params found!");
    }

    const user = await User.findById(userId);
    const product = await Product.findById(productId);

    if (!user || !product) {
      return resHandler(res, 404, "Entities not found!");
    }

    let wishlist;

    if (!user.wishlistId) {
      // Create new wishlist for user
      const wishlistObj = {
        userId,
        products: [{ productId }],
      };

      wishlist = await Wishlist.create(wishlistObj);

      user.wishlistId = wishlist._id;
      await user.save();

      return resHandler(res, 200, "Wishlist created and product added!", wishlist);
    } else {
      // Add product to existing wishlist
      wishlist = await Wishlist.findById(user.wishlistId);

      // Check if product already exists in wishlist
      const exists = wishlist.products.some(
        (item) => item.productId.toString() === productId
      );
      if (exists) {
        return resHandler(res, 400, "Product already in wishlist");
      }

      wishlist.products.push({ productId });
      await wishlist.save();

      return resHandler(res, 200, "Product added to wishlist!", wishlist);
    }
  } catch (error) {
    console.error(error);
    return resHandler(res, 500, "Server Error");
  }
};

// Remove product from wishlist
// exports.removeFromWishlist = async (req, res) => {
//   try {
//     const { productId } = req.params;
//     const userId = req.userId;

//     const user = await User.findById(userId);
//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     if (!Array.isArray(user.wishlist)) {
//       return res.status(400).json({ message: "Wishlist is empty" });
//     }

//     // If wishlist is an array of IDs
//     user.wishlist = user.wishlist.filter(id => id.toString() !== productId);

//     await user.save();

//     return res.status(200).json({
//       message: "Removed from wishlist",
//       wishlist: user.wishlist
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server Error" });
//   }
// };

exports.removeFromWishlist = async (req, res) => {
  try {
    const userId = req.userId; // coming from auth middleware
    const { productId } = req.params.productId;
    console.log("Product ID from params:", req.params.productId);
    res.send("debugging"); 
    if (!userId || !productId) {
      return resHandler(res, 400, "No params Found!");
    }

    let user = await User.findById(userId);
    const product = await Product.findById(productId);

    if (!user || !product) {
      return resHandler(res, 404, "Entities not Found!");
    }

    let wishlist = await Wishlist.findById(user.wishlistId);

    if (!wishlist) {
      return resHandler(res, 404, "Wishlist not found!");
    }

    // Find product index in wishlist
    const index = wishlist.products.findIndex(
      (element) => element.productId.toString() === productId
    );

    if (index === -1) {
      return resHandler(res, 404, "Product not found in your wishlist!");
      
    }

    // Remove the product from wishlist
    wishlist.products.splice(index, 1);

    await wishlist.save();

    return resHandler(res, 200, "Product removed from wishlist!", wishlist);
    fetchWishlist();
  } catch (error) {
    console.error(error);
    return resHandler(res, 500, "Server Error!");
  }
  
};




// Get wishlist
exports.getWishlist = async (req, res) => {
  try {
    const userId = req.userId;

    // Find the wishlist document for the user
    const wishlist = await Wishlist.findOne({ userId }).populate("products.productId");

    if (!wishlist) {
      return res.status(200).json({ wishlist: [] }); // empty wishlist
    }

    return res.status(200).json({ wishlist: wishlist.products });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};


// Move product from wishlist to cart
exports.moveToCart = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.userId;

    // 1️⃣ Find the user
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 2️⃣ Check if wishlist exists and contains the product
    if (
      !Array.isArray(user.wishlist) ||
      !user.wishlist.some(id => id.toString() === productId)
    ) {
      return res.status(400).json({ message: "Product not in wishlist" });
    }

    // 3️⃣ Find or create the cart
    let cart = await Cart.findOne({ user: userId });
    if (!cart) {
      cart = new Cart({ user: userId, products: [] });
    }

    // 4️⃣ Check if product already in cart
    const productIndex = cart.products.findIndex(
      (p) => p.productId.toString() === productId
    );

    if (productIndex >= 0) {
      // If exists, increase quantity
      cart.products[productIndex].quantity += 1;
    } else {
      // Else add new entry
      cart.products.push({ productId, quantity: 1 });
    }
    await cart.save();

    // 5️⃣ Remove from wishlist
    user.wishlist = user.wishlist.filter(
      (id) => id.toString() !== productId
    );
    await user.save();

    return res.status(200).json({
      message: "Product moved to cart successfully",
      cart,
      wishlist: user.wishlist
    });
  } catch (error) {
    console.error("moveToCart error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

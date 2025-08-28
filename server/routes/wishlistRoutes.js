const express = require("express");
const router = express.Router();
const wishlistController = require("../controllers/wishlistcontroller");
const authorize = require("../middlewares/authorize");

// Add product to wishlist
router.post("/add/:productId", authorize, wishlistController.addToWishlist);

// Remove product from wishlist
router.delete("/:productId", authorize, wishlistController.removeFromWishlist);

//router.delete("/wishlist/:productId", authorize, wishlistController.removeFromWishlist.removeFromWishlist);

// Get wishlist for logged-in user
router.get("/getwishlist", authorize, wishlistController.getWishlist);

// Move product from wishlist to cart
router.post("/moveTocart/:productId", authorize, wishlistController.moveToCart);

module.exports = router;

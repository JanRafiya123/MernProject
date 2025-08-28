import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../utils/axiosInstance";
import { toast } from "react-toastify";

// ✅ Fetch wishlist
export const fetchWishlist = createAsyncThunk(
  "/wishlist/getwishlist",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/wishlist/getwishlist");
      return res.data.wishlist || [];
    } catch (err) {
      return rejectWithValue(err.response?.data || "Error fetching wishlist");
    }
  }
);

// ✅ Remove from wishlist
export const removeFromWishlist = createAsyncThunk(
  "wishlist/removeFromWishlist",
  async (productId, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/wishlist/${productId}`);
      toast.success("Removed from wishlist");
      return productId;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Error removing item");
    }
  }
);

// ✅ Move to cart
export const moveToCart = createAsyncThunk(
  "wishlist/moveToCart",
  async (productId, { rejectWithValue }) => {
    try {
      await axiosInstance.post(`/cart/addtocart/${productId}`, { quantity: 1 });
      await axiosInstance.delete(`/wishlist/${productId}`);
      toast.success("Moved to cart");
      return productId;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Error moving to cart");
    }
  }
);

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    wishlist: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch wishlist
      .addCase(fetchWishlist.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.loading = false;
        state.wishlist = action.payload;
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Remove wishlist item
      .addCase(removeFromWishlist.fulfilled, (state, action) => {
        state.wishlist = state.wishlist.filter(
          (item) => item.productId._id !== action.payload
        );
      })

      // Move to cart
      .addCase(moveToCart.fulfilled, (state, action) => {
        state.wishlist = state.wishlist.filter(
          (item) => item.productId._id !== action.payload
        );
      });
  },
});

export default wishlistSlice.reducer;

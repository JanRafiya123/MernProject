import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MdDelete } from "react-icons/md";
import { Link } from "react-router-dom";
import {
  fetchWishlist,
  removeFromWishlist,
  moveToCart,
} from "../../redux/slices/wishlistSlice";

const Wishlist = () => {
  const dispatch = useDispatch();
  const { wishlist, loading } = useSelector((state) => state.wishlist);

  useEffect(() => {
    dispatch(fetchWishlist());
  }, [dispatch]);

  return (
    <section className="shoping-cart spad">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <h3 style={{ marginBottom: "20px" }}>My Wishlist ❤️</h3>
            <div className="shoping__cart__table">
              <table>
                <thead>
                  <tr>
                    <th className="shoping__product">Products</th>
                    <th>Price</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="3" style={{ textAlign: "center" }}>
                        Loading...
                      </td>
                    </tr>
                  ) : wishlist && wishlist.length > 0 ? (
                    wishlist.map((item) => (
                      <tr key={item.productId._id}>
                        <td className="shoping__cart__item">
                          <img
                            src={item.productId.image || "img/cart/cart-1.jpg"}
                            alt={item.productId.name}
                            style={{ width: "70px" }}
                          />
                          <h5>{item.productId.name}</h5>
                        </td>
                        <td className="shoping__cart__price">
                          ₹{item.productId.price}
                        </td>
                        <td>
                          <button
                            className="primary-btn"
                            style={{ marginRight: "10px" }}
                            onClick={() => dispatch(moveToCart(item.productId._id))}
                          >
                            Move to Cart
                          </button>
                          <MdDelete
                            style={{
                              color: "red",
                              fontSize: 20,
                              cursor: "pointer",
                            }}
                            onClick={() => dispatch(removeFromWishlist(item.productId._id))}
                          />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" style={{ textAlign: "center" }}>
                        No items in wishlist
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="row" style={{ marginTop: "20px" }}>
          <div className="col-lg-12">
            <div className="shoping__cart__btns">
              <Link to="/" className="primary-btn cart-btn">
                CONTINUE SHOPPING
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Wishlist;

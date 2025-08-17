import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../utils/appStore";
import ItemInCart from "./ItemInCart";
import { clearCart } from "../utils/cartSlice";
import { Link } from "react-router-dom";

export type CartPropsType = {
  onClose: () => void;
};

const Cart = ({ onClose }: CartPropsType) => {
  const cart = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();
  return (
    <div className="flex flex-col w-full text-lg backdrop-blur-xs bg-white/40 p-2 h-full overflow-y-auto scrollbar-hide scroll-smooth">
      <div className="flex flex-wrap justify-end items-center pr-1">
        <button
          className={`cursor-pointer w-1/12 flex flex-wrap justify-center items-center pb-1 rounded-md hover:text-red-600`}
          onClick={onClose}
        >
          x
        </button>
      </div>
      <div className="flex flex-col">
        {cart?.items.map((item, index) => (
          <ItemInCart key={index} product={item} />
        ))}
      </div>
      {cart.items.length > 0 ? (
        <>
          <div className="flex flex-wrap justify-end items-center gap-2 pr-10 mb-8">
            <h4 className="font-normal text-lg">Total: </h4>
            <p className="font-light text-lg"> {cart.total} </p>
          </div>

          <div className="w-full flex flex-wrap justify-center items-center gap-2 mb-2">
            <button
              className="border border-black/20 rounded-sm flex flex-wrap justify-center items-center py-1 px-2 bg-black/80 text-white hover:bg-black/60"
              onClick={() => dispatch(clearCart())}
            >
              Clear cart
            </button>
            <Link to={"/payment"}>
              <button
                className="border border-black/20 rounded-sm flex flex-wrap justify-center items-center py-1 px-2 bg-lime-600 hover:bg-lime-700"
                onClick={onClose}
              >
                Proceed to payment
              </button>
            </Link>
          </div>
        </>
      ) : (
        <p className="flex flex-wrap justify-center">Cart is Empty...</p>
      )}
    </div>
  );
};
export default Cart;

import type { CartItem } from "../../types";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../utils/appStore";
import { decreaseQty, increaseQty, removeItem } from "../utils/cartSlice";
export type ItemInCartPropsType = {
  product: CartItem;
};

const ItemInCart = ({ product }: ItemInCartPropsType) => {
  const { item, selectedFabric, selectedLength } = product;
  const { image, name, price, width, id } = item;
  const cart = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();
  return (
    <div className="flex flex-wrap my-4 border border-transparent rounded-lg bg-white/5 backdrop-blur-lg py-2 px-1">
      <div className="flex flex-col gap-2 w-3/12">
        <div className="w-full border border-transparent rounded-md">
          <img
            src={image}
            alt="product image"
            className="object-contain border border-transparent rounded-md"
          />
        </div>
      </div>

      <div className="flex flex-col w-9/12 gap-1 border-b-1 border-black/20">
        <div className="relative mb-3 flex flex-wrap justify-end items-center">
          <button
            className="fixed top-0 right-0 z-30 flex flex-wrap justify-center items-center font-light border border-transparent rounded-sm text-sm px-2 bg-red-600 hover:bg-red-700"
            onClick={() => dispatch(removeItem(id))}
          >
            Remove item
          </button>
        </div>
        <div className="flex justify-between px-2 items-baseline flex-wrap border-b-1 border-black/20">
          <p className="font-medium text-xs flex flex-wrap justify-center items-center w-1/3">
            {" "}
            Name{" "}
          </p>
          <p className="font-medium text-xs flex flex-wrap justify-center items-center w-1/3">
            {" "}
            Fabric{" "}
          </p>
          <p className="font-medium text-xs flex flex-wrap justify-center items-center w-1/3">
            {" "}
            Width{" "}
          </p>
        </div>

        <div className="flex justify-between px-2 items-baseline flex-wrap border-b-1 border-black/20">
          <p className="font-normal text-xs flex flex-wrap justify-center items-center w-1/3">
            {" "}
            {name}{" "}
          </p>
          <p className="font-normal text-xs flex flex-wrap justify-center items-center w-1/3">
            {" "}
            {selectedFabric}{" "}
          </p>
          <p className="font-normal text-xs flex flex-wrap justify-center items-center w-1/3">
            {" "}
            {width}{" "}
          </p>
        </div>

        <div className="flex justify-between px-2 items-baseline flex-wrap border-b-1 border-black/20">
          <p className="font-medium text-xs flex flex-wrap justify-center items-center w-1/3">
            {" "}
            Meter price{" "}
          </p>
          <p className="font-medium text-xs flex flex-wrap justify-center items-center w-1/3">
            {" "}
            Length (meters){" "}
          </p>
          <p className="font-medium text-xs flex flex-wrap justify-center items-center w-1/3">
            {" "}
            Price{" "}
          </p>
        </div>

        <div className="flex justify-between px-2 items-baseline flex-wrap border-b-1 border-black/20">
          <p className="font-normal text-xs flex flex-wrap justify-center items-center w-1/3">
            {" "}
            {price}{" "}
          </p>
          <p className="font-normal text-xs flex flex-wrap justify-center items-center w-1/3">
            {" "}
            {selectedLength}{" "}
          </p>
          <p className="font-normal text-xs flex flex-wrap justify-center items-center w-1/3">
            {" "}
            {price * selectedLength}{" "}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap justify-center items-center w-full gap-2 mt-2">
        <button
          onClick={() => dispatch(decreaseQty({ id, fabric: selectedFabric }))}
          className="flex flex-wrap w-1/12 self-center items-center justify-center border border-black/20 rounded-sm py-1 hover:bg-black/50"
        >
          -
        </button>

        <button
          onClick={() => dispatch(increaseQty({ id, fabric: selectedFabric }))}
          className="flex flex-wrap w-1/12 self-center items-center justify-center border border-black/20 rounded-sm py-1 hover:bg-black/50"
        >
          +
        </button>
      </div>
    </div>
  );
};
export default ItemInCart;

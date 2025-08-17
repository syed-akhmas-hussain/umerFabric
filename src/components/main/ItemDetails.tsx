import React, { useEffect, useState } from "react";
import data from "../../assets/data.json";
import { useParams } from "react-router-dom";
import type { itemType, FabricType } from "../../types";
import { addItem } from "../utils/cartSlice";
import { useDispatch } from "react-redux";

const ItemDetails = () => {
  const sizes = ["Cotton", "Silk", "Washin Ware", "Resham"];
  const [selectedFabric, setSelectedFabric] = useState<FabricType>("Cotton");
  const [selectedLength, setSelectedLength] = useState<number>(1);
  const [item, setItem] = useState<itemType | null>(null);
  const { id } = useParams();
  const dispatch = useDispatch();

  const handleSelectClick = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    const { value } = e.target;
    if (sizes.includes(value)) {
      setSelectedFabric(value as FabricType);
    } //React.ChangeEvent when value of a tag changes, it has e.target.value
  };

  const handleQtyBtnclick = (e: React.MouseEvent<HTMLButtonElement>): void => {
    //React.MouseEvent when value of a tag not changes, it has e.currentTarget.value
    if (e.currentTarget.value === "+") setSelectedLength((prev) => prev + 1);
    else {
      if (selectedLength > 1) setSelectedLength((prev) => prev - 1);
    }
  };

  const handleAddToCartBtn = (): void => {
    if (item) dispatch(addItem({ item, selectedFabric, selectedLength }));
  };

  useEffect(() => {
    if (id) {
      const filteredItem = data.filter(
        (item: itemType) => item.id === parseInt(id)
      );
      setItem(filteredItem[0]);
    }
  }, []);

  return (
    <>
      {item ? (
        <div id="container">
          <div className="flex flex-wrap gap-4 items-center justify-center py-8">
            <div className="flex flex-col w-1/3 gap-2">
              <h1 className="text-4xl"> {item.name} </h1>
              <p className="text-lg font-light">
                {" "}
                <span className="font-medium">Rs.</span> {item.price}{" "}
              </p>
              {/* <p className="text-lg font-light"> {item.clothType} </p>
              <p className="text-lg font-light"> {item.description} </p>*/}
              <p className="text-lg font-light">
                {" "}
                <span className="font-medium">Width: </span> {item.width}"{" "}
              </p>
              <p className="text-md font-light">
                <span className="font-medium">Fabric: </span>
                {selectedFabric ?? "Please choose a fabric"}
                {/*size ko fabric mai tabdeel*/}
              </p>
              <select
                className="bg-white w-2/3 p-1 border rounded-sm outline-0"
                onChange={handleSelectClick}
              >
                {sizes &&
                  sizes.map((size) => (
                    <option value={size} key={size}>
                      {size}
                    </option>
                  ))}
              </select>
              <p className="text-md font-light">
                <span className="font-medium">Length</span> {selectedLength}{" "}
                {selectedLength > 1 ? "meters" : "meter"}
              </p>
              <div
                id="btnContainer"
                className="flex flex-wrap w-3/12 items-center border border-black/20 rounded-sm"
              >
                <button
                  className="text-xl font-medium w-1/3 flex flex-wrap items-center justify-center pb-1 border border-transparent rounded-l-sm hover:bg-black/50"
                  value={"-"}
                  onClick={handleQtyBtnclick}
                >
                  -
                </button>
                <span className="flex flex-wrap items-center justify-center w-1/3">
                  {" "}
                  {selectedLength}{" "}
                </span>
                <button
                  className="text-xl font-medium w-1/3 flex flex-wrap items-center justify-center pb-1 border border-transparent rounded-r-sm hover:bg-black/50"
                  value={"+"}
                  onClick={handleQtyBtnclick}
                >
                  +
                </button>
              </div>
              <p className="text-xs font-light">
                Select your quantity in meters. Not sure about the colors?
                Simply choose Sample Swatch above.
              </p>
              <p className="text-xs font-light">
                For ordering Custom Quantities in Meters (For E.g: 0.5 M, 1.5 M,
                2.5 M, etc.) please reach out at our Contact number to place
                your Order.
              </p>

              {/* <div className="flex flex-wrap w-3/12 items-center border border-black/10 rounded-sm"> */}
              <button
                onClick={handleAddToCartBtn}
                className="flex flex-wrap w-6/12 self-center items-center justify-center border border-black/20 rounded-sm py-1 hover:bg-black/50"
              >
                Add to cart
              </button>
              {/* </div> */}

              {/* <div>
                {cartItem?.item ? <p>{cartItem.item.name}</p> : <p>No items in cart</p>}
              </div> */}
              {/* <button>Buy it now</button> */}
            </div>
            <div className="flex flex-wrap w-1/3 h-80 border border-transparent rounded-md">
              <img
                src={item.image}
                alt="product image"
                className="object-cover w-full h-full border border-transparent rounded-md"
              />
            </div>
          </div>
        </div>
      ) : (
        <div>Loading....</div>
      )}
    </>
  );
};
export default ItemDetails;

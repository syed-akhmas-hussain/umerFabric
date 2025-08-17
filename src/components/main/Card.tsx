import type { itemType } from "../../types";

type CardProps = {
  item: itemType;
};
const Card = ({ item }: CardProps) => {
  const { image, name, price } = item;
  return (
    <div className="p-2 bg-white/30 border border-white/5 rounded-md backdrop-blur-xs">
      <div className="border border-transparent rounded-md">
        <img
          src={image}
          alt="product image"
          className="object-cover border border-transparent rounded-md"
        />
      </div>
      <div className="flex-col justify-center gap-2">
        <h4 className="font-light text-xl"> {name} </h4>
        <p className="font-light"> {price} <span className="font-extralight text-sm">per meter</span> </p>
      </div>
    </div>
  );
};
export default Card;

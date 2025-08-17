import data from "../../assets/data.json";
import type { itemType } from "../../types";
import { Link } from "react-router-dom";
import Card from "./Card";
const Main = () => {
  return (
    <section
      id="home"
      className="flex gap-10 w-full px-12 py-4 overflow-x-auto scrollbar-hide"
    >
      {data.map((item: itemType) => (
        <Link
          to={`/products/${item.id}`}
          key={item.id}
          className="w-1/5 min-h-10 shrink-0"
        >
          <Card item={item} />
        </Link>
      ))}
    </section>
  );
};
export default Main;

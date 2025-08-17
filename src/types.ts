export type itemType = {
  id: number;
  image: string;
  name: string;
  price: number;
  description: string;
  width: number;
};

export type FabricType = "Cotton" | "Silk" | "Washin Ware" | "Resham";
export type CartItem = {
  item: itemType;
  selectedFabric: FabricType;
  selectedLength: number;
};

export type CartStateType = {
  items: CartItem[];
  total: number;
};
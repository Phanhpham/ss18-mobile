export type ProductStatus = "ACTIVE" | "INACTIVE";

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  status: ProductStatus;
  createdAt: string;
}

import { products } from "../../../../data/products";


export function GET(_, { params }) {
  const product = products.find((p) => p.id == params.id);
  return Response.json(product);
}

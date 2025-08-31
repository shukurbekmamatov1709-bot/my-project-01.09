import "./Product.css";

import ProductDate from "../ProductDate";
import ProductTitleAndCategory from "./ProductTitleAndCategory";
import ProductPrice from "./ProductPrice";
import ProductButton from "./PruductButton";

interface ProductProps {
  title: string;
  price: number;
  year: Date;
  inStock: boolean;
  otherStyle?: string; // ✅ опциональный проп
}

function Product(props: ProductProps) {


  return (
   <div className="product">
      {/* props 1 */}
      <ProductDate date={props.year} />
      {/* //props 2 */}
      <ProductTitleAndCategory title={props.title}  />
      {/* //props 3  */}
      <ProductPrice price={props.price} />
      {/* //props 4 */}
      <ProductButton inStock={props.inStock} />
    </div>
  );
}
export default Product;

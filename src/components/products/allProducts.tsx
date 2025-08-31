import Product from "./Product";
import type { ProductType } from "../../App"; // ✅ импортируем тип

type AllProductsProps = {
  products: ProductType[];
};

function AllProducts({ products }: AllProductsProps) {
  return (
    <div>
      {products.map((elem) => (
        <Product
          key={elem.id}
          title={elem.name}
          price={elem.price}
          year={elem.date}
          inStock={elem.inStock}
        />
      ))}
    </div>
  );
}

export default AllProducts;

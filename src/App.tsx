
import AllProducts from "./components/products/AllProducts";
import AddProduct from "./components/productForm/AddProduct";
import { useState } from "react";
import ProductFilter from "./components/productSort/ProductFilter";




export type ProductType = {

  id: string | number;
  name: string;
  price: number;
  inStock: boolean;
  date: Date;
};

// const products: ProductType[] = [
//   {
//     id: 1,
//     name: "Laptop",
//     price: 1000,
  
//     inStock: true,
//     date: new Date(2023, 10, 10),
//   },
//   {
//     id: 2,
//     name: "Phone",
//     price: 500,
  
//     inStock: false,
//     date: new Date(2023, 10, 10),
//   },
//   {
//     id: 3,
//     name: "Shirt",
//     price: 30,

//     inStock: true,
//     date: new Date(2023, 10, 10),
//   },
//   {
//     id: 4,
//     name: "Sneakers",
//     price: 60,
  
//     inStock: true,
//     date: new Date(2023, 10, 10),
//   },
//   {
//     id: 5,
//     name: "Headphones",
//     price: 150,
  
//     inStock: true,
//     date: new Date(2023, 10, 10),
//   },
//   {
//     id: 6,
//     name: "Jacket",
//     price: 120,

//     inStock: false,
//     date: new Date(2023, 10, 10),
//   },
//   {
//     id: 7,
//     name: "Smartwatch",
//     price: 200,
 
//     inStock: true,
//     date: new Date(2023, 10, 10),
//   },
// ];

function App() {
  const[products,setProducts]=useState<ProductType[]>([])
const addNewProduct=(param:ProductType)=>{
const updatedProducts=[...products,param];
setProducts(updatedProducts);
}
const sortProducts=(type:string)=>{
products.sort((a,b)=>{
  if(type==='asc'){
    return a.price-b.price;
  }
  else{
    return b.price-a.price
  }
});
setProducts([...products])
};
const filterByYear = (year: string) => {
  // Фильтруем продукты по выбранному году
  const filtered = products.filter(
    (product) =>product.date.getFullYear().toString() === year
  );
  setProducts(filtered); // Обновляем список продуктов
};
    return (
      <div>
       
        <AddProduct onAdd={addNewProduct}/>

        <ProductFilter sortProducts={sortProducts}
        onFilter={filterByYear}/>
        <AllProducts products={products} />
      </div>
    );
  }
 

export default App;



import type { ProductType } from "../../App";
import ProductForm from "./ProductForm";


function AddProduct({onAdd}:{onAdd:(param:ProductType)=>void}) {
 

  return (
    <div>
     
        <ProductForm  onAdd={onAdd}/>
   
    </div>
  );
}

export default AddProduct;
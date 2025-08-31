import React, { useState } from "react";
import "./ProductFilter.css";


const ProductFilter=(
{sortProducts,
onFilter,
}:{
    sortProducts:(type:string)=>void;
onFilter:(date:string)=>void;
})=>{
const[selectedDate,setSelectedDate]=useState('2025')

const getSelectedDate=(event:React.ChangeEvent<HTMLSelectElement>)=>{
    setSelectedDate(event.target.value)
    onFilter(event.target.value)
}

    return(
<div className="filter">
<div>
    <button onClick={()=>sortProducts('asc')}>Арзан</button>
    <button onClick={()=>sortProducts('desc')}>Кымбат</button>
  
</div>
<h2>сортировка по году:{selectedDate}</h2>
<div>
    <select value={selectedDate} onChange={getSelectedDate}>
<option value="2021">2021</option>
<option value="2022">2022</option>
<option value="2023">2023</option>
<option value="2024">2024</option>
<option value="2025">2025</option>


    </select>
</div>
</div>

    )
}
export default ProductFilter
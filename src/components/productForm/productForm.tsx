// import { useState } from "react";
// import Button from "./Button";
// import ProductFields from "./ProductField";
// import type{ ProductType } from "../../App";

// function ProductForm({onAdd}:{onAdd:(param:ProductType)=>void}) {

//  const[title,setTitle]=useState<string>('');
// const[price,setPrice]=useState<string>('');
// const[date,setDate]=useState<string>('');

// const titleChangeHandler=(event:React.ChangeEvent<HTMLInputElement>)=>{
// setTitle(event.target.value)
// }
// const priceChangeHandler=(event:React.ChangeEvent<HTMLInputElement>)=>{
// setPrice(event.target.value)
// }
// const dateChangeHandler=(event:React.ChangeEvent<HTMLInputElement>)=>{
// setDate(event.target.value)
// }
// // const newProduct: Omit<ProductType, "category"| 'id'>={
// // id:crypto.randomUUID(),
// // name:title,
// // price:Number(price),
// // date: new Date(date),
// // inStock:true,
// // };
// function onSumbit(event: React.FormEvent<HTMLFormElement>) {
//   event.preventDefault();


// //  // Добавляем проверку: если хотя бы одно поле пустое
// //   if (!title || !price || !date) {
// //     alert("заполните все поля формы"); // Показываем ошибку
// //     return; // Не добавляем продукт
// //   }




// const newProduct: Omit<ProductType, "category">={
// id:crypto.randomUUID(),
// name:title,
// price:Number(price),
// date: new Date(date),
// inStock:true,
// };

// onAdd(newProduct);

// setDate('');
// setPrice('');
// setTitle('');
// }
//   return (
//     <form  onSubmit={onSumbit} className="productForm">
//       <div className="productForm_inputs">
//         <ProductFields
//           labelText="Заголовок"
//           placeholder="Название"
//           id="title"
//           type="text"
//          onChange={titleChangeHandler}
//           error='заполните поле заголовок'
//          value={title}
//         />
//         <ProductFields
//           labelText="Цена"
//           placeholder="Сколько"
//           id="price"
//           type="number"
//          onChange={priceChangeHandler}
//          value={price}
//          error='заполните поле цена'
//         />
//       </div>
//       <ProductFields
//         labelText="Дата"
//         placeholder="дд.мм.гггг"
//         id="date"
//         type="date"
//         css="additionally"
//          onChange={dateChangeHandler}
//          value={date}
//           error='заполните поле дата'
//       />
//       <div className="productForm_buttons">
//         <Button type="button" buttonText="Отмена" />
//         <Button type="submit" buttonText="Добавить" />
//       </div>
//     </form>
//   );
// }
// export default ProductForm;


import { useState } from "react";
import Button from "./Button";
import ProductFields from "./ProductField";
import type { ProductType } from "../../App";

// Компонент ProductForm принимает функцию onAdd (добавить продукт)
function ProductForm({ onAdd }: { onAdd: (param: ProductType) => void }) {

  // Состояния для значений полей формы
  const [title, setTitle] = useState<string>('');
  const [price, setPrice] = useState<string>('');
  const [date, setDate] = useState<string>('');

  // Состояние для ошибок
  const [errors, setErrors] = useState({
    title: "",
    price: "",
    date: "",
  });

  // Обработчики изменения полей
  const titleChangeHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value);
  };

  const priceChangeHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPrice(event.target.value);
  };

  const dateChangeHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDate(event.target.value);
  };

  // Обработчик отправки формы
  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // отменяем стандартное поведение формы (перезагрузку страницы)

    // Проверяем каждое поле: если пустое, пишем ошибку
    const newErrors = {
      title: title ? "" : "заполните поле заголовок",
      price: price ? "" : "заполните поле цена",
      date: date ? "" : "заполните поле дата",
    };

    // Обновляем ошибки
    setErrors(newErrors);

    // Если хотя бы одно поле пустое — не добавляем продукт
    if (!title || !price || !date) {
      return;
    }

    // Создаём новый объект продукта
    const newProduct: Omit<ProductType, "category"> = {
      id: crypto.randomUUID(), // уникальный id
      name: title, // название берём из state
      price: Number(price), // цена строкой → число
      date: new Date(date), // дата строкой → объект Date
      inStock: true, // всегда в наличии (true)
    };

    // Передаём новый продукт в родительский компонент
    onAdd(newProduct);

    // Очищаем поля формы
    setDate('');
    setPrice('');
    setTitle('');
    setErrors({ title: "", price: "", date: "" }); // очищаем ошибки
  }

  return (
    <form onSubmit={onSubmit} className="productForm">
      <div className="productForm_inputs">

        {/* Поле заголовка */}
        <ProductFields
          labelText="Заголовок"
          placeholder="Название"
          id="title"
          type="text"
          onChange={titleChangeHandler}
          value={title}
          error={errors.title} // показываем ошибку, если она есть
        />

        {/* Поле цены */}
        <ProductFields
          labelText="Цена"
          placeholder="Сколько"
          id="price"
          type="number"
          onChange={priceChangeHandler}
          value={price}
          error={errors.price}
        />
      </div>

      {/* Поле даты */}
      <ProductFields
        labelText="Дата"
        placeholder="дд.мм.гггг"
        id="date"
        type="date"
        css="additionally"
        onChange={dateChangeHandler}
        value={date}
        error={errors.date}
      />

      {/* Кнопки */}
      <div className="productForm_buttons">
        <Button type="button" buttonText="Отмена" />
        <Button type="submit" buttonText="Добавить" />
      </div>
    </form>
  );
}

export default ProductForm;
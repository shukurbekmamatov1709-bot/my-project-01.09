import "./ProductForm.css";

interface ProductFieldsProps {
  labelText: string;
  placeholder: string;
  type: "text" | "number" | "date";
  id: string | number;
  css?: string;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value: string; 
}

type CombineProps = ProductFieldsProps & React.InputHTMLAttributes<HTMLInputElement>;

function ProductFields({
  id,
  labelText,
  placeholder,
  type,
  css,
  error,
  onChange,
  value, 
}: CombineProps) {
  const productClassName = `fields_wrapper ${css ?? ""}`;
  const errorClassName = error ? "input error" : "input";

  return (
    <div className={productClassName}>
      <label htmlFor={id}>{labelText}</label>
      <input
        className={errorClassName}
        type={type}
        placeholder={placeholder}
        id={id}
        onChange={onChange}
        value={value} // ✅ исправлено
      />
      {error && <p className="errorText">{error}</p>}
    </div>
  );
}

export default ProductFields;
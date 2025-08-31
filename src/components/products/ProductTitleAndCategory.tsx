interface ProductTitleAndCategoryProps {
  title: string;
  
}

function ProductTitleAndCategory({ title }: ProductTitleAndCategoryProps) {
  return (
    <h2 className="tovar">
      {title}
    </h2>
  );
}

export default ProductTitleAndCategory;
import useFetch from "../hooks/useFetch";
import "./Products.css";

const Products = () => {
  const { data, loading, error } = useFetch(
    "https://api.escuelajs.co/api/v1/products"
  );

  if (loading) return <h2>Loading products...</h2>;
  if (error) return <h2>Error: {error}</h2>;

  return (
    <div className="products-container">
      <h1>Products</h1>

      {data.map((product) => (
        <div key={product.id} className="product-card">
          <img src={product.images} alt={product.title} />
          <h3>{product.title}</h3>
        </div>
      ))}
    </div>
  );
};

export default Products;

import { useEffect, useState } from "react";

function Products() {
  const [prodotti, setProdotti] = useState([]);
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProdotti(data));
  }, []);
  return (
    <div>
      <h1>I nostri prodotti</h1>
      {prodotti.map((prodotto) => (
        <div key={prodotto.id}>
          <h3>{prodotto.title}</h3>
          <p>{prodotto.price} $ </p>
        </div>
      ))}
    </div>
  );
}
export default Products;

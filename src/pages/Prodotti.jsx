import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Prodotti() {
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
          <Link to={`/prodotti/${prodotto.id}`}>
            <h3>{prodotto.title}</h3>
            <p>{prodotto.price} $</p>
          </Link>
        </div>
      ))}
    </div>
  );
}
export default Prodotti;

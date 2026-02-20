import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function DettaglioProdotto() {
  const { id } = useParams();
  const [prodotto, setProdotto] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProdotto(data));
  }, [id]);

  if (!prodotto) return <p>Loading...</p>;

  return (
    <div>
      <h1>{prodotto.title}</h1>
      <img src={prodotto.image} width="200" />
      <p>{prodotto.description}</p>
      <p>{prodotto.price} €</p>
    </div>
  );
}

export default DettaglioProdotto;

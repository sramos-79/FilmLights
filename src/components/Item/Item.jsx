import { Link, useNavigate } from "react-router-dom";
import { useCartContext } from '../../context/CartContext/useCartContext';
import "./Item.css";

export const Item = ({ id, name, price, description, imageUrl }) => {
  const { addItem } = useCartContext();

  return (
    <article className="product-item">
      <Link to={`/detail/${id}`}>
        <img src={imageUrl} alt={description} />
        <h2 className="product-title">{name}</h2>
      </Link>
      <p>Precio: ${price}</p>
      <p>Descripción: {description}</p>
      <button className="btn" onClick={() => addItem({ id, name, price, imageUrl }, 1)}>
        Agregar al carrito
      </button>
    </article>
  );
};
import { useState } from "react";
import { CartContext } from "./CartContext";

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const exists = (id) => cart.some((p) => p.id === id);

  const addItem = (item) => {
    // aseguramos que quantity exista
    const itemWithQuantity = { ...item, quantity: item.quantity || 1 };

    if (exists(itemWithQuantity.id)) {
      const updatedCart = cart.map((prod) =>
        prod.id === itemWithQuantity.id
          ? { ...prod, quantity: prod.quantity + itemWithQuantity.quantity }
          : prod
      );
      setCart(updatedCart);
      alert(`Agregado al carrito`);
    } else {
      setCart([...cart, itemWithQuantity]);
      alert(`${itemWithQuantity.name} agregado`);
    }
  };

  const deleteItem = (id) => {
    const filtered = cart.filter((p) => p.id !== id);
    setCart(filtered);
    alert("Producto eliminado");
  };

  const clearCart = () => setCart([]);

  const getTotalItems = () =>
    cart.reduce((acc, p) => acc + (p.quantity || 0), 0);

  const total = () =>
    Math.round(
      cart.reduce((acc, p) => acc + (p.price || 0) * (p.quantity || 0), 0) *
        100
    ) / 100;

  const checkout = () => {
    const ok = confirm("¿Seguro que quiere finalizar?");
    if (ok) {
      alert("Alquiler realizado con éxito");
      clearCart();
    }
  };

  const values = {
    cart,
    addItem,
    clearCart,
    getTotalItems,
    deleteItem,
    total,
    checkout,
  };

  return <CartContext.Provider value={values}>{children}</CartContext.Provider>;
};

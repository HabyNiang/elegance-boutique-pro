
import { useState } from 'react';
import { CartContext } from './CartContext';

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('eb-cart')) || []; } catch { return []; }
  });
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('eb-favorites')) || []; } catch { return []; }
  });
  const persist = (key, value) => localStorage.setItem(key, JSON.stringify(value));

  function getCartKey(item) {
    return item.cartKey || `${item.id}-${item.size || item.sizes?.[0] || ''}-${item.color || item.colors?.[0] || ''}`;
  }

  function addToCart(product, quantity = 1) {
    setCart((currentCart) => {
      const cartKey = getCartKey(product);
      const existingProduct = currentCart.find((item) => getCartKey(item) === cartKey);

      if (existingProduct) {
        const next = currentCart.map((item) =>
          getCartKey(item) === cartKey
            ? {
                ...item,
                quantity: item.quantity + quantity,
                size: product.size || product.sizes?.[0] || item.size,
                color: product.color || product.colors?.[0] || item.color,
              }
            : item
        );
        persist('eb-cart', next);
        return next;
      }

      const next = [...currentCart, {
        ...product,
        cartKey,
        quantity,
        size: product.size || product.sizes?.[0],
        color: product.color || product.colors?.[0],
      }];
      persist('eb-cart', next);
      return next;
    });
  }

  function updateQuantity(cartKey, quantity) {
    setCart((currentCart) => {
      const next = currentCart
        .map((item) => getCartKey(item) === cartKey ? { ...item, quantity: Math.max(1, quantity) } : item)
        .filter((item) => item.quantity > 0);
      persist('eb-cart', next);
      return next;
    });
  }

  function removeFromCart(cartKey) {
    setCart((currentCart) => {
      const next = currentCart.filter((item) => getCartKey(item) !== cartKey);
      persist('eb-cart', next);
      return next;
    });
  }

  function clearCart() {
    persist('eb-cart', []);
    setCart([]);
  }

  function toggleFavorite(product) {
    setFavorites((current) => {
      const exists = current.some((item) => item.id === product.id);
      const next = exists ? current.filter((item) => item.id !== product.id) : [...current, product];
      persist('eb-favorites', next);
      return next;
    });
  }

  function isFavorite(id) {
    return favorites.some((item) => item.id === id);
  }

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeFromCart, clearCart, cartCount, cartTotal, favorites, toggleFavorite, isFavorite }}>
      {children}
    </CartContext.Provider>
  );
}

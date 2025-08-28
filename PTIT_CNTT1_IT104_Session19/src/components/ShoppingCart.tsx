import { useMemo } from 'react';

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

const cartItems: CartItem[] = [
  { id: 1, name: 'Sản phẩm A', price: 100000, quantity: 2 },
  { id: 2, name: 'Sản phẩm B', price: 200000, quantity: 1 },
];

function ShoppingCart() {
  const total = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, []);

  return (
    <div style ={{fontFamily: 'sans-serif'}}>
      <ol>
        {cartItems.map(item => (
          <li key={item.id}>
            {item.name} - {item.quantity} x {item.price}đ
          </li>
        ))}
      </ol>
      <p>Tổng cộng: {total}đ</p>
    </div>
  );
}

export default ShoppingCart;

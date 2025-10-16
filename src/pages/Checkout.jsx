import React, {useContext} from 'react';
import {useForm} from "react-hook-form";
import {CartContext} from "../State/CartContext.jsx";
import {OrderContext} from "../State/OrderContext.jsx";
import {useNavigate} from "react-router-dom";

export default function Checkout() {
  const[cart, setCart] = useContext(CartContext);
  const {createOrder} = useContext(OrderContext);
  const {useNavigate} = useNavigate();
  const{register, handleSubmit, } = useForm();
  const onSubmit = (data) => {
    const order = createOrder;
    cart.clear();
    setCart(cart);
    navigate(`/order-status/${order.id}`);

  }
  return (
    <div className="checkout-container">
      <h1>Оформлення замовлення</h1>
    <form onSubmit={handleSubmit(onSubmit)} className="checkout-form">
      <input {...register("name")} placeholder="Ім'я" required />
      <input {...register("email")} type="email" placeholder="Email" required />
      <input {...register("phone")} placeholder="Телефон" required />
      <input {...register("address")} placeholder="Адреса" required />
      <p>Загальна сума: ${cart.totalPrice}</p>
      <button type="submit">Підтвердити замовлення</button>
    </form>
    </div>
  )
}


import { MainLayout } from '../layouts/MainLayout';
import CartPage from '../components/CartPage';
const Cart = () => {
  return (
    <MainLayout
      content={
        <>
         <CartPage/>
        </>
      }
      header={true}
      headerheading={'Your Cart'}
      headertitle={'See Your All Cart Items'}
      sidebar={true}
    />
  );
};

export default Cart;

import s from './Cart.module.css';
import classNames from 'classnames';
import { useAppSelector } from '@/app/store/utils';
import { cartSelectors } from '@/app/store/slices/cart';
import { CartList } from '@/features/CartList';
import { CartAmount } from '@/features/CartAmount';

export const Cart = () => {
	const products = useAppSelector(cartSelectors.getCartProducts);

	if (!products.length) {
		return <h1 className='header-title'>Товаров нет корзине</h1>;
	}

	return (
		<div className={classNames(s['content'], s['container'])}>
			<div className={classNames(s['content-cart'])}>
				<div className={classNames(s['cart-title'])}>
					<span>{products.length}</span> в корзине
				</div>
				<CartList products={products} />
				<CartAmount products={products} />
			</div>
		</div>
	);
};

import { CartItem } from '../../CartItem';
import s from '../../../../../pages/CartPage/ui/CartPage.module.css';
import classNames from 'classnames';
import { useAppSelector } from '../../../../../shared/store/utils';
import { cartSelectors } from '../../../../../shared/store/slices/cart';

export const CartList = () => {
	const products = useAppSelector(cartSelectors.getCartProducts);

	return (
		<div className={classNames(s['cart-list'])}>
			{products.map((product) => (
				<CartItem key={product.id} {...product} />
			))}
		</div>
	);
};

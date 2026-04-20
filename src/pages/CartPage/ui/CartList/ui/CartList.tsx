import { memo, useMemo } from 'react';
import { CartItem } from '../../CartItem';
import s from '../../CartPage.module.css';
import classNames from 'classnames';
type CartListProps = {
	products: CartProduct[];
};
const CartListComponent = ({ products }: CartListProps) => {
	const items = useMemo(
		() => products.map((p) => <CartItem product={p} key={p.id} />),
		[products]
	);
	return <div className={classNames(s['cart-list'])}>{items}</div>;
};
export const CartList = memo(CartListComponent);
CartList.displayName = 'CartList';

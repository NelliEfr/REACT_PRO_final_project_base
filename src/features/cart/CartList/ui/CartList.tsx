import { CartItem } from '../../CartItem';
import s from './CartList.module.css';
import classNames from 'classnames';
import React from 'react';

type CartListProps = {
	products: CartProduct[];
};
export const CartList = React.memo(({ products }: CartListProps) => {
	return (
		<div className={classNames(s['cart-list'])}>
			{products.map((p) => (
				<CartItem product={p} key={p.id} />
			))}
		</div>
	);
});

import { ChangeEvent } from 'react';
import { useAppDispatch, useAppSelector } from '../../../shared/store/utils';
import { cartActions, cartSelectors } from '../../../shared/store/slices/cart';

export const useCount = (productId: string) => {
	const dispatch = useAppDispatch();
	const products = useAppSelector(cartSelectors.getCartProducts);
	const product = products.find((p) => p.id === productId);
	const stock = product?.stock;
	const count = product?.count;

	const handleIncrement = () => {
		if (stock && count && count >= stock) return;
		if (count) {
			dispatch(
				cartActions.setCartProductCount({ count: count + 1, id: productId })
			);
		}
	};
	const handleDecrement = () => {
		if (count === 1) {
			dispatch(cartActions.deleteCartProduct(productId));
			return;
		}
		if (count) {
			dispatch(
				cartActions.setCartProductCount({ count: count - 1, id: productId })
			);
		}
	};

	const handleSetCount = (e: ChangeEvent<HTMLInputElement>) => {
		let newCount = Number(e.target.value);
		if (stock && newCount > stock) {
			newCount = stock;
		}

		if (newCount < 0) {
			newCount = 0;
		}

		dispatch(
			cartActions.setCartProductCount({ count: newCount, id: productId })
		);
	};

	return {
		count: count ?? 0,
		stock: stock ?? 0,
		handleIncrement,
		handleDecrement,
		handleSetCount,
	};
};

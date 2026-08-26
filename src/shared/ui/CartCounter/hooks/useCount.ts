import { ChangeEvent, useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { useAppSelector } from '@/app/store/utils';
import { cartActions, cartSelectors } from '@/app/store/slices/cart';

const MIN_COUNT = 1;
const MAX_COUNT = 99;

export const useCount = (productId: string) => {
	const dispatch = useDispatch();
	const selectProduct = useMemo(
		() => cartSelectors.getCartProductById(productId),
		[productId]
	);
	const product = useAppSelector(selectProduct) as CartProduct;

	const { id, count, stock } = product;
	const handleIncrement = () => {
		const newCount = count + 1;
		const validCount = newCount > MAX_COUNT ? MAX_COUNT : newCount;
		dispatch(cartActions.setCartProductCount({ id, count: validCount }));
	};
	const handleDecrement = () => {
		const newCount = count - 1;
		const validCount = newCount < MIN_COUNT ? MIN_COUNT : newCount;
		dispatch(cartActions.setCartProductCount({ id, count: validCount }));
	};
	const handleSetCount = (e: ChangeEvent<HTMLInputElement>) => {
		const newCount = +e.target.value;
		const validCount =
			newCount > MAX_COUNT
				? MAX_COUNT
				: newCount < MIN_COUNT
				? MIN_COUNT
				: newCount;
		dispatch(cartActions.setCartProductCount({ id, count: validCount }));
	};
	return { count, stock, handleSetCount, handleIncrement, handleDecrement };
};

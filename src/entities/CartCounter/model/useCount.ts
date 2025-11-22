import { ChangeEvent, useRef, useCallback } from 'react';
import { cartActions, cartSelectors } from '../../../shared/store/slices/cart';
import { useDispatch } from 'react-redux';
import { useAppSelector } from '../../../shared/store/utils';

const MIN_COUNT = 1;
const MAX_COUNT = 99;

export const useCount = (productId: string) => {
	const dispatch = useDispatch();
	const products = useAppSelector(cartSelectors.getCartProducts);
	const product = products.find((p) => p.id === productId) as CartProduct;

	const { id, count, stock } = product;

	// Используем useRef для хранения значений без перерендера
	const stateRef = useRef({
		id,
		count,
		stock,
		MAX_COUNT,
		MIN_COUNT,
	});

	// Обновляем ref при изменении продукта
	stateRef.current = {
		...stateRef.current,
		id,
		count,
		stock,
	};

	const handleIncrement = useCallback(() => {
		const { count, id, MAX_COUNT } = stateRef.current;
		const newCount = count + 1;
		const validCount = newCount > MAX_COUNT ? MAX_COUNT : newCount;
		dispatch(cartActions.setCartProductCount({ id, count: validCount }));
	}, [dispatch]);

	const handleDecrement = useCallback(() => {
		const { count, id, MIN_COUNT } = stateRef.current;
		const newCount = count - 1;
		const validCount = newCount < MIN_COUNT ? MIN_COUNT : newCount;
		dispatch(cartActions.setCartProductCount({ id, count: validCount }));
	}, [dispatch]);

	const handleSetCount = useCallback(
		(e: ChangeEvent<HTMLInputElement>) => {
			const { id, MAX_COUNT, MIN_COUNT } = stateRef.current;
			const newCount = +e.target.value;
			const validCount =
				newCount > MAX_COUNT
					? MAX_COUNT
					: newCount < MIN_COUNT
					? MIN_COUNT
					: newCount;
			dispatch(cartActions.setCartProductCount({ id, count: validCount }));
		},
		[dispatch]
	);

	return { count, stock, handleSetCount, handleIncrement, handleDecrement };
};

import classNames from 'classnames';
import { useAddToCart } from '../../../shared/hooks/useAddToCart';
import { Counter, useCount } from '../../../shared/ui/Counter';
import s from './ProductCartCounter.module.css';
import { Button } from '../../../shared/ui/Button';

type ProductCartCounterProps = {
	product: Product;
};
export const ProductCartCounter = ({ product }: ProductCartCounterProps) => {
	const { count, handleCountPlus, handleCountMinus, handleCount } = useCount();
	const { addProductToCart } = useAddToCart();

	return (
		<div className={classNames(s.productBtnWrap)}>
			<Counter
				value={count}
				onChange={handleCount}
				onDecrement={handleCountPlus}
				onIncrement={handleCountMinus}
				size='medium'
				variant='bordered'
			/>
			<Button
				onClick={() => addProductToCart({ ...product, count })}
				variant='primary'>
				В корзину
			</Button>
		</div>
	);
};

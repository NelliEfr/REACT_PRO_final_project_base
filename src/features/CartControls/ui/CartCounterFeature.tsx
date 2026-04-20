import { useCount } from '../hooks/useCount';
import { CartCounter } from '../../../shared/ui/CartCounter/ui/CartCounter';

type TCartCounterFeature = {
	productId: string;
};

export const CartCounterFeature = ({ productId }: TCartCounterFeature) => {
	const { count, stock, handleSetCount, handleIncrement, handleDecrement } =
		useCount(productId);

	return (
		<CartCounter
			count={count}
			stock={stock}
			handleSetCount={handleSetCount}
			handleIncrement={handleIncrement}
			handleDecrement={handleDecrement}
		/>
	);
};

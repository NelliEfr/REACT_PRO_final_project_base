import { useRef } from 'react';
import { useLoadMoreProducts } from '../hooks/useLoadMoreProducts';
import { LoadMore } from '../../../shared/ui/LoadMore/ui/LoadMore';

export const LoadMoreProductsFeature = () => {
	const ref = useRef<HTMLDivElement>(null);
	const { isEndOfList, isFetching } = useLoadMoreProducts({ ref });

	return (
		<LoadMore
			innerRef={ref}
			isEndOfList={isEndOfList}
			isFetching={isFetching}
		/>
	);
};

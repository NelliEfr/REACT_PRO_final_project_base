import { WithProtection } from '../../../shared/store/HOCs/WithProtection';
import { WithQuery } from '../../../shared/store/HOCs/WithQuery';
import { LoadMoreProductsFeature } from '../../../features/LoadMoreProducts/ui/LoadMoreProductsFeature';
import { CardList } from '../../../widgets/CardList';
import { useProducts } from '../../../shared/store/hooks/useProducts';
const CardListWithQuery = WithQuery(CardList);
export const HomePage = WithProtection(() => {
	const { products, isLoading, isError, error } = useProducts();
	return (
		<>
			<CardListWithQuery
				title='Лакомства'
				isLoading={isLoading}
				isError={isError}
				products={products}
				error={error}
			/>
			<LoadMoreProductsFeature />
		</>
	);
});

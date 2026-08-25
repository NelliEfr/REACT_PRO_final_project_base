import { WithProtection } from '@/app/store/HOCs/WithProtection';
import { Product } from '@/widgets/Product';

export const ProductPage = WithProtection(() => {
	return <Product />;
});

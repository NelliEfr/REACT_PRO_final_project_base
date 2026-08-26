import { useLocation } from 'react-router-dom';
import { ButtonBack } from '@/shared/ui/ButtonBack';
import { ReviewList } from '@/widgets/ReviewList/ui/ReviewList';
import { WithProtection } from '@/app/store/HOCs/WithProtection';
import { useGetProductQuery } from '@/app/store/api/productsApi';
import { ProductDetail } from '@/features/ProductDetail';

export const Product = WithProtection(() => {
	const location = useLocation();
	const { pathname } = location;
	const productId = pathname.split('/').at(-1) || '';

	const { data: product } = useGetProductQuery({ id: productId });

	if (!product) {
		return <></>;
	}

	return (
		<>
			<ButtonBack />
			<ProductDetail product={product} />
			<ReviewList product={product} />
		</>
	);
});

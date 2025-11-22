import classNames from 'classnames';
import s from './ReviewList.module.css';
import { ReviewForm } from './ReviewForm/ReviewForm';
import { useGetProductQuery } from '../../../shared/store/api/productsApi';
import { ReviewItem } from './ReviewItem';

export const ReviewList = ({ productId }: { productId: string }) => {
	const { data: product } = useGetProductQuery({ id: productId });

	return (
		<div className={classNames(s['product__reviews'])}>
			{product?.reviews.map((review) => (
				<ReviewItem
					key={review.id}
					id={review.id}
					userName={review.user.name}
					rating={review.rating}
					text={review.text}
					createdAt={review.createdAt}
				/>
			))}

			<h2>Отзыв о товаре {product?.name}</h2>
			<ReviewForm />
		</div>
	);
};

import s from './LikeButton.module.css';
import { ReactComponent as LikeSvg } from './../../../assets/icons/like.svg';
import classNames from 'classnames';
import { useAppSelector } from '../../../store/utils';
import { userSelectors } from '../../../store/slices/user';
import {
	useSetLikeProductMutation,
	useDeleteLikeProductMutation,
	IErrorResponse,
} from '../../../store/api/productsApi';
import { toast } from 'react-toastify';
// @ts-ignore
import { useOptimistic } from 'react';

type TLikeButtonProps = {
	product: Product;
};

export const LikeButton = ({ product }: TLikeButtonProps) => {
	const accessToken = useAppSelector(userSelectors.getAccessToken);
	const user = useAppSelector(userSelectors.getUser);

	const [setLike] = useSetLikeProductMutation();
	const [deleteLike] = useDeleteLikeProductMutation();

	// Оптимистичный локальный стейт лайков с правильными типами
	const [likes, updateLikes] = useOptimistic<Product['likes']>(
		product.likes,
		//@ts-ignore
		(currentLikes, action: 'toggle') => {
			const isCurrentlyLiked = currentLikes.some(
				(l: any) => l.userId === user?.id
			);

			if (action === 'toggle') {
				if (isCurrentlyLiked) {
					// удаляем лайк
					return currentLikes.filter((l: any) => l.userId !== user?.id);
				} else {
					// добавляем лайк
					return [...currentLikes, { userId: user!.id, productId: product.id }];
				}
			}
			return currentLikes;
		}
	);

	const isLike = likes.some((l: any) => l.userId === user?.id);

	const toggleLike = async () => {
		if (!accessToken) {
			toast.warning('Вы не авторизованы');
			return;
		}

		// оптимистично обновляем ui
		updateLikes('toggle');

		try {
			if (isLike) {
				await deleteLike({ id: `${product.id}` }).unwrap();
			} else {
				await setLike({ id: `${product.id}` }).unwrap();
			}
		} catch (err) {
			const error = err as IErrorResponse;
			toast.error(error?.data?.message || 'Ошибка при обновлении лайка');

			// jткатываем оптимистичное обновление при ошибке
			updateLikes('toggle');
		}
	};

	return (
		<button
			className={classNames(s['card__favorite'], {
				[s['card__favorite_is-active']]: isLike,
			})}
			onClick={toggleLike}
			aria-label={isLike ? 'Убрать лайк' : 'Добавить лайк'}>
			<LikeSvg width={24} height={24} />
		</button>
	);
};

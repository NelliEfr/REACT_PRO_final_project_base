import s from './LikeButton.module.css';
// import { ReactComponent as LikeSvg } from '../../../shared/assets/icons/like.svg?re';
import classNames from 'classnames';
import { useAppSelector } from '../../../shared/store/utils';
import { userSelectors } from '../../../shared/store/slices/user';
import {
	useSetLikeProductMutation,
	useDeleteLikeProductMutation,
	IErrorResponse,
} from '../../../shared/store/api/productsApi';
import { toast } from 'react-toastify';
import { Button } from '../../../shared/ui/Button';
import { useOptimistic } from 'react';

type TLikeButtonProps = {
	product: Product;
};
export const LikeButton = ({ product }: TLikeButtonProps) => {
	const accessToken = useAppSelector(userSelectors.getAccessToken);
	const user = useAppSelector(userSelectors.getUser);

	const [setLike] = useSetLikeProductMutation();
	const [deleteLike] = useDeleteLikeProductMutation();

	const initialIsLike =
		product?.likes.some((l) => l.userId === user?.id) ?? false;

	const [optimisticState, setOptimisticState] = useOptimistic(
		{ isLike: initialIsLike, error: null },
		(state, newIsLike: boolean) => ({
			...state,
			isLike: newIsLike,
			error: null,
		})
	);

	const toggleLike = async () => {
		if (!accessToken) {
			toast.warning('Вы не авторизованы');
			return;
		}

		const newIsLike = !optimisticState.isLike;

		try {
			setOptimisticState(newIsLike);

			let response;
			if (optimisticState.isLike) {
				response = await deleteLike({ id: `${product.id}` });
			} else {
				response = await setLike({ id: `${product.id}` });
			}

			if (response.error) {
				const error = response.error as IErrorResponse;
				toast.error(error.data.message);
				setOptimisticState(optimisticState.isLike);
			}
		} catch (error) {
			toast.error('Произошла ошибка');
			setOptimisticState(optimisticState.isLike);
		}
	};

	return (
		<Button
			variant={'light'}
			className={classNames(s['card__favorite'], {
				[s['card__favorite_is-active']]: optimisticState.isLike,
			})}
			onClick={toggleLike}
			disabled={!accessToken}>
			{/*<LikeSvg />*/}
			{optimisticState.isLike ? 'Liked' : 'Like'}
		</Button>
	);
};

import { useAppSelector } from '../../../shared/store/utils';
import { userSelectors } from '../../../shared/store/slices/user';
import {
	useSetLikeProductMutation,
	useDeleteLikeProductMutation,
	IErrorResponse,
} from '../../../shared/store/api/productsApi';
import { toast } from 'react-toastify';
import { useOptimistic, startTransition } from 'react';
import { LikeButton } from '../../../shared/ui/LikeButton/ui/LikeButton';

export const ToggleLike = ({ product }: { product: Product }) => {
	const accessToken = useAppSelector(userSelectors.getAccessToken);
	const user = useAppSelector(userSelectors.getUser);

	const [setLike] = useSetLikeProductMutation();
	const [deleteLike] = useDeleteLikeProductMutation();

	const isLike = product?.likes.some((l) => l.userId === user?.id);

	const [optimisticIsLike, addOptimisticLike] = useOptimistic<boolean, boolean>(
		isLike,
		(currentState, newValue) => newValue
	);

	const handleToggleLike = async () => {
		if (!accessToken) {
			toast.warning('Вы не авторизованы');
			return;
		}

		startTransition(() => {
			addOptimisticLike(!optimisticIsLike);
		});

		let response;
		if (optimisticIsLike) {
			response = await deleteLike({ id: `${product.id}` });
		} else {
			response = await setLike({ id: `${product.id}` });
		}

		if (response.error) {
			const error = response.error as IErrorResponse;
			toast.error(error.data.message);
		}
	};

	return <LikeButton isLiked={optimisticIsLike} onClick={handleToggleLike} />;
};

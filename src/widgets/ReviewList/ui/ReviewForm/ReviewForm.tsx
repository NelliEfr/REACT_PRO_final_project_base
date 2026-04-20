import { useState, useActionState } from 'react';
import classNames from 'classnames';
import s from './ReviewForm.module.css';
import { Rating } from '../../../../shared/ui/Rating';
import AppApi from '../../../../shared/api/ApiServise';
import { toast } from 'react-toastify';
type ReviewFormProps = {
	productId: string;
};
export const ReviewForm = ({ productId }: ReviewFormProps) => {
	const [rating, setRating] = useState(0);
	const [state, formAction, isPending] = useActionState(
		async (prevState: any, formData: FormData) => {
			const text = formData.get('text') as string;
			if (!text.trim() || rating === 0) {
				toast.warning('Пожалуйста, введите текст отзыва и укажите рейтинг');
				return prevState;
			}
			try {
				await AppApi.addProductReview(productId, { text, rating });
				toast.success('Отзыв успешно добавлен!');
				setRating(0);
				return { text: '' };
			} catch (error: any) {
				toast.error(error?.message || 'Ошибка добавления отзыва');
				return { text };
			}
		},
		{ text: '' }
	);
	return (
		<form action={formAction} className={s['form']}>
			<Rating isEdit rating={rating} onChange={setRating} />
			<textarea
				className={classNames(s['input'], s['textarea'])}
				name='text'
				id='text'
				placeholder='Напишите текст отзыва'
				defaultValue={state?.text}
				disabled={isPending}></textarea>
			<button
				type='submit'
				className={classNames(s['form__btn'], s['primary'])}
				disabled={isPending}>
				{isPending ? 'Отправка...' : 'Отправить отзыв'}
			</button>
		</form>
	);
};

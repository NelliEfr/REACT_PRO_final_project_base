import { useState, useActionState, useEffect, ChangeEvent } from 'react';
import classNames from 'classnames';
import s from './ReviewForm.module.css';
import { Rating } from '@/shared/ui/Rating';
import { Button } from '@/shared/ui/Button';
import { toast } from 'react-toastify';

type FormState = {
	success: boolean;
	message: string;
	version: number;
};

const submitReview = async (
	prevState: FormState,
	formData: FormData
): Promise<FormState> => {
	const reviewText = formData.get('text') as string;
	const rating = Number(formData.get('rating')) || 0;

	// Симуляция отправки на сервер
	await new Promise((resolve) => setTimeout(resolve, 1.5e3));

	if (!reviewText.trim() || rating === 0) {
		return {
			success: false,
			message: 'Заполните все поля',
			version: prevState.version + 1,
		};
	}

	console.log('Отправка: ', { reviewText, rating });

	return {
		success: true,
		message: 'Отзыв успешно отправлен!',
		version: prevState.version + 1,
	};
};

const initialState = { success: false, message: '', version: 0 };

export const ReviewForm = () => {
	const [reviewText, setReviewText] = useState('');
	const [rating, setRating] = useState(0);

	const [state, submit, isPending] = useActionState(submitReview, initialState);

	const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
		setReviewText(e.target.value);
	};

	useEffect(() => {
		if (state.success && state.message) {
			toast.success(state.message);
			setReviewText('');
			setRating(0);
		} else if (!state.success && state.message) {
			toast.error(state.message);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [state.version]);

	return (
		<form className={s['form']} action={submit}>
			<input type='hidden' name='text' value={reviewText} />
			<input type='hidden' name='rating' value={rating} />
			<Rating isEdit rating={rating} onChange={setRating} />
			<textarea
				className={classNames(s['input'], s['textarea'])}
				name='text'
				id='text'
				placeholder='Напишите текст отзыва'
				value={reviewText}
				onChange={handleChange}></textarea>
			<Button variant='primary' disabled={isPending} type='submit'>
				{isPending ? 'Отправка...' : 'Отправить отзыв'}
			</Button>
		</form>
	);
};

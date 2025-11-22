import { useActionState, useEffect } from 'react';
import classNames from 'classnames';
import s from './ReviewForm.module.css';
import { Rating } from '../../../../shared/ui/Rating';
import { Button } from '../../../../shared/ui/Button';

async function submitReview(prevState: any, formData: FormData) {
	await new Promise((resolve) => setTimeout(resolve, 1000));

	const reviewText = formData.get('text') as string;
	const rating = parseInt(formData.get('rating') as string);

	//  API запрос
	console.log('Отправка отзыва:', { reviewText, rating });

	return {
		success: true,
		message: 'Отзыв успешно отправлен!',
	};
}

export const ReviewForm = () => {
	const [state, formAction, isPending] = useActionState(submitReview, null);

	useEffect(() => {
		if (state?.success) {
			console.log('Форма автоматически сброшена');
		}
	}, [state]);

	return (
		<form action={formAction} className={s['form']}>
			<input
				type='hidden'
				name='rating'
				value={state?.success ? 0 : undefined}
			/>

			<Rating
				isEdit
				rating={state?.success ? 0 : undefined}
				onChange={(newRating) => {
					const ratingInput = document.querySelector(
						'input[name="rating"]'
					) as HTMLInputElement;
					if (ratingInput) {
						ratingInput.value = newRating.toString();
					}
				}}
			/>

			<textarea
				className={classNames(s['input'], s['textarea'])}
				name='text'
				id='text'
				placeholder='Напишите текст отзыва'
				defaultValue=''
			/>

			<Button type='submit' disabled={isPending}>
				{isPending ? 'Отправка...' : 'Отправить отзыв'}
			</Button>

			{state?.message && <div>{state.message}</div>}
		</form>
	);
};

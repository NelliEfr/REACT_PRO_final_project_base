import { memo } from 'react';
import { Rating } from '../../../shared/ui/Rating';

import s from './ReviewList.module.css';

interface Props {
	id: string;
	userName: string;
	rating: number;
	text: string;
	createdAt: string;
}

export const ReviewItem = memo(
	({ userName, rating, text, createdAt }: Props) => {
		return (
			<div className={s['review']}>
				<div className={s['review__header']}>
					<div className={s['review__name']}>{userName}</div>
					<div className={s['review__date']}>
						{new Date(createdAt).toLocaleDateString('ru-RU')}
					</div>
				</div>
				<Rating rating={rating} />
				<p className={s['review__text']}>{text}</p>
			</div>
		);
	}
);

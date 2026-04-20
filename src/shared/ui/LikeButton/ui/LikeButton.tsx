import s from './LikeButton.module.css';
import LikeSvg from './../../../assets/icons/like.svg?react';
import classNames from 'classnames';

export type TLikeButtonProps = {
	isLiked?: boolean;
	onClick?: () => void;
};

export const LikeButton = ({ isLiked, onClick }: TLikeButtonProps) => {
	return (
		<button
			className={classNames(s['card__favorite'], {
				[s['card__favorite_is-active']]: isLiked,
			})}
			onClick={onClick}>
			<LikeSvg />
		</button>
	);
};

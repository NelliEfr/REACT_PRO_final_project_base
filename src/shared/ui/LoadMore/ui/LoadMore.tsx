import { RefObject } from 'react';
import { Spinner } from '../../Spinner';
import s from './LoadMore.module.css';

interface LoadMoreProps {
	innerRef: RefObject<HTMLDivElement | null>;
	isEndOfList: boolean;
	isFetching: boolean;
}

export const LoadMore = ({
	innerRef,
	isEndOfList,
	isFetching,
}: LoadMoreProps) => {
	return (
		<div className={s['wrapper']} ref={innerRef}>
			{isFetching && <Spinner />}
			{isEndOfList && <p className={s['end']}>End of list!</p>}
		</div>
	);
};

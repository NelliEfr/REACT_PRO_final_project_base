import { ChangeEvent } from 'react';
import { useSort } from '../hooks/useSort';
import { Sort } from '../../../shared/ui/Sort/ui/Sort';

export const SortFeature = () => {
	const { sort, setSort, sortParams } = useSort();

	const handleSortSelect = (e: ChangeEvent<HTMLSelectElement>) => {
		const newSort = e.target.value as any; // using any if 'Sort' is shadowed
		setSort(newSort);
	};

	return (
		<Sort sort={sort} sortParams={sortParams} onSortChange={handleSortSelect} />
	);
};

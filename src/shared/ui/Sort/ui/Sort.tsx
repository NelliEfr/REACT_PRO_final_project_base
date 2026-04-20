import { ChangeEvent } from 'react';

type SortParams = {
	title: string;
	value: string;
	href: string;
};

type Props = {
	sort: string;
	sortParams: SortParams[];
	onSortChange: (e: ChangeEvent<HTMLSelectElement>) => void;
};

export const Sort = ({ sort, sortParams, onSortChange }: Props) => {
	return (
		<select value={sort} onChange={onSortChange}>
			{sortParams.map((p) => (
				<option key={p.title} value={p.value}>
					{p.title}
				</option>
			))}
		</select>
	);
};

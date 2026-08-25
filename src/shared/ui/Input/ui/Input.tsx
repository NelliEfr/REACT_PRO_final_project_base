import { FC, InputHTMLAttributes } from 'react';

import s from './Input.module.css';

type Props = {
	label: string;
} & InputHTMLAttributes<HTMLInputElement>;

export const Input: FC<Props> = ({ label, ...props }) => {
	return (
		<div className={s['input']}>
			<label className={s['input__label']}>{label}</label>
			<input className={s['input__input']} {...props} />
		</div>
	);
};

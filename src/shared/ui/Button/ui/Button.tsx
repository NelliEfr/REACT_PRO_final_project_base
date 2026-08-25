import React, { ButtonHTMLAttributes, FC, ReactNode } from 'react';
import classNames from 'classnames';
import s from './Button.module.css';

type Props = {
	type?: 'button' | 'submit' | 'reset';
	disabled?: boolean;
	variant: 'primary' | 'secondary';
	size?: 'small' | 'medium';
	children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export const Button: FC<Props> = ({
	type = 'button',
	disabled = false,
	variant = 'primary',
	size = 'small',
	children,
	onClick,
	...props
}) => {
	const classes = classNames(
		s.button,
		s[`button_type_${variant}`],
		s[`button_size_${size}`]
	);

	const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
		if (!disabled && onClick) {
			onClick(e);
		}
	};

	return (
		<button
			type={type}
			className={classes}
			disabled={disabled}
			{...props}
			onClick={handleClick}>
			{children}
		</button>
	);
};

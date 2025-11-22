import React from 'react';
import classNames from 'classnames';
import s from './Button.module.css';

export type ButtonVariant = 'primary' | 'light' | 'secondary' | 'border';
export type ButtonSize = 'small' | 'medium' | 'large';

export interface ButtonProps
	extends Pick<React.HTMLProps<HTMLButtonElement>, 'ref'> {
	children: React.ReactNode;
	variant?: ButtonVariant;
	size?: ButtonSize;
	fullWidth?: boolean;
	withShadow?: boolean;
	rounded?: boolean;
	disabled?: boolean;
	type?: 'button' | 'submit' | 'reset';
	onClick?: () => void;
	className?: string;
	icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
	children,
	variant = 'primary',
	size = 'medium',
	fullWidth = false,
	withShadow = false,
	rounded = false,
	disabled = false,
	type = 'button',
	onClick,
	className,
	icon,
	ref,
}) => {
	const buttonClass = classNames(
		s.button,
		s[variant],
		s[size],
		{
			[s.fullWidth]: fullWidth,
			[s.withShadow]: withShadow,
			[s.rounded]: rounded,
		},
		className
	);

	return (
		<button
			ref={ref}
			type={type}
			className={buttonClass}
			onClick={onClick}
			disabled={disabled}>
			{icon && <span>{icon}</span>}
			{children}
		</button>
	);
};

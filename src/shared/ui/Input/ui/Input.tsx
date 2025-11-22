import React from 'react';
import classNames from 'classnames';
import s from './Input.module.css';

export type InputSize = 'small' | 'medium' | 'large';
export type InputType =
	| 'text'
	| 'email'
	| 'password'
	| 'number'
	| 'tel'
	| 'textarea'
	| 'url';

export interface InputProps
	extends Partial<Pick<HTMLInputElement, 'name' | 'id'>> {
	type?: InputType;
	size?: InputSize;
	value?: string;
	placeholder?: string;
	label?: string;
	error?: string;
	disabled?: boolean;
	required?: boolean;
	fullWidth?: boolean;
	maxContent?: boolean;
	className?: string;
	icon?: React.ReactNode;
	onChange?: (value: string) => void;
	onFocus?: () => void;
	onBlur?: () => void;
}

export const Input: React.FC<InputProps> = ({
	type = 'text',
	size = 'medium',
	value,
	placeholder,
	label,
	error,
	disabled = false,
	required = false,
	fullWidth = true,
	maxContent = false,
	className,
	icon,
	onChange,
	onFocus,
	onBlur,
	...props
}) => {
	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		if (!disabled && onChange) {
			onChange(e.target.value);
		}
	};

	const inputClass = classNames(
		s.input,
		s[size],
		{
			[s.textarea]: type === 'textarea',
			[s.error]: !!error,
			[s.disabled]: disabled,
			[s.fullWidth]: fullWidth,
			[s.maxContent]: maxContent,
			[s.withIcon]: !!icon,
		},
		className
	);

	const wrapperClass = classNames(s.inputWrapper, {
		[s.fullWidth]: fullWidth,
		[s.maxContent]: maxContent,
	});

	const renderInput = () => {
		if (type === 'textarea') {
			return (
				<textarea
					{...props}
					className={inputClass}
					value={value}
					placeholder={placeholder}
					disabled={disabled}
					required={required}
					onChange={handleChange}
					onFocus={onFocus}
					onBlur={onBlur}
				/>
			);
		}

		return (
			<input
				{...props}
				type={type}
				className={inputClass}
				value={value}
				placeholder={placeholder}
				disabled={disabled}
				required={required}
				onChange={handleChange}
				onFocus={onFocus}
				onBlur={onBlur}
			/>
		);
	};

	return (
		<div className={wrapperClass}>
			{label && (
				<label className={classNames(s.label, { [s.required]: required })}>
					{label}
				</label>
			)}
			<div style={{ position: 'relative', width: '100%' }}>
				{icon && (
					<div
						style={{
							position: 'absolute',
							left: '12px',
							top: '50%',
							transform: 'translateY(-50%)',
							zIndex: 1,
							pointerEvents: 'none',
						}}>
						{icon}
					</div>
				)}
				{renderInput()}
			</div>
			{error && <span className={s.errorMessage}>{error}</span>}
		</div>
	);
};

import React from 'react';
import classNames from 'classnames';
import s from './Counter.module.css';

export type CounterSize = 'small' | 'medium' | 'large';
export type CounterVariant = 'bordered' | 'filled' | 'transparent';

export interface CounterProps {
	value: number;
	min?: number;
	max?: number;
	size?: CounterSize;
	variant?: CounterVariant;
	disabled?: boolean;
	className?: string;
	onChange?: (value: number) => void;
	onIncrement?: () => void;
	onDecrement?: () => void;
}

export const Counter: React.FC<CounterProps> = ({
	value,
	min = 1,
	max = 99,
	size = 'medium',
	variant = 'bordered',
	disabled = false,
	className,
	onChange,
	onIncrement,
	onDecrement,
}) => {
	const handleDecrement = () => {
		if (disabled) return;

		const newValue = value - 1;
		if (newValue >= min) {
			onChange?.(newValue);
			onDecrement?.();
		}
	};

	const handleIncrement = () => {
		if (disabled) return;

		const newValue = value + 1;
		if (newValue <= max) {
			onChange?.(newValue);
			onIncrement?.();
		}
	};

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (disabled) return;

		const newValue = parseInt(e.target.value, 10) || min;

		if (newValue >= min && newValue <= max) {
			onChange?.(newValue);
		} else if (newValue < min) {
			onChange?.(min);
		} else if (newValue > max) {
			onChange?.(max);
		}
	};

	const counterClass = classNames(
		s.counter,
		s[size],
		s[variant],
		{
			[s.disabled]: disabled,
		},
		className
	);

	const isMin = value <= min;
	const isMax = value >= max;

	return (
		<div className={counterClass}>
			<button
				type='button'
				className={s.counterButton}
				onClick={handleDecrement}
				disabled={disabled || isMin}
				aria-label='Уменьшить количество'>
				-
			</button>

			<input
				type='number'
				className={s.counterInput}
				value={value}
				min={min}
				max={max}
				onChange={handleInputChange}
				disabled={disabled}
				aria-label='Количество'
			/>

			<button
				type='button'
				className={s.counterButton}
				onClick={handleIncrement}
				disabled={disabled || isMax}
				aria-label='Увеличить количество'>
				+
			</button>
		</div>
	);
};

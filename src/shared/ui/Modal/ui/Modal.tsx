import { ReactNode, useEffect, useRef, MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import s from './Modal.module.css';
import { Button } from '@/shared/ui/Button';

type ModalProps = {
	children: ReactNode;
	isOpen: boolean;
	onClose: () => void;
	onConfirm: () => void;
};

export const Modal = ({ children, isOpen, onClose, onConfirm }: ModalProps) => {
	const closeBtnRef = useRef<HTMLButtonElement>(null);
	const previousActiveElement = useRef<HTMLElement | null>(null);

	const handleBackdropClick = (e: MouseEvent) => {
		if (e.target === e.currentTarget) {
			onClose();
		}
	};

	const handleBackdropKeydown = (event: any) => {
		if (event.target === event.currentTarget) {
			onClose();
		}
	};

	useEffect(() => {
		if (isOpen) {
			previousActiveElement.current = document.activeElement as HTMLElement;
			closeBtnRef.current?.focus();
		} else if (previousActiveElement.current) {
			previousActiveElement.current.focus();
		}
	}, [isOpen]);

	useEffect(() => {
		const handleEscape = (event: KeyboardEvent) => {
			if (event.key === 'Escape' && isOpen) {
				onClose();
			}
		};

		if (isOpen) {
			document.addEventListener('keydown', handleEscape);
		}

		return () => {
			document.removeEventListener('keydown', handleEscape);
		};
	}, [isOpen, onClose]);

	if (!isOpen) {
		return null;
	}
	const modalRoot = document.getElementById('modal-root');
	if (!modalRoot) return null;

	return createPortal(
		<div
			className={s['modal_backdrop']}
			role='button'
			tabIndex={-1}
			onClick={handleBackdropClick}
			onKeyDown={handleBackdropKeydown}>
			<div className={s['modal']}>
				<button
					ref={closeBtnRef}
					type='button'
					className={s['modal_close-btn']}
					onClick={onClose}>
					x
				</button>
				<div className={s['modal_content']}>
					{children}
					<div className={s['modal_actions']}>
						<Button
							variant='primary'
							onClick={() => {
								onConfirm();
							}}>
							Подтвердить
						</Button>
						<Button
							variant='secondary'
							onClick={() => {
								onClose();
							}}>
							Отмена
						</Button>
					</div>
				</div>
			</div>
		</div>,
		modalRoot
	);
};

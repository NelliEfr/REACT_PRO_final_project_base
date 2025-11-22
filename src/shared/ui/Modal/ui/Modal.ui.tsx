import React, { useEffect, useRef, ReactNode } from 'react';
import ReactDOM from 'react-dom';
import styles from './Modal.module.css';
import { Button } from '../../Button';

interface ModalProps {
	isOpen: boolean;
	onClose: () => void;
	children: ReactNode;
	closeOnBackdropClick?: boolean;
	closeOnEscape?: boolean;
	initialFocusRef?: React.RefObject<HTMLElement>;
	triggerRef?: React.RefObject<HTMLElement>;
	title?: string;
}

export const Modal: React.FC<ModalProps> = ({
	isOpen,
	onClose,
	children,
	closeOnBackdropClick = true,
	closeOnEscape = true,
	initialFocusRef,
	triggerRef,
	title,
}) => {
	const modalRef = useRef<HTMLDivElement>(null);
	const closeButtonRef = useRef<HTMLButtonElement>(null);
	const lastActiveElement = useRef<Element | null>(null);

	// Сохраняем элемент, который был в фокусе до открытия модалки
	useEffect(() => {
		if (isOpen) {
			lastActiveElement.current = document.activeElement;
		}
	}, [isOpen]);

	useEffect(() => {
		if (!isOpen || !closeOnEscape) return;

		const handleEscape = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				event.preventDefault();
				onClose();
			}
		};

		document.addEventListener('keydown', handleEscape);
		return () => document.removeEventListener('keydown', handleEscape);
	}, [isOpen, onClose, closeOnEscape]);

	useEffect(() => {
		if (isOpen) {
			document.body.style.overflow = 'hidden';

			setTimeout(() => {
				if (initialFocusRef?.current) {
					initialFocusRef.current.focus();
				} else if (closeButtonRef.current) {
					closeButtonRef.current.focus();
				} else if (modalRef.current) {
					modalRef.current.focus();
				}
			}, 100);

			if (!lastActiveElement.current) {
				lastActiveElement.current = document.activeElement;
			}
		} else {
			document.body.style.overflow = 'unset';

			setTimeout(() => {
				const elementToFocus = triggerRef?.current || lastActiveElement.current;
				if (elementToFocus instanceof HTMLElement) {
					elementToFocus.focus();
				}
			}, 100);
		}

		return () => {
			document.body.style.overflow = 'unset';
		};
	}, [isOpen, initialFocusRef, triggerRef]);

	const handleBackdropClick = (event: React.MouseEvent) => {
		if (event.target === event.currentTarget && closeOnBackdropClick) {
			onClose();
		}
	};

	const handleCloseClick = onClose;

	if (!isOpen) return null;

	const modalRoot = document.getElementById('modal-root');
	if (!modalRoot) {
		console.error('Modal root element not found');
		return null;
	}

	return ReactDOM.createPortal(
		<div
			className={styles.backdrop}
			onClick={handleBackdropClick}
			role='dialog'
			aria-modal='true'
			aria-labelledby={title ? 'modal-title' : undefined}>
			<div ref={modalRef} className={styles.content} tabIndex={-1}>
				<Button
					ref={closeButtonRef}
					onClick={handleCloseClick}
					aria-label='Закрыть модальное окно'>
					X
				</Button>

				{title && (
					<h2 id='modal-title' className={styles.title}>
						{title}
					</h2>
				)}

				<div className={styles.body}>{children}</div>
			</div>
		</div>,
		modalRoot
	);
};

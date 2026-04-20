import {
	ReactNode,
	RefObject,
	useEffect,
	useId,
	useRef,
	MouseEvent,
} from 'react';
import { createPortal } from 'react-dom';
import s from './Modal.module.css';
type ModalProps = {
	isOpen: boolean;
	onClose: () => void;
	title?: string;
	children: ReactNode;
	triggerRef?: RefObject<HTMLElement | null>;
};
export const Modal = ({
	isOpen,
	onClose,
	title,
	children,
	triggerRef,
}: ModalProps) => {
	const closeButtonRef = useRef<HTMLButtonElement>(null);
	const previousActiveElementRef = useRef<HTMLElement | null>(null);
	const titleId = useId();
	useEffect(() => {
		if (!isOpen) {
			return;
		}
		const triggerElement = triggerRef?.current ?? null;
		const previousActiveElement = document.activeElement as HTMLElement | null;
		previousActiveElementRef.current = previousActiveElement;
		document.body.style.overflow = 'hidden';
		closeButtonRef.current?.focus();
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				onClose();
			}
		};
		document.addEventListener('keydown', handleKeyDown);
		return () => {
			document.body.style.overflow = '';
			document.removeEventListener('keydown', handleKeyDown);
			if (triggerElement) {
				triggerElement.focus();
				return;
			}
			previousActiveElementRef.current?.focus();
		};
	}, [isOpen, onClose, triggerRef]);
	const handleOverlayClick = (event: MouseEvent<HTMLDivElement>) => {
		if (event.target === event.currentTarget) {
			onClose();
		}
	};
	if (!isOpen) {
		return null;
	}
	const modalRoot = document.getElementById('modal-root');
	if (!modalRoot) {
		return null;
	}
	return createPortal(
		<div
			className={s['overlay']}
			onMouseDown={handleOverlayClick}
			role='presentation'>
			<div
				className={s['modal']}
				role='dialog'
				aria-modal='true'
				aria-labelledby={title ? titleId : undefined}>
				<button
					type='button'
					ref={closeButtonRef}
					onClick={onClose}
					className={s['closeButton']}
					aria-label='Закрыть модальное окно'>
					×
				</button>
				{title && (
					<h2 id={titleId} className={s['title']}>
						{title}
					</h2>
				)}
				<div className={s['content']}>{children}</div>
			</div>
		</div>,
		modalRoot
	);
};

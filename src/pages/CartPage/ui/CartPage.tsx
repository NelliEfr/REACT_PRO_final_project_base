import { useState, useRef, useEffect } from 'react';
import s from './CartPage.module.css';
import classNames from 'classnames';
import { useAppSelector } from '../../../shared/store/utils';
import { cartSelectors } from '../../../shared/store/slices/cart';
import { CartList } from '../../../features/cart/CartList';
import { CartAmount } from '../../../features/cart/CartAmount';
import { Modal } from '../../../shared/ui/Modal';

export const CartPage = () => {
	const products = useAppSelector(cartSelectors.getCartProducts);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const confirmButtonRef = useRef<HTMLButtonElement>(null);
	const clickCountRef = useRef(0); // счётчик кликов без перерендеров

	const handleOpenModal = () => {
		setIsModalOpen(true);
	};

	const handleConfirm = () => {
		clickCountRef.current += 1; // увеличиваем счётчик
		console.log('Заказ подтвержден:', products);
		console.log('Количество кликов подтверждения:', clickCountRef.current);
		setIsModalOpen(false);
	};

	// Автофокус на кнопке Подтвердить при открытии модалки
	useEffect(() => {
		if (isModalOpen && confirmButtonRef.current) {
			confirmButtonRef.current.focus();
			console.log('focus на кнопке подтвердить');
		}
	}, [isModalOpen]);

	if (!products.length) {
		return <h1 className='header-title'>Товаров нет корзине</h1>;
	}

	return (
		<div className={classNames(s['content'], s['container'])}>
			<div className={classNames(s['content-cart'])}>
				<div className={classNames(s['cart-title'])}>
					<span>{products.length}</span> в корзине
				</div>

				<CartList products={products} />
				<CartAmount products={products} />

				<button
					onClick={handleOpenModal}
					className={classNames(s['button'], s['button_type_primary'])}
					style={{ marginTop: '20px' }}>
					Оформить заказ через модалку
				</button>
			</div>

			<Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
				<h2>Подтверждение заказа</h2>
				<p>
					Вы уверены, что хотите оформить заказ на {products.length} товара(ов)?
				</p>
				<div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
					<button
						ref={confirmButtonRef}
						onClick={handleConfirm}
						className={s.modalConfirmButton}>
						Подтвердить
					</button>
					<button onClick={() => setIsModalOpen(false)}>Отмена</button>
				</div>
			</Modal>
		</div>
	);
};

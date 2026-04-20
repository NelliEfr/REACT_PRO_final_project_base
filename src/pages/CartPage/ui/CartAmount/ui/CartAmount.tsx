import { memo, useCallback, useMemo, useRef, useState } from 'react';
import s from '../../CartPage.module.css';
import classNames from 'classnames';
import { Modal } from '../../../../../shared/ui/Modal';
type CartAmountProps = {
	products: CartProduct[];
};
const CartAmountComponent = ({ products }: CartAmountProps) => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const submitButtonRef = useRef<HTMLButtonElement>(null);
	const allPrice = useMemo(
		() => products.reduce((acc, p) => p.price * p.count + acc, 0),
		[products]
	);
	const allDiscount = useMemo(
		() => products.reduce((acc, p) => p.discount * p.count + acc, 0),
		[products]
	);
	const totalPrice = useMemo(
		() => allPrice - allDiscount,
		[allDiscount, allPrice]
	);
	const order = useMemo(
		() => products.map((p) => ({ id: p.id, count: p.count })),
		[products]
	);
	const handleOpenModal = useCallback(() => {
		setIsModalOpen(true);
	}, []);
	const handleCloseModal = useCallback(() => {
		setIsModalOpen(false);
	}, []);
	const handleSubmitCart = useCallback(() => {
		console.log('Отправка заказа на сервер: ', JSON.stringify(order, null, 2));
		handleCloseModal();
	}, [handleCloseModal, order]);
	return (
		<div className={classNames(s['cart-amount'])}>
			<h1 className={classNames(s['cart-amount__title'])}>Ваша корзина</h1>
			<div className={classNames(s['cart-amount__table'])}>
				<div className={classNames(s['cart-amount__table-row'])}>
					<span className={classNames(s['cart-amount__table-title'])}>
						{`Товары (${products.length})`}
					</span>
					<span className={classNames(s['cart-amount__table-value'])}>
						{`${allPrice} ₽`}
					</span>
				</div>
				<div className={classNames(s['cart-amount__table-row'])}>
					<span className={classNames(s['cart-amount__table-title'])}>
						Скидка
					</span>
					<span
						className={classNames(
							s['cart-amount__table-value'],
							s['cart-amount__table-value-discount']
						)}>
						{`${allDiscount} ₽`}
					</span>
				</div>
			</div>
			<div className={classNames(s['cart-amount__total-cost'])}>
				<h2 className={classNames(s['cart-amount__total-cost-title'])}>
					Общая стоимость
				</h2>
				<span className={classNames(s['cart-amount__total-cost-value'])}>
					{`${totalPrice} ₽`}
				</span>
			</div>
			<button
				type='button'
				ref={submitButtonRef}
				onClick={handleOpenModal}
				className={classNames(
					s['button'],
					s['button_type_primary'],
					s['button_type_wide']
				)}>
				Оформить заказ
			</button>
			<Modal
				isOpen={isModalOpen}
				onClose={handleCloseModal}
				title='Подтверждение заказа'
				triggerRef={submitButtonRef}>
				<p className={classNames(s['modal-text'])}>
					К заказу подготовлено {products.length} товаров на сумму {totalPrice}{' '}
					₽.
				</p>
				<div className={classNames(s['modal-actions'])}>
					<button
						type='button'
						onClick={handleCloseModal}
						className={classNames(s['button'], s['button_type_secondary'])}>
						Отмена
					</button>
					<button
						type='button'
						onClick={handleSubmitCart}
						className={classNames(s['button'], s['button_type_primary'])}>
						Подтвердить
					</button>
				</div>
			</Modal>
		</div>
	);
};
export const CartAmount = memo(CartAmountComponent);
CartAmount.displayName = 'CartAmount';

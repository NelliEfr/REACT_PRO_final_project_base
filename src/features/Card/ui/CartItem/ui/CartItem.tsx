import { ReactComponent as TrashIcon } from '../../../../../shared/assets/icons/trash.svg';
import { Link } from 'react-router-dom';
import s from '../../../../../pages/CartPage/ui/CartPage.module.css';
import classNames from 'classnames';
import { useDispatch } from 'react-redux';
import { cartActions } from '../../../../../shared/store/slices/cart';
import { CartCounter } from '../../../../../entities/CartCounter';
import { Button } from '../../../../../shared/ui/Button';
import { memo } from 'react';

type CartItemProps = CartProduct;

const CartItemInternal = ({
	id,
	name,
	images,
	price,
	discount,
}: CartItemProps) => {
	const dispatch = useDispatch();

	const handleDelete = () => {
		dispatch(cartActions.deleteCartProduct(id));
	};

	return (
		<div className={classNames(s['cart-item'])}>
			<div className={classNames(s['cart-item__desc'])}>
				<img
					src={images}
					alt={name}
					className={classNames(s['cart-item__image'])}
				/>

				<div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
					<div style={{ display: 'flex', gap: '20px', flexGrow: 1 }}>
						<Link
							className={classNames(s['cart-item__title'])}
							to={`/products/${id}`}>
							<h2>{name}</h2>
						</Link>

						<div style={{ display: 'flex', flexDirection: 'column' }}>
							<CartCounter productId={id} />

							<div className={classNames(s['cart-item__price'])}>
								<div className={classNames(s['price-big'], s['price-wrap'])}>
									<span
										className={classNames(s['price_old'], s['price_right'])}>
										{price}
									</span>
									<span className={classNames(s['price_discount'], s['price'])}>
										{price - discount}
									</span>
								</div>
							</div>
						</div>
						<div>
							<Button variant={'light'} size={'small'} onClick={handleDelete}>
								<TrashIcon />
							</Button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export const CartItem = memo(CartItemInternal);

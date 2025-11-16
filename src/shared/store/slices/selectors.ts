import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '..';

export const getCartProducts = (state: RootState) => state.cart.products;

export const getIsInCart = (productId: string) =>
	createSelector(getCartProducts, (products: CartProduct[]) =>
		products.some((p) => p.id === productId)
	);

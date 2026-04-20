import { Suspense, lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { App } from '../../../../app';
import { Spinner } from '../../../ui/Spinner';
const HomePage = lazy(() =>
	import('../../../../pages/HomePage').then((module) => ({
		default: module.HomePage,
	}))
);
const ProductPage = lazy(() =>
	import(
		/* webpackChunkName: "product-page", webpackPrefetch: true */ '../../../../pages/ProductPage'
	).then((module) => ({
		default: module.ProductPage,
	}))
);
const NotFoundPage = lazy(() =>
	import(
		/* webpackChunkName: "notfound-page", webpackPrefetch: true */ '../../../../pages/NotFoundPage'
	).then((module) => ({
		default: module.NotFoundPage,
	}))
);
const ProfilePage = lazy(() =>
	import(
		/* webpackChunkName: "profile-page", webpackPrefetch: true */ '../../../../pages/ProfilePage'
	).then((module) => ({
		default: module.ProfilePage,
	}))
);
const FavoritesPage = lazy(() =>
	import(
		/* webpackChunkName: "favorites-page", webpackPrefetch: true */ '../../../../pages/FavoritesPage'
	).then((module) => ({
		default: module.FavoritesPage,
	}))
);
const SignUpPage = lazy(() =>
	import(
		/* webpackChunkName: "signup-page", webpackPrefetch: true */ '../../../../pages/SignUpPage'
	).then((module) => ({
		default: module.SignUpPage,
	}))
);
const SignInPage = lazy(() =>
	import(
		/* webpackChunkName: "signin-page", webpackPrefetch: true */ '../../../../pages/SignInPage'
	).then((module) => ({
		default: module.SignInPage,
	}))
);
const CartPage = lazy(() =>
	import(
		/* webpackChunkName: "cart-page", webpackPrefetch: true */ '../../../../pages/CartPage'
	).then((module) => ({
		default: module.CartPage,
	}))
);
const withFallback = (page: React.ReactNode) => (
	<Suspense fallback={<Spinner />}>{page}</Suspense>
);
export enum AppRoutes {
	HOME = 'home',
	FAVORITES = 'favorites',
	PRODUCTS = 'products',
	PROFILE = 'profile',
	CART = 'cart',
	SIGNUP = 'signup',
	SIGNIN = 'signin',
	NOT_FOUND = 'not_found',
}
export const RoutePath: Record<AppRoutes, `/${string}` | '*'> = {
	[AppRoutes.HOME]: '/',
	[AppRoutes.FAVORITES]: '/favorites',
	[AppRoutes.PRODUCTS]: '/products/:productId',
	[AppRoutes.PROFILE]: '/profile',
	[AppRoutes.CART]: '/cart',
	[AppRoutes.SIGNUP]: '/signup',
	[AppRoutes.SIGNIN]: '/signin',
	[AppRoutes.NOT_FOUND]: '*',
};
export const router = createBrowserRouter([
	{
		path: RoutePath.home,
		element: <App />,
		children: [
			{
				index: true,
				element: withFallback(<HomePage />),
			},
			{
				path: RoutePath.favorites,
				element: withFallback(<FavoritesPage />),
			},
			{
				path: RoutePath.products,
				element: withFallback(<ProductPage />),
			},
			{
				path: RoutePath.profile,
				element: withFallback(<ProfilePage />),
			},
			{
				path: RoutePath.cart,
				element: withFallback(<CartPage />),
			},
			{
				path: RoutePath.signup,
				element: withFallback(<SignUpPage />),
			},
			{
				path: RoutePath.signin,
				element: withFallback(<SignInPage />),
			},
			{
				path: RoutePath.not_found,
				element: withFallback(<NotFoundPage />),
			},
		],
	},
]);

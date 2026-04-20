import { FC, ComponentType } from 'react';
import { getMessageFromError } from '../../utils';
import { SerializedError } from '@reduxjs/toolkit';
import { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { Spinner } from '../../ui/Spinner';
import s from './WithQuery.module.css';
interface WithQueryProps {
	isLoading: boolean;
	isError: boolean;
	refetch?: () => void;
	error?: FetchBaseQueryError | SerializedError | undefined;
}
export const WithQuery = <T extends object>(
	WrappedComponent: ComponentType<T>
) => {
	const ReturnedComponent: FC<WithQueryProps & T> = (props) => {
		const { isError, isLoading, refetch, error, ...propsForWrappedComponent } =
			props;
		if (isError) {
			return (
				<div className={s['errorContainer']}>
					<p className={s['errorTitle']}>Ошибка загрузки данных</p>
					<p className={s['errorMessage']}>
						{getMessageFromError(
							error,
							'Неизвестная ошибка при получение данных'
						)}
					</p>
					{refetch && (
						<button
							className={s['retryButton']}
							onClick={refetch}
							type='button'>
							Повторить
						</button>
					)}
				</div>
			);
		}
		if (isLoading) {
			return (
				<div className={s['loadingContainer']}>
					<Spinner />
				</div>
			);
		}
		return <WrappedComponent {...(propsForWrappedComponent as T)} />;
	};
	ReturnedComponent.displayName = `withQuery${WrappedComponent.displayName}`;
	return ReturnedComponent;
};

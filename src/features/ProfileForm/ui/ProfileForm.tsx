import classNames from 'classnames';
import s from './ProfileForm.module.css';
import { Button } from '@/shared/ui/Button';
import { Input } from '@/shared/ui/Input';

export const ProfileForm = () => {
	return (
		<>
			<h1 className={s['form__title']}>Мои данные</h1>
			<form className={classNames(s['form'], s['form'])}>
				<div className={s['form__row']}>
					<Input
						label='Имя'
						name='name'
						id='name'
						type='text'
						placeholder='Введите ваше имя'
					/>
					<Input
						label='О себе'
						name='about'
						id='about'
						type='text'
						placeholder='Описание профессии'
					/>
				</div>
				<div className={s['form__row']}>
					<Input
						label='Ссылка на аватарку'
						name='avatar'
						id='avatar'
						type='url'
						placeholder='Введите ссылку на аватарку'
					/>
					<Input
						label='О себе'
						name='email'
						id='email'
						type='email'
						placeholder='Введите email'
					/>
				</div>

				<Button variant='secondary' type='submit' size='medium'>
					Сохранить
				</Button>
			</form>
			<h2 className={s['form__title']}>Изменить пароль</h2>
			<form className={classNames(s['form'], s['form'])}>
				<div className={classNames(s['form__row'], s['form__row_min'])}>
					<Input
						label='Пароль'
						name='password'
						id='password'
						type='password'
						placeholder='Введите пароль'
					/>
				</div>
				<Button variant='secondary' type='submit' size='medium'>
					Сохранить
				</Button>
			</form>
		</>
	);
};

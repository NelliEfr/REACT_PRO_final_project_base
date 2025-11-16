import { Link } from 'react-router-dom';
import LogoIcon from '../assets/logo.svg';
import s from './Logo.module.css';

export const Logo = () => {
	return (
		<Link to='/'>
			<img className={s['logo__pic']} src={LogoIcon} alt='Логотип компании' />
			{/* <LogoIcon className={s['logo__pic']} width={120} height={40} /> */}
		</Link>
	);
};

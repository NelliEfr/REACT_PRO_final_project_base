import { useNavigate } from 'react-router-dom';
// import { ReactComponent as BackSvg } from './../../../assets/icons/back.svg';
import { Button } from '../../Button';

export const ButtonBack = () => {
	const navigate = useNavigate();
	return (
		<div style={{ margin: 12 }}>
			<Button onClick={() => navigate(-1)}>
				{/*<BackSvg />*/}
				Back
			</Button>
		</div>
	);
};

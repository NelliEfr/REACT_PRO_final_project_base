import { WithProtection } from '@/app/store/HOCs/WithProtection';
import { SignUpForm } from '@/widgets/SignUpForm';

export const SignUpPage = WithProtection(() => {
	return <SignUpForm />;
});

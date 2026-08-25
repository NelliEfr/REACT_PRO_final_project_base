import { WithProtection } from '@/app/store/HOCs/WithProtection';
import { SignInForm } from '@/widgets/SignInForm';

export const SignInPage = WithProtection(() => {
	return <SignInForm />;
});

import { ButtonBack } from '@/shared/ui/ButtonBack';
import { WithProtection } from '@/app/store/HOCs/WithProtection';
import { ProfileForm } from '@/features/ProfileForm';

export const Profile = WithProtection(() => {
	return (
		<>
			<ButtonBack />
			<ProfileForm />
		</>
	);
});

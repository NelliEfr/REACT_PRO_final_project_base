import { WithProtection } from '@/app/store/HOCs/WithProtection';
import { Profile } from '@/widgets/Profile';

export const ProfilePage = WithProtection(() => {
	return <Profile />;
});

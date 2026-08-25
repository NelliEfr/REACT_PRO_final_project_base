import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { router } from './app/providers/router';
import { Provider } from 'react-redux';
import { store } from './app/store/store';

const domNode = document.getElementById('root') as HTMLDivElement;
const root = createRoot(domNode);
root.render(
	<Provider store={store}>
		<RouterProvider router={router} />
	</Provider>
);

import { rootReducer } from '../store/reducers/rootReducer';

export type RootState = ReturnType<typeof rootReducer>;
export { rootReducer };

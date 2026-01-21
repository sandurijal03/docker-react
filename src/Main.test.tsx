import { createRoot } from 'react-dom/client';
import Main from './Main';

it('renders without crashing', () => {
  const div = document.createElement('div');
  const root = createRoot(div);
  root.render(<Main />);
  root.unmount();
});

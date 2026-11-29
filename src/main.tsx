import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const container = document.getElementById('root')!;
const convexUrl = import.meta.env.VITE_CONVEX_URL?.trim();
const renderLocalApp = (cloudWarning?: string) =>
  createRoot(container).render(<App cloudWarning={cloudWarning} />);

if (!convexUrl) {
  renderLocalApp();
} else {
  void import('./convex/mountCloud')
    .then(module => module.mountCloud(container, convexUrl))
    .catch(error => {
      console.error('Unable to load Convex cloud sync.', error);
      renderLocalApp('Convex could not be initialized. Your data is saved only in this browser.');
    });
}

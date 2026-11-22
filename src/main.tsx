import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { getBrowserSyncId } from './convex/browserSyncId';

const container = document.getElementById('root')!;
const convexUrl = import.meta.env.VITE_CONVEX_URL?.trim();
const renderLocalApp = (cloudWarning?: string) =>
  createRoot(container).render(<App cloudWarning={cloudWarning} />);

if (!convexUrl) {
  renderLocalApp();
} else {
  try {
    const browserSyncId = getBrowserSyncId();
    void import('./convex/mountCloud')
      .then(module => module.mountCloud(container, convexUrl, browserSyncId))
      .catch(error => {
        console.error('Unable to load Convex cloud sync.', error);
        renderLocalApp('Convex could not be initialized. Your data is saved only in this browser.');
      });
  } catch (error) {
    console.error('Unable to create the browser sync identity.', error);
    renderLocalApp('Cloud sync could not start in this browser. Your data is saved only in this browser.');
  }
}

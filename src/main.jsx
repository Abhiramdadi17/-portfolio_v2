import { createRoot } from 'react-dom/client';
import App from './App.jsx';

// No <StrictMode> on purpose: it double-invokes effects in dev, which would
// run the intro/engine twice (double mascot, replayed cold-start). The engine
// is imperative and mounts once.
createRoot(document.getElementById('root')).render(<App />);

import { useEffect } from 'react';
import Home from './pages/Home';
import { BROCHURE_LINK } from './config';

function App() {
  // Simple client-side routing for brochure redirect
  if (window.location.pathname === '/brochure') {
    window.location.href = BROCHURE_LINK;
    return null;
  }

  return <Home />;
}

export default App;


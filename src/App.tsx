import { BrowserRouter } from 'react-router-dom';
import { AppRouter } from './appRouter';

export function App() {
  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  );
}

export default App;
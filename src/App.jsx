import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Home from './pages/Home';

// Creamos el cliente que gestionará los datos de tu app
const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Home />
    </QueryClientProvider>
  );
}

export default App;
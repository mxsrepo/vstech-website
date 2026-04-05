import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Layout from './components/ui/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Manpower from './pages/Manpower';
import Technology from './pages/Technology';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import PageNotFound from './lib/PageNotFound';
import { Toaster } from './components/ui/toaster';
import { queryClientInstance } from './lib/query-client';
import UserNotRegisteredError from './components/ui/UserNotRegisteredError';
import { AuthProvider } from './lib/AuthContext';

const queryClient = queryClientInstance;

function AppContent() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="projects" element={<Projects />} />
        <Route path="manpower" element={<Manpower />} />
        <Route path="technology" element={<Technology />} />
        <Route path="faq" element={<FAQ />} />
        <Route path="contact" element={<Contact />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <AppContent />
          <Toaster />
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;

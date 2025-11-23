import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Header } from './components/Header';
import { ToastContainer } from './components/ui/Toast';
import { LoadingOverlay } from './components/ui/LoadingOverlay';

import { HomePage } from './pages/HomePage';
import { BibliotecaPage } from './pages/BibliotecaPage';
import { CifraPage } from './pages/CifraPage';
import { ListasPage } from './pages/ListasPage';
import { NovaListaPage } from './pages/NovaListaPage';
import { ListaEventoPage } from './pages/ListaEventoPage';
import { ConfiguracoesPage } from './pages/ConfiguracoesPage';
import { RecuperarListasPage } from './pages/RecuperarListasPage';

const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
          <LoadingOverlay />
          <ToastContainer />
          <Header />
          
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/biblioteca" element={<BibliotecaPage />} />
              <Route path="/cifra/:id" element={<CifraPage />} />
              <Route path="/listas" element={<ListasPage />} />
              <Route path="/listas/nova" element={<NovaListaPage />} />
              <Route path="/listas/recuperar" element={<RecuperarListasPage />} />
              <Route path="/listas/:id" element={<ListaEventoPage />} />
              <Route path="/configuracoes" element={<ConfiguracoesPage />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;

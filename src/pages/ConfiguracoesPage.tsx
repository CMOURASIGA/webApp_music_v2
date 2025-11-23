import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { extractDriveFolderId } from '../utils/drive';
import { gas } from '../services/gasClient';
import { ChevronLeft, Folder, CheckCircle, AlertCircle, RefreshCw, Save } from 'lucide-react';

export const ConfiguracoesPage: React.FC = () => {
  const { addToast, syncDrive, loading } = useApp();
  const navigate = useNavigate();
  const [folderInput, setFolderInput] = useState('');
  const [testResult, setTestResult] = useState<any>(null);

  const handleTest = async () => {
    const id = extractDriveFolderId(folderInput);
    if (!id) return addToast('ID inválido', 'error');
    
    setTestResult(null);
    try {
      addToast('Testando conexão...', 'info');
      const res = await gas('testFolderAccess', id);
      setTestResult(res);
      addToast('Conexão bem sucedida!', 'success');
    } catch (e) {
      addToast('Erro ao conectar', 'error');
    }
  };

  const handleSaveAndSync = async () => {
    const id = extractDriveFolderId(folderInput);
    if (!id) return addToast('ID inválido', 'error');

    try {
      // 1. Salva a configuração no backend
      await gas('setConfiguredFolderId', id);
      addToast('Pasta configurada com sucesso!', 'success');
      
      // 2. Dispara a sincronização imediatamente para o usuário ver os arquivos
      await syncDrive();
      
      // 3. Redireciona para a biblioteca para ver o resultado
      navigate('/biblioteca');
      
    } catch (e) {
      // Fallback para ambiente de desenvolvimento (Mock) onde 'setConfiguredFolderId' pode não persistir
      console.warn('Backend save failed or mock mode', e);
      addToast('Iniciando sincronização...', 'info');
      await syncDrive();
      navigate('/biblioteca');
    }
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate('/')} className="p-2 -ml-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full">
          <ChevronLeft size={24} className="text-slate-700 dark:text-slate-300" />
        </button>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Configurações</h2>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full text-app-primary">
            <Folder size={24} />
          </div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Pasta de Cifras (Google Drive)</h3>
        </div>
        
        <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm">
          Para ver suas cifras, cole aqui o <strong>Link</strong> ou o <strong>ID</strong> da pasta do Google Drive onde estão os arquivos <code>.txt</code>.
        </p>

        <div className="space-y-4">
          <input 
            type="text" 
            placeholder="Ex: https://drive.google.com/drive/folders/1A2b3C..."
            className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm"
            value={folderInput}
            onChange={e => setFolderInput(e.target.value)}
          />
          
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button 
              onClick={handleTest}
              className="px-4 py-3 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 rounded-lg text-slate-800 dark:text-slate-200 font-medium text-sm transition flex-1"
            >
              Testar Conexão
            </button>
            <button 
              onClick={handleSaveAndSync}
              disabled={loading}
              className="px-4 py-3 bg-app-primary hover:bg-blue-600 text-white rounded-lg font-medium text-sm transition flex-[2] flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
            >
              {loading ? (
                <>
                  <RefreshCw className="animate-spin" size={18} /> Sincronizando...
                </>
              ) : (
                <>
                  <Save size={18} /> Salvar e Sincronizar Cifras
                </>
              )}
            </button>
          </div>
        </div>

        {testResult && (
          <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg flex items-start gap-3 border border-green-200 dark:border-green-900 animate-fade-in-up">
            <CheckCircle className="text-green-600 shrink-0 mt-0.5" size={18} />
            <div>
              <p className="font-bold text-green-800 dark:text-green-300">Pasta Válida!</p>
              <p className="text-green-700 dark:text-green-400 text-sm">Nome: <strong>{testResult.name}</strong></p>
              <p className="text-green-700 dark:text-green-400 text-sm">Arquivos encontrados: <strong>{testResult.count}</strong></p>
              <p className="text-green-700 dark:text-green-400 text-xs mt-1">Clique em "Salvar e Sincronizar" para importar.</p>
            </div>
          </div>
        )}
      </div>
      
      <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-xl border border-yellow-200 dark:border-yellow-900/50 flex gap-3">
         <AlertCircle className="text-yellow-600 shrink-0" size={20} />
         <p className="text-sm text-yellow-800 dark:text-yellow-200">
           <strong>Nota:</strong> Certifique-se que os arquivos na pasta são <code>.txt</code> e contêm a cifra formatada. Subpastas não são lidas.
         </p>
      </div>
    </div>
  );
};
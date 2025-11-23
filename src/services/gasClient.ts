import { Cifra, Lista } from '../../types';

// Mock data for development
const MOCK_CIFRAS_META = [
  { id: '1', nome: 'Alegria da Minha Juventude', ultimaAtualizacao: new Date().toISOString() },
  { id: '2', nome: 'Glória a Deus nas Alturas', ultimaAtualizacao: new Date().toISOString() },
  { id: '3', nome: 'Santo, Santo, Santo', ultimaAtualizacao: new Date().toISOString() },
  { id: '4', nome: 'Cordeiro de Deus', ultimaAtualizacao: new Date().toISOString() },
];

const MOCK_CONTENT = `Tom: G
[Intro] G  D/F#  Em  C

G          D/F#
Alegria da minha juventude
Em           C
És tu Senhor, és tu Senhor
G          D/F#
Alegria da minha juventude
Em           C
És tu Senhor, és tu Senhor

[Refrão]
G      D/F#
Glória, Glória
Em     C
A Jesus o Senhor`;

const isGasEnvironment = () => {
  return typeof window !== 'undefined' && (window as any).google && (window as any).google.script;
};

export const gas = async (methodName: string, ...args: any[]): Promise<any> => {
  if (isGasEnvironment()) {
    return new Promise((resolve, reject) => {
      (window as any).google.script.run
        .withSuccessHandler((res: any) => resolve(res))
        .withFailureHandler((err: any) => reject(err))
        [methodName](...args);
    });
  } else {
    // DEV MOCK SIMULATION
    console.log(`[GAS MOCK] Calling ${methodName}`, args);
    return new Promise((resolve) => {
      setTimeout(() => {
        switch (methodName) {
          case 'getTextFilesMeta':
            resolve(MOCK_CIFRAS_META);
            break;
          case 'getTextFileContent':
            resolve(MOCK_CONTENT);
            break;
          case 'testFolderAccess':
            resolve({ name: 'Pasta de Cifras (Mock)', count: 4 });
            break;
          case 'getUserLists':
            resolve([]);
            break;
          case 'listSharedLists':
            resolve([
                { id: 'shared1', nome: 'Missa de Páscoa 2023', descricao: 'Repertório completo', dataCriacao: new Date().toISOString(), cifras: [] }
            ]);
            break;
          case 'listArchivedLists':
             resolve([]);
             break;
          default:
            resolve(null);
        }
      }, 800);
    });
  }
};
export interface CifraMeta {
  tags: string[];
  tempo: string;
  tom: string;
  categorias: string[];
}

export interface Cifra {
  id: string;
  nome: string;
  conteudo: string;
  ultimaAtualizacao?: string;
  meta: CifraMeta;
}

export interface ListaCifraRef {
  cifraId: string;
  ordem: number;
}

export interface Lista {
  id: string;
  nome: string;
  descricao?: string;
  dataCriacao: string;
  cifras: ListaCifraRef[];
  isOffline?: boolean;
}

export type ToastType = 'info' | 'success' | 'error';

export interface ToastMessage {
  id: string;
  type: ToastType;
  message: string;
}

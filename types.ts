export interface Coordinator {
  id: number;
  name: string;
  area: string;
  votes: number;
  meta2026: number;
  phone?: string;
  local?: string;
}

export interface ACS {
  id: number;
  name: string;
  email?: string;
  phone: string;
  unit: string; // CF or Clinic Name
  address?: string;
  manager: string;
  managerPhone?: string;
  local?: string; // Bairro
}

export interface Unit {
  id: number;
  name: string;
  address: string;
  manager: string;
  phone: string;
}

export type ViewState = 'PRINCIPAL' | 'COORDENADORES' | 'ACS' | 'CADASTRAR';

export type FormType = 'COORDENADOR' | 'ACS' | 'CF_POSTO';

import { UserRole, User, Machine, MachineStatus } from './types';

// Códigos de acesso oficiais
export const CODES = {
  ADM: '1703',
  OPERATOR: '342156',
  ASSISTANT: '679809'
};

export const ADMINS: string[] = ['Tereza', 'Katia', 'Edvaldo', 'Henrique', 'Carolina', 'Isabel'];
export const OPERATORS: string[] = ['Vitor', 'Gilberto', 'Taynara', 'Carol', 'Isabel', 'Rose', 'Wellington', 'Carlos', 'Rodrigo', 'Caroline'];

export const INITIAL_USERS: User[] = [
  ...ADMINS.map(name => ({ 
    id: `adm-${name.toLowerCase().replace(/\s/g, '-')}`,
    name, 
    role: UserRole.ADMIN, 
    code: CODES.ADM,
    position: 'Administrador',
    startDate: '2023-01-10',
    birthday: '1985-05-20'
  })),
  ...OPERATORS.map(name => ({ 
    id: `op-${name.toLowerCase().replace(/\s/g, '-')}`,
    name, 
    role: UserRole.OPERATOR, 
    code: CODES.OPERATOR,
    position: 'Operador de Produção',
    startDate: '2023-06-15',
    birthday: '1992-08-12'
  }))
];

export const MACHINES: Machine[] = [
  { id: '1', name: 'ESA 4000', type: 'ESA 4000', color: '#E0B0FF', status: MachineStatus.ACTIVE }, 
  { id: '2', name: 'ESA 3000/2', type: 'ESA 3000/2', color: '#800080', status: MachineStatus.ACTIVE }, 
  { id: '3', name: 'ESA 3000/3', type: 'ESA 3000/3', color: '#FFB6C1', status: MachineStatus.MAINTENANCE }, 
  { id: '4', name: 'MP 2000', type: 'MP 2000', color: '#90EE90', status: MachineStatus.ACTIVE }, 
  { id: '5', name: 'Rotuladora', type: 'Rotuladora', color: '#ADD8E6', status: MachineStatus.STOPPED }
];

export const CLIENT_LIST = [
  'BELLPAR', 'PIC NIC', 'PEQUETITO', 'ALIANÇA', 'VILA', 'DBG', 'TUTTY SUCOS', 
  'DELCK', 'CACONDE', 'ACQUA VITTA', 'TAJU', 'HIMALAIA', 'DANADINHA', 'MINERATA', 'REFRIX'
];

export const SHIFTS = [
  { label: 'Manhã (07 às 15)', value: 'Manhã' },
  { label: 'Tarde (15 às 23)', value: 'Tarde' },
  { label: 'Noite (23 às 07)', value: 'Noite' }
];

export const SHIFT_HOURS: Record<string, string[]> = {
  'Manhã': ['07:00', '08:00', '09:00', '10:00', '12:00', '13:00', '14:00', '15:00'],
  'Tarde': ['15:00', '16:00', '17:00', '18:00', '20:00', '21:00', '22:00', '23:00'],
  'Noite': ['23:00', '00:00', '01:00', '02:00', '04:00', '05:00', '06:00', '07:00']
};

export const COLORS = ['Cristal', 'Verde', 'Azul', 'Âmbar'];

export const MACHINE_ISSUES = [
  'Sobre torque na régua', 'Sobre torque na presa', 'Estouro de forno', 
  'Falha no sensor do bocal', 'Falta de Home', 'Falha no sensor da chapa', 
  'Falha na rampa de alimentação', 'Cambotador derrubando preforma', 
  'Alimentador derrubando preforma', 'Troca de molde', 'Troca de preforma', 
  'Garrafa presa na esteira', 'Preforma presa', 'Outro'
];

export const QUALITY_DEFECTS = [
  'Fundo esbrançado', 'Fundo estufado', 'Fundo estourado', 'Gate torto', 
  'Bocal estourado', 'Gargalo torno', 'Anel torto', 'Riscos na garrafa', 
  'Garrafa com bolhas', 'Garrafa esbranquiçada', 'Garrafa enforcada', 'Rebarba no gargalo', 'Ok'
];

export const HOLIDAYS = [
  '2025-01-01', // Ano Novo
  '2025-03-03', // Carnaval
  '2025-03-04', // Carnaval
  '2025-04-18', // Sexta-feira Santa
  '2025-04-21', // Tiradentes
  '2025-05-01', // Dia do Trabalho
  '2025-06-19', // Corpus Christi
  '2025-07-09', // Revolução Constitucionalista
  '2025-09-07', // Independência
  '2025-10-12', // Aparecida
  '2025-11-02', // Finados
  '2025-11-15', // Proclamação da República
  '2025-11-20', // Consciência Negra
  '2025-12-25', // Natal
];

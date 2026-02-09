
export enum UserRole {
  ADMIN = 'ADM',
  OPERATOR = 'OPERADOR',
  ASSISTANT = 'AUXILIAR'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  code: string;
  position?: string;
  startDate?: string;
  birthday?: string;
  photo?: string;
  curriculum?: string;
}

export enum MachineStatus {
  ACTIVE = 'Ativa',
  STOPPED = 'Parada',
  MAINTENANCE = 'Em Manutenção'
}

export interface Machine {
  id: string;
  name: string;
  color: string;
  type: string;
  status: MachineStatus;
}

export interface StockMovement {
  id: string;
  type: 'Entrada' | 'Saída';
  quantity: number;
  date: string;
  user: string;
  reason?: string;
}

export interface PreformBox {
  id: string;
  quantity: number;
  lot: string;
  color: string;
  client: string;
  brand: string;
  supplier: string;
  nf: string;
  boxQuantity: number;
  qrCode?: string;
  unitPrice: number;
  totalValue: number;
  entryDate: string;
  exitDate?: string;
  location: string;
  minStock: number;
  status: 'Chegou' | 'Utilizada';
  movements: StockMovement[];
  grammage: string;
}

export interface BottlePallet {
  id: string;
  palletQuantity: number;
  totalBottles: number;
  ml: number;
  color: string;
  client: string;
  status: 'No chão' | 'Carregado';
  entryDate: string;
  exitDate?: string;
  location: string;
  movements: StockMovement[];
}

export type SupplyStatus = 'Acabou' | 'Está acabando' | 'Tem bastante';

export interface GeneralSupply {
  id: string;
  category: 'Fita' | 'Canetão' | 'Fardo' | 'EPI' | 'Ferramenta' | 'Outro';
  name: string;
  quantity: number; // Unidades totais
  unit: string;
  boxes?: number; // Qtd de caixas/sacos
  unitsPerBox?: number; // Qtd por caixa/saco
  minStock: number;
  status: SupplyStatus;
  supplier?: string;
  unitPrice: number;
  totalValue: number;
  location: string;
  entryDate: string;
  movements: StockMovement[];
  associatedBottle?: string; // Ex: "2L" para fardos
}

export interface MaintenancePart {
  id: string;
  name: string;
  quantity: number;
  minStock: number;
  machineId: string;
  unitPrice: number;
  totalValue: number;
  location: string;
  category: 'Peça';
  status: 'Em Estoque' | 'Crítico' | 'Esgotado';
  movements: StockMovement[];
  supplier?: string;
}

export interface MaintenanceTask {
  id: string;
  machineId: string;
  title: string;
  description: string;
  date: string;
  type: 'Preventiva' | 'Corretiva';
  status: 'Pendente' | 'Concluída';
  partsUsed: { partId: string; quantity: number; unitPrice: number }[];
  technician: string;
  checklist?: { task: string; done: boolean }[];
}

export interface Recipe {
  id: string;
  machineId: string;
  date: string;
  operator: string;
  client: string;
  ml: string;
  color: string;
  preformGrammage: string;
  preformBrand: string;
  productionSpeed: string;
  inverterSpeed?: string;
  ambientTemp: string;
  temperatures: Record<number, string>;
  blowTimes: Record<string, string>;
  diverseTimes: Record<string, string>;
  observations: string;
}

export interface Order {
  id: string;
  client: string;
  bottleType: string;
  quantityPallets: number;
  loads: number;
  totalBottles: number;
  status: 'No chão' | 'Em produção' | 'Carregado';
  location: 'No chão' | string;
}

export interface Occurrence {
  id: string;
  operator: string;
  machineId: string;
  hour: string;
  shift: string;
  problems: string[];
  description: string;
  status: 'Para concertar' | 'Concertado' | 'Em manutenção';
  photo?: string | null;
}

export interface ProductionLog {
  id: string;
  date: string;
  shift: string;
  operator: string;
  client: string;
  bottleType: string;
  color: string;
  preformGrammage: string;
  totalProduced: number;
  bottleLoss: number;
  preformLoss: number;
  preformNF: string;
  finished: boolean;
}

export interface QualityCheck {
  id: string;
  operator: string;
  machineId: string;
  hour: string;
  shift: string;
  defects: string[];
  status: 'OK' | 'Rejeitado';
  photo?: string;
}

export interface BottleType {
  id: string;
  name: string;
  ml: number;
  perBundle: number;
  perRow1: number;
  perRow2: number;
  totalRows?: number;
  rowsPerBundle?: number;
  totalPerBundle?: number;
  bundlesPerPallet: number;
  packagingLocation: 'Chapa' | 'Mesa';
  bundleNumber: string;
  photo?: string;
  photoMesa?: string;
  photoChapa?: string;
  videoMesa?: string;
  videoChapa?: string;
  videoFecharFardo?: string;
  videoColocarPalet?: string;
  videoLevarEstoque?: string;
}

export interface Repasse {
  id: string;
  brand: string;
  grammage: string;
  color: string;
  client: string;
  quantity: number;
  isEmpty: boolean;
}

export interface Client {
  id: string;
  name: string;
  bottlesRequested: string[];
  preformName: string;
  contact: string;
}

export interface Mold {
  id: string;
  name: string;
  ml: number;
  clients: string[];
  photo?: string;
  setupGuidePdf?: string;
  setupGuideVideo?: string;
}

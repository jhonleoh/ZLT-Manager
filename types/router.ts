export interface RouterCredentials {
  ip: string;
  username: string;
  password: string;
}

export interface SignalData {
  pci: string;
  earfcn: string;
  band: string;
  cellId: string;
  sinr: string;
  rsrp: string;
}

export interface BandOption {
  id: string;
  name: string;
  value: string;
  description: string;
}

export interface RouterResponse {
  result: string;
  token?: string;
}

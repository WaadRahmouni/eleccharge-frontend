export enum StationStatus {
  Available = 'Available',
  Busy = 'Busy',
  Offline = 'Offline',
  Maintenance = 'Maintenance'
}

export interface Station {
  id?: number;
  name: string;
  adressePostale: string;
  businessEmail: string;
  latitude: number;
  longitude: number;
  stationStatus: StationStatus;
  imageUrl?: string;
  createdAt?: Date;
}
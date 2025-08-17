export enum AppState {
  DISCONNECTED = 'DISCONNECTED',
  CONNECTING = 'CONNECTING',
  IDLE = 'IDLE',
  SLEEPING = 'SLEEPING',
  LOADING = 'LOADING',
  REPORT = 'REPORT',
}

export interface SleepReportData {
  title: string;
  description: string;
  sleepTip: string;
  pokemonName: string;
  pokemonImageUrl: string;
}

export interface PokemonInfo {
  id: number;
  name: string;
}

declare global {
  // Minimal type definitions for Web Bluetooth API to resolve TypeScript errors.
  // These types are based on the Web Bluetooth API specification.

  interface BluetoothRemoteGATTCharacteristic extends EventTarget {
    startNotifications(): Promise<BluetoothRemoteGATTCharacteristic>;
  }

  interface BluetoothRemoteGATTService {
    getCharacteristic(uuid: string): Promise<BluetoothRemoteGATTCharacteristic>;
  }

  interface BluetoothRemoteGATTServer {
    readonly connected: boolean;
    connect(): Promise<BluetoothRemoteGATTServer>;
    disconnect(): void;
    getPrimaryService(uuid: string): Promise<BluetoothRemoteGATTService>;
  }

  interface BluetoothDevice extends EventTarget {
    readonly gatt?: BluetoothRemoteGATTServer;
    readonly name?: string;
  }

  interface BluetoothRequestDeviceOptions {
    filters?: Array<{
      namePrefix?: string;
      services?: string[];
    }>;
    acceptAllDevices?: boolean;
    optionalServices?: string[];
  }

  interface Bluetooth {
    requestDevice(options: BluetoothRequestDeviceOptions): Promise<BluetoothDevice>;
  }

  interface Navigator {
    bluetooth: Bluetooth;
  }
}

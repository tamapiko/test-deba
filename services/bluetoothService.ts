// NOTE: The service and characteristic UUIDs used here are based on community research
// for devices like the Pokémon GO Plus +. They might not be 100% accurate or could change.
// This is a common approach for reverse-engineering Bluetooth device interactions.
const PGP_SERVICE_UUID = '0000fe40-cc7a-482a-984a-7f2ed5b3e58f';
const PGP_BUTTON_CHARACTERISTIC_UUID = '0000fe41-8e22-4541-9d4c-21edae82ed19';

let gattServer: BluetoothRemoteGATTServer | null = null;
let device: BluetoothDevice | null = null;
let buttonCharacteristic: BluetoothRemoteGATTCharacteristic | null = null;

interface BluetoothServiceHandlers {
  onConnected: () => void;
  onDisconnected: () => void;
  onButtonPressed: () => void;
}

const handleDisconnection = (onDisconnected: () => void) => {
  console.log('Device disconnected.');
  if (buttonCharacteristic) {
    buttonCharacteristic.removeEventListener('characteristicvaluechanged', onDisconnected);
    buttonCharacteristic = null;
  }
  if (device) {
    device.removeEventListener('gattserverdisconnected', onDisconnected);
    device = null;
  }
  gattServer = null;
  onDisconnected();
};

export const connectToPgp = async ({ onConnected, onDisconnected, onButtonPressed }: BluetoothServiceHandlers) => {
  if (!navigator.bluetooth) {
    throw new Error('Web Bluetooth API is not available on this browser. Please use Chrome or another supported browser.');
  }

  try {
    console.log('Requesting Bluetooth device...');
    // Show all available Bluetooth devices to the user.
    device = await navigator.bluetooth.requestDevice({
      acceptAllDevices: true,
      optionalServices: [PGP_SERVICE_UUID],
    });

    if (!device) {
      throw new Error('No device selected.');
    }

    console.log('Device selected:', device.name);
    
    device.addEventListener('gattserverdisconnected', () => handleDisconnection(onDisconnected));

    console.log('Connecting to GATT Server...');
    gattServer = await device.gatt?.connect();

    if (!gattServer) {
      throw new Error('Could not connect to GATT server.');
    }

    console.log('Getting Service...');
    const service = await gattServer.getPrimaryService(PGP_SERVICE_UUID);

    console.log('Getting Characteristic...');
    buttonCharacteristic = await service.getCharacteristic(PGP_BUTTON_CHARACTERISTIC_UUID);

    console.log('Starting notifications...');
    await buttonCharacteristic.startNotifications();

    // Use a named function to be able to remove it later if needed
    const handleButtonPress = () => {
        console.log('Button Pressed Notification Received!');
        onButtonPressed();
    };

    buttonCharacteristic.addEventListener('characteristicvaluechanged', handleButtonPress);

    console.log('Connection successful!');
    onConnected();

  } catch (error) {
    console.error('Bluetooth connection failed:', error);
    if (gattServer) {
        gattServer.disconnect();
    }
    throw error;
  }
};

export const disconnectFromPgp = () => {
    if (gattServer && gattServer.connected) {
        console.log('Disconnecting from device...');
        gattServer.disconnect();
    }
    // Reset state variables
    gattServer = null;
    device = null;
    buttonCharacteristic = null;
}
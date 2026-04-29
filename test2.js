import  {usb,findByIds } from "usb";


const cmds = `^XA
^FO50,50^A0N,30,30^FDHello from ZPL^FS
^XZ
`;

// you can get all available devices with usb.getDeviceList()
let device = findByIds(32,2849);
console.log(device);


device.open();
device.interfaces[0].claim();
const outEndpoint = device.interfaces[0].endpoints.find(e => e.direction === 'out');
outEndpoint.transferType = 2;
outEndpoint.transfer(Buffer.from(cmds.join('\r\n')), (err) => {
  device.close();
});
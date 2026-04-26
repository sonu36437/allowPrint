import usb from 'usb';

const devices = usb.getDeviceList();
const device = devices[0];


const getProductName = (device) => {
  return new Promise((resolve) => {
    if (device.deviceDescriptor.iProduct === 0) {
      return resolve('Unknown Device');
    }
    device.getStringDescriptor(device.deviceDescriptor.iProduct, (err, name) => {
      resolve(err ? 'Unknown Device' : name); 
    });
  });
};


async function getDeviceDetails(device) {
  device.open();
  const deviceName = await getProductName(device);
  const details = {
    vendorId: device.deviceDescriptor.idVendor.toString(16).padStart(4, '0'),
    productId: device.deviceDescriptor.idProduct.toString(16).padStart(4, '0'),
    deviceName,
    interfaceClasses: device.interfaces.map((iface) => iface.descriptor.bInterfaceClass),
  };
  device.close(); 
  return details;
}

// ─── Run ──────────────────────────────────────────────
const details = await getDeviceDetails(device);
console.log(details);
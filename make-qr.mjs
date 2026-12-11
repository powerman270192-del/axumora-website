import QRCode from 'qrcode';

const url = 'https://powerman270192-del.github.io/axumora-website/';

await QRCode.toFile('axumora-qr.png', url, {
  width: 600,
  margin: 2,
  color: {
    dark: '#111827',
    light: '#F8FAFC'
  }
});

console.log('Saved axumora-qr.png ->', url);
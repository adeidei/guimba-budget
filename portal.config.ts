/**
 * Budget transparency portal for Guimba, Nueva Ecija.
 * Check the scope against the live API with `npm run check -- --verbose`.
 */
import { defineConfig } from './src/config';

export default defineConfig({
  id: 'guimba',
  kind: 'municipality',
  name: 'Guimba Budget Transparency Portal',
  shortName: 'Guimba',
  siteUrl: 'https://guimba-budget.vercel.app',
  operator: { name: 'Independent community project' },
  scope: {
    // Match Guimba by name without importing the district office's whole ledger.
    places: [{ label: 'Guimba', region: 'III' }],
    districts: ['leg:nueva-ecija:1st'],
    exclude: [
      {
        key: 'gaa:18-001|construction of coop mpb in barangay guimba rayaguima marawi city lanao del sur',
        reason: 'The published title places this project in Barangay Guimba (Raya-Guima), Marawi City, Lanao del Sur.',
      },
      {
        key: 'gaa:18-001|guimba br b02087mn along marawikapai natl rd',
        reason: 'The published title places this bridge along the Marawi–Kapai National Road in Lanao del Sur.',
      },
      {
        key: 'gaa:05-001|concreting of brgy ray guimba to brgy papandayan fmr brgy ray guimba and brgy papandayan marawi city lanao del sur',
        reason: 'The published title places this farm-to-market road in Marawi City, Lanao del Sur.',
      },
      {
        key: 'gaa:18-001|construction of road sitio guimba parang malayal sibuco zamboanga del norte sta 0  000  sta 0  750',
        reason: 'The published title places this road in Sitio Guimba Parang, Malayal, Sibuco, Zamboanga del Norte.',
      },
      {
        key: 'gaa:05-001|concreting of brgy propersitio guimba parang fmr brgy malayal sibuco zamboanga del norte',
        reason: 'The published title places this farm-to-market road in Sibuco, Zamboanga del Norte.',
      },
      {
        key: 'gaa:18-001|construction of malanas flood control structure guimba and daoidao san juan abra',
        reason: 'The published title places this flood control structure in Barangay Guimba, San Juan, Abra.',
      },
      {
        key: 'gaa:18-001|construction of multipurpose building covered court guimba san juan abra',
        reason: 'The published title places this multi-purpose building in Barangay Guimba, San Juan, Abra.',
      },
    ],
  },
  reporting: { enabled: false },
});

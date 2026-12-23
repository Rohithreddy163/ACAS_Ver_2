// ─── Web3Forms ────────────────────────────────────────────────────────────────
// Get a free access key at https://web3forms.com (enter info@acasgreenenergy.com)
// and paste it here. The inquiry form and the review modal both use it.
export const WEB3FORMS_ACCESS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY';

// ─── Business details ────────────────────────────────────────────────────────
export const BUSINESS = {
  name: 'ACAS Green Energy Technology',
  rec: 'REC: 15747',
  phonePrimary: '0414 555 144',
  phoneSecondary: '0452 576 050',
  email: 'info@acasgreenenergy.com',
  street: '4/16 Melverton Drive',
  suburb: 'Hallam, VIC 3803',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=4%2F16+Melverton+Drive+Hallam+VIC+3803',
};

export const tel = (n) => `tel:${n.replace(/\s/g, '').replace(/^0/, '+61')}`;

// ─── Services ────────────────────────────────────────────────────────────────
// `id` is the value the inquiry form's service chips use; the showcase and the
// rebate checker pre-select chips by these ids.
export const SERVICES = [
  {
    id: 'Solar & Battery',
    image: 'service-solar',
    label: 'Renewable energy',
    blurb:
      'Solar systems sized to how your household or business actually uses power, with battery storage now or battery-ready for later.',
    specs: ['Solar PV', 'Home batteries', 'Monitoring', 'Rebate eligible'],
  },
  {
    id: 'Hot Water Heat Pumps',
    image: 'service-heat-pump',
    label: 'Hot water',
    blurb:
      'Replace gas or electric storage hot water with an efficient heat pump, with eligible VEU and STC discounts applied to your quote.',
    specs: ['Heat pumps', 'Old unit removal', 'VEU & STC'],
  },
  {
    id: 'Insulation',
    image: 'service-insulation',
    label: 'Energy efficiency',
    blurb: 'Ceiling and wall insulation and draught sealing to keep heat where you want it and bills down.',
    specs: ['Ceiling', 'Walls', 'Draught sealing'],
  },
  {
    id: 'Air Conditioning',
    image: 'service-aircon',
    label: 'Heating & cooling',
    blurb: 'Efficient reverse-cycle split systems for heating and cooling, supplied, installed and commissioned.',
    specs: ['Reverse-cycle', 'Split systems', 'Rebate eligible'],
  },
  {
    id: 'Switchboard Upgrades',
    image: 'service-switchboard',
    label: 'Electrical',
    blurb:
      'Modern switchboards with RCD safety switches — and the capacity for solar, batteries and EV charging.',
    specs: ['Residential', 'Commercial', 'Industrial'],
  },
  {
    id: 'Safety & Compliance Checks',
    image: 'service-safety',
    label: 'Compliance',
    blurb: 'Inspections, testing and certification for homes, rentals and workplaces.',
    specs: ['Inspections', 'Testing', 'Certificates'],
  },
  {
    id: 'Lighting',
    image: 'service-lighting',
    label: 'Electrical',
    blurb: 'Energy-efficient LED lighting inside and out, from a single fitting to a full commercial upgrade.',
    specs: ['LED', 'Indoor & outdoor', 'Commercial'],
  },
  {
    id: 'Automation & Security',
    image: 'service-security',
    label: 'Security',
    blurb: 'CCTV, alarms and smart-home automation, installed and set up so you can manage it from your phone.',
    specs: ['CCTV', 'Alarms', 'Smart home'],
  },
];

export const SERVICE_IDS = SERVICES.map((s) => s.id);

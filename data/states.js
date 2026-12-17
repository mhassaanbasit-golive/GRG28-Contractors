export const SERVED_CODES = [
  'CO', 'AZ', 'CA', 'ID', 'MT', 'NM', 'NV', 'WA', 'UT', 'WY', 'HI',
  'IA', 'IL', 'IN', 'KS', 'MI', 'MN', 'MO', 'ND', 'OH', 'SD', 'WI',
  'AR', 'GA', 'KY', 'MD', 'NC', 'OK', 'PA', 'SC', 'WV',
];

export const HOME_STATE_CODE = 'CO';

export const STATE_NAMES = {
  AK: 'Alaska', AL: 'Alabama', AR: 'Arkansas', AZ: 'Arizona', CA: 'California',
  CO: 'Colorado', CT: 'Connecticut', DC: 'District of Columbia', DE: 'Delaware',
  FL: 'Florida', GA: 'Georgia', HI: 'Hawaii', IA: 'Iowa', ID: 'Idaho',
  IL: 'Illinois', IN: 'Indiana', KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana',
  MA: 'Massachusetts', MD: 'Maryland', ME: 'Maine', MI: 'Michigan', MN: 'Minnesota',
  MO: 'Missouri', MS: 'Mississippi', MT: 'Montana', NC: 'North Carolina',
  ND: 'North Dakota', NE: 'Nebraska', NH: 'New Hampshire', NJ: 'New Jersey',
  NM: 'New Mexico', NV: 'Nevada', NY: 'New York', OH: 'Ohio', OK: 'Oklahoma',
  OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina',
  SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VA: 'Virginia',
  VT: 'Vermont', WA: 'Washington', WI: 'Wisconsin', WV: 'West Virginia', WY: 'Wyoming',
};

export const TILE_MAP_COORDS = [
  { code: 'AK', col: 0, row: 0 }, { code: 'ME', col: 11, row: 0 },
  { code: 'VT', col: 10, row: 1 }, { code: 'NH', col: 11, row: 1 },
  { code: 'WA', col: 1, row: 2 }, { code: 'ID', col: 2, row: 2 }, { code: 'MT', col: 3, row: 2 },
  { code: 'ND', col: 4, row: 2 }, { code: 'MN', col: 5, row: 2 }, { code: 'IL', col: 6, row: 2 },
  { code: 'WI', col: 7, row: 2 }, { code: 'MI', col: 8, row: 2 }, { code: 'NY', col: 9, row: 2 },
  { code: 'RI', col: 10, row: 2 }, { code: 'MA', col: 11, row: 2 },
  { code: 'OR', col: 1, row: 3 }, { code: 'NV', col: 2, row: 3 }, { code: 'WY', col: 3, row: 3 },
  { code: 'SD', col: 4, row: 3 }, { code: 'IA', col: 5, row: 3 }, { code: 'IN', col: 6, row: 3 },
  { code: 'OH', col: 7, row: 3 }, { code: 'PA', col: 8, row: 3 }, { code: 'NJ', col: 9, row: 3 },
  { code: 'CT', col: 10, row: 3 },
  { code: 'CA', col: 1, row: 4 }, { code: 'UT', col: 2, row: 4 }, { code: 'CO', col: 3, row: 4 },
  { code: 'NE', col: 4, row: 4 }, { code: 'MO', col: 5, row: 4 }, { code: 'KY', col: 6, row: 4 },
  { code: 'WV', col: 7, row: 4 }, { code: 'VA', col: 8, row: 4 }, { code: 'MD', col: 9, row: 4 },
  { code: 'DE', col: 10, row: 4 },
  { code: 'AZ', col: 2, row: 5 }, { code: 'NM', col: 3, row: 5 }, { code: 'KS', col: 4, row: 5 },
  { code: 'AR', col: 5, row: 5 }, { code: 'TN', col: 6, row: 5 }, { code: 'NC', col: 7, row: 5 },
  { code: 'SC', col: 8, row: 5 }, { code: 'DC', col: 9, row: 5 },
  { code: 'OK', col: 4, row: 6 }, { code: 'LA', col: 5, row: 6 }, { code: 'MS', col: 6, row: 6 },
  { code: 'AL', col: 7, row: 6 }, { code: 'GA', col: 8, row: 6 },
  { code: 'HI', col: 0, row: 7 }, { code: 'TX', col: 4, row: 7 }, { code: 'FL', col: 9, row: 7 },
];

export const SERVED_STATE_NAMES = SERVED_CODES.map((code) => STATE_NAMES[code]);

export const STATE_REGIONS = [
  {
    name: 'West and Mountain',
    codes: ['CO', 'AZ', 'CA', 'ID', 'MT', 'NM', 'NV', 'WA', 'UT', 'WY', 'HI'],
    states: ['Colorado', 'Arizona', 'California', 'Idaho', 'Montana', 'New Mexico', 'Nevada', 'Washington', 'Utah', 'Wyoming', 'Hawaii'],
  },
  {
    name: 'Midwest and Plains',
    codes: ['IA', 'IL', 'IN', 'KS', 'MI', 'MN', 'MO', 'ND', 'OH', 'SD', 'WI'],
    states: ['Iowa', 'Illinois', 'Indiana', 'Kansas', 'Michigan', 'Minnesota', 'Missouri', 'North Dakota', 'Ohio', 'South Dakota', 'Wisconsin'],
  },
  {
    name: 'South and East',
    codes: ['AR', 'GA', 'KY', 'MD', 'NC', 'OK', 'PA', 'SC', 'WV'],
    states: ['Arkansas', 'Georgia', 'Kentucky', 'Maryland', 'North Carolina', 'Oklahoma', 'Pennsylvania', 'South Carolina', 'West Virginia'],
  },
];

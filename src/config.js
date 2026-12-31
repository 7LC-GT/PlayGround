// Driving Horizons: France — world layout, routes and event definitions.

export const WORLD = {
  size: 2800,
  half: 1400,
  driveRadius: 980,
  hub: { x: -15, z: 28 },
  village: { x: 468, z: -168, radius: 96 },
  chateau: { x: -312, z: -352, radius: 58 },
  lake: { x: -112, z: 364, radius: 58 },
};

// Axis-aligned (optionally rotated) crop fields. `base` is filled by terrain.js.
export const FIELDS = [
  { id: 'lavenderA', type: 'lavender', name: 'Plateau de Lavande', x: -350, z: 62, w: 176, d: 112, rot: 0.10 },
  { id: 'lavenderB', type: 'lavender', name: 'Champs Mauves', x: -108, z: 252, w: 146, d: 80, rot: -0.06 },
  { id: 'vineyardA', type: 'vineyard', name: 'Clos des Lumières', x: 306, z: 48, w: 162, d: 122, rot: 0.05 },
  { id: 'sunflower', type: 'sunflower', name: 'Champ de Tournesols', x: 172, z: 304, w: 120, d: 78, rot: -0.08 },
];

// Colour patches (wheat / rapeseed / ploughed earth) baked into terrain vertex colours.
export const PATCHES = [
  { x: 210, z: 455, w: 190, d: 100, rot: 0.15, color: '#c8a152' },
  { x: -420, z: 420, w: 190, d: 120, rot: -0.2, color: '#b89345' },
  { x: 655, z: 310, w: 150, d: 120, rot: 0.25, color: '#c7ad62' },
  { x: 60, z: 620, w: 220, d: 130, rot: 0.05, color: '#7d8a41' },
  { x: -650, z: 280, w: 130, d: 170, rot: 0.1, color: '#bca258' },
  { x: -170, z: -520, w: 170, d: 100, rot: 0.3, color: '#8b8b4c' },
  { x: 440, z: 520, w: 160, d: 95, rot: -0.1, color: '#ba9c52' },
];

// Route control points [x, z]. Catmull-Rom curves are generated at runtime.
export const ROADS = [
  {
    id: 'circuit',
    name: 'Route des Lavandes',
    closed: true,
    width: 11,
    surface: 'asphalt',
    points: [
      [10, 118], [-60, 128], [-132, 110], [-186, 62], [-202, 0], [-170, -58],
      [-110, -92], [-40, -96], [35, -112], [112, -112], [170, -72], [188, -10],
      [170, 55], [110, 100],
    ],
  },
  {
    id: 'grand',
    name: 'Route de la Vallée',
    closed: true,
    width: 11.5,
    surface: 'asphalt',
    points: [
      [50, 125], [140, 165], [250, 205], [380, 225], [510, 190], [600, 110],
      [630, 0], [610, -90], [545, -160], [455, -185], [360, -215], [250, -265],
      [120, -300], [-20, -320], [-150, -320], [-270, -290], [-380, -240],
      [-470, -160], [-520, -40], [-505, 80], [-440, 160], [-340, 200],
      [-220, 205], [-120, 185], [-40, 150],
    ],
  },
  {
    id: 'hill',
    name: 'Route du Mont',
    closed: false,
    width: 9.5,
    surface: 'asphalt',
    points: [
      [78, -112], [64, -160], [22, -205], [-28, -252], [-18, -300], [18, -350],
      [78, -405], [100, -475], [62, -545], [-8, -598], [-42, -660], [-8, -720],
      [52, -770], [58, -840],
    ],
  },
  {
    id: 'drive',
    name: 'Allée du Château',
    closed: false,
    width: 7,
    surface: 'gravel',
    points: [
      [-283, -286], [-290, -305], [-300, -325], [-312, -342],
    ],
  },
];

// Event definitions. Anchors are snapped to their route at runtime.
export const EVENTS = [
  {
    id: 'lavender-circuit',
    name: 'Lavender Circuit',
    tag: 'ROAD RACING',
    type: 'circuit',
    route: 'circuit',
    laps: 2,
    rivals: 3,
    startAnchor: [10, 118],
    icon: 'circuit',
    accent: '#ffd24a',
    reward: 3500,
    desc: 'Two laps of the classic lavender loop. Fast sweepers, a tight village-free rhythm and a festival crowd waiting on the start straight.',
    carClass: 'A 800',
  },
  {
    id: 'village-sprint',
    name: 'Village Sprint',
    tag: 'SPRINT',
    type: 'sprint',
    route: 'grand',
    laps: 1,
    rivals: 3,
    startAnchor: [50, 125],
    endAnchor: [350, -220],
    icon: 'sprint',
    accent: '#ff8b4a',
    reward: 4200,
    desc: 'Launch from the Festival and blast east through sunflowers and vineyards before threading the stone streets of Lumière.',
    carClass: 'A 800',
  },
  {
    id: 'vineyard-rush',
    name: 'Vineyard Rush',
    tag: 'SPRINT',
    type: 'sprint',
    route: 'grand',
    laps: 1,
    rivals: 3,
    startAnchor: [380, 225],
    endAnchor: [-255, -298],
    icon: 'sprint',
    accent: '#ffb347',
    reward: 5000,
    desc: 'A high-speed dash from the vineyards, through the village and across the northern ridge to the gates of the Château.',
    carClass: 'A 800',
  },
  {
    id: 'mont-ventoux',
    name: 'Mont Ventoux Hillclimb',
    tag: 'HILLCLIMB',
    type: 'hillclimb',
    route: 'hill',
    laps: 1,
    rivals: 0,
    startAnchor: [64, -160],
    endAnchor: [58, -835],
    icon: 'hill',
    accent: '#d7a4ff',
    reward: 3000,
    desc: 'A solitary charge up the mountain road. Carry speed through the switchbacks and beat the clock to earn gold.',
    carClass: 'TIME ATTACK',
    targets: { gold: 52, silver: 62, bronze: 76 },
  },
  {
    id: 'lavender-drift',
    name: 'Lavender Drift',
    tag: 'DRIFT ZONE',
    type: 'drift',
    route: 'circuit',
    laps: 1,
    rivals: 0,
    startAnchor: [-190, 52],
    endAnchor: [-28, -98],
    icon: 'drift',
    accent: '#ff6ba8',
    reward: 2800,
    desc: 'Slide through the sweeping curves west of the Festival. Hold a clean angle, string drifts together and bank 28,000 points for gold.',
    carClass: 'STYLE',
    duration: 65,
    targets: { gold: 28000, silver: 16000, bronze: 8000 },
  },
  {
    id: 'vallee-speed',
    name: 'Vallée Speed Zone',
    tag: 'SPEED ZONE',
    type: 'speed',
    route: 'grand',
    laps: 1,
    rivals: 0,
    startAnchor: [140, 165],
    endAnchor: [600, 110],
    icon: 'speed',
    accent: '#4ad9ff',
    reward: 2600,
    desc: 'Flat out from the Festival through the southern sweepers. Average 138 km/h across the zone to take gold.',
    carClass: 'SPEED',
    targets: { gold: 138, silver: 120, bronze: 102 },
  },
];

export const CAR_MODELS = {
  player: {
    name: '2017 Nocturne GT3',
    model: 'nocturne-race',
    color: 0x8a1322, stripe: 0xf4f1e8, accent: 0xd7b56d,
    plate: 'NOCTURNE · FR',
  },
};

export const REGION_NAMES = [
  { x: -15, z: 28, r: 205, name: 'Festival de la Lumière' },
  { x: -350, z: 62, r: 220, name: 'Plateau de Lavande' },
  { x: 306, z: 48, r: 220, name: 'Clos des Lumières' },
  { x: 468, z: -168, r: 145, name: 'Lumière-sur-Vallée' },
  { x: -312, z: -352, r: 170, name: 'Château d’Aurore' },
  { x: -112, z: 364, r: 150, name: 'Lac des Reflets' },
  { x: 30, z: -560, r: 260, name: 'Mont Ventoux' },
];

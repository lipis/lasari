// Illustrative layouts, in centimetres. Every plan is 650 deep, so its width
// follows from the real floor area. Furniture: [kind, x, y, rotation].
type Item = [kind: string, x: number, y: number, turn?: number];
interface Plan {
  area: number;
  guests: number;
  width: number;
  walls: string;
  doors: string;
  windows: [from: number, to: number][];
  entrance: number;
  items: Item[];
}

// Anchors on the apartments page, in the same order as the plans.
export const ids = ['studio', 'one-bedroom', 'two-bedrooms'];

export const depth = 650;

export const plans: Plan[] = [
  {
    area: 35,
    guests: 4,
    width: 538,
    walls: 'M0 440H190V480M190 565V650',
    doors: 'M190 565H105A85 85 0 0 1 190 480',
    windows: [
      [50, 240],
      [300, 490],
    ],
    entrance: 230,
    items: [
      ['bed', 12, 210, -90],
      ['desk', 12, 390, -90],
      ['sofa', 526, 40, 90],
      ['table', 285, 285],
      ['kitchen', 526, 330, 90],
      ['bath', 0, 440],
    ],
  },
  {
    area: 45,
    guests: 6,
    width: 692,
    walls: 'M310 0V280M310 365V430H0M230 430V470M230 555V650',
    doors: 'M310 365H225A85 85 0 0 1 310 280M230 555H145A85 85 0 0 1 230 470',
    windows: [
      [60, 250],
      [380, 630],
    ],
    entrance: 265,
    items: [
      ['bed', 12, 415, -90],
      ['desk', 298, 60, 90],
      ['sofa', 680, 50, 90],
      ['table', 420, 330],
      ['kitchen', 680, 638, 180],
      ['bath', 0, 440],
    ],
  },
  {
    area: 65,
    guests: 6,
    width: 1000,
    walls:
      'M310 0V330H295M210 330H0M690 0V330H700M785 330H1000M810 330V370M810 455V650',
    doors:
      'M210 330V245A85 85 0 0 1 295 330M785 330V245A85 85 0 0 0 700 330M810 455H895A85 85 0 0 0 810 370',
    windows: [
      [60, 250],
      [380, 620],
      [750, 940],
    ],
    entrance: 470,
    items: [
      ['bed', 12, 235, -90],
      ['bed', 988, 75, 90],
      ['sofa', 322, 260, -90],
      ['desk', 678, 90, 90],
      ['table', 230, 440],
      ['kitchen', 12, 640, -90],
      ['bath', 1000, 440, 0],
    ],
  },
];

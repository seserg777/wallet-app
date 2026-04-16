import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
  faAppleWhole,
  faBagShopping,
  faBicycle,
  faBuildingColumns,
  faCar,
  faCartShopping,
  faFilm,
  faGasPump,
  faHeartPulse,
  faMugHot,
  faShirt,
} from '@fortawesome/free-solid-svg-icons';

const ICONS: IconDefinition[] = [
  faBagShopping,
  faAppleWhole,
  faCartShopping,
  faGasPump,
  faMugHot,
  faFilm,
  faCar,
  faShirt,
  faBicycle,
  faBuildingColumns,
  faHeartPulse,
];

function hashString(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (Math.imul(31, h) + input.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function iconForTransactionId(id: string): IconDefinition {
  return ICONS[hashString(id) % ICONS.length];
}

export function darkBackgroundForId(id: string): string {
  const h = hashString(id);
  const hue = h % 360;
  const sat = 28 + (h % 20);
  const light = 18 + (h % 12);
  return `hsl(${hue} ${sat}% ${light}%)`;
}

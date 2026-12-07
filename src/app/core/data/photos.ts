/** Identifiants de photographies Unsplash (images illustratives, à remplacer par les photos officielles de GTA). */
export const PHOTOS = {
  port: '1578575437130-527eed3abbec',
  terminal: '1494412519320-aa613dfb7738',
  ship: '1605745341112-85968b19335b',
  warehouse: '1586528116311-ad8dd3c8310d',
  parcels: '1580674285054-bed31e145f59',
  handling: '1566576721346-d4a3b4eaeb55',
  air: '1436491865332-7a61a109cc05',
  truck: '1601584115197-04ecc0da31d7',
  truckRoad: '1519003722824-194d4455a60c',
  rail: '1474487548417-781cb71495f3',
  team: '1521737711867-e3b97375f902',
} as const;

export function photoUrl(id: string, width: number): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=75`;
}

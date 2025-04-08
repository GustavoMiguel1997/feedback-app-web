export function lighten(hex: string, percent: number): string {
  const match = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);

  if (!match) {
    throw new Error('Hex inválido. Use o formato #RRGGBB.');
  }

  const r = parseInt(match[1], 16);
  const g = parseInt(match[2], 16);
  const b = parseInt(match[3], 16);
  const p = percent / 100;

  const lightenChannel = (channel: number) =>
    Math.round(channel + (255 - channel) * p);

  const rNew = lightenChannel(r);
  const gNew = lightenChannel(g);
  const bNew = lightenChannel(b);

  const toHex = (value: number) => value.toString(16).padStart(2, '0');

  return `#${toHex(rNew)}${toHex(gNew)}${toHex(bNew)}`;
}

export const FACTIONS = Object.freeze({
  PIRATE: 'pirate',
  MARINE: 'marine'
});

export function isValidFaction(faction) {
  return Object.values(FACTIONS).includes(faction);
}
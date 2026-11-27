// Centralized image paths for assets in public folder
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export function withBasePath(path: string) {
  if (!path.startsWith('/') || !basePath) {
    return path;
  }

  return `${basePath}${path}`;
}

// -- New images

export const PotionShop = withBasePath('/assets/Images/2026-Stills/PotionShop.webp');

export const Logo = withBasePath('/assets/Images/NewLogoPurple+Shadow1.png');
export const Banner = withBasePath('/assets/Images/Eventbrite Banner.webp');
export const RoomDeco = withBasePath('/assets/Images/2026-Stills/RoomDeco.webp');
export const Lorehollow2025 = withBasePath('/assets/Images/midwinter2025.jpg');
export const Puzzle2025 = withBasePath('/assets/Images/2025puzzle.jpg');
export const Wlky = withBasePath('/assets/Images/wlky.jpg');
export const divider = withBasePath(
  '/assets/Images/dividers/Dividers_Golden_SVG/Dividers_golden_05.svg'
);
export const smallLogo = withBasePath('/assets/Images/smallLogo.psd.png');
export const GazetteHeader = withBasePath('/assets/Images/gazette/marketGazetteHeader.png');
export const GazetteBackground = withBasePath('/assets/Images/gazette/GazetteBackground.png');
export const GazetteFooter = withBasePath('/assets/Images/gazette/GazetteFooter.png');
export const GazetteDivider = withBasePath('/assets/Images/gazette/GazetteDivider.png');
export const ExtraExtra = withBasePath('/assets/Images/gazette/ExtraExtra.png');
export const StoryRedacted = withBasePath('/assets/Images/gazette/StoryRedacted.png');

export const divider2 = withBasePath(
  '/assets/Images/dividers/Dividers_Golden_SVG/Dividers_golden_04.svg'
);
export const magicDude = withBasePath('/assets/Images/magicFella.jpg');
export const HeroVideo = withBasePath('/assets/video/newhero.webm');
export const LorehollowTransparent = withBasePath(
  '/assets/Images/Lorehollow/LorehollowCrests-Main.png'
);
export const LorehollowGreen = withBasePath('/assets/Images/Lorehollow/LorehollowCrests-Main.png');
export const LorehollowTan = withBasePath('/assets/Images/Lorehollow/LorehollowCrests-Main.png');

// Markies and professor
export const Amaryllis = withBasePath('/assets/Images/Markies/Amaryllis.png');
export const MarketMaster = withBasePath('/assets/Images/Markies/MarketMaster.png');
export const Sable = withBasePath('/assets/Images/Markies/Sable.png');
export const LexiQuill = withBasePath('/assets/Images/Markies/LexiQuill.png');
export const Otho = withBasePath('/assets/Images/Markies/Otho.png');

export const Vesper = withBasePath('/assets/Images/Lorehollow/VesperNightingale.png');
export const Evanora = withBasePath('/assets/Images/Lorehollow/EvanoraLace.png');
export const AlyxPreston = withBasePath('/assets/Images/Markies/alyx.webp');
export const DrCoil = withBasePath('/assets/Images/Markies/drcoil.webp');
export const HawthornPike = withBasePath('/assets/Images/Markies/HawthornPike.webp');
export const kitMarlowe = withBasePath('/assets/Images/Markies/thekitmarlow.webp');
export const TerenLance = withBasePath('/assets/Images/Markies/terens.webp');
export const KeeperGrimmoire = withBasePath('/assets/Images/Markies/keeper.webp');
export const VictorCreo = withBasePath('/assets/Images/Lorehollow/VictorCreo.webp');

//Lorehollow
export const AshThornCrest = withBasePath('/assets/Images/Lorehollow/Ashthorn.webp');
export const IronstagCrest = withBasePath('/assets/Images/Lorehollow/Ironstag.webp');
export const WraithpineCrest = withBasePath('/assets/Images/Lorehollow/Wraithpine.webp');
export const BriarfangCrest = withBasePath('/assets/Images/Lorehollow/Briarfang.webp');
export const StormhollowCrest = withBasePath('/assets/Images/Lorehollow/Stormbreak.webp');
export const EmberwyldCrest = withBasePath('/assets/Images/Lorehollow/Emberwyld.webp');
//transparent versions
export const AshThornCrestTransparent = withBasePath(
  '/assets/Images/Lorehollow/LorehollowCrests-Ashthorn.png'
);
export const IronstagCrestTransparent = withBasePath(
  '/assets/Images/Lorehollow/LorehollowCrests-Ironstag.png'
);
export const WraithpineCrestTransparent = withBasePath(
  '/assets/Images/Lorehollow/LorehollowCrests-Wraithpine.png'
);
export const BriarfangCrestTransparent = withBasePath(
  '/assets/Images/Lorehollow/LorehollowCrests-Briarfang.png'
);
export const StormhollowCrestTransparent = withBasePath(
  '/assets/Images/Lorehollow/LorehollowCrests-Stormbreak.png'
);
export const EmberwyldCrestTransparent = withBasePath(
  '/assets/Images/Lorehollow/LorehollowCrests-Emberwyld.png'
);

//Gallery
export const GalleryAmaryllis = withBasePath('/assets/Images/gallery/amaryllis-compressed.webp');
export const GalleryAmaryllis2 = withBasePath('/assets/Images/gallery/amaryllis2-compressed.webp');
export const GalleryHopGossip = withBasePath('/assets/Images/gallery/hopgossip-compressed.webp');
export const GalleryLorehollow = withBasePath('/assets/Images/gallery/lorehollow1-compressed.webp');
export const GalleryMarkies = withBasePath('/assets/Images/gallery/markies-compressed.webp');
export const GalleryPointyHat = withBasePath('/assets/Images/gallery/pointyhat-compressed.webp');
export const GalleryPuzzle = withBasePath('/assets/Images/gallery/puzzle-compressed.webp');
export const GalleryPuzzle2 = withBasePath('/assets/Images/gallery/puzzle2-compressed.webp');
export const GalleryPuzzle3 = withBasePath('/assets/Images/gallery/puzzle3-compressed.webp');
export const GalleryPuzzle4 = withBasePath('/assets/Images/gallery/puzzle4-compressed.webp');
export const GalleryQuest = withBasePath('/assets/Images/gallery/quest1-compressed.webp');
export const GalleryYuh = withBasePath('/assets/Images/gallery/yuh-compressed.webp');

//Gazette
export const GazetteOverlay = withBasePath('/assets/Images/gazette/MarketGazette-template.png');

//Faction Quiz
export const gazettePicture = withBasePath('/assets/Images/gazette/gazettePicture.webp');
export const GazetteFaction = withBasePath('/assets/Images/faction-quiz/GazetteFaction.jpg');
export const LorehollowFaction = withBasePath('/assets/Images/faction-quiz/LorehollowFaction.jpg');

export const HecatesTorchFaction = withBasePath(
  '/assets/Images/faction-quiz/HecatesTorchFaction.jpg'
);
export const MarkieFaction = withBasePath('/assets/Images/faction-quiz/MarkiesFaction.jpg');
export const NightengaleFaction = withBasePath(
  '/assets/Images/faction-quiz/NightengaleFaction.jpg'
);
export const VeilbreakersFaction = withBasePath('/assets/Images/faction-quiz/VBfaction.jpg');

//Textures
export const arrowTexture = withBasePath('/assets/Images/faction-quiz/arrows.png');
export const cellTexture = withBasePath('/assets/Images/faction-quiz/cells.png');
export const crossTexture = withBasePath('/assets/Images/faction-quiz/cross.png');
export const dioriteTexture = withBasePath('/assets/Images/faction-quiz/diorite.png');
export const swirlingTexture = withBasePath('/assets/Images/faction-quiz/swirling_white.png');
export const weaveTexture = withBasePath('/assets/Images/faction-quiz/weave.png');

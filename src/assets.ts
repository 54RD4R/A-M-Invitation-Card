export type CutoutMode = 'none' | 'border' | 'top' | 'arch' | 'lamp' | 'sprites';

export interface AssetDefinition {
  key: AssetKey;
  src: string;
  compressedSrc?: string;
  wideSrc?: string;
  alt: string;
  cutout: CutoutMode;
  trim?: boolean;
  cleanInteriorWhite?: boolean;
  fallbackGradient: string;
  preload?: boolean;
}

export type AssetKey =
  | 'sky_golden'
  | 'sky_dusk'
  | 'fields_far'
  | 'fields_mid'
  | 'fields_front'
  | 'couple_path'
  | 'couple_welcoming'
  | 'bullock_cart'
  | 'hurricane_lamp'
  | 'skyline_city'
  | 'street_lamp'
  | 'arch_frame'
  | 'door_left'
  | 'invitation_frame'
  | 'gold_divider'
  | 'mehndi_bg'
  | 'baraat_bg'
  | 'walima_scene'
  | 'dholki'
  | 'diya'
  | 'marigold_petals'
  | 'field_silhouette'
  | 'night_closing';

export const ASSETS: Record<AssetKey, AssetDefinition> = {
  sky_golden: {
    key: 'sky_golden',
    src: './assets/aistudio/sky_golden_9e440147.jpg',
    compressedSrc: './assets/compressed/sky_golden_9e440147.webp',
    wideSrc: './assets/sky_golden_wide.png',
    alt: 'Warm golden hour painted sky over mustard fields',
    cutout: 'none',
    fallbackGradient:
      'linear-gradient(180deg, #D9935B 0%, #E8A317 45%, #F2B544 75%, #FFF4DC 100%)',
    preload: true,
  },
  sky_dusk: {
    key: 'sky_dusk',
    src: './assets/aistudio/sky_dusk_3244288a.jpg',
    compressedSrc: './assets/compressed/sky_dusk_3244288a.webp',
    wideSrc: './assets/sky_dusk_wide.png',
    alt: 'Indigo dusk sky with crescent moon and glowing evening clouds',
    cutout: 'none',
    fallbackGradient:
      'linear-gradient(180deg, #121933 0%, #1B2547 45%, #5C3D5E 75%, #E89658 100%)',
  },
  fields_far: {
    key: 'fields_far',
    src: './assets/aistudio/fields_far_30372515.jpg',
    compressedSrc: './assets/compressed/fields_far_30372515.webp',
    wideSrc: './assets/fields_far_wide.png',
    alt: 'Distant rolling golden mustard fields and Punjabi village horizon',
    cutout: 'top',
    trim: true,
    fallbackGradient:
      'linear-gradient(180deg, transparent 50%, #D4B554 75%, #7F8E47 100%)',
    preload: true,
  },
  fields_mid: {
    key: 'fields_mid',
    src: './assets/aistudio/fields_mid_8d413079.jpg',
    compressedSrc: './assets/compressed/fields_mid_8d413079.webp',
    wideSrc: './assets/fields_mid_wide.png',
    alt: 'Rows of blooming yellow sarson mustard crops',
    cutout: 'top',
    trim: true,
    fallbackGradient:
      'linear-gradient(180deg, transparent 48%, #E8A317 70%, #8E6E24 100%)',
    preload: true,
  },
  fields_front: {
    key: 'fields_front',
    src: './assets/aistudio/fields_front_61cdfc5d.jpg',
    compressedSrc: './assets/compressed/fields_front_61cdfc5d.webp',
    wideSrc: './assets/fields_front_wide.png',
    alt: 'Foreground sarson mustard blossoms framing the pathway',
    cutout: 'top',
    trim: true,
    cleanInteriorWhite: true,
    fallbackGradient:
      'linear-gradient(180deg, transparent 60%, #D9961A 85%, #4A5A28 100%)',
    preload: true,
  },
  couple_path: {
    key: 'couple_path',
    src: './assets/aistudio/couple_path_99ff252b.jpg',
    compressedSrc: './assets/compressed/couple_path_99ff252b.webp',
    alt: 'Illustrated Pakistani bride in crimson lehenga and groom in ivory sherwani',
    cutout: 'border',
    trim: true,
    fallbackGradient:
      'radial-gradient(circle at 50% 60%, rgba(242,181,68,0.28), transparent 70%)',
    preload: true,
  },
  couple_welcoming: {
    key: 'couple_welcoming',
    src: './assets/aistudio/Changing_pose_for_guests_8192c935_2K_d58f9994.jpg',
    compressedSrc: './assets/compressed/Changing_pose_for_guests_8192c935_2K_d58f9994.webp',
    alt: 'Groom in ivory sherwani giving Adaab greeting and bride in crimson lehenga with hand on heart',
    cutout: 'border',
    trim: true,
    fallbackGradient:
      'radial-gradient(circle at 50% 60%, rgba(242,181,68,0.28), transparent 70%)',
  },
  bullock_cart: {
    key: 'bullock_cart',
    src: './assets/aistudio/bullock_cart_6fbb6b9b.jpg',
    compressedSrc: './assets/compressed/bullock_cart_6fbb6b9b.webp',
    alt: 'Decorated traditional bullock cart with marigold garlands',
    cutout: 'border',
    trim: true,
    fallbackGradient:
      'radial-gradient(circle, rgba(232,163,23,0.25), transparent 70%)',
    preload: true,
  },
  hurricane_lamp: {
    key: 'hurricane_lamp',
    src: './assets/aistudio/hurricane_lamp_c659aff5.jpg',
    compressedSrc: './assets/compressed/hurricane_lamp_c659aff5.webp',
    alt: 'Ornate brass hurricane lantern',
    cutout: 'lamp',
    trim: true,
    fallbackGradient:
      'radial-gradient(circle, rgba(242,181,68,0.35), transparent 70%)',
    preload: true,
  },
  skyline_city: {
    key: 'skyline_city',
    src: './assets/aistudio/skyline_city_b906564f.jpg',
    compressedSrc: './assets/compressed/skyline_city_b906564f.webp',
    wideSrc: './assets/skyline_city_wide.png',
    alt: 'Faisalabad clock tower and heritage city skyline at dusk',
    cutout: 'top',
    trim: true,
    fallbackGradient:
      'linear-gradient(180deg, transparent 50%, #3A2C3E 75%, #1B2547 100%)',
  },
  street_lamp: {
    key: 'street_lamp',
    src: './assets/aistudio/street_lamp_5eded081.jpg',
    compressedSrc: './assets/compressed/street_lamp_5eded081.webp',
    alt: 'Hand-painted heritage wrought-iron street lamp',
    cutout: 'border',
    trim: true,
    cleanInteriorWhite: true,
    fallbackGradient:
      'radial-gradient(circle, rgba(242,181,68,0.3), transparent 70%)',
  },
  arch_frame: {
    key: 'arch_frame',
    src: './assets/aistudio/arch_frame_da470fe0.jpg',
    compressedSrc: './assets/compressed/arch_frame_da470fe0.webp',
    wideSrc: './assets/arch_frame_wide.png',
    alt: 'Multani kashi kari blue and turquoise glazed tile arch',
    cutout: 'arch',
    fallbackGradient:
      'linear-gradient(135deg, #1E4FA3 0%, #1FA5A3 50%, #1B2547 100%)',
  },
  door_left: {
    key: 'door_left',
    src: './assets/aistudio/door_left_4438d129.jpg',
    compressedSrc: './assets/compressed/door_left_4438d129.webp',
    alt: 'Carved walnut wood heritage door with brass hinges',
    cutout: 'border',
    trim: true,
    fallbackGradient:
      'linear-gradient(180deg, #5A3A22 0%, #3B2616 100%)',
  },
  invitation_frame: {
    key: 'invitation_frame',
    src: './assets/aistudio/invitation_frame_54721930.jpg',
    compressedSrc: './assets/compressed/invitation_frame_54721930.webp',
    wideSrc: './assets/invitation_frame_wide.png',
    alt: 'Ivory parchment card framed with cobalt and turquoise kashi kari floral borders',
    cutout: 'none',
    fallbackGradient:
      'linear-gradient(180deg, #FBF4E6 0%, #FFF4DC 50%, #F5E6C8 100%)',
  },
  gold_divider: {
    key: 'gold_divider',
    src: './assets/aistudio/gold_divider_51e2e3d2.jpg',
    compressedSrc: './assets/compressed/gold_divider_51e2e3d2.webp',
    alt: 'Ornamental antique gold paisley floral divider',
    cutout: 'border',
    trim: true,
    fallbackGradient:
      'linear-gradient(90deg, transparent, #C9A24B, transparent)',
  },
  mehndi_bg: {
    key: 'mehndi_bg',
    src: './assets/aistudio/mehndi_bg_7508d5ec.jpg',
    compressedSrc: './assets/compressed/mehndi_bg_7508d5ec.webp',
    alt: 'Starlit courtyard haveli decorated with marigold garlands and harmonium for Mehndi',
    cutout: 'none',
    fallbackGradient:
      'linear-gradient(180deg, #1B2547 0%, #3B2616 65%, #8C4A1C 100%)',
  },
  baraat_bg: {
    key: 'baraat_bg',
    src: './assets/aistudio/baraat_bg_c58ea641.jpg',
    compressedSrc: './assets/compressed/baraat_bg_c58ea641.webp',
    alt: 'Festive Punjabi village lane with groom in sehra and dhol player for Baraat',
    cutout: 'none',
    fallbackGradient:
      'linear-gradient(180deg, #D99B4E 0%, #8E5B2D 65%, #3B2616 100%)',
  },
  walima_scene: {
    key: 'walima_scene',
    src: './assets/aistudio/walima_scene_36798372.jpg',
    compressedSrc: './assets/compressed/walima_scene_36798372.webp',
    alt: 'Kashi kari garden arch and candlelit banquet table for Walima reception',
    cutout: 'none',
    fallbackGradient:
      'linear-gradient(180deg, #1FA5A3 0%, #2C5E5C 50%, #3B2616 100%)',
  },
  dholki: {
    key: 'dholki',
    src: './assets/aistudio/dholki_108855da.jpg',
    compressedSrc: './assets/compressed/dholki_108855da.webp',
    alt: 'Traditional painted wooden dholki adorned with marigold garland',
    cutout: 'border',
    trim: true,
    fallbackGradient:
      'radial-gradient(circle, rgba(201,162,75,0.35), transparent 70%)',
  },
  diya: {
    key: 'diya',
    src: './assets/aistudio/diya_a7cccea5.jpg',
    compressedSrc: './assets/compressed/diya_a7cccea5.webp',
    alt: 'Hand-painted earthen clay diya oil lamp',
    cutout: 'border',
    trim: true,
    fallbackGradient:
      'radial-gradient(circle, rgba(242,181,68,0.45), transparent 70%)',
  },
  marigold_petals: {
    key: 'marigold_petals',
    src: './assets/aistudio/marigold_petals_e03513fa.jpg',
    compressedSrc: './assets/compressed/marigold_petals_e03513fa.webp',
    alt: 'Hand-painted orange and golden marigold blossoms and petals',
    cutout: 'sprites',
    fallbackGradient:
      'radial-gradient(circle, #F2B544 0%, #E8A317 100%)',
  },
  field_silhouette: {
    key: 'field_silhouette',
    src: './assets/aistudio/field_silhouette_dba69722.jpg',
    compressedSrc: './assets/compressed/field_silhouette_dba69722.webp',
    wideSrc: './assets/field_silhouette_wide.png',
    alt: 'Amber twilight silhouette of mustard stalks and foliage',
    cutout: 'none',
    fallbackGradient:
      'linear-gradient(180deg, #9C481E 0%, #E8A317 55%, #3B2616 100%)',
  },
  night_closing: {
    key: 'night_closing',
    src: './assets/aistudio/IMG_20261209_141143_110cc5e0.jpg',
    compressedSrc: './assets/compressed/IMG_20261209_141143_110cc5e0.webp',
    wideSrc: './assets/night_closing_wide.png',
    alt: 'Starlit midnight sky with crescent moon, fireflies, and illuminated Faisalabad skyline',
    cutout: 'none',
    fallbackGradient:
      'linear-gradient(180deg, #0E152B 0%, #1B2547 55%, #2B2435 100%)',
  },
};

export const AUDIO_ASSETS = {
  music: './assets/music.mp3',
  dholak: './assets/dholak.mp3',
  bells: './assets/bells.mp3',
} as const;

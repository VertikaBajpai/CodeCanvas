export interface Costume {
  id: string;
  name: string;
  dataUrl: string; // SVG data URL or uploaded image data URL
}

export interface SpeechBubble {
  text: string;
  type: 'say' | 'think';
  expiresAt?: number;
}

export interface Sprite {
  id: string;
  name: string;
  x: number; // -240 to 240 (Scratch-like stage coordinates)
  y: number; // -180 to 180
  direction: number; // degrees, 90 = facing right
  size: number; // percentage, 100 = normal
  visible: boolean;
  costumeIndex: number;
  costumes: Costume[];
  speechBubble?: SpeechBubble | null;
  workspaceState: Record<string, unknown> | null; // Blockly JSON serialization
}

export interface Variable {
  id: string;
  name: string;
  value: number | string;
  visible: boolean;
}

export interface Background {
  id: string;
  name: string;
  type: 'preset' | 'custom';
  dataUrl: string;
}

export interface SoundItem {
  id: string;
  name: string;
  category: 'effect' | 'music' | 'animal' | 'custom';
  synthKey?: 'jump' | 'pop' | 'click' | 'meow' | 'bark' | 'laser' | 'music';
  dataUrl?: string;
}

export interface Project {
  id: string;
  name: string;
  sprites: Sprite[];
  activeSpriteId: string;
  activeBackgroundId: string;
  backgrounds: Background[];
  variables: Variable[];
  sounds: SoundItem[];
  volume: number; // 0 to 100
  updatedAt: number;
}

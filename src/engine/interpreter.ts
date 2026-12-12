import * as Blockly from 'blockly';
import type { SoundItem, Sprite, Variable } from '../types/project';
import { soundEngine } from './sound';

export interface RuntimeContext {
  signal: AbortSignal;
  getSprite: (id: string) => Sprite | undefined;
  updateSprite: (id: string, updater: (s: Sprite) => Sprite) => void;
  getVariables: () => Variable[];
  setVariable: (name: string, value: number | string, visible?: boolean) => void;
  getSounds: () => SoundItem[];
  getVolume: () => number;
  setVolume: (vol: number) => void;
  isKeyPressed: (key: string) => boolean;
  isTouchingMouse: (spriteId: string) => boolean;
  askQuestion: (question: string) => Promise<string>;
  getLastAnswer: () => string;
  stopAll: () => void;
}

const sleep = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve) => {
    if (signal.aborted) return resolve();
    const timer = window.setTimeout(resolve, ms);
    signal.addEventListener(
      'abort',
      () => {
        window.clearTimeout(timer);
        resolve();
      },
      { once: true }
    );
  });

const nextFrame = (signal: AbortSignal) => sleep(16, signal);

function evaluateValue(block: Blockly.Block | null, spriteId: string, ctx: RuntimeContext): unknown {
  if (!block) return 0;

  switch (block.type) {
    case 'math_number':
      return Number(block.getFieldValue('NUM') ?? 0);
    case 'text':
      return String(block.getFieldValue('TEXT') ?? '');
    case 'sensing_answer':
      return ctx.getLastAnswer();
    case 'sensing_touching_mouse':
      return ctx.isTouchingMouse(spriteId);
    case 'sensing_touching_edge': {
      const s = ctx.getSprite(spriteId);
      if (!s) return false;
      return Math.abs(s.x) >= 210 || Math.abs(s.y) >= 150;
    }
    case 'sensing_key_pressed': {
      const key = block.getFieldValue('KEY');
      return ctx.isKeyPressed(key);
    }
    case 'operator_add': {
      const a = Number(evaluateValue(block.getInputTargetBlock('A'), spriteId, ctx) ?? 0);
      const b = Number(evaluateValue(block.getInputTargetBlock('B'), spriteId, ctx) ?? 0);
      return a + b;
    }
    case 'operator_subtract': {
      const a = Number(evaluateValue(block.getInputTargetBlock('A'), spriteId, ctx) ?? 0);
      const b = Number(evaluateValue(block.getInputTargetBlock('B'), spriteId, ctx) ?? 0);
      return a - b;
    }
    case 'operator_multiply': {
      const a = Number(evaluateValue(block.getInputTargetBlock('A'), spriteId, ctx) ?? 0);
      const b = Number(evaluateValue(block.getInputTargetBlock('B'), spriteId, ctx) ?? 0);
      return a * b;
    }
    case 'operator_divide': {
      const a = Number(evaluateValue(block.getInputTargetBlock('A'), spriteId, ctx) ?? 0);
      const b = Number(evaluateValue(block.getInputTargetBlock('B'), spriteId, ctx) ?? 1);
      return b === 0 ? 0 : a / b;
    }
    case 'operator_gt': {
      const a = Number(evaluateValue(block.getInputTargetBlock('A'), spriteId, ctx) ?? 0);
      const b = Number(evaluateValue(block.getInputTargetBlock('B'), spriteId, ctx) ?? 0);
      return a > b;
    }
    case 'operator_lt': {
      const a = Number(evaluateValue(block.getInputTargetBlock('A'), spriteId, ctx) ?? 0);
      const b = Number(evaluateValue(block.getInputTargetBlock('B'), spriteId, ctx) ?? 0);
      return a < b;
    }
    case 'operator_equals': {
      const a = evaluateValue(block.getInputTargetBlock('A'), spriteId, ctx);
      const b = evaluateValue(block.getInputTargetBlock('B'), spriteId, ctx);
      return String(a) === String(b);
    }
    case 'operator_random': {
      const from = Math.ceil(Number(evaluateValue(block.getInputTargetBlock('FROM'), spriteId, ctx) ?? 1));
      const to = Math.floor(Number(evaluateValue(block.getInputTargetBlock('TO'), spriteId, ctx) ?? 10));
      const min = Math.min(from, to);
      const max = Math.max(from, to);
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    case 'var_get': {
      const name = String(block.getFieldValue('VAR_NAME') ?? 'score');
      const found = ctx.getVariables().find((v) => v.name === name);
      return found ? found.value : 0;
    }
    default:
      return 0;
  }
}

async function executeBlockChain(
  startBlock: Blockly.Block | null,
  spriteId: string,
  ctx: RuntimeContext
): Promise<void> {
  let current = startBlock;
  while (current && !ctx.signal.aborted) {
    await executeSingleBlock(current, spriteId, ctx);
    current = current.getNextBlock();
  }
}

async function executeSingleBlock(
  block: Blockly.Block,
  spriteId: string,
  ctx: RuntimeContext
): Promise<void> {
  if (ctx.signal.aborted) return;

  switch (block.type) {
    // MOTION
    case 'motion_move_steps': {
      const steps = Number(evaluateValue(block.getInputTargetBlock('STEPS'), spriteId, ctx) ?? 10);
      ctx.updateSprite(spriteId, (s) => {
        const rad = ((s.direction - 90) * Math.PI) / 180;
        const nx = Math.max(-240, Math.min(240, s.x + Math.cos(rad) * steps));
        const ny = Math.max(-180, Math.min(180, s.y - Math.sin(rad) * steps));
        return { ...s, x: Math.round(nx * 10) / 10, y: Math.round(ny * 10) / 10 };
      });
      break;
    }
    case 'motion_turn_right': {
      const deg = Number(evaluateValue(block.getInputTargetBlock('DEGREES'), spriteId, ctx) ?? 15);
      ctx.updateSprite(spriteId, (s) => ({
        ...s,
        direction: ((s.direction + deg) % 360 + 360) % 360,
      }));
      break;
    }
    case 'motion_goto_xy': {
      const x = Number(evaluateValue(block.getInputTargetBlock('X'), spriteId, ctx) ?? 0);
      const y = Number(evaluateValue(block.getInputTargetBlock('Y'), spriteId, ctx) ?? 0);
      ctx.updateSprite(spriteId, (s) => ({
        ...s,
        x: Math.max(-240, Math.min(240, x)),
        y: Math.max(-180, Math.min(180, y)),
      }));
      break;
    }
    case 'motion_glide_xy': {
      const secs = Math.max(0.05, Number(evaluateValue(block.getInputTargetBlock('SECS'), spriteId, ctx) ?? 1));
      const targetX = Number(evaluateValue(block.getInputTargetBlock('X'), spriteId, ctx) ?? 0);
      const targetY = Number(evaluateValue(block.getInputTargetBlock('Y'), spriteId, ctx) ?? 0);
      const startSprite = ctx.getSprite(spriteId);
      if (!startSprite) break;
      const startX = startSprite.x;
      const startY = startSprite.y;
      const startTime = performance.now();
      const durationMs = secs * 1000;

      while (!ctx.signal.aborted) {
        const elapsed = performance.now() - startTime;
        const t = Math.min(1, elapsed / durationMs);
        ctx.updateSprite(spriteId, (s) => ({
          ...s,
          x: Math.round((startX + (targetX - startX) * t) * 10) / 10,
          y: Math.round((startY + (targetY - startY) * t) * 10) / 10,
        }));
        if (t >= 1) break;
        await nextFrame(ctx.signal);
      }
      break;
    }
    case 'motion_change_x': {
      const dx = Number(evaluateValue(block.getInputTargetBlock('DX'), spriteId, ctx) ?? 10);
      ctx.updateSprite(spriteId, (s) => ({
        ...s,
        x: Math.max(-240, Math.min(240, s.x + dx)),
      }));
      break;
    }
    case 'motion_change_y': {
      const dy = Number(evaluateValue(block.getInputTargetBlock('DY'), spriteId, ctx) ?? 10);
      ctx.updateSprite(spriteId, (s) => ({
        ...s,
        y: Math.max(-180, Math.min(180, s.y + dy)),
      }));
      break;
    }

    // LOOKS
    case 'looks_say_for_secs':
    case 'looks_think_for_secs': {
      const msg = String(evaluateValue(block.getInputTargetBlock('MESSAGE'), spriteId, ctx) ?? '');
      const secs = Math.max(0, Number(evaluateValue(block.getInputTargetBlock('SECS'), spriteId, ctx) ?? 2));
      const bubbleType = block.type === 'looks_say_for_secs' ? 'say' : 'think';
      ctx.updateSprite(spriteId, (s) => ({
        ...s,
        speechBubble: { text: msg, type: bubbleType },
      }));
      await sleep(secs * 1000, ctx.signal);
      ctx.updateSprite(spriteId, (s) => ({
        ...s,
        speechBubble: null,
      }));
      break;
    }
    case 'looks_change_size': {
      const delta = Number(evaluateValue(block.getInputTargetBlock('CHANGE'), spriteId, ctx) ?? 10);
      ctx.updateSprite(spriteId, (s) => ({
        ...s,
        size: Math.max(10, Math.min(300, s.size + delta)),
      }));
      break;
    }
    case 'looks_show': {
      ctx.updateSprite(spriteId, (s) => ({ ...s, visible: true }));
      break;
    }
    case 'looks_hide': {
      ctx.updateSprite(spriteId, (s) => ({ ...s, visible: false }));
      break;
    }
    case 'looks_switch_costume': {
      ctx.updateSprite(spriteId, (s) => ({
        ...s,
        costumeIndex: s.costumes.length > 0 ? (s.costumeIndex + 1) % s.costumes.length : 0,
      }));
      break;
    }

    // SOUND
    case 'sound_play_until_done':
    case 'sound_start': {
      const soundId = block.getFieldValue('SOUND');
      const sound = ctx.getSounds().find((s) => s.id === soundId) || ctx.getSounds()[0];
      if (sound) {
        await soundEngine.playSound(sound, block.type === 'sound_play_until_done');
      }
      break;
    }
    case 'sound_stop_all': {
      soundEngine.stopAll();
      break;
    }
    case 'sound_change_volume': {
      const delta = Number(evaluateValue(block.getInputTargetBlock('VOLUME'), spriteId, ctx) ?? -10);
      const nextVol = Math.max(0, Math.min(100, ctx.getVolume() + delta));
      ctx.setVolume(nextVol);
      soundEngine.setVolume(nextVol);
      break;
    }

    // CONTROL
    case 'control_wait': {
      const secs = Math.max(0, Number(evaluateValue(block.getInputTargetBlock('SECS'), spriteId, ctx) ?? 1));
      await sleep(secs * 1000, ctx.signal);
      break;
    }
    case 'control_repeat': {
      const times = Math.max(0, Math.floor(Number(evaluateValue(block.getInputTargetBlock('TIMES'), spriteId, ctx) ?? 10)));
      const inner = block.getInputTargetBlock('DO');
      for (let i = 0; i < times && !ctx.signal.aborted; i++) {
        await executeBlockChain(inner, spriteId, ctx);
        await nextFrame(ctx.signal);
      }
      break;
    }
    case 'control_forever': {
      const inner = block.getInputTargetBlock('DO');
      while (!ctx.signal.aborted) {
        await executeBlockChain(inner, spriteId, ctx);
        await nextFrame(ctx.signal);
      }
      break;
    }
    case 'control_if': {
      const cond = Boolean(evaluateValue(block.getInputTargetBlock('CONDITION'), spriteId, ctx));
      if (cond) {
        await executeBlockChain(block.getInputTargetBlock('DO'), spriteId, ctx);
      }
      break;
    }
    case 'control_if_else': {
      const cond = Boolean(evaluateValue(block.getInputTargetBlock('CONDITION'), spriteId, ctx));
      if (cond) {
        await executeBlockChain(block.getInputTargetBlock('DO'), spriteId, ctx);
      } else {
        await executeBlockChain(block.getInputTargetBlock('ELSE'), spriteId, ctx);
      }
      break;
    }
    case 'control_stop_all': {
      ctx.stopAll();
      break;
    }

    // SENSING
    case 'sensing_ask_and_wait': {
      const q = String(evaluateValue(block.getInputTargetBlock('QUESTION'), spriteId, ctx) ?? 'What is your name?');
      await ctx.askQuestion(q);
      break;
    }

    // VARIABLES
    case 'var_set': {
      const name = String(block.getFieldValue('VAR_NAME') ?? 'score');
      const val = evaluateValue(block.getInputTargetBlock('VALUE'), spriteId, ctx);
      ctx.setVariable(name, typeof val === 'number' || typeof val === 'string' ? val : String(val));
      break;
    }
    case 'var_change': {
      const name = String(block.getFieldValue('VAR_NAME') ?? 'score');
      const delta = Number(evaluateValue(block.getInputTargetBlock('DELTA'), spriteId, ctx) ?? 1);
      const existing = ctx.getVariables().find((v) => v.name === name);
      const currentNum = Number(existing?.value ?? 0) || 0;
      ctx.setVariable(name, currentNum + delta);
      break;
    }
    case 'var_show': {
      const name = String(block.getFieldValue('VAR_NAME') ?? 'score');
      const existing = ctx.getVariables().find((v) => v.name === name);
      ctx.setVariable(name, existing?.value ?? 0, true);
      break;
    }

    default:
      break;
  }
}

export async function runSpriteScriptsForEvent(
  sprite: Sprite,
  eventType:
    | { type: 'flag' }
    | { type: 'sprite_clicked' }
    | { type: 'key'; key: string }
    | { type: 'backdrop' },
  ctx: RuntimeContext
): Promise<void> {
  if (!sprite.workspaceState) return;

  const headless = new Blockly.Workspace();
  try {
    Blockly.serialization.workspaces.load(sprite.workspaceState, headless);
    const topBlocks = headless.getTopBlocks(true);
    const matchingStarts: Blockly.Block[] = [];

    for (const block of topBlocks) {
      if (eventType.type === 'flag' && block.type === 'event_when_flag_clicked') {
        matchingStarts.push(block);
      } else if (eventType.type === 'sprite_clicked' && block.type === 'event_when_sprite_clicked') {
        matchingStarts.push(block);
      } else if (eventType.type === 'key' && block.type === 'event_when_key_pressed') {
        const targetKey = block.getFieldValue('KEY');
        if (targetKey === 'any' || targetKey === eventType.key) {
          matchingStarts.push(block);
        }
      } else if (eventType.type === 'backdrop' && block.type === 'event_when_backdrop_changes') {
        matchingStarts.push(block);
      }
    }

    await Promise.all(
      matchingStarts.map((hat) => executeBlockChain(hat.getNextBlock(), sprite.id, ctx))
    );
  } finally {
    headless.dispose();
  }
}

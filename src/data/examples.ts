import { PRESET_BACKGROUNDS } from '../assets/backgrounds';
import { createSpriteFromTemplate } from '../assets/sprites';
import type { ExampleProjectMeta } from '../components/Modals';
import { DEFAULT_SOUNDS } from '../engine/sound';
import type { Project } from '../types/project';

function makeBaseProject(name: string, bgId: string): Project {
  const cat = createSpriteFromTemplate('cat');
  return {
    id: `proj-${Date.now()}`,
    name,
    sprites: [cat],
    activeSpriteId: cat.id,
    activeBackgroundId: bgId,
    backgrounds: PRESET_BACKGROUNDS,
    variables: [{ id: 'var-score', name: 'score', value: 0, visible: false }],
    sounds: DEFAULT_SOUNDS,
    volume: 80,
    updatedAt: Date.now(),
  };
}

export const EXAMPLE_PROJECTS: ExampleProjectMeta[] = [
  {
    id: 'ex-walk',
    title: 'Make a Character Walk',
    description: 'The cat walks across the city, switches costumes, and says hello!',
    emoji: '🐱',
    color: 'bg-amber-100',
    build: () => {
      const proj = makeBaseProject('Walking Cat', 'bg-city');
      proj.sprites[0].x = -160;
      proj.sprites[0].y = -60;
      proj.sprites[0].workspaceState = {
        blocks: {
          languageVersion: 0,
          blocks: [
            {
              type: 'event_when_flag_clicked',
              x: 40,
              y: 40,
              next: {
                block: {
                  type: 'control_repeat',
                  inputs: {
                    TIMES: { shadow: { type: 'math_number', fields: { NUM: 15 } } },
                    DO: {
                      block: {
                        type: 'motion_move_steps',
                        inputs: { STEPS: { shadow: { type: 'math_number', fields: { NUM: 15 } } } },
                        next: {
                          block: {
                            type: 'looks_switch_costume',
                            next: {
                              block: {
                                type: 'control_wait',
                                inputs: { SECS: { shadow: { type: 'math_number', fields: { NUM: 0.15 } } } },
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                  next: {
                    block: {
                      type: 'looks_say_for_secs',
                      inputs: {
                        MESSAGE: { shadow: { type: 'text', fields: { TEXT: 'I love walking!' } } },
                        SECS: { shadow: { type: 'math_number', fields: { NUM: 2 } } },
                      },
                    },
                  },
                },
              },
            },
          ],
        },
      };
      return proj;
    },
  },
  {
    id: 'ex-bounce',
    title: 'Create a Bouncing Ball',
    description: 'A colourful ball bounces around the playground with pop sounds.',
    emoji: '⚽',
    color: 'bg-sky-100',
    build: () => {
      const proj = makeBaseProject('Bouncing Ball', 'bg-playground');
      const ball = createSpriteFromTemplate('ball', { x: 0, y: 0, direction: 55 });
      ball.workspaceState = {
        blocks: {
          languageVersion: 0,
          blocks: [
            {
              type: 'event_when_flag_clicked',
              x: 40,
              y: 40,
              next: {
                block: {
                  type: 'control_forever',
                  inputs: {
                    DO: {
                      block: {
                        type: 'motion_move_steps',
                        inputs: { STEPS: { shadow: { type: 'math_number', fields: { NUM: 8 } } } },
                        next: {
                          block: {
                            type: 'control_if',
                            inputs: {
                              CONDITION: { block: { type: 'sensing_touching_edge' } },
                              DO: {
                                block: {
                                  type: 'motion_turn_right',
                                  inputs: { DEGREES: { shadow: { type: 'math_number', fields: { NUM: 135 } } } },
                                  next: {
                                    block: {
                                      type: 'sound_start',
                                      fields: { SOUND: 'snd-pop' },
                                    },
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          ],
        },
      };
      proj.sprites = [ball];
      proj.activeSpriteId = ball.id;
      return proj;
    },
  },
  {
    id: 'ex-maze',
    title: 'Simple Maze Game',
    description: 'Use the arrow keys to guide the Robot through the space maze!',
    emoji: '🤖',
    color: 'bg-indigo-100',
    build: () => {
      const proj = makeBaseProject('Space Maze', 'bg-space');
      const robot = createSpriteFromTemplate('robot', { x: -160, y: -100, size: 80 });
      robot.workspaceState = {
        blocks: {
          languageVersion: 0,
          blocks: [
            {
              type: 'event_when_key_pressed',
              fields: { KEY: 'ArrowRight' },
              x: 30,
              y: 30,
              next: {
                block: {
                  type: 'motion_change_x',
                  inputs: { DX: { shadow: { type: 'math_number', fields: { NUM: 15 } } } },
                },
              },
            },
            {
              type: 'event_when_key_pressed',
              fields: { KEY: 'ArrowLeft' },
              x: 30,
              y: 130,
              next: {
                block: {
                  type: 'motion_change_x',
                  inputs: { DX: { shadow: { type: 'math_number', fields: { NUM: -15 } } } },
                },
              },
            },
            {
              type: 'event_when_key_pressed',
              fields: { KEY: 'ArrowUp' },
              x: 260,
              y: 30,
              next: {
                block: {
                  type: 'motion_change_y',
                  inputs: { DY: { shadow: { type: 'math_number', fields: { NUM: 15 } } } },
                },
              },
            },
            {
              type: 'event_when_key_pressed',
              fields: { KEY: 'ArrowDown' },
              x: 260,
              y: 130,
              next: {
                block: {
                  type: 'motion_change_y',
                  inputs: { DY: { shadow: { type: 'math_number', fields: { NUM: -15 } } } },
                },
              },
            },
          ],
        },
      };
      proj.sprites = [robot];
      proj.activeSpriteId = robot.id;
      return proj;
    },
  },
  {
    id: 'ex-conversation',
    title: 'Animated Conversation',
    description: 'Cat and Dog have a funny conversation in the classroom!',
    emoji: '💬',
    color: 'bg-purple-100',
    build: () => {
      const proj = makeBaseProject('Classroom Chat', 'bg-classroom');
      const cat = proj.sprites[0];
      cat.x = -90;
      cat.y = -40;
      cat.workspaceState = {
        blocks: {
          languageVersion: 0,
          blocks: [
            {
              type: 'event_when_flag_clicked',
              x: 30,
              y: 30,
              next: {
                block: {
                  type: 'looks_say_for_secs',
                  inputs: {
                    MESSAGE: { shadow: { type: 'text', fields: { TEXT: 'Hey Dog! Ready to code?' } } },
                    SECS: { shadow: { type: 'math_number', fields: { NUM: 2 } } },
                  },
                  next: {
                    block: {
                      type: 'control_wait',
                      inputs: { SECS: { shadow: { type: 'math_number', fields: { NUM: 2 } } } },
                      next: {
                        block: {
                          type: 'looks_say_for_secs',
                          inputs: {
                            MESSAGE: { shadow: { type: 'text', fields: { TEXT: 'Let us build a game!' } } },
                            SECS: { shadow: { type: 'math_number', fields: { NUM: 2 } } },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          ],
        },
      };

      const dog = createSpriteFromTemplate('dog', { x: 90, y: -40 });
      dog.workspaceState = {
        blocks: {
          languageVersion: 0,
          blocks: [
            {
              type: 'event_when_flag_clicked',
              x: 30,
              y: 30,
              next: {
                block: {
                  type: 'control_wait',
                  inputs: { SECS: { shadow: { type: 'math_number', fields: { NUM: 2 } } } },
                  next: {
                    block: {
                      type: 'looks_say_for_secs',
                      inputs: {
                        MESSAGE: { shadow: { type: 'text', fields: { TEXT: 'Woof! Always ready!' } } },
                        SECS: { shadow: { type: 'math_number', fields: { NUM: 2 } } },
                      },
                    },
                  },
                },
              },
            },
          ],
        },
      };

      proj.sprites = [cat, dog];
      proj.activeSpriteId = cat.id;
      return proj;
    },
  },
  {
    id: 'ex-space',
    title: 'Space Shooter Game',
    description: 'Click the Alien to score points and hear laser sounds!',
    emoji: '👾',
    color: 'bg-emerald-100',
    build: () => {
      const proj = makeBaseProject('Space Shooter', 'bg-space');
      proj.variables = [{ id: 'var-score', name: 'score', value: 0, visible: true }];
      const alien = createSpriteFromTemplate('alien', { x: 0, y: 20 });
      alien.workspaceState = {
        blocks: {
          languageVersion: 0,
          blocks: [
            {
              type: 'event_when_flag_clicked',
              x: 30,
              y: 30,
              next: {
                block: {
                  type: 'var_set',
                  fields: { VAR_NAME: 'score' },
                  inputs: { VALUE: { shadow: { type: 'math_number', fields: { NUM: 0 } } } },
                  next: {
                    block: {
                      type: 'control_forever',
                      inputs: {
                        DO: {
                          block: {
                            type: 'motion_glide_xy',
                            inputs: {
                              SECS: { shadow: { type: 'math_number', fields: { NUM: 1 } } },
                              X: {
                                block: {
                                  type: 'operator_random',
                                  inputs: {
                                    FROM: { shadow: { type: 'math_number', fields: { NUM: -180 } } },
                                    TO: { shadow: { type: 'math_number', fields: { NUM: 180 } } },
                                  },
                                },
                              },
                              Y: {
                                block: {
                                  type: 'operator_random',
                                  inputs: {
                                    FROM: { shadow: { type: 'math_number', fields: { NUM: -120 } } },
                                    TO: { shadow: { type: 'math_number', fields: { NUM: 120 } } },
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
            {
              type: 'event_when_sprite_clicked',
              x: 30,
              y: 230,
              next: {
                block: {
                  type: 'sound_start',
                  fields: { SOUND: 'snd-laser' },
                  next: {
                    block: {
                      type: 'var_change',
                      fields: { VAR_NAME: 'score' },
                      inputs: { DELTA: { shadow: { type: 'math_number', fields: { NUM: 1 } } } },
                    },
                  },
                },
              },
            },
          ],
        },
      };
      proj.sprites = [alien];
      proj.activeSpriteId = alien.id;
      return proj;
    },
  },
  {
    id: 'ex-dance',
    title: 'Dancing Character',
    description: 'The Dinosaur grooves to background music with costume changes!',
    emoji: '🦕',
    color: 'bg-pink-100',
    build: () => {
      const proj = makeBaseProject('Dancing Dino', 'bg-forest');
      const dino = createSpriteFromTemplate('dinosaur', { x: 0, y: -30 });
      dino.workspaceState = {
        blocks: {
          languageVersion: 0,
          blocks: [
            {
              type: 'event_when_flag_clicked',
              x: 30,
              y: 30,
              next: {
                block: {
                  type: 'sound_start',
                  fields: { SOUND: 'snd-music' },
                  next: {
                    block: {
                      type: 'control_repeat',
                      inputs: {
                        TIMES: { shadow: { type: 'math_number', fields: { NUM: 8 } } },
                        DO: {
                          block: {
                            type: 'looks_switch_costume',
                            next: {
                              block: {
                                type: 'motion_turn_right',
                                inputs: { DEGREES: { shadow: { type: 'math_number', fields: { NUM: 15 } } } },
                                next: {
                                  block: {
                                    type: 'control_wait',
                                    inputs: { SECS: { shadow: { type: 'math_number', fields: { NUM: 0.25 } } } },
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          ],
        },
      };
      proj.sprites = [dino];
      proj.activeSpriteId = dino.id;
      return proj;
    },
  },
];

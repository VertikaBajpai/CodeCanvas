const numShadow = (val: number) => ({
  shadow: {
    type: 'math_number',
    fields: { NUM: val },
  },
});

const textShadow = (val: string) => ({
  shadow: {
    type: 'text',
    fields: { TEXT: val },
  },
});

export const CODECANVAS_TOOLBOX = {
  kind: 'categoryToolbox',
  contents: [
    {
      kind: 'category',
      name: 'Motion',
      colour: '#4C97FF',
      contents: [
        { kind: 'block', type: 'motion_move_steps', inputs: { STEPS: numShadow(10) } },
        { kind: 'block', type: 'motion_turn_right', inputs: { DEGREES: numShadow(15) } },
        {
          kind: 'block',
          type: 'motion_goto_xy',
          inputs: { X: numShadow(0), Y: numShadow(0) },
        },
        {
          kind: 'block',
          type: 'motion_glide_xy',
          inputs: { SECS: numShadow(1), X: numShadow(100), Y: numShadow(0) },
        },
        { kind: 'block', type: 'motion_change_x', inputs: { DX: numShadow(10) } },
        { kind: 'block', type: 'motion_change_y', inputs: { DY: numShadow(10) } },
      ],
    },
    {
      kind: 'category',
      name: 'Looks',
      colour: '#9966FF',
      contents: [
        {
          kind: 'block',
          type: 'looks_say_for_secs',
          inputs: { MESSAGE: textShadow('Hello!'), SECS: numShadow(2) },
        },
        {
          kind: 'block',
          type: 'looks_think_for_secs',
          inputs: { MESSAGE: textShadow('Hmm...'), SECS: numShadow(2) },
        },
        { kind: 'block', type: 'looks_change_size', inputs: { CHANGE: numShadow(10) } },
        { kind: 'block', type: 'looks_show' },
        { kind: 'block', type: 'looks_hide' },
        { kind: 'block', type: 'looks_switch_costume' },
      ],
    },
    {
      kind: 'category',
      name: 'Sound',
      colour: '#CF63CF',
      contents: [
        { kind: 'block', type: 'sound_play_until_done' },
        { kind: 'block', type: 'sound_start' },
        { kind: 'block', type: 'sound_stop_all' },
        { kind: 'block', type: 'sound_change_volume', inputs: { VOLUME: numShadow(-10) } },
      ],
    },
    {
      kind: 'category',
      name: 'Events',
      colour: '#FFBF00',
      contents: [
        { kind: 'block', type: 'event_when_flag_clicked' },
        { kind: 'block', type: 'event_when_sprite_clicked' },
        { kind: 'block', type: 'event_when_key_pressed' },
        { kind: 'block', type: 'event_when_backdrop_changes' },
      ],
    },
    {
      kind: 'category',
      name: 'Control',
      colour: '#FFAB19',
      contents: [
        { kind: 'block', type: 'control_wait', inputs: { SECS: numShadow(1) } },
        { kind: 'block', type: 'control_repeat', inputs: { TIMES: numShadow(10) } },
        { kind: 'block', type: 'control_forever' },
        { kind: 'block', type: 'control_if' },
        { kind: 'block', type: 'control_if_else' },
        { kind: 'block', type: 'control_stop_all' },
      ],
    },
    {
      kind: 'category',
      name: 'Sensing',
      colour: '#5CB1D6',
      contents: [
        { kind: 'block', type: 'sensing_touching_mouse' },
        { kind: 'block', type: 'sensing_touching_edge' },
        { kind: 'block', type: 'sensing_key_pressed' },
        {
          kind: 'block',
          type: 'sensing_ask_and_wait',
          inputs: { QUESTION: textShadow("What's your name?") },
        },
        { kind: 'block', type: 'sensing_answer' },
      ],
    },
    {
      kind: 'category',
      name: 'Operators',
      colour: '#59C059',
      contents: [
        { kind: 'block', type: 'operator_add', inputs: { A: numShadow(1), B: numShadow(1) } },
        { kind: 'block', type: 'operator_subtract', inputs: { A: numShadow(5), B: numShadow(2) } },
        { kind: 'block', type: 'operator_multiply', inputs: { A: numShadow(3), B: numShadow(4) } },
        { kind: 'block', type: 'operator_divide', inputs: { A: numShadow(10), B: numShadow(2) } },
        { kind: 'block', type: 'operator_gt', inputs: { A: numShadow(10), B: numShadow(5) } },
        { kind: 'block', type: 'operator_lt', inputs: { A: numShadow(5), B: numShadow(10) } },
        { kind: 'block', type: 'operator_equals', inputs: { A: numShadow(10), B: numShadow(10) } },
        { kind: 'block', type: 'operator_random', inputs: { FROM: numShadow(1), TO: numShadow(10) } },
      ],
    },
    {
      kind: 'category',
      name: 'Variables',
      colour: '#FF8C1A',
      contents: [
        { kind: 'block', type: 'var_set', inputs: { VALUE: numShadow(0) } },
        { kind: 'block', type: 'var_change', inputs: { DELTA: numShadow(1) } },
        { kind: 'block', type: 'var_show' },
        { kind: 'block', type: 'var_get' },
      ],
    },
  ],
};

// The slides in the order of the talk. Each slide is its own file, named after its Figma frame.
import type { Component } from 'solid-js';
import S01Cover from './S01Cover';
import S02Client from './S02Client';
import S03Brief from './S03Brief';
import S04Installation from './S04Installation';
import S05IdeaOrigin from './S05IdeaOrigin';
import S06Framework from './S06Framework';
import S07Hall4Plan from './S07Hall4Plan';
import S08Accessible from './S08Accessible';

export const slides: Component[] = [S01Cover, S02Client, S03Brief, S04Installation, S05IdeaOrigin, S06Framework, S07Hall4Plan, S08Accessible];

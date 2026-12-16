// The slides in the order of the talk. Each slide is its own file, named after its Figma frame
// and starting with its number (S01Cover.tsx, S02Client.tsx …), so sorting the file names gives the order.
// Adding a slide only means adding its file, which keeps feature branches from clashing here.
import type { Component } from 'solid-js';

const files = import.meta.glob<{ default: Component }>('./S[0-9][0-9]*.tsx', { eager: true });

export const slides: Component[] = Object.keys(files)
  .sort()
  .map((path) => files[path].default);

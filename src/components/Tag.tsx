// A blue tag with white text, like "TEAM 18" or "DESIGN"
import type { JSX } from 'solid-js';

export default function Tag(props: { children: JSX.Element; left?: number; right?: number; top: number; small?: boolean }) {
  return (
    <div
      class="tag"
      classList={{ small: props.small }}
      style={{
        left: props.left !== undefined ? `${props.left}px` : undefined,
        right: props.right !== undefined ? `${props.right}px` : undefined,
        top: `${props.top}px`,
      }}
    >
      {props.children}
    </div>
  );
}

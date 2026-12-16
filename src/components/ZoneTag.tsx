// A blue tag inside a column (not placed absolutely), like "HALL 4" above a zone
import type { JSX } from 'solid-js';

export default function ZoneTag(props: { children: JSX.Element }) {
  return <div class="tag" style={{ position: 'static', 'align-self': 'flex-start' }}>{props.children}</div>;
}

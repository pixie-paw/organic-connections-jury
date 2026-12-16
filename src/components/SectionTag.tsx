// The blue tag at the top right that names the part of the talk: UX, DESIGN, DEV, BUDGET, FUTURE
export default function SectionTag(props: { name: string }) {
  return (
    <div class="tag" style={{ right: '70px', top: '66px' }}>
      {props.name}
    </div>
  );
}

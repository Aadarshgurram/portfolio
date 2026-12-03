/** Soft animated gradient orbs + faint grid behind the whole page. */
export default function Background() {
  return (
    <div className="bg-scene" aria-hidden="true">
      <span className="orb orb-1" />
      <span className="orb orb-2" />
      <span className="orb orb-3" />
      <span className="bg-grid" />
    </div>
  );
}

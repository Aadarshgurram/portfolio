import useTilt from "../hooks/useTilt";

/** A card that tilts in 3D following the mouse. Extra props (onClick, role...) pass through. */
export default function TiltCard({ children, className = "", max = 7, ...rest }) {
  const { ref, onMouseMove, onMouseLeave } = useTilt(max);
  return (
    <div
      ref={ref}
      className={`tilt ${className}`}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      {...rest}
    >
      {children}
    </div>
  );
}

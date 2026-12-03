import { useState } from "react";
import { personal } from "../data/portfolio";

/** Profile photo with graceful fallbacks: new photo -> old photo -> initials. */
export default function ProfilePhoto({ className = "" }) {
  const [src, setSrc] = useState(personal.photo);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <div className={`photo-fallback ${className}`}>{personal.initials}</div>;
  }

  return (
    <img
      className={className}
      src={src}
      alt={`${personal.name} – profile photo`}
      onError={() => {
        if (src !== personal.photoFallback) setSrc(personal.photoFallback);
        else setFailed(true);
      }}
    />
  );
}

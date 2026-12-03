import Reveal from "./Reveal";

export default function SectionHeading({ number, title }) {
  return (
    <Reveal className="section-head">
      <span className="section-no">{number}</span>
      <h2>{title}</h2>
    </Reveal>
  );
}

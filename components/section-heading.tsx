type SectionHeadingProps = { eyebrow: string; title: string; text?: string; dark?: boolean };

export function SectionHeading({ eyebrow, title, text, dark = false }: SectionHeadingProps) {
  return (
    <div className={"section-heading" + (dark ? " section-heading--dark" : "")}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
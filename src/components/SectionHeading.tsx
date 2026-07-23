export function SectionHeading({
 eyebrow,
 title,
 description,
 align ="left",
}: {
 eyebrow?: string;
 title: string;
 description?: string;
 align?:"left" |"center";
}) {
 return (
 <div className={align ==="center" ?"mx-auto max-w-2xl text-center" :"max-w-2xl"}>
 {eyebrow && (
 <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-electric">
 {eyebrow}
 </p>
 )}
 <h2 className="font-display text-3xl font-bold text-navy-deep md:text-4xl">{title}</h2>
 {description && (
 <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p>
 )}
 </div>
 );
}

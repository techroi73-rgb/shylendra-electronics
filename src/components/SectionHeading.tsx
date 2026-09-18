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
 <div className={align === "center" ? "mx-auto max-w-2xl text-center min-w-0" : "max-w-2xl min-w-0"}>
 {eyebrow && (
 <p className="mb-2 sm:mb-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-electric">
 {eyebrow}
 </p>
 )}
 <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-navy-deep leading-tight break-words">{title}</h2>
 {description && (
 <p className="mt-3 sm:mt-4 text-sm sm:text-base leading-relaxed text-muted-foreground">{description}</p>
 )}
 </div>
 );
}

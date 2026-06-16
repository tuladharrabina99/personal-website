type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
}: SectionHeadingProps) {
  const centered = align === "center";
  const isDark = tone === "dark";

  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p
          className={
            isDark
              ? "text-sm font-semibold uppercase tracking-[0.3em] text-brand-100"
              : "text-sm font-semibold uppercase tracking-[0.3em] text-brand-700"
          }
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={
          isDark
            ? "mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.7rem] lg:leading-[1.1]"
            : "mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-[2.7rem] lg:leading-[1.1]"
        }
      >
        {title}
      </h2>
      {description ? (
        <p
          className={
            isDark
              ? "mt-4 text-base leading-7 text-slate-200 sm:text-lg"
              : "mt-4 text-base leading-7 text-slate-600 sm:text-lg"
          }
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

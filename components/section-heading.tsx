export function HeadingScriptTitle({ className, script, title, theme = 'Dark', highlight }: {
  className?: string;
  script: string;
  title: string;
  theme?: 'Light' | 'Dark';
  highlight?: string;
}) {
  const accent = theme === 'Light' ? 'var(--orange)' : 'var(--accent-heading)';
  return (
    <div className={className || 'relative flex w-[620px] flex-col items-start'} data-name="Heading/Script title">
      <p className="relative -mb-[10px] font-['Kaushan_Script'] text-[3.25rem] leading-[1.1]" style={{ color: accent }}>{script}</p>
      <h2 className={`relative w-full font-[Sigmar] text-[3.5rem] leading-[1.05] ${theme === 'Light' ? 'text-[#f9f3e8]' : 'text-[#2a1d13]'}`}>
        {title.split('\n').map((line, index, lines) => {
          const start = highlight ? line.indexOf(highlight) : -1;
          return (
            <span className="block" key={index}>
              {highlight && start >= 0 ? (
                <>{line.slice(0, start)}<span style={{ color: accent }}>{highlight}</span>{line.slice(start + highlight.length)}</>
              ) : line}{index < lines.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </h2>
    </div>
  );
}

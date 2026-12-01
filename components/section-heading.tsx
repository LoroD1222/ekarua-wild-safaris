export function HeadingScriptTitle({ className, script, title, theme = 'Dark', highlight }: {
  className?: string;
  script: string;
  title: string;
  theme?: 'Light' | 'Dark';
  highlight?: string;
}) {
  return (
    <div className={className || 'relative flex w-[620px] flex-col items-start'} data-name="Heading/Script title">
      <p className="relative -mb-[10px] font-['Kaushan_Script'] text-[52px] leading-[1.1] text-[#fe8e01]">{script}</p>
      <h2 className={`relative w-full font-[Sigmar] text-[56px] leading-[1.05] ${theme === 'Light' ? 'text-[#f9f3e8]' : 'text-[#2a1d13]'}`}>
        {title.split('\n').map((line, index, lines) => {
          const start = highlight ? line.indexOf(highlight) : -1;
          return (
            <span className="block" key={index}>
              {highlight && start >= 0 ? (
                <>{line.slice(0, start)}<span className="text-[#fe8e01]">{highlight}</span>{line.slice(start + highlight.length)}</>
              ) : line}{index < lines.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </h2>
    </div>
  );
}

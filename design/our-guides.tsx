import Image from 'next/image';

const guidePhotos = [
  {
    src: '/about-guides/guests-at-the-safari-vehicles.webp',
    alt: 'Safari guests and guides gathered beside two open-roof safari vehicles',
    width: 1600,
    height: 1200,
  },
  {
    src: '/about-guides/guests-on-a-wooded-track.webp',
    alt: 'Three people standing behind an Ekarua Wild Safaris vehicle on a wooded track',
    width: 1008,
    height: 756,
  },
  {
    src: '/about-guides/guests-and-guide-by-the-vehicle.webp',
    alt: 'Two safari guests and their guide smiling in front of a safari vehicle',
    width: 1600,
    height: 1200,
  },
];

export function OurGuides() {
  return (
    <section id="our-guides" aria-labelledby="our-guides-title" className="w-full px-[100px] pb-[clamp(4rem,8vw,7rem)]">
      <div className="grid items-end gap-4 pb-6 min-[921px]:grid-cols-[minmax(0,1fr)_min(46%,440px)] min-[921px]:pb-10">
        <h2 id="our-guides-title" className="font-[Sigmar] text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.05] text-[var(--ink)]">
          Our <span className="text-[var(--accent-heading)]">guides</span>
        </h2>
        <p className="max-w-[440px] font-[Poppins] text-[1.0625rem] leading-[1.65] text-[var(--ink-body)]">
          Our local guides lead your game drives, help you spot wildlife, and share what they know about the places you visit.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 min-[700px]:grid-cols-3 min-[921px]:gap-6">
        {guidePhotos.map(({ src, alt, width, height }) => (
          <Image
            key={src}
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="(max-width: 699px) 92vw, (max-width: 1200px) 30vw, 400px"
            className="block h-auto w-full rounded-[24px]"
          />
        ))}
      </div>
    </section>
  );
}

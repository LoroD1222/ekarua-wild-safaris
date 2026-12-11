import Image from 'next/image';

export const homeHeroPoster = '/figma/ekarua-home-safari-vehicle.webp';

export default function HomeHeroArt({ mobilePoster }: { mobilePoster?: string }) {
  return (
    <div className="home-hero-art" aria-hidden="true" data-node-id="87:996">
      <picture>
        {mobilePoster && <source media="(max-width: 700px)" srcSet={mobilePoster} />}
        <Image
          src={homeHeroPoster}
          alt=""
          width={1448}
          height={1086}
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1200px) 111vw, 100vw"
          className="home-hero-poster"
          data-node-id="78:963"
        />
      </picture>
    </div>
  );
}

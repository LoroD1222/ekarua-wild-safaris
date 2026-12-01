import Image from 'next/image';

export const homeHeroPoster = '/figma/giraffes-and-zebras-grazing-in-lush-african-landsc20260922143611utc2-a9dc02fd7e.webp';

export default function HomeHeroArt({ mobilePoster }: { mobilePoster?: string }) {
  return (
    <div className="home-hero-art" aria-hidden="true" data-node-id="87:996">
      <picture>
        {mobilePoster && <source media="(max-width: 700px)" srcSet={mobilePoster} />}
        <Image
          src={homeHeroPoster}
          alt=""
          width={2400}
          height={1600}
          preload={!mobilePoster}
          loading={mobilePoster ? 'eager' : undefined}
          fetchPriority={mobilePoster ? 'high' : undefined}
          sizes="(max-width: 1920px) 100vw, 1920px"
          className="home-hero-poster"
          data-node-id="78:963"
        />
      </picture>
    </div>
  );
}

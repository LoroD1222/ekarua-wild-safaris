import Image, { getImageProps } from 'next/image';

export const homeHeroPoster = '/figma/ekarua-home-safari-vehicle.webp';

const compactHeroPoster = '/figma/giraffes-and-zebras-grazing-in-lush-african-landsc20260922143611utc2-a9dc02fd7e.webp';
const desktopPoster = getImageProps({ src: homeHeroPoster, alt: '', width: 1448, height: 1086, sizes: '111vw' }).props;

export default function HomeHeroArt({ mobilePoster }: { mobilePoster?: string }) {
  return (
    <div className="home-hero-art" aria-hidden="true" data-node-id="87:996">
      <picture>
        <source media="(min-width: 1200px)" srcSet={desktopPoster.srcSet} sizes={desktopPoster.sizes} />
        {mobilePoster && <source media="(max-width: 700px)" srcSet={mobilePoster} />}
        <Image
          src={compactHeroPoster}
          alt=""
          width={2400}
          height={1600}
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="home-hero-poster"
          data-node-id="78:963"
        />
      </picture>
    </div>
  );
}

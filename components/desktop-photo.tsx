import Image, { getImageProps, type ImageProps } from 'next/image';

export function DesktopPhoto({ desktopSrc, alt, ...props }: ImageProps & { desktopSrc?: ImageProps['src'] }) {
  if (!desktopSrc) return <Image {...props} alt={alt} />;

  const { props: { srcSet, sizes } } = getImageProps({ ...props, alt, src: desktopSrc });
  return (
    <picture className={props.fill ? 'absolute inset-0' : undefined}>
      <source media="(min-width: 1200px)" srcSet={srcSet} sizes={sizes} />
      <Image {...props} alt={alt} />
    </picture>
  );
}

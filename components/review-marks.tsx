import Image from 'next/image';

// https://www.safaribookings.com/p6833
export const safariBookingsRating = '4.8';

export function SafariBookingsMark() {
  return (
    <span className="safaribookings-mark">
      <Image src="/figma/image41-6e78008600.webp" alt="" width={480} height={70} unoptimized />
    </span>
  );
}

export function TripadvisorSource() {
  return (
    <span className="review-source">
      <span className="tripadvisor-mark">
        <Image src="/figma/tripadvisor-owl-51b4629236.svg" alt="" width={16} height={16} unoptimized />
      </span>
      via Tripadvisor
    </span>
  );
}

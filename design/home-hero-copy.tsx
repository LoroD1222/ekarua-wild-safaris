import Image from 'next/image';
import Link from 'next/link';

export default function HomeHeroCopy() {
  return (
    <div className="home-hero-copy" data-node-id="87:1209">
      <h1 data-node-id="78:965">
        <span className="home-hero-line"><span>Are you ready{' '}</span></span>
        <span className="home-hero-line"><span>for a <span className="home-hero-accent">Tanzanian{' '}</span></span></span>
        <span className="home-hero-line"><span>Adventure?</span></span>
      </h1>
      <p className="home-hero-lead" data-node-id="87:1012">
        Track the Great Migration across the Serengeti with guides who know every trail.
      </p>
      <Link href="/#contact" className="home-hero-primary" data-node-id="87:1201" data-name="Button/Plan your trip">
        <span className="home-hero-label" data-node-id="87:1202">Plan Your Trip</span>
        <span className="home-hero-arrow" data-node-id="87:1203">
          <Image src="/figma/frame-94bd66e3a9.svg" alt="" width={18} height={18} unoptimized />
        </span>
      </Link>
    </div>
  );
}

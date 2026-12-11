import { plannerPath } from '../app/site';
import Image from 'next/image';

export default function HomeHeroCopy() {
  return (
    <div className="home-hero-copy" data-node-id="87:1209">
      <h1 data-node-id="78:965">
        <span className="home-hero-line"><span>Are you ready{' '}</span></span>
        <span className="home-hero-line"><span>for a <span className="home-hero-accent">Tanzanian{' '}</span></span></span>
        <span className="home-hero-line"><span>Adventure?</span></span>
      </h1>
      <p className="home-hero-lead" data-node-id="87:1012">
        <span className="home-hero-lead-desktop">Track the Great Migration across the Serengeti with guides who know every trail.</span>
        <span className="home-hero-lead-compact">Explore Tanzania with our Arusha team, from Great Migration safaris in the Serengeti to Kilimanjaro climbs and Zanzibar beach stays.</span>
      </p>
      <a href={plannerPath} className="home-hero-primary" data-node-id="87:1201" data-name="Button/Plan your trip">
        <span className="home-hero-label" data-node-id="87:1202">Plan Your Trip</span>
        <span className="home-hero-arrow" data-node-id="87:1203">
          <Image src="/figma/frame-94bd66e3a9.svg" alt="" width={18} height={18} unoptimized />
        </span>
      </a>
    </div>
  );
}

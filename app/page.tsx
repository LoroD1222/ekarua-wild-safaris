import HomeArt, { homeHeroPoster } from '../design/home-hero-art';
import HomeOverlay from '../design/home-hero-overlay';
import HomeCopy from '../design/home-hero-copy';
import { Navigation } from '../components/navigation';
import HomeTrust from '../design/home-trust';
import Experiences from '../design/experiences';
import WhyTravel from '../design/why-travel';
import Destinations from '../design/destinations';
import Popular from '../design/popular';
import Testimonials from '../design/testimonials';
import { CommunityHome } from '../design/community';
import Contact from '../design/contact-cta';
import Faq from '../design/faq';
import { MobileHeroVideo } from '../components/mobile-hero-video';
import { HomeMotion } from '../components/home-motion';
import { pageMetadata } from './metadata';
import './home.css';
import './home-experiences.css';

export const metadata = pageMetadata('/', homeHeroPoster);

const bundledVideo = '/videos/ekarua-home-portrait.mp4';
const bundledPoster = '/videos/ekarua-home-portrait.webp';

export default function Home() {
  const heroVideo = process.env.HOME_HERO_VIDEO_SRC?.trim() ?? bundledVideo;
  const mobilePoster = heroVideo
    ? process.env.HOME_HERO_VIDEO_POSTER?.trim() || (heroVideo === bundledVideo ? bundledPoster : undefined)
    : undefined;

  return (
    <div className="stage relative home">
      <main id="main">
        <div className="home-hero page-hero">
          <div className="home-hero-media">
            <HomeArt mobilePoster={mobilePoster} />
            {heroVideo && <MobileHeroVideo src={heroVideo} poster={mobilePoster} />}
            <HomeOverlay />
          </div>
          <Navigation />
          <div className="home-copy"><HomeCopy /></div>
          <div className="home-trust"><HomeTrust /></div>
        </div>
        <Experiences />
        <div className="home-about-band"><WhyTravel /></div>
        <Destinations />
        <Popular />
        <CommunityHome />
        <div className="home-reviews-band"><Testimonials /></div>
        <Contact />
        <Faq />
        <HomeMotion />
      </main>
    </div>
  );
}

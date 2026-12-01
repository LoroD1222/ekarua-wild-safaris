import HomeArt, { homeHeroPoster } from '../design/home-hero-art';
import HomeOverlay from '../design/home-hero-overlay';
import HomeCopy from '../design/home-hero-copy';
import HomeNavigation from '../design/home-nav';
import HomeTrust from '../design/home-trust';
import Experiences from '../design/experiences';
import WhyTravel from '../design/why-travel';
import AboutArt from '../design/about-art';
import Destinations from '../design/destinations';
import Popular from '../design/popular';
import ReviewsArt from '../design/reviews-art';
import Testimonials from '../design/testimonials';
import Contact from '../design/contact-cta';
import Faq from '../design/faq';
import { InquiryDialog } from '../components/inquiry';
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
            {heroVideo && <MobileHeroVideo src={heroVideo} />}
            <HomeOverlay />
          </div>
          <HomeNavigation />
          <div className="home-copy"><HomeCopy /></div>
          <div className="home-trust"><HomeTrust /></div>
        </div>
        <Experiences />
        <div className="home-band"><AboutArt /></div>
        <div className="home-about-band"><WhyTravel /></div>
        <Destinations />
        <Popular />
        <div className="home-band"><ReviewsArt /></div>
        <div className="home-reviews-band"><Testimonials /></div>
        <Contact />
        <Faq />
        <HomeMotion />
      </main>
      <InquiryDialog />
    </div>
  );
}

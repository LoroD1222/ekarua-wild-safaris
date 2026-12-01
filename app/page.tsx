import HomeArt from '../design/home-hero-art';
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
import { StandardFooter } from '../design/standard-footer';
import { InquiryDialog } from '../components/inquiry';
import { pageMetadata } from './metadata';

export const metadata = pageMetadata('/', "/figma/giraffes-and-zebras-grazing-in-lush-african-landsc20260922143611utc2-a9dc02fd7e.webp");

export default function Home() {
  return (
    <div className="stage relative home">
      <main id="main">
        <div className="home-hero">
          <HomeArt />
          <div className="home-shade"><HomeOverlay /></div>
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
      </main>
      <StandardFooter />
      <InquiryDialog />
    </div>
  );
}

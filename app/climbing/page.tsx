import Hero from '../../design/climb-hero';
import Intro from '../../design/climb-intro';
import Routes from '../../design/climb-routes';
import Meru from '../../design/climb-meru';
import Prep from '../../design/climb-prep';
import Finder from '../../design/climb-finder';
import FinderArt from '../../design/climb-art';
import Seasons from '../../design/climb-seasons';
import Contact from '../../design/contact-cta';
import { StandardFooter } from '../../design/standard-footer';
import { pageMetadata } from '../metadata';

export const metadata = pageMetadata('/climbing', "/figma/card-destination-kilimanjaro-33a654e97b.webp");

export default function Climbing() {
  return (
    <div className="stage climbing">
      <main id="main">
        <Hero />
        <Intro />
        <Routes />
        <Meru />
        <Prep />
        <div className="climb-finder-band"><FinderArt /><Finder /></div>
        <Seasons />
        <Contact variant="climbing" />
      </main>
      <StandardFooter />
    </div>
  );
}

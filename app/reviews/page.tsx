import Content from '../../design/reviews';
import { pageMetadata } from '../metadata';

export const metadata = pageMetadata('/reviews', "/figma/hero-da866be338.webp");

export default function Page() {
  return <main id="main" className="stage reviews"><Content /></main>;
}

import Content from '../../design/about';
import { pageMetadata } from '../metadata';

export const metadata = pageMetadata('/about');

export default function Page() {
  return <main id="main" className="stage about"><Content /></main>;
}

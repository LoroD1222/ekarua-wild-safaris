import Content from '../../design/zanzibar';
import { pageMetadata } from '../metadata';

export const metadata = pageMetadata('/zanzibar');

export default function Page() {
  return <main id="main" className="stage zanzibar"><Content /></main>;
}

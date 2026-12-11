import { CommunityContent } from '../../design/community';
import { pageMetadata } from '../metadata';
import { communityPath } from '../site';

export const metadata = pageMetadata(communityPath);

export default function CommunityPage() {
  return <main id="main" className="stage"><CommunityContent /></main>;
}

import { PolicyPage } from '../../design/policy-page';
import { pageMetadata } from '../metadata';
import { email } from '../site';

export const metadata = pageMetadata('/privacy', '/figma/hero-028312e08d.webp');

export default function PrivacyPage() {
  return (
    <PolicyPage title="Privacy">
      <p>
        For privacy questions or requests concerning your personal information, contact Ekarua Wild Safaris at{' '}
        <a className="break-words text-[var(--accent-small)] underline underline-offset-4" href={`mailto:${email}`}>{email}</a>.
      </p>
    </PolicyPage>
  );
}

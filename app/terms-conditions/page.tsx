import terms from '../../content/terms-conditions.json';
import { PolicyPage } from '../../design/policy-page';
import { pageMetadata } from '../metadata';

export const metadata = pageMetadata('/terms-conditions', '/figma/hero-028312e08d.webp');

export default function TermsPage() {
  return (
    <PolicyPage title="Terms & Conditions">
      {terms.map((block, index) => (
        block.heading
          ? <h2 key={index} id={block.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')} className="mt-8 font-[Sigmar] text-xl leading-snug text-[var(--ink)]">{block.heading}</h2>
          : <p key={index}>{block.text}</p>
      ))}
    </PolicyPage>
  );
}

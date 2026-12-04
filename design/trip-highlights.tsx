import Image from 'next/image';
import { highlightIcons, type ItineraryHighlight } from '../content/itinerary-highlights';
import styles from './trip-highlights.module.css';

export default function SectionHighlights({ items }: { items: readonly ItineraryHighlight[] }) {
  if (!items.length) return null;
  return (
    <section id="trip-highlights" aria-labelledby="trip-highlights-heading" className={`relative w-full px-[100px] ${styles.section}`} data-node-id="143:340" data-name="Section/Highlights">
      <div className={styles.strip} data-node-id="143:341" data-name="Highlights strip">
        <div className={styles.title} data-node-id="143:342">
          <p className="mb-[-6px] font-['Kaushan_Script'] text-[1.875rem] leading-[1.2] text-[#fe8e01]" data-node-id="143:343">Trip</p>
          <h2 id="trip-highlights-heading" className="font-[Sigmar] text-[1.75rem] text-[#f9f3e8]" data-node-id="143:344">Highlights</h2>
        </div>
        <ul className={styles.list} role="list">
          {items.map(({ label, icon }, index) => (
            <li key={`${label}-${index}`} className={styles.item} data-name={`Highlight/${label}`}>
              <div className={styles.stamp} data-name={`Stamp/${label}`}>
                <span className={styles.icon}>
                  <Image src={`/figma/${(icon && highlightIcons[icon]?.file) || highlightIcons.place.file}.svg`} alt="" width={24} height={24} unoptimized />
                </span>
              </div>
              <p>{label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

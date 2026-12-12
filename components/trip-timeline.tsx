import Image from 'next/image';
import { migrationDays, type MigrationDay } from '../design/migration-days';
import { MealBadges } from './meal-badges';
import styles from './trip-timeline.module.css';

function Icon({ file }: { file: string }) {
  return <Image src={`/figma/${file}.svg`} alt="" width={18} height={18} unoptimized className={styles.icon} />;
}

function DayContent({ day, showDeparture }: { day: MigrationDay; showDeparture: boolean }) {
  const { stay } = day;
  const accommodationNote = day.accommodationNote?.trim();
  const departure = showDeparture && !stay && !accommodationNote;
  const stayDetails = stay?.description?.trim() || (stay ? 'This is your planned overnight stop. Your planner will confirm the accommodation details in your trip proposal.' : undefined);
  return <div className={`day-content ${styles.content}`}>
    {day.photo && <div className={styles.cover}>
      <Image fill src={day.photo.src} alt={day.photo.alt} sizes="(max-width: 920px) 84vw, 650px" style={{ objectPosition: day.photo.position }} />
    </div>}
    <div className={styles.copy}>{day.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
    {day.note && <p className={styles.note}><Icon file="frame6-cf15985cc0" /><span><strong>Good to know:</strong> {day.note}</span></p>}
    {(stay || departure || accommodationNote || day.meals.length > 0) && <div className={styles.overnight} data-name="Stay and meals">
      {stay?.photo && <figure className={styles.stayPhoto}>
        <Image fill src={stay.photo.src} alt={stay.photo.alt} sizes="(max-width: 520px) 80vw, 240px" style={{ objectPosition: stay.photo.position }} />
        {stay.caption && <figcaption>{stay.caption}</figcaption>}
      </figure>}
      <div className={styles.stayInfo}>
        {(stay || accommodationNote || departure) && <>
          <p className={styles.kicker}><Icon file={departure ? 'frame4-af4368018c' : 'frame7-917bf92c36'} />{stay ? `Night ${day.number} · Accommodation` : departure ? 'Departure' : 'Accommodation'}</p>
          {stay && <>
            <p className={styles.lodge}>{stay.lodge}</p>
            {stay.area && <p>{stay.area}</p>}
          </>}
          {departure && <p className={styles.lodge}>Return to Arusha</p>}
          <div className={styles.stayDetails} data-name="Accommodation details">
            {stayDetails && <p>{stayDetails}</p>}
            {accommodationNote && <p>{accommodationNote}</p>}
            {departure && <p>The itinerary ends with the transfer to Arusha for your onward flight after the crater drive.</p>}
          </div>
        </>}
        {!!day.meals.length && <p className={styles.meals}><Icon file="frame8-f41b65213d" /><span>{day.meals.map(meal => meal[0].toUpperCase() + meal.slice(1)).join(', ')}</span></p>}
      </div>
    </div>}
  </div>;
}

export function TripTimeline({ days = migrationDays, migration = true }: { days?: MigrationDay[]; migration?: boolean }) {
  return <div id="trip-timeline" className={styles.timeline} data-name="Days (timeline)" data-node-id="144:239">
    {days.map(day => <div key={day.number} className={styles.row}>
      <div className={styles.rail} aria-hidden="true"><span className={styles.number}><small>Day</small>{day.number}</span></div>
      <details id={`trip-day-${day.number}`} className={`trip-day ${styles.card}`} open={day.number === 1 || (migration && day.number === 4)}>
        <summary className={styles.summary}>
          <div className={styles.heading}>
            {day.label && day.label !== `Day ${day.number}`
              ? <span className={styles.dayLabel}>{day.label}</span>
              : <span className="sr-only">Day {day.number}. </span>}
            <span className={styles.title}>{day.title}</span>
            {day.place && <span className={styles.place}><Icon file="frame4-af4368018c" />{day.place}</span>}
          </div>
          {(migration || day.meals.length > 0) && <MealBadges included={day.meals} firstNode={day.mealNode} />}
          <span className={styles.chevron} aria-hidden="true" />
        </summary>
        <DayContent day={day} showDeparture={migration && day === days.at(-1)} />
      </details>
    </div>)}
  </div>;
}

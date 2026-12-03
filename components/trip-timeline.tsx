import Image from 'next/image';
import { migrationDays, type MigrationDay } from '../design/migration-days';
import { MealBadges } from './meal-badges';
import styles from './trip-timeline.module.css';

function Icon({ file }: { file: string }) {
  return <Image src={`/figma/${file}.svg`} alt="" width={18} height={18} unoptimized className={styles.icon} />;
}

function DayContent({ day, showDeparture }: { day: MigrationDay; showDeparture: boolean }) {
  const { stay } = day;
  return <div className={`day-content ${styles.content}`}>
    {day.photo && <div className={styles.cover}>
      <Image fill src={day.photo.src} alt={day.photo.alt} sizes="(max-width: 920px) 84vw, 650px" style={{ objectPosition: day.photo.position }} />
    </div>}
    <div className={styles.copy}>{day.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
    {day.note && <p className={styles.note}><Icon file="frame6-cf15985cc0" /><span><strong>Good to know:</strong> {day.note}</span></p>}
    {(stay || showDeparture || day.meals.length > 0) && <div className={styles.overnight}>
      {stay?.photo && <figure className={styles.stayPhoto}>
        <Image fill src={stay.photo.src} alt={stay.photo.alt} sizes="(max-width: 520px) 80vw, 240px" style={{ objectPosition: stay.photo.position }} />
        {stay.caption && <figcaption>{stay.caption}</figcaption>}
      </figure>}
      <div className={styles.stayInfo}>
        {(stay || showDeparture) && <>
          <p className={styles.kicker}><Icon file={stay ? 'frame7-917bf92c36' : 'frame4-af4368018c'} />{stay ? `Night ${day.number} · Accommodation` : 'Departure'}</p>
          <p className={styles.lodge}>{stay?.lodge ?? 'Return to Arusha'}</p>
          {stay?.area && <p>{stay.area}</p>}
          {showDeparture && !stay && <p>Onward flight after the crater drive</p>}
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
            <span className="sr-only">{day.label || `Day ${day.number}`}. </span>
            <span className={styles.title}>{day.title}</span>
            {day.place && <span className={styles.place}><Icon file="frame4-af4368018c" />{day.place}</span>}
          </div>
          {(migration || day.meals.length > 0) && <MealBadges included={day.meals} firstNode={day.mealNode} />}
          <span className={styles.chevron} aria-hidden="true" />
        </summary>
        <DayContent day={day} showDeparture={migration} />
      </details>
    </div>)}
  </div>;
}

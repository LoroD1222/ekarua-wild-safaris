import { Navigation } from '../../components/navigation';
import { TripPlanner } from '../../components/trip-planner';
import { pageMetadata } from '../metadata';
import { plannerPath } from '../site';
import styles from './planner.module.css';

export const metadata = pageMetadata(plannerPath);

export default function PlanYourTripPage() {
  return (
    <>
      <div className={styles.header}>
        <div className={`stage ${styles.page}`}>
          <Navigation />
        </div>
      </div>
      <main id="main" className={`stage ${styles.page}`}>
        <TripPlanner />
        <noscript><p className={styles.help}>Enable JavaScript to use the trip planner, or email <a href="mailto:info@ekaruawildsafaris.com">our travel team</a>.</p></noscript>
      </main>
    </>
  );
}

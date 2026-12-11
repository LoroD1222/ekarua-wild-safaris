import { Navigation } from '../../components/navigation';
import { TripPlanner } from '../../components/trip-planner';
import { homeHeroPoster } from '../../design/home-hero-art';
import { pageMetadata } from '../metadata';
import { plannerPath } from '../site';
import styles from './planner.module.css';

export const metadata = pageMetadata(plannerPath, homeHeroPoster);

export default function PlanYourTripPage() {
  return (
    <div className={`stage ${styles.page}`}>
      <div className="bg-[var(--espresso)]">
        <Navigation />
      </div>
      <main id="main">
        <TripPlanner />
        <noscript><p className={styles.help}>Enable JavaScript to use the trip planner, or email <a href="mailto:info@ekaruawildsafaris.com">our travel team</a>.</p></noscript>
      </main>
    </div>
  );
}

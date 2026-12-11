import { Navigation } from '../../components/navigation';
import { TripPlanner } from '../../components/trip-planner';
import { homeHeroPoster } from '../../design/home-hero-art';
import { pageMetadata } from '../metadata';
import { plannerPath } from '../site';
import styles from './planner.module.css';

export const metadata = pageMetadata(plannerPath, homeHeroPoster);

export default function PlanYourTripPage() {
  return (
    <>
      <div className={styles.header}>
        <svg className={styles.logoFilter} width="0" height="0" aria-hidden="true" focusable="false">
          <filter id="planner-logo-on-cream" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="1 0 -.835 0 0  0 1 -.886 0 0  0 0 .075 0 0  0 0 0 1 0" />
          </filter>
        </svg>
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

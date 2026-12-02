import Link from 'next/link';
import { plannerPath } from '../app/site';
import { HeadingScriptTitle } from '../components/section-heading';
import styles from './climb-booking.module.css';

const steps = [
  {
    title: 'Share your travel plans',
    copy: 'Tell us your dates, group size and hiking experience. Our team will help you choose a Kilimanjaro or Mount Meru route that suits you.',
    detail: 'Free travel consultation',
    icon: 'M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l2-5.5A8.5 8.5 0 1 1 21 11.5Z',
  },
  {
    title: 'Personalize your climb',
    copy: 'Review a tailor-made route and a clear quote. Work with your planner to adjust the pace, acclimatization days and any safari you’d like to add.',
    detail: 'Personalized quotation',
    icon: 'm3 5 6-2 6 3 6-2v15l-6 2-6-3-6 2V5Zm6-2v15m6-12v15',
  },
  {
    title: 'Travel with confidence',
    copy: 'Once your climb is booked, we’ll share your packing list and arrival details. Meet your guide in Tanzania and go over the route before you set out.',
    detail: 'Pre-climb briefing',
    icon: 'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-3-10 2 2 4-4',
  },
] as const;

export default function ClimbBooking() {
  return (
    <section id="booking-process" className={styles.section} aria-label="How to book your climb">
      <HeadingScriptTitle className={styles.heading} script="From first hello to the trail" title="How to book your climb" highlight="your climb" />
      <ol className={styles.steps} role="list">
        {steps.map((step, index) => (
          <li key={step.title} className={styles.step}>
            <span className={styles.marker} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <div className={styles.card}>
              <h3>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={step.icon} />
                </svg>
                {step.title}
              </h3>
              <p>{step.copy}</p>
              <span className={styles.detail}>{step.detail}</span>
            </div>
          </li>
        ))}
      </ol>
      <Link className={styles.cta} href={plannerPath}>Plan your climb <span aria-hidden="true">↗</span></Link>
    </section>
  );
}

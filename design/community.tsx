import Image from 'next/image';
import Link from 'next/link';
import { communityPath } from '../app/site';
import { Navigation } from '../components/navigation';
import { HeadingScriptTitle } from '../components/section-heading';
import communityGathering from '../public/community/community-gathering.webp';
import schoolyardGathering from '../public/community/schoolyard-gathering.webp';
import coveredSpace from '../public/community/covered-gathering-space.webp';
import outdoors from '../public/community/school-community-outdoors.webp';
import schoolyardVisit from '../public/community/schoolyard-visit.webp';
import shadedInterior from '../public/community/shaded-space-interior.webp';
import schoolVisitGathering from '../public/community/school-visit-gathering.webp';
import styles from './community.module.css';

const focusAreas = [
  {
    title: 'Medicines for Children and Older People',
    description: 'Distance and cost can keep families from getting care in time. Working with local clinics, we help fund essential medicines when they are needed, so children and older people can receive treatment on time.',
  },
  {
    title: 'Classrooms and Shade for Rural Schools',
    description: 'Many children learn outdoors or in hot, crowded classrooms. We help build classrooms and shaded spaces where children can sit, read, and learn comfortably.',
  },
  {
    title: 'Food and Kitchen Supplies',
    description: 'Hungry children struggle to concentrate. We support school meals and provide cooking pots, plates, cups, and other utensils so schools can prepare food safely and consistently.',
  },
] as const;

const gallery = [
  { image: schoolyardVisit, alt: 'Children and visitors outside a classroom building', caption: 'Visiting a rural school' },
  { image: coveredSpace, alt: 'People sitting on benches beneath a timber roof', caption: 'A gathering in a shaded space' },
  { image: shadedInterior, alt: 'A wide view of the benches and open sides of a covered gathering space', caption: 'Inside the covered gathering space' },
  { image: schoolVisitGathering, alt: 'A visitor in the foreground with students and visitors gathered behind him', caption: 'Together in the schoolyard' },
  { image: outdoors, alt: 'Children and adults standing together in an open schoolyard', caption: 'Outside with the school community' },
] as const;

function CommunityLink({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className={styles.button}>
      {children}
      <span className={styles.arrow} aria-hidden="true">
        <Image src="/figma/frame-94bd66e3a9.svg" alt="" width={18} height={18} unoptimized />
      </span>
    </Link>
  );
}

export function CommunityHome() {
  return (
    <section className={styles.home} id="community" aria-label="Return to the community">
      <div className={styles.homeCard}>
        <div className={styles.homePhotos}>
          <div className={styles.homePhoto}>
            <Image src={schoolyardGathering} alt="Students and visitors gathered outside a school building" fill sizes="(max-width: 800px) 92vw, 620px" placeholder="blur" />
          </div>
          <div className={styles.homePhotoSmall}>
            <Image src={coveredSpace} alt="Benches beneath a timber roof at a community gathering" fill sizes="300px" placeholder="blur" />
          </div>
          <div className={styles.homePhotoSmall}>
            <Image src={schoolVisitGathering} alt="A visitor and the school community gathered outside" fill sizes="300px" placeholder="blur" />
          </div>
        </div>
        <div className={styles.homeCopy}>
          <HeadingScriptTitle className={styles.sectionHeading} script="Giving back" title={'Return to the\ncommunity'} highlight="community" />
          <p className={styles.body}>Through our community programme in Tanzania, we help build classrooms and shaded learning spaces and provide essential medicines and supplies for school meals.</p>
          <CommunityLink href={communityPath}>Explore our community work</CommunityLink>
        </div>
      </div>
    </section>
  );
}

export function CommunityContent() {
  return (
    <>
      <div className={`page-hero ${styles.hero}`}>
        <Navigation />
        <div className={styles.heroLayout}>
          <div className={styles.heroCopy}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Community</span>
            </nav>
            <div>
              <p className={styles.script}>Beyond the safari</p>
              <h1 className={styles.heroTitle}>Return to the <span>community</span></h1>
            </div>
            <p className={styles.heroLead}>We work with local clinics and rural schools in Tanzania to help families get care and children learn comfortably.</p>
            <CommunityLink href="#community-work">See how we help</CommunityLink>
          </div>
          <div className={styles.heroPhoto}>
            <Image src={communityGathering} alt="Children and adults gathered together in a schoolyard in Tanzania" fill sizes="(max-width: 800px) 92vw, 840px" placeholder="blur" preload />
          </div>
        </div>
      </div>

      <section className={styles.work} id="community-work" aria-label="Our community work">
        <div className={styles.workIntro}>
          <HeadingScriptTitle className={styles.sectionHeading} script="Our community programme" title={'Caring for Health,\nLearning, and Daily Needs'} highlight="Learning, and Daily Needs" />
          <p className={styles.body}>Many rural families in Tanzania live far from clinics, schools, and markets. Through our community programme, we focus on three areas where help makes a real difference.</p>
        </div>
        <div className={styles.focusGrid}>
          {focusAreas.map(({ title, description }) => (
            <article key={title} className={styles.focusCard}>
              <h3>{title}</h3>
              <p className={styles.body}>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.gallery} aria-labelledby="community-gallery-heading">
        <h2 id="community-gallery-heading">From the community</h2>
        <div className={styles.galleryGrid}>
          {gallery.map(({ image, alt, caption }) => (
            <figure key={image.src}>
              <div className={styles.galleryPhoto}>
                <Image src={image} alt={alt} fill sizes="(max-width: 760px) 92vw, (max-width: 1199px) 45vw, 620px" placeholder="blur" />
              </div>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="community-closing-heading">
        <div className={styles.closingCard}>
          <h2 id="community-closing-heading">Travel that keeps <span>giving back</span></h2>
          <CommunityLink href="/#contact">Talk to our team</CommunityLink>
        </div>
      </section>
    </>
  );
}

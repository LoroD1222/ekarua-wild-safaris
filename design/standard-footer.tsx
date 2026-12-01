import Footer from './footer';
import FooterArt from './footer-art';

export function StandardFooter() {
  return (
    <div className="site-footer">
      <FooterArt />
      <footer className="w-full bg-[var(--ink)]">
        <div className="stage"><Footer /></div>
      </footer>
    </div>
  );
}

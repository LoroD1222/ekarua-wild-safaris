import Image from 'next/image';

const stories = [
  {
    node: '176:222', photo: 'beaches', alt: 'Aerial view of a beach and turquoise coastal water on Zanzibar', script: 'Sea & sand', title: 'The beaches',
    facts: [
      ['sand', 'White sand beaches', 'Clear blue water for snorkelling and diving.'],
      ['stays', 'Ocean-view stays', 'From simple lodges to beach resorts.'],
    ],
  },
  {
    node: '176:251', photo: 'stone-town', alt: 'The Stone Town waterfront seen from the sea', script: 'History & culture', title: 'Stone Town',
    facts: [
      ['stone-town', 'Stone Town', 'Historic buildings and narrow lanes.'],
      ['markets', 'Local markets', 'Busy, colourful and full of life.'],
    ],
  },
  {
    node: '176:279', photo: 'spice-and-flavour', alt: 'Palm trees lining a sandy path on Zanzibar', script: 'Taste the island', title: 'Spice & flavour',
    facts: [
      ['spices', 'Spice farms', 'See where the famous spices grow.'],
      ['food', 'Island food', 'Fresh seafood and local cuisine.'],
    ],
  },
] as const;

export function IslandStories() {
  return (
    <ol className="island-stories" data-name="Island stories" data-node-id="176:221">
      {stories.map(({node, photo, alt, script, title, facts}, index) => (
        <li key={photo} data-node-id={node} className="island-story">
          <Image className="island-story-photo" src={'/figma/island-story-' + photo + '.webp'} fill
            sizes="(max-width: 739px) max(92vw, 650px), (max-width: 1199px) 750px, 850px" alt={alt} />
          <span className="island-story-number" aria-hidden="true">0{index + 1}</span>
          <div className="island-story-copy">
            <p className="island-story-script">{script}</p>
            <h3>{title}</h3>
            <dl className="island-story-facts">
              {facts.map(([icon, label, description]) => (
                <div key={label}>
                  <dt>
                    <span className="island-story-stamp" aria-hidden="true">
                      <Image src={'/figma/island-stamp-' + icon + '.svg'} width={18} height={18} alt="" unoptimized />
                    </span>
                    {label}
                  </dt>
                  <dd>{description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </li>
      ))}
    </ol>
  );
}

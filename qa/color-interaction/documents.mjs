import fs from 'node:fs/promises';
const root='reports/color-interaction-audit';
const read=async f=>JSON.parse(await fs.readFile(f,'utf8'));
const results=await read(root+'/audit-summary.json');
const [outcomes,popupTests]=await Promise.all(['playwright','map-final'].map(name=>read(root+'/evidence/runs/'+name+'.json').catch(()=>null)));
const external=await read(root+'/evidence/external.json');
const format=n=>Number(n).toLocaleString('en-US');
const write=(name,content)=>fs.writeFile(root+'/'+name+'.md',content.trim().replace(/\n{3,}/g,'\n\n')+'\n');
const links=[
  ['Figma color reference','figma-color-reference'],['Text color audit','text-color-audit'],['Contrast audit','contrast-audit'],
  ['Interactive elements inventory','interactive-elements-inventory'],['Interaction test report','interaction-test-report'],
  ['Responsive interaction report','responsive-interaction-report'],['Final visual comparison','final-visual-comparison'],
];
const pages={home:'Homepage',safaris:'Safari catalog',itinerary:'Mara River Crossing',reviews:'Reviews',about:'About',climbing:'Climbing guide',zanzibar:'Zanzibar'};
const widths=[320,375,430,768,1024,1366,1440,1920], heights=[568,812,932,1024,1366,768,900,1080];
const statRows=Object.keys(pages).map(key=>{
  const p=results.pages[key];
  return '| '+pages[key]+' | '+format(p.total)+' | '+format(p.measured)+' | '+p.low+' | '+p.unmeasured+' |';
});
const lowRows=results.finalLow.map(x=>'| '+pages[x.page]+' | '+x.width+' | '+x.state+' | '+x.text.replaceAll('|','\\|')+' | '+x.ratio.toFixed(2)+':1 | '+(x.size>=24||(x.weight>=700&&x.size>=18.666)?'3:1':'4.5:1')+' |');
const notices=results.viewports.flatMap(v=>v.issues.length?[pages[v.page]+' at '+v.width+' px reported '+v.issues.length+' request or console entries. '+(v.issues.every(x=>x.includes('tile.openstreetmap.org')||x.includes('Failed to load resource'))?'The entries concerned OpenStreetMap tiles.':'See the audit summary for URLs and errors.')]:[]);
function testCases(suite,file=suite.file,parent=[]) {
  const parts=[...parent,suite.title].filter(Boolean);
  const specs=(suite.specs||[]).flatMap(spec=>spec.tests.map(test=>({file,title:[...parts,spec.title].join(' › '),status:test.status})));
  return [...specs,...(suite.suites||[]).flatMap(child=>testCases(child,child.file||file,parts))];
}
const mainTests=outcomes?.suites.flatMap(group=>testCases(group))||[];
const targetedTests=popupTests?.suites.flatMap(group=>testCases(group))||[];
const allTests=new Map([...mainTests,...targetedTests].map(test=>[test.file+' / '+test.title,test]));
const statistics=Object.fromEntries(['expected','unexpected','skipped','flaky'].map(status=>[status,[...allTests.values()].filter(x=>x.status===status).length]));
const suite=outcomes?format(statistics.expected)+' passed, '+statistics.unexpected+' failed, '+statistics.skipped+' skipped, '+statistics.flaky+' flaky':'Final run in progress';
const accepted=await read(root+'/evidence/runs/checks.json').catch(()=>({}));
const check=name=>accepted[name]===0?'Passed':accepted[name]===undefined?'Pending result':'Failed';
if(outcomes)await fs.writeFile(root+'/verification.json',JSON.stringify({
  checks:accepted, statistics, tests:[...allTests.values()], targetedRetests:targetedTests
},null,2)+'\n');
const actionsByPage=Object.keys(pages).map(key=>'| '+pages[key]+' | '+results.pages[key].links.map(x=>x.passed+' / '+x.total).join(' | ')+' |');
await write('figma-color-reference',`
# Figma color reference

The original Figma canvas contains 1,220 text layers across the seven page frames and 33 in the navigation frame. The export records the page, layer ID, copy, paint per text run, layer opacity and nearest background fills. The gradient export preserves color, alpha and position from the Figma Plugin API. [Live Figma](https://www.figma.com/design/67iMJWvPw5QXHjZuaXIU1p/ekarua-wild-safaris?node-id=0-1) · [Text layer export](../../qa/color-interaction/figma-layers.ndjson) · [Gradient and state export](../../qa/color-interaction/figma-states.json)

| Surface or role | Figma paint | RGB or opacity |
| --- | --- | --- |
| Main headings and copy on a light surface | \`#2a1d13\` | 42, 29, 19 at 100% and variants including 45%, 50%, 55%, 60% and 80% |
| Cream headings on a dark surface | \`#f9f3e8\` | 249, 243, 232 |
| White copy and prices over photos | \`#ffffff\` | 255, 255, 255, with examples at 75%, 85%, 88% and 100% |
| Brand accent in headings, labels and CTA backgrounds | \`#fe8e01\` | 254, 142, 1 |
| Burnt orange labels | \`#c96d00\` | 201, 109, 0 |
| Muted labels | \`#7a6d5c\` | 122, 109, 92 |
| Dark navigation and footer | \`#1a120b\` | 26, 18, 11 |
| Sand chips and panels | \`#efe3cf\` | 239, 227, 207 |
| Green status text | \`#1e7b3e\` | 30, 123, 62 |
| Secondary orange accents | \`#e2782f\` | 226, 120, 47 |

The extracted navigation includes dark text on a white active pill and light text over the hero. The sampled frames contain 15 gradient-bearing layers, zero component sets and zero prototype reactions. The live brand logo renders as artwork. Compare it visually in the header and footer, since its lettering is outside the browser text measurement.

The inquiry dialog, expanded map, pagination and form feedback are browser features added to the original page layouts. Their styles follow the extracted surfaces and accents. Runtime states without Figma layers are identified in the observation table.
`);

await write('text-color-audit',`
# Text color audit

The browser inspected **${format(results.default.total)} default-state text observations** across 56 page and viewport combinations. The default and interactive captures offered a measurable pixel sample for ${format(results.distinctMeasured||0)} distinct page, section, source node and copy combinations. Expanded disclosures contributed ${format(results.expanded.total)} observations and menu, dialog and carousel states contributed ${format(results.states.total)}. These counts include the same text at multiple widths and the same section in multiple states.

The pre-change site had **${format(results.baselineMismatchKeys)} distinct mapped text entries** whose foreground or opacity differed from Figma at least once. Distinct entries use the page, section, source node and rendered text. Across the final observations, ${format(results.exactMatches)} of ${format(results.matchedObservations)} mapped readings match the source paint and opacity. Remaining differences include the ink labels on orange CTA buttons, accessible accent shades, stronger review metadata and differences in generated content.

| Page | Default text observations | Measured contrast | Below AA | No pixel sample |
| --- | ---: | ---: | ---: | ---: |
${statRows.join('\n')}

The detailed table records every collected observation, including computed foreground, opacity, the sampled background, contrast, source mapping and change where a matching baseline reading exists. A layer ID and matching word run take precedence over unambiguous copy matches. Runtime labels and ambiguous copies have an empty Figma paint field. [Text color observations](text-color-observations.tsv) · [Audit summary](audit-summary.json)

The browser uses the existing cream, ink, white, burnt orange and espresso palette. Large light-surface accents use burnt orange. Small light-surface accents keep the previous accessible dark orange. Secondary copy uses translucent ink and the original 80% ink where the Figma body copy specifies it. White prices and captions keep their light foreground over shaded photos. The mobile nav uses the same light panel and ink as the submenu, with light-on-dark navigation over the hero at desktop sizes. [Shared colors and states](../../app/globals.css) · [Scoped color corrections](../../app/contrast.css)
`);

await write('contrast-audit',`
# Contrast audit

**${format(results.correctedBaselineKeys)} of ${format(results.baselineLowKeys)} distinct low-contrast default-state entries from the baseline met the threshold in the final samples.** The final scanner recorded ${results.default.low} readings below threshold in the default views, ${results.expanded.low} in expanded disclosures and ${results.states.low} in captured interaction states. The ${results.default.unmeasured+results.expanded.unmeasured+results.states.unmeasured} individual readings without an eligible glyph pixel are recorded separately. Repositioning carousel cards produced additional readings for text clipped at the default scroll position. [Text color observations](text-color-observations.tsv)

| Scenario | Before or source | Applied result |
| --- | --- | --- |
| Orange accents on cream | Figma orange on cream is about 2.09:1 | Burnt orange gives about 3.35:1 on cream for large text. Small accent text uses the existing dark orange at about 5.74:1. |
| Orange primary buttons | Figma white on orange is about 2.31:1 | Ink on orange is about 7.08:1. The button fill and icon treatment stay in the existing palette. |
| Mara River Crossing map popup | Leaflet link color on the orange day pill was 2.14:1 in both map views | A scoped rule gives the orange pill the shared ink foreground. The test asserts the actual foreground and minimum ratio. |
| Climbing route prices | A dark text override rendered on shaded photography | Restored the Figma white paint on the two affected route prices. |
| Migration experience photo | At 1440 px its subtitle reached 2.84:1 | Restored its missing shade treatment beneath the copy. |
| Zanzibar Safari + Beach at tablet widths | The photo badge overlapped the orange script, with 1.48:1 in that area | Space for badges above the headline keeps their backdrop outside the text. |

The browser samples pixels at two-pixel intervals under glyphs from two screenshots at the same scroll position. It composites the true foreground and inherited opacity over the background and records the lowest eligible sample. WCAG 2.2 AA thresholds are 4.5:1 for normal text and 3:1 for large text. Form boundaries use the Figma muted tone on white at greater than 3:1. A two-tone keyboard focus ring provides an outline across light and dark surfaces. Axe and the interaction tests supplement measurements of focus and controls. Icons, logo lettering inside images, browser-native validation bubbles and map imagery receive visual review rather than glyph-level measurements. [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [WCAG non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

${lowRows.length?'| Page | Width | State | Text | Ratio | Threshold |\n| --- | ---: | --- | --- | ---: | ---: |\n'+lowRows.join('\n'):'All sampled glyph readings in the completed default, expanded and captured interactive views met their thresholds.'}
`);

await write('interactive-elements-inventory',`
# Interactive elements inventory

The browser exercised ${format(results.linkIdentified)} activations across ${format(results.linkInstances||0)} inventoried link instances. Each number is an actual activation in a particular input method and layout. Duplicate header and footer links are counted at their own locations and the catalog checks pagination to include every published itinerary. Desktop mouse, mobile touch and desktop keyboard totals appear below. [Link-by-link results](link-activations.tsv)

| Page | Desktop mouse | Mobile touch | Desktop keyboard |
| --- | ---: | ---: | ---: |
${actionsByPage.join('\n')}

The control inventory also records ${results.controlCounts.summary||0} disclosure checks, ${results.controlCounts.button||0} button checks and ${results.controlCounts['photo button']||0} dedicated photo-trigger checks. A photo trigger can also appear in the button checks. The tests assert a visible modal, disclosure state, filter result, route change or equivalent response. A boundary-state button receives a disabled-state observation. [Control test cases](../../tests/audit.spec.ts) · [Control-by-control results](control-observations.tsv)

Additional state tests exercise gallery navigation, swipe, map selection, zoom, pan, modal focus, inquiry validation, submission and retry. They record ${results.popupLinkActivations||0} actual day-link activations in popup state across the inline and expanded map. [Popup link results](map-popup-activations.tsv) The two social profiles and live review links are genuine handoffs. The inactive YouTube icon was removed after the operator’s website and a channel search yielded no verified destination. [Operator contact page](https://ekaruawildsafaris.com/contact/) · [Interaction test report](interaction-test-report.md)
`);

await write('interaction-test-report',`
# Interaction test report

The full Playwright run and targeted retests recorded **${suite}** across unique test cases. ${format(results.linkPassed)} of ${format(results.linkIdentified)} inventoried links passed their browser activation checks. An internal link passes when it opens the intended route or fragment and shows the landing heading, target or inquiry dialog. For external links, the browser records activation of the intended destination, followed by a read-only HTTP check. Email and telephone controls were checked through browser handoff to their registered URI schemes. [Link results](link-activations.tsv)

| External destination | HTTP check |
| --- | --- |
${external.map(({url,status})=>'| ['+new URL(url).hostname.replace(/^www\./,'')+']('+url+') | '+(status===200?'200':status===403?'403 from provider to the automated request':status||'Request interrupted')+' |').join('\n')}

The inquiry tests cover empty, focused, invalid and filled mail form states, disabled submit while sending, failure feedback, retry, success feedback and context-prefilled inquiry. The local API returned its missing-configuration response with Resend disabled. The success and temporary failure responses were controlled. Live delivery requires a configured Resend sender and an authorized test. The tests stopped email, calls and WhatsApp at the browser or local service handoff. [Inquiry endpoint](../../app/api/inquiry/route.ts)

Targeted retests covered every day link after replacing animated popup repositioning with a single move. The climbing CTA reused the existing orange arrow asset after the original export clipped it. Behavioral regression coverage includes all catalog categories and pagination, filter combinations and empty results, the right day in both itinerary map views, photo navigation by keyboard and touch, all disclosures and dialogs, focus restoration, and the 43 legacy itinerary redirects. [Playwright tests](../../tests/color-interactions.spec.ts) · [Map tests](../../tests/route-map.spec.ts) · [Migration tests](../../tests/itinerary-migration.spec.ts)

${notices.length?notices.join('\n\n'):'The final default capture recorded zero console and failed-request entries.'} [Recorded browser diagnostics](audit-summary.json)
`);

await write('responsive-interaction-report',`
# Responsive interaction report

| Viewport | Pages captured | Horizontal document overflow | Browser regression scope |
| --- | ---: | ---: | --- |
${widths.map((w,i)=>{const v=results.viewports.filter(x=>x.width===w);return '| '+w+' × '+heights[i]+' | '+v.length+' | '+v.filter(x=>x.overflow).length+' | '+(w<=1024?'Touch menu, filters, disclosure and form':'Keyboard menu, filters, disclosure and form')+' |';}).join('\n')}

The matrix verifies the presence and focus styling of the menu on all seven pages. It opens the Safari submenu, checks the link target size and Escape closure, activates a catalog filter, opens and closes an itinerary day, and submits the empty inquiry form. The fuller link and control journeys run at 375 and 1440 px. The Chromium touch tests use touch events, including a physical-style swipe gesture in the gallery. Device coverage is browser emulation at the requested dimensions. [Breakpoint regression tests](../../tests/color-interactions.spec.ts) · [Measured viewport diagnostics](audit-summary.json)

The itinerary’s compact sticky bar, expandable days, map toolbar, image captions and modal are covered by the dedicated responsive and map tests. Carousel and gallery controls keep reachable positions at the measured widths. [Itinerary responsive tests](../../tests/itinerary-responsive.spec.ts) · [Route-map tests](../../tests/route-map.spec.ts)
`);

await write('final-visual-comparison',`
# Final visual comparison

The **${results.captures} full-page captures** cover each Figma page at 320, 375, 430, 768, 1024, 1366, 1440 and 1920 px. Section contact sheets juxtapose the original Figma desktop frames and all eight browser views. The image links above each sheet open the complete browser captures for detailed inspection. [Visual comparison gallery](comparison/index.html)

| Page | Sections reviewed |
| --- | --- |
| Homepage | Hero, header, review signals, experiences, guides, destinations, featured trips, reviews, inquiry and footer |
| Safari catalog | Header, photo cards, filters, selected category, empty results and pagination |
| Mara River Crossing | Hero, compact sticky navigation, trip overview, gallery, route map, all seven days, inclusions, review cards, suggested trips and FAQ |
| Reviews | Heading, platform ratings, filters, guest cards and lightbox |
| About | Hero, guide biography, licence labels, experience badges and journey cards |
| Climbing guide | Climb cards, white route prices, Mount Meru, preparation, route finder and seasons |
| Zanzibar | Island Stories photos and facts, packages, photo chips, Safari + Beach, seasons and accommodation |

${results.stateCaptures} targeted captures include open and closed navigation, keyboard focus, hovered and pressed CTA, filters, gallery frames, map selection and expanded map, all itinerary days, native form validation, sending, temporary failure and controlled success. Eight additional viewport suites capture keyboard focus, an open menu, an open day and invalid form. [State inventory](audit-summary.json) · [Interactive state evidence](evidence/states) · [Responsive state captures](evidence/actions/states)

Desktop typography and section layout follow the source references. The audited browser has approved content updates and responsive layouts, including a live map in place of an illustrated map. Small-font accessibility adjustments and the darker photo shade produce visible color differences where the original combination failed. The desktop Figma frame serves as the palette and composition reference for the reflowed smaller widths.
`);

await write('final-acceptance-report',`
# Ekarua Wild Safaris color and interaction acceptance

**Scope**

Seven original Figma pages reviewed at eight viewport sizes. The catalog suite covers all 43 published itinerary routes and legacy redirects.

| Check | Result |
| --- | --- |
| TypeScript | ${check('typecheck')} |
| ESLint | ${check('lint')} |
| Next.js production build | ${check('build')} |
| Playwright including browser accessibility, responsive and interaction coverage | ${suite} |
| Figma source | 1,220 page text layers and 33 navigation layers extracted |
| Default text audit | ${format(results.default.total)} observations, ${format(results.correctedBaselineKeys)} of ${format(results.baselineLowKeys)} baseline contrast findings corrected |
| Final glyph contrast | ${results.default.low+results.expanded.low+results.states.low} below threshold in ${format(results.default.measured+results.expanded.measured+results.states.measured)} measured observations |
| Link activations | ${format(results.linkPassed)} / ${format(results.linkIdentified)} passed desktop, mobile or keyboard checks, plus ${results.popupLinkActivations||0} popup link activations |
| Captures | ${results.captures} full pages and ${results.stateCaptures} targeted interactive-state captures |

**Open verification**

- Resend delivery still needs a configured sender and an authorized live test. The browser form and fallback were exercised with controlled responses and local delivery disabled.
- Tripadvisor returned HTTP 403 to the automated HTTP check. The browser used the published listing URL, which also appears in the search index. [Tripadvisor listing](https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html)
- ${results.default.unmeasured+results.expanded.unmeasured+results.states.unmeasured} text observations had no eligible pixel sample. See the detail table for those entries.
${notices.length?notices.map(s=>'- '+s).join('\n'):''}
${results.stateErrors.length?'- '+results.stateErrors.length+' state captures need review. See the structured audit summary.':''}
${lowRows.length?'- Remaining contrast readings appear in the contrast report.':''}

${links.map(([label,slug])=>'- ['+label+']('+slug+'.md)').join('\n')}

The browser scripts and thresholds are reproducible with the evidence commands in [the audit runner notes](../../qa/color-interaction/README.md). [Text results](text-color-observations.tsv) · [Link results](link-activations.tsv) · [Audit summary](audit-summary.json) · [Per-test verification](verification.json)
`);

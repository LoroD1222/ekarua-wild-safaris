# Section inspection inventory

The [screenshot gallery](13-verified/index.html) contains all eight widths for every row, with resized comparison sheets, original section screenshots and overlapping slices. Each measurement gives the top offset and height in CSS pixels. Control counts are visible controls in the initial state. Nested regions can include the same control as their parent.

## Home · /

| Section and selector | Top / height at 320 px | Top / height at 1440 px | Controls at 320 / 1440 | Responsive behavior | Capture, inspection and repair |
|---|---:|---:|---:|---|---|
| [hero](13-verified/index.html#home-hero)<br><code>.home-hero</code> | 0 / 670 | 0 / 824 | 5 / 10 | Full-width photo, readable headline and fluid spacing. Copy wraps within mobile gutters. | 8/8 inspected. Tablet paragraph now reserves its intrinsic height above the action. |
| [header](13-verified/index.html#home-header)<br><code>.site-header</code> | 14 / 76 | 14 / 91 | 2 / 7 | Navigation links and planning action on desktop. Menu disclosure on phone and tablet. | 8/8 inspected. Menu can scroll at short viewport heights. |
| [trust-signals](13-verified/index.html#home-trust-signals)<br><code>.home-trust</code> | 514 / 61 | 624 / 65 | 2 / 2 | Two platform ratings share the available space below the hero copy. | 8/8 inspected. Reviewed. No corrective change required. |
| [experiences](13-verified/index.html#home-experiences)<br><code>#experiences</code> | 670 / 862 | 824 / 842 | 9 / 9 | Horizontal carousel allows access to each card on narrower screens. | 8/8 inspected. Reviewed. No corrective change required. |
| [why-travel](13-verified/index.html#home-why-travel)<br><code>[data-node-id="95:336"]</code> | 1531 / 1967 | 1807 / 606 | 0 / 0 | Photo and supporting reasons stack on phones and form adjacent columns on larger screens. | 8/8 inspected. 1024 px photo and reasons share available width. |
| [destinations](13-verified/index.html#home-destinations)<br><code>[data-node-id="104:331"]</code> | 3497 / 2564 | 2544 / 1751 | 7 / 7 | Destination mosaic becomes two columns on tablets and one on phones. | 8/8 inspected. Names wrap on word boundaries at 768 and 1024 px. |
| [popular-safaris](13-verified/index.html#home-popular-safaris)<br><code>[data-node-id="124:339"]</code> | 6060 / 1584 | 4248 / 1163 | 12 / 12 | Category controls wrap above the horizontally scrollable trip cards. | 8/8 inspected. Reviewed. No corrective change required. |
| [featured-trips](13-verified/index.html#home-featured-trips)<br><code>#popular section</code> | 6209 / 1035 | 4442 / 657 | 10 / 10 | Trip cards and carousel controls adapt to available width. | 8/8 inspected. Reviewed. No corrective change required. |
| [guest-stories](13-verified/index.html#home-guest-stories)<br><code>[data-node-id="116:357"]</code> | 7643 / 2204 | 5386 / 1077 | 7 / 7 | Rating badges and review cards stack on phones. Tablet cards pair photos with review text. | 8/8 inspected. Reviewed. No corrective change required. |
| [contact](13-verified/index.html#home-contact)<br><code>[data-node-id="117:339"]</code> | 9846 / 1398 | 6406 / 1057 | 3 / 3 | Photo and contact options stack at smaller widths. Desktop shows the two panels together. | 8/8 inspected. Reviewed. No corrective change required. |
| [faq](13-verified/index.html#home-faq)<br><code>[data-node-id="108:429"]</code> | 11243 / 1205 | 7370 / 877 | 7 / 7 | Question and answer rows stack underneath the introduction at narrow widths. | 8/8 inspected. Reviewed. No corrective change required. |
| [landscape](13-verified/index.html#home-landscape)<br><code>[data-node-id="110:1864"]</code> | 12447 / 131 | 8159 / 366 | 0 / 0 | Full-width illustrated panorama crops with the container. | 8/8 inspected. Reviewed. No corrective change required. |
| [footer](13-verified/index.html#home-footer)<br><code>footer</code> | 12577 / 1847 | 8524 / 711 | 25 / 25 | Link groups and contact options stack on phones, grid on tablets, and align in a desktop row. | 8/8 inspected. Shared tablet grid and wrapping contact links corrected. |

## Safaris · /safaris

| Section and selector | Top / height at 320 px | Top / height at 1440 px | Controls at 320 / 1440 | Responsive behavior | Capture, inspection and repair |
|---|---:|---:|---:|---|---|
| [hero](13-verified/index.html#safaris-hero)<br><code>[data-node-id="140:135"]</code> | 0 / 674 | 0 / 620 | 4 / 10 | Full-width photo, readable headline and fluid spacing. Copy wraps within mobile gutters. | 8/8 inspected. Reviewed. No corrective change required. |
| [header](13-verified/index.html#safaris-header)<br><code>.site-header</code> | 0 / 76 | 0 / 91 | 2 / 8 | Navigation links and planning action on desktop. Menu disclosure on phone and tablet. | 8/8 inspected. Menu can scroll at short viewport heights. |
| [listing](13-verified/index.html#safaris-listing)<br><code>section:has(> form)</code> | 673 / 4902 | 620 / 2059 | 22 / 22 | Search controls and categories precede a responsive result grid and count. | 8/8 inspected. Empty filtered results omit the page-one marker. |
| [filters](13-verified/index.html#safaris-filters)<br><code>form[data-name="Filter bar"]</code> | 713 / 357 | 660 / 84 | 5 / 5 | Select fields stack on phones, group on tablets and fit one desktop row. | 8/8 inspected. Reviewed. No corrective change required. |
| [categories](13-verified/index.html#safaris-categories)<br><code>[data-node-id="140:219"]</code> | 1105 / 274 | 780 / 51 | 8 / 8 | Selectable categories wrap. The sort control stays accessible below or beside them. | 8/8 inspected. Reviewed. No corrective change required. |
| [itineraries](13-verified/index.html#safaris-itineraries)<br><code>.catalog-grid</code> | 1470 / 3973 | 923 / 1548 | 9 / 9 | One, two or three card columns according to available width. | 8/8 inspected. Reviewed. No corrective change required. |
| [contact](13-verified/index.html#safaris-contact)<br><code>#contact</code> | 5574 / 1394 | 2679 / 977 | 3 / 3 | Photo and contact options stack at smaller widths. Desktop shows the two panels together. | 8/8 inspected. Reviewed. No corrective change required. |
| [landscape](13-verified/index.html#safaris-landscape)<br><code>[data-node-id="110:1864"]</code> | 6967 / 131 | 3655 / 381 | 0 / 0 | Full-width illustrated panorama crops with the container. | 8/8 inspected. Reviewed. No corrective change required. |
| [footer](13-verified/index.html#safaris-footer)<br><code>footer</code> | 7097 / 1847 | 4035 / 711 | 25 / 25 | Link groups and contact options stack on phones, grid on tablets, and align in a desktop row. | 8/8 inspected. Shared tablet grid and wrapping contact links corrected. |

## Itinerary · /safaris/wildebeest-migration-mara-river-crossing

| Section and selector | Top / height at 320 px | Top / height at 1440 px | Controls at 320 / 1440 | Responsive behavior | Capture, inspection and repair |
|---|---:|---:|---:|---|---|
| [hero](13-verified/index.html#itinerary-hero)<br><code>[data-node-id="143:142"]</code> | 0 / 1194 | 0 / 829 | 7 / 12 | Full-width photo, readable headline and fluid spacing. Copy wraps within mobile gutters. | 8/8 inspected. 320 px price-card arrow now fits inside its button. |
| [header](13-verified/index.html#itinerary-header)<br><code>.site-header</code> | 0 / 76 | 0 / 91 | 2 / 7 | Navigation links and planning action on desktop. Menu disclosure on phone and tablet. | 8/8 inspected. Menu can scroll at short viewport heights. |
| [section-navigation](13-verified/index.html#itinerary-section-navigation)<br><code>[data-node-id="143:243"]</code> | 1193 / 165 | 828 / 93 | 6 / 6 | Five anchors and a planning action reflow. Sticky on wider screens and in document flow on phones. | 8/8 inspected. Selected anchor follows scrolling and section jumps. |
| [overview](13-verified/index.html#itinerary-overview)<br><code>[data-node-id="143:265"]</code> | 1357 / 1732 | 920 / 770 | 3 / 3 | Trip facts reflow below the description, with the image gallery beside or beneath the copy. | 8/8 inspected. Reviewed. No corrective change required. |
| [gallery](13-verified/index.html#itinerary-gallery)<br><code>[data-node-id="143:329"]</code> | 2586 / 443 | 1020 / 593 | 3 / 3 | Three images keep a lead photo and two supporting images, with a keyboard-accessible lightbox. | 8/8 inspected. Reviewed. No corrective change required. |
| [highlights](13-verified/index.html#itinerary-highlights)<br><code>[data-node-id="143:340"]</code> | 3088 / 646 | 1689 / 284 | 0 / 0 | Trip icons and labels wrap into a compact grid on phones. | 8/8 inspected. Reviewed. No corrective change required. |
| [day-by-day](13-verified/index.html#itinerary-day-by-day)<br><code>[data-node-id="144:146"]</code> | 3733 / 4155 | 1972 / 2577 | 19 / 19 | Map and planning card precede the timeline on smaller screens. They share desktop columns. | 8/8 inspected. Reviewed. No corrective change required. |
| [route-map](13-verified/index.html#itinerary-route-map)<br><code>[data-node-id="144:149"]</code> | 3793 / 593 | 2032 / 538 | 9 / 9 | Interactive map fills its route card. Pan, zoom, numbered stops, attribution and expanded view remain accessible. | 8/8 inspected. Tablet map now fills the card. Attribution uses one line at 768 px. |
| [plan-this-trip](13-verified/index.html#itinerary-plan-this-trip)<br><code>[data-node-id="144:216"]</code> | 4405 / 320 | 2589 / 284 | 2 / 2 | Quote action and WhatsApp link adapt to the sidebar or the full-width card. | 8/8 inspected. Reviewed. No corrective change required. |
| [timeline](13-verified/index.html#itinerary-timeline)<br><code>[data-node-id="144:239"]</code> | 4926 / 2862 | 2162 / 2287 | 7 / 7 | Seven day disclosures reflow, including meal indicators, locality, activities, photos and overnight details. | 8/8 inspected. Reviewed. No corrective change required. |
| [included](13-verified/index.html#itinerary-included)<br><code>[data-node-id="145:148"]</code> | 7887 / 1769 | 4548 / 845 | 0 / 0 | Included and excluded items use adjacent desktop panels and a vertical mobile layout. | 8/8 inspected. Reviewed. No corrective change required. |
| [guest-stories](13-verified/index.html#itinerary-guest-stories)<br><code>[data-node-id="145:232"]</code> | 9655 / 2121 | 5392 / 1016 | 7 / 7 | Rating badges and review cards stack on phones. Tablet cards pair photos with review text. | 8/8 inspected. Reviewed. No corrective change required. |
| [related](13-verified/index.html#itinerary-related)<br><code>[data-node-id="145:402"]</code> | 11775 / 1577 | 6407 / 857 | 4 / 4 | Related trip cards run vertically on phones, as photo-and-copy rows on tablets, and across the desktop. | 8/8 inspected. Reviewed. No corrective change required. |
| [faq](13-verified/index.html#itinerary-faq)<br><code>#faq</code> | 13351 / 1205 | 7263 / 781 | 7 / 7 | Question and answer rows stack underneath the introduction at narrow widths. | 8/8 inspected. Reviewed. No corrective change required. |
| [landscape](13-verified/index.html#itinerary-landscape)<br><code>[data-node-id="110:1864"]</code> | 14555 / 131 | 8043 / 381 | 0 / 0 | Full-width illustrated panorama crops with the container. | 8/8 inspected. Reviewed. No corrective change required. |
| [footer](13-verified/index.html#itinerary-footer)<br><code>footer</code> | 14685 / 1846 | 8423 / 711 | 25 / 25 | Link groups and contact options stack on phones, grid on tablets, and align in a desktop row. | 8/8 inspected. Shared tablet grid and wrapping contact links corrected. |

## Reviews · /reviews

| Section and selector | Top / height at 320 px | Top / height at 1440 px | Controls at 320 / 1440 | Responsive behavior | Capture, inspection and repair |
|---|---:|---:|---:|---|---|
| [hero](13-verified/index.html#reviews-hero)<br><code>[data-node-id="149:157"]</code> | 0 / 556 | 0 / 619 | 3 / 8 | Full-width photo, readable headline and fluid spacing. Copy wraps within mobile gutters. | 8/8 inspected. Phone breadcrumb, heading and description now share a center line. |
| [header](13-verified/index.html#reviews-header)<br><code>.site-header</code> | 0 / 76 | 0 / 91 | 2 / 7 | Navigation links and planning action on desktop. Menu disclosure on phone and tablet. | 8/8 inspected. Menu can scroll at short viewport heights. |
| [guest-reviews](13-verified/index.html#reviews-guest-reviews)<br><code>section:has(> .review-filters)</code> | 555 / 6841 | 618 / 2464 | 31 / 31 | Platform ratings, filters and guest reviews follow their reading order as the grid reduces. | 8/8 inspected. Reviewed. No corrective change required. |
| [platform-ratings](13-verified/index.html#reviews-platform-ratings)<br><code>[data-node-id="149:193"]</code> | 575 / 410 | 638 / 124 | 3 / 3 | Platform names, logos and star ratings stack on small screens and align across desktop. | 8/8 inspected. Reviewed. No corrective change required. |
| [categories](13-verified/index.html#reviews-categories)<br><code>[data-node-id="149:265"]</code> | 1024 / 254 | 801 / 52 | 7 / 7 | Selectable categories wrap. The sort control stays accessible below or beside them. | 8/8 inspected. Reviewed. No corrective change required. |
| [reviews-grid](13-verified/index.html#reviews-reviews-grid)<br><code>.catalog-grid</code> | 1317 / 5498 | 892 / 1777 | 18 / 18 | Guest photos and review text remain together as the grid reflows from one to three columns. | 8/8 inspected. Reviewed. No corrective change required. |
| [write-a-review](13-verified/index.html#reviews-write-a-review)<br><code>[data-node-id="149:561"]</code> | 6950 / 402 | 2804 / 158 | 2 / 2 | Review-provider actions follow the invitation and stack on phones. | 8/8 inspected. Reviewed. No corrective change required. |
| [landscape](13-verified/index.html#reviews-landscape)<br><code>[data-node-id="110:1864"]</code> | 7395 / 131 | 3081 / 381 | 0 / 0 | Full-width illustrated panorama crops with the container. | 8/8 inspected. Reviewed. No corrective change required. |
| [footer](13-verified/index.html#reviews-footer)<br><code>footer</code> | 7525 / 1847 | 3461 / 711 | 25 / 25 | Link groups and contact options stack on phones, grid on tablets, and align in a desktop row. | 8/8 inspected. Shared tablet grid and wrapping contact links corrected. |

## About · /about

| Section and selector | Top / height at 320 px | Top / height at 1440 px | Controls at 320 / 1440 | Responsive behavior | Capture, inspection and repair |
|---|---:|---:|---:|---|---|
| [hero](13-verified/index.html#about-hero)<br><code>[data-node-id="151:160"]</code> | 0 / 564 | 0 / 709 | 3 / 8 | Full-width photo, readable headline and fluid spacing. Copy wraps within mobile gutters. | 8/8 inspected. Reviewed. No corrective change required. |
| [header](13-verified/index.html#about-header)<br><code>.site-header</code> | 0 / 76 | 0 / 91 | 2 / 7 | Navigation links and planning action on desktop. Menu disclosure on phone and tablet. | 8/8 inspected. Menu can scroll at short viewport heights. |
| [who-we-are](13-verified/index.html#about-who-we-are)<br><code>[data-node-id="151:195"]</code> | 563 / 1433 | 708 / 814 | 1 / 1 | Company introduction and collaged portraits share wide screens and stack on phones. | 8/8 inspected. Local portrait collage and stamp now fit the tablet column. |
| [facts](13-verified/index.html#about-facts)<br><code>[data-node-id="151:219"]</code> | 1995 / 493 | 1521 / 254 | 0 / 0 | Four company facts reflow from a row to a grid and then a vertical list. | 8/8 inspected. Reviewed. No corrective change required. |
| [journeys](13-verified/index.html#about-journeys)<br><code>[data-node-id="151:260"]</code> | 2487 / 2135 | 1774 / 894 | 4 / 4 | Four journey cards become two columns on tablets and one column on phones. | 8/8 inspected. Reviewed. No corrective change required. |
| [why-travel](13-verified/index.html#about-why-travel)<br><code>[data-node-id="151:315"]</code> | 4621 / 1967 | 2667 / 804 | 0 / 0 | Photo and supporting reasons stack on phones and form adjacent columns on larger screens. | 8/8 inspected. 1024 px row now uses two balanced columns. |
| [licensed](13-verified/index.html#about-licensed)<br><code>[data-node-id="151:452"]</code> | 6587 / 413 | 3470 / 337 | 0 / 0 | Registration labels wrap or stack beneath the heading. | 8/8 inspected. Reviewed. No corrective change required. |
| [contact](13-verified/index.html#about-contact)<br><code>#contact</code> | 6999 / 1399 | 3806 / 1057 | 3 / 3 | Photo and contact options stack at smaller widths. Desktop shows the two panels together. | 8/8 inspected. Reviewed. No corrective change required. |
| [landscape](13-verified/index.html#about-landscape)<br><code>[data-node-id="110:1864"]</code> | 8397 / 131 | 4862 / 381 | 0 / 0 | Full-width illustrated panorama crops with the container. | 8/8 inspected. Reviewed. No corrective change required. |
| [footer](13-verified/index.html#about-footer)<br><code>footer</code> | 8527 / 1846 | 5242 / 711 | 25 / 25 | Link groups and contact options stack on phones, grid on tablets, and align in a desktop row. | 8/8 inspected. Shared tablet grid and wrapping contact links corrected. |

## Climbing · /climbing

| Section and selector | Top / height at 320 px | Top / height at 1440 px | Controls at 320 / 1440 | Responsive behavior | Capture, inspection and repair |
|---|---:|---:|---:|---|---|
| [hero](13-verified/index.html#climbing-hero)<br><code>[data-node-id="154:215"]</code> | 0 / 904 | 0 / 845 | 3 / 8 | Full-width photo, readable headline and fluid spacing. Copy wraps within mobile gutters. | 8/8 inspected. Reviewed. No corrective change required. |
| [header](13-verified/index.html#climbing-header)<br><code>.site-header</code> | 0 / 76 | 0 / 91 | 2 / 7 | Navigation links and planning action on desktop. Menu disclosure on phone and tablet. | 8/8 inspected. Menu can scroll at short viewport heights. |
| [intro](13-verified/index.html#climbing-intro)<br><code>[data-node-id="154:260"]</code> | 903 / 1176 | 844 / 599 | 0 / 0 | Mountain comparison, elevation graphic and photo stack vertically on small screens. | 8/8 inspected. Comparison and altitude photo share the 1024 px layout. |
| [routes](13-verified/index.html#climbing-routes)<br><code>[data-node-id="154:284"]</code> | 2078 / 3443 | 1442 / 1353 | 7 / 7 | Six mountain routes form three desktop columns, two tablet columns, or one phone column. | 8/8 inspected. Six routes now fill three complete tablet rows. |
| [mount-meru](13-verified/index.html#climbing-mount-meru)<br><code>[data-node-id="154:677"]</code> | 5520 / 1088 | 2794 / 504 | 2 / 2 | Photo and route information move from two columns into a single vertical card. | 8/8 inspected. Photo and details divide the 1024 px card proportionately. Both phone day badges are centered. |
| [prepare](13-verified/index.html#climbing-prepare)<br><code>[data-node-id="154:633"]</code> | 6607 / 1393 | 3297 / 638 | 0 / 0 | Four preparation items reflow from a row to a grid or single list. | 8/8 inspected. Reviewed. No corrective change required. |
| [route-finder](13-verified/index.html#climbing-route-finder)<br><code>[data-node-id="154:491"]</code> | 7999 / 1086 | 3934 / 605 | 6 / 6 | Route recommendations stack on phones and wrap into wider grid rows. | 8/8 inspected. Reviewed. No corrective change required. |
| [seasons](13-verified/index.html#climbing-seasons)<br><code>[data-node-id="154:549"]</code> | 9084 / 1091 | 4538 / 689 | 0 / 0 | All twelve months and their legend wrap without horizontal scrolling. | 8/8 inspected. Reviewed. No corrective change required. |
| [contact](13-verified/index.html#climbing-contact)<br><code>#contact</code> | 10174 / 1375 | 5226 / 957 | 3 / 3 | Photo and contact options stack at smaller widths. Desktop shows the two panels together. | 8/8 inspected. Reviewed. No corrective change required. |
| [landscape](13-verified/index.html#climbing-landscape)<br><code>[data-node-id="110:1864"]</code> | 11548 / 131 | 6182 / 381 | 0 / 0 | Full-width illustrated panorama crops with the container. | 8/8 inspected. Reviewed. No corrective change required. |
| [footer](13-verified/index.html#climbing-footer)<br><code>footer</code> | 11678 / 1846 | 6562 / 711 | 25 / 25 | Link groups and contact options stack on phones, grid on tablets, and align in a desktop row. | 8/8 inspected. Shared tablet grid and wrapping contact links corrected. |

## Zanzibar · /zanzibar

| Section and selector | Top / height at 320 px | Top / height at 1440 px | Controls at 320 / 1440 | Responsive behavior | Capture, inspection and repair |
|---|---:|---:|---:|---|---|
| [hero](13-verified/index.html#zanzibar-hero)<br><code>[data-node-id="156:232"]</code> | 0 / 804 | 0 / 817 | 4 / 9 | Full-width photo, readable headline and fluid spacing. Copy wraps within mobile gutters. | 8/8 inspected. Reviewed. No corrective change required. |
| [header](13-verified/index.html#zanzibar-header)<br><code>.site-header</code> | 0 / 76 | 0 / 91 | 2 / 7 | Navigation links and planning action on desktop. Menu disclosure on phone and tablet. | 8/8 inspected. Menu can scroll at short viewport heights. |
| [highlights](13-verified/index.html#zanzibar-highlights)<br><code>[data-node-id="156:278"]</code> | 803 / 1641 | 816 / 944 | 0 / 0 | Three full-bleed photographic stories share a row on tablets and desktops and stack in reading order on phones. | 8/8 inspected. Three illustrated story cards with all six facts, approved from live Figma. Replaced the older narrow gallery. |
| [packages](13-verified/index.html#zanzibar-packages)<br><code>[data-node-id="156:342"]</code> | 2443 / 2011 | 1759 / 842 | 4 / 4 | Holiday package cards wrap into two tablet columns and one phone column. | 8/8 inspected. Reviewed. No corrective change required. |
| [safari-and-beach](13-verified/index.html#zanzibar-safari-and-beach)<br><code>[data-node-id="156:442"]</code> | 4453 / 580 | 2600 / 507 | 1 / 1 | A blended background remains visible behind the combined safari and beach offer. | 8/8 inspected. Darkened mobile overlay keeps price and offer readable over light sand. |
| [seasons](13-verified/index.html#zanzibar-seasons)<br><code>[data-node-id="156:459"]</code> | 5032 / 972 | 3106 / 609 | 0 / 0 | All twelve months and their legend wrap without horizontal scrolling. | 8/8 inspected. Reviewed. No corrective change required. |
| [stays](13-verified/index.html#zanzibar-stays)<br><code>[data-node-id="156:550"]</code> | 6003 / 1583 | 3714 / 778 | 0 / 0 | Three accommodation categories share a band on wide screens and stack on phones. | 8/8 inspected. Anchored the decorative band to the section when story height changed. |
| [contact](13-verified/index.html#zanzibar-contact)<br><code>#contact</code> | 7585 / 1398 | 4491 / 1207 | 3 / 3 | Photo and contact options stack at smaller widths. Desktop shows the two panels together. | 8/8 inspected. Reviewed. No corrective change required. |
| [landscape](13-verified/index.html#zanzibar-landscape)<br><code>[data-node-id="110:1864"]</code> | 8982 / 131 | 5697 / 381 | 0 / 0 | Full-width illustrated panorama crops with the container. | 8/8 inspected. Reviewed. No corrective change required. |
| [footer](13-verified/index.html#zanzibar-footer)<br><code>footer</code> | 9112 / 1847 | 6077 / 711 | 25 / 25 | Link groups and contact options stack on phones, grid on tablets, and align in a desktop row. | 8/8 inspected. Shared tablet grid and wrapping contact links corrected. |


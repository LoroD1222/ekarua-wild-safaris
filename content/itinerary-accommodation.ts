import type { Itinerary, ItineraryStay } from './itineraries';

const departure = 'The scheduled itinerary ends today. Any extra night would be arranged separately.';
const dayTrip = 'This is a day trip with a return transfer the same day. There is no overnight stay in the itinerary.';
const toConfirm = 'Your planner will confirm the accommodation arrangements for this day in your trip proposal.';

function stay(lodge: string, description: string): ItineraryStay {
  return { lodge, description };
}

const arushaHotel = stay('Hotel in Arusha', 'Spend the arrival night in Arusha after your airport transfer, before setting out on safari the next morning.');
const arushaLodge = stay('Lodge in Arusha', 'Settle into your lodge in Arusha on arrival. It is your base for the first evening before the safari starts.');
const tarangireLodge = stay('Lodge or tented camp in Tarangire', 'Stay in the Tarangire area and return to your accommodation after the game drive.');
const tarangireCamp = stay('Tented camp in Tarangire', 'Your safari night in Tarangire is spent in a tented camp after the day’s game drive.');
const serengetiLodge = stay('Lodge in the Serengeti', 'The lodge is your base in the Serengeti. Return there at the end of the day’s game drives.');
const serengetiCamp = stay('Lodge or tented camp in the Serengeti', 'Stay in the Serengeti, with your accommodation as a base between game drives.');
const craterRim = stay('Lodge on the Ngorongoro crater rim', 'Stay on the crater rim in the Ngorongoro Highlands. The lodge is your base for the crater visit and onward journey.');
const lakeManyara = stay('Lodge in the Lake Manyara area', 'Spend the evening at a lodge in the Lake Manyara area after visiting the park.');
const grumetiLodge = stay('Lodge in Grumeti Game Reserve', 'The lodge is your base in the reserve, with time to settle in between outings.');
const mikumiLodge = stay('Lodge in the Mikumi area', 'Return to your lodge in the Mikumi area after the game drives.');
const udzungwaLodge = stay('Lodge in the Udzungwa area', 'Stay in the Udzungwa area as a base for visiting the mountains and forest trails.');
const ruahaLodge = stay('Lodge in the Ruaha area', 'Stay in the Ruaha area and return to the lodge after exploring the park.');
const nyerereLodge = stay('Lodge in the Nyerere area', 'The lodge is your base in Nyerere between the planned wildlife activities.');
const longidoLodge = stay('Maasai-style accommodation in Longido', 'Stay in Longido near your Maasai hosts, with the village and the surrounding countryside as the focus of the visit.');
const zanzibarResort = stay('Beach resort in Zanzibar', 'Stay at your beach resort between excursions and time by the sea.');
const upgradedZanzibar = stay('Luxury beach resort in Zanzibar', 'A beach resort is your base for the island stay, including the days you visit Stone Town or take other excursions.');
const moshiHotel = stay('Hotel after the trek', 'After leaving the park, transfer back to your hotel. The trek package lists a post-trek night in Moshi.');

const bigTree = stay('Mti Mkubwa Camp', 'Spend the night in a tent at Big Tree Camp in the forest on Kilimanjaro’s western slopes.');
const shiraOne = stay('Shira 1 Camp', 'Camp on the Shira Plateau after climbing out of the forest.');
const shiraTwo = stay('Shira 2 Camp', 'Spend the night in a tent farther across the Shira Plateau.');
const barranco = stay('Barranco Camp', 'Spend the night in a tent below the Barranco Wall after descending from Lava Tower.');
const karanga = stay('Karanga Camp', 'Camp in the Karanga area before the climb to Barafu.');
const barafu = stay('Barafu Camp', 'Rest in your tent at the summit base camp before setting out during the night.');
const mweka = stay('Mweka Camp', 'Spend the night at this lower camp after descending from the summit.');
const horombo = stay('Horombo Hut', 'Stay at Horombo Hut on the Marangu side of Kilimanjaro.');
const kibo = stay('Kibo Hut', 'Rest at the Kibo Hut stop before the night-time summit attempt.');
const miriakamba = stay('Miriakamba Hut', 'Stay at the Miriakamba overnight stop on Mount Meru after the ascent from Momella Gate.');
const saddle = stay('Saddle Hut', 'Stay at the Saddle Hut overnight stop below Little Meru.');

// Entries follow the corresponding Day 1, Day 2, etc. in the bundled itineraries.
const plans: Record<string, readonly (ItineraryStay | string)[]> = {
  '3-days-serengeti-ngorongoro-classic-safari': [serengetiCamp, serengetiCamp,
    'The route ends in Arusha. Depending on your onward plans, you can arrange an overnight in town or continue to the airport.'],
  '4-days-tanzanias-iconic-safari-circuit': [arushaHotel, tarangireLodge, craterRim, serengetiCamp, departure,
    'This transfer has no additional overnight stay listed. Confirm the return arrangements with your planner.'],
  '7-days-luxury-fly-in-safari': [arushaHotel, serengetiLodge, serengetiLodge, serengetiLodge,
    stay('Lodge near the Ngorongoro crater rim', 'Spend the next two nights at the lodge near the crater rim, with the crater tour in between.'),
    stay('Lodge near the Ngorongoro crater rim', 'Return to the same lodge after the crater tour for the final scheduled night.')],
  '8-days-safari-wildebeest-calving-ndutu-area': [arushaLodge,
    ...Array<ItineraryStay>(3).fill(stay('Lodge in the Ndutu area', 'The lodge in Ndutu is your base for three nights while you explore the calving grounds.')),
    serengetiLodge, serengetiLodge, craterRim],
  '7-days-romantic-safari-and-beach-escape': [arushaLodge,
    stay('Lodge in the Tarangire area', 'Spend the evening at your lodge after the Tarangire game drive.'), serengetiCamp, serengetiCamp, craterRim,
    stay('Beachfront resort in Zanzibar', 'After flying to Zanzibar, check into your beachfront resort for the beach portion of the trip.'),
    'Your final itinerary day is based at the Zanzibar resort. Confirm checkout and any extra resort nights with your planner.'],
  '8-days-lemosho-route': [bigTree, shiraOne, shiraTwo, barranco, karanga, barafu, mweka, moshiHotel],
  '7-days-machame-route': [stay('Machame Camp', 'Spend your first night on the mountain in a tent at Machame Camp.'),
    stay('Shira Camp', 'Camp on the Shira Plateau, with views toward Kibo in clear weather.'), barranco, karanga, barafu, mweka, moshiHotel],
  '4-days-wildlife-bushmen-experience': [
    stay('Lodge in the Tarangire area', 'Spend the night at a lodge after the Tarangire game drive.'),
    stay('Lodge after the Tarangire game drive', 'Return to your lodge after a full day in Tarangire.'),
    stay('Lodge for the Lake Eyasi visit', 'Return to the lodge after visiting the Hadzabe community near Lake Eyasi.')],
  '3-days-longido-maasai-cultural-tours': [longidoLodge, longidoLodge],
  '4-days-tanzania-cultural-adventure-tour': [stay('Lodge in the Mto wa Mbu area', 'Spend the first evening at a lodge after the village visit.'),
    stay('Lodge after the Lake Eyasi visit', 'Return to your lodge in the evening after visiting Lake Eyasi.'),
    stay('Lodge after the Karatu visit', 'Return to your lodge after exploring Karatu and visiting the Iraqw community.')],
  '5-days-tanzania-cultural-safari-tour': [arushaLodge,
    stay('Lodge after the Mto wa Mbu visit', 'Return to your lodge after the cultural activities in Mto wa Mbu.'),
    stay('Lodge after the Lake Eyasi visit', 'Return to your lodge for the evening after the Lake Eyasi visit.'),
    stay('Lodge after the Karatu visit', 'Spend the final scheduled night at your lodge after visiting Karatu.')],
  '5-days-serengeti-migration-experience': [arushaLodge, serengetiCamp, serengetiCamp, craterRim],
  '8-days-grumeti-river-migration-safaris-serengeti-great-migration-tanzania': [arushaLodge, grumetiLodge, grumetiLodge, serengetiLodge, serengetiLodge, craterRim, lakeManyara],
  'exclusive-9-day-wildebeest-river-crossing-safari': [arushaLodge, serengetiCamp, serengetiCamp, serengetiCamp, craterRim, serengetiCamp, serengetiCamp,
    stay('Lodge in Arusha', 'Return to an Arusha lodge for the final evening before departure.')],
  '9-days-wildebeest-migration-safari-in-kenya': [
    stay('Hotel in Nairobi', 'Spend your arrival night in Nairobi before traveling to the Maasai Mara.'),
    ...Array<ItineraryStay>(4).fill(stay('Tented camp or lodge in the Maasai Mara', 'Your Maasai Mara accommodation is the base for four nights, between game drives and the cultural visit.')),
    stay('Lodge in the Lake Nakuru area', 'Spend the evening at a lodge after visiting Lake Nakuru.'),
    stay('Lodge in the Amboseli area', 'The lodge is your base for two nights while visiting Amboseli.'),
    stay('Lodge in the Amboseli area', 'Return to the lodge after your last full game drive.')],
  '5-day-exclusive-honeymoon-safari-experience': [arushaLodge, tarangireCamp, serengetiCamp, serengetiCamp],
  '6-day-dream-honeymoon-safari': [arushaLodge, tarangireCamp, serengetiCamp, serengetiCamp, craterRim],
  '7-day-honeymoon-safari-adventure': [arushaLodge, tarangireCamp, serengetiCamp, serengetiCamp, craterRim, lakeManyara],
  '6-days-marangu-route': [stay('Mandara Hut', 'Spend the first night in hut accommodation after hiking through the rainforest.'), horombo, horombo, kibo, horombo, moshiHotel],
  '6-days-umbwe-route-kilimanjaro-trek': [stay('Umbwe Camp', 'The crew prepares your tent at Umbwe Camp for the first night on the mountain.'), barranco, karanga, barafu,
    stay('Millennium Camp', 'Camp at a lower elevation after the summit climb and descent.'), moshiHotel],
  '7-days-rongai-route': [stay('Simba Camp', 'Spend your first night in a tent on the mountain’s northern approach.'),
    stay('Second Cave Camp', 'Camp at the Second Cave stop during the first part of the ascent.'),
    stay('Kikelewa Camp', 'Sleep in a tent at Kikelewa before the climb to Mawenzi Tarn.'),
    stay('Mawenzi Tarn Camp', 'Camp near the tarn beneath Mawenzi.'), kibo, horombo, moshiHotel],
  '9-days-northern-circuit-route': [bigTree, shiraOne, shiraTwo,
    stay('Moir Hut campsite', 'Camp at the Moir Hut stop on the route’s quieter northern leg.'),
    stay('Pofu (Buffalo) Camp', 'Spend the night in a tent on the northern slopes, looking out toward the plains.'),
    stay('Third Cave Camp', 'Overnight at the Third Cave stop before continuing toward School Hut.'),
    stay('School Hut campsite', 'Rest at the School Hut stop and have an early night ahead of the summit attempt.'), mweka, moshiHotel],
  '3-days-mount-meru-trekking-arusha': [miriakamba, saddle],
  '4-days-mount-meru-trekking': [miriakamba, saddle, stay('Saddle Hut', 'Return to the Saddle Hut stop after the summit climb before the next day’s descent to Momella Gate.'),
    'A day room is listed after the trek. The overnight applies if you continue on one of the operator’s scheduled safaris.'],
  '3-days-nyerere-national-park': [nyerereLodge, nyerereLodge],
  '4-days-mikumi-np-nyerere-national-park': [stay('Lodge or camp in the Mikumi area', 'Stay in the Mikumi area for the first evening after the game drive.'), mikumiLodge,
    stay('Lodge or camp in the Nyerere area', 'Arrive in the afternoon and spend your final scheduled night in the Nyerere area.')],
  '9-days-southern-safari-circuit-mikumi-ruaha-nyerere-national-parks': [mikumiLodge, mikumiLodge, ruahaLodge, ruahaLodge, ruahaLodge, nyerereLodge, nyerereLodge, nyerereLodge],
  '10-days-southern-tanzania-safari-mikumi-ruaha-selous': [mikumiLodge, mikumiLodge, udzungwaLodge, udzungwaLodge, ruahaLodge, ruahaLodge, nyerereLodge, nyerereLodge, nyerereLodge],
  '12-days-southern-tanzania-safari-mikumi-ruaha-selous': [mikumiLodge, mikumiLodge, udzungwaLodge, udzungwaLodge, ruahaLodge, ruahaLodge, ruahaLodge, nyerereLodge, nyerereLodge, nyerereLodge,
    stay('Hotel in Dar es Salaam', 'Check into a city hotel for the last scheduled night before departure.')],
  '4-days-tanzania-safari': [arushaHotel, tarangireLodge, craterRim],
  '6-days-northern-circuit-tanzania-safari': [arushaHotel, tarangireLodge, serengetiCamp, serengetiCamp, craterRim],
  '7-days-bird-photography-adventure-safari': [arushaHotel, lakeManyara, stay('Lodge in the Tarangire area', 'Return to your lodge after the Tarangire bird photography and game drive.'), serengetiCamp, serengetiCamp, craterRim],
  '3-days-zanzibar-beach-vacation': [zanzibarResort, zanzibarResort],
  '4-days-zanzibar-honeymoon-tour': [upgradedZanzibar, upgradedZanzibar, upgradedZanzibar],
  '5-days-zanzibar-beach-tour': [upgradedZanzibar, upgradedZanzibar, upgradedZanzibar, upgradedZanzibar],
};

export function withStageAccommodation(trip: Itinerary, reference: Itinerary | undefined): Itinerary {
  const plan = plans[trip.slug];
  return {
    ...trip,
    stages: trip.stages.map((stage, index) => {
      if (stage.accommodationNote?.trim()) return stage;
      const referenceIndex = reference?.stages.findIndex(day => day.label === stage.label && day.name === stage.name) ?? -1;
      const planned = plan && referenceIndex >= 0 ? plan[referenceIndex] ?? departure : undefined;
      if (stage.stay?.lodge) {
        const description = stage.stay.description?.trim() || (typeof planned === 'object' && planned.lodge === stage.stay.lodge ? planned.description : undefined);
        return { ...stage, stay: { ...stage.stay, description } };
      }
      if (typeof planned === 'object') return { ...stage, stay: planned };
      if (trip.days === 1 && index > 0) return stage;
      return { ...stage, accommodationNote: planned ?? (trip.days === 1 ? dayTrip : toConfirm) };
    }),
  };
}

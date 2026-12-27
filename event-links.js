// Sends event links to the venue or tour company instead of the visitor-bureau listing.
// Load after an events-*.js file. Add a line to BY_EVENT (listing slug) or BY_VENUE (venue name) to link another one.
{
const FWT='https://floridawatertour.com/cruises/nights-of-lights/',ECO='https://staugustineecotours.com/',VIP='http://www.vipnightsoflights.com/',TT='https://www.thetastingtours.com/',DECCA='https://deccalive.com/',THIRD='https://www.3rdspaceimprov.com/events';
const BY_EVENT={
'sunset-night-of-lights':'https://schoonerfreedom.com/product/sunset-night-of-lights-sail/',
'nights-of-lights-cruise':FWT,'nights-of-lights-new-years-eve-fireworks-cruise':FWT,
'nights-of-lights-holiday-jazz-cruise':'https://floridawatertour.com/nights-of-lights-holiday-jazz-cruise/',
'sunset-nights-of-lights-cruise':'https://floridawatertour.com/sunset-nights-of-lights-cruise/',
'black-raven-nights-of-lights':'https://blackravenadventures.com/nights-of-lights/',
'live-music-sunset-sail-night-of-lights-viewing':'https://furystaugustine.com/night-of-lights-boat-tour/',
'adventure-boat-tours-for-nights-of-light-boat-tour':'https://www.adventureboat.tours/',
'sunset-with-nights-of-lights-combo':'https://www.scenic-cruise.com/',
'narwhal-nights-of-lights-boat-tour':'https://www.staugustineboat.com/',
'nights-of-lights-sailing-packages':'https://www.sta-sail.com/nol/',
'nights-of-lights-no-crowds-boat-tour':ECO,'nights-of-lights-sunset-catamaran-sailing-tour':ECO,'nights-of-lights-sunset-eco-boat-tour':ECO,
'weather-protected-private-nights-of-lights-cruise':'https://gone2seaboatrentals.com/private-trips/private-nights-of-lights-trip/',
'old-town-trolleys-nights-of-lights-tour':'https://trolleytours.com/st-augustine/nights-of-lights',
'red-train-nights-of-lights-tours-2':'https://www.ripleys.com/attractions/ripleys-red-train-tours-st-augustine',
'st-augustine-nights-of-lights-tour-by-electric-cart-2':'https://www.firstcoasttours.com/product/st-augustine-nights-of-lights-tour-on-premium-electric-cart',
'st-augustine-nights-of-lights-by-electric-cart-2':'https://staugustinelandandseatours.com/product/st-augustine-nights-of-lights-by-electric-cart',
'nights-of-lights-ev-ride':'https://ghostaugustine.com/activities/nights-of-lights-ev-ride/',
'pineapple-ride-and-tours-famous-nights-of-lights-tours':'https://www.rideandtour.com/',
'private-tour-milk-cookies-holiday-magic':'https://www.seasideadventures.com/',
'sparkling-nights-of-lights-journey':'https://www.ancientcitytours.net/',
'free-vip-nights-of-lights-walking-tour':VIP,'private-vip-nights-of-lights-walking-tour':VIP,
'history-under-the-lights-2':'https://staugustineexperiences.com/',
'st-augustine-holiday-history-nights-of-lights-tour':'https://www.statruehistory.com/',
'bah-humbug-ride-with-scrooge':TT,'christmas-carol-sing-along-silent-disco-tour':TT,'magical-ride-with-santa':TT,
'the-elixir-of-love-first-coast-opera':'https://www.firstcoastopera.org/elixir-of-love',
'dragging-in-the-new-year-at-third-space-improv':THIRD,
'light-up-the-night-new-years-eve-firework-show':'https://www.staugbch.com/231/City-Events',
'new-years-eve-fireworks-at-vilano-beach':'https://www.facebook.com/VilanoBeachMainStreet',
'new-years-eve-fireworks':'https://events.jacksonville.gov/special-events/new-year-s-eve',
'early-bird-nye-at-legacy-2':'https://www.facebook.com/events/1118765850833840',
'new-years-eve-cruise-into-2027':'https://jaxyacht.com/',
'ring-in-the-new-year-at-top-dawg-tavern-2':'https://eventvesta.com/events/175285/t/tickets',
'jacksonville-icemen-orlando-solar-bears-3':'https://jacksonvilleicemen.com/games/2026/12/31/new-years-eve',
'new-years-eve-party-ring-in-2027-at-mayport-brewing-co':'https://www.eventbrite.com/e/2004774395183',
'punknites-new-years-eve-rager-pop-punk-emo-night':'https://punknite.com/',
'2027-new-years-eve-celebration-a-midnight-affair':'https://www.eventbrite.com/e/2027-new-years-eve-celebration-a-midnight-affair-tickets-2005913933573',
'nye-decca-live':'https://www.eventbrite.com/e/new-years-eve-at-decca-live-ring-in-2027-tickets-2005087652143',
'sip-on-the-roof-nye':DECCA,
'new-years-eve-2027-a-black-gold-affair-at-myth-nightclub':'https://mythexperience.com/eventbrite-event/new-years-eve-2027-a-black-gold-affair-at-myth-nightclub/'};
const BY_VENUE={'Ponte Vedra Concert Hall':'https://www.pvconcerthall.com/','St. Augustine Amphitheatre':'https://www.theamp.com/',
'The Original Cafe Eleven':'https://www.originalcafe11.com/','The Original Café Eleven':'https://www.originalcafe11.com/','Original Cafe Eleven':'https://www.originalcafe11.com/',
'300 Water St':'https://www.jacksonvillecenterfortheperformingarts.com/','323 E Bay St.':DECCA,'1028 Park Street':'https://fivejax.com/','3130 Hartley Road':'https://www.comedyzone.com/',
'Third Space Improv':THIRD,'Colonial Oak Music Park':'https://www.thecolonialoakmusicpark.com/','Lightner Museum':'https://lightnermuseum.org/'};
// more venues, by the name or address the calendar uses
const FT='https://www.floridatheatre.com/events',D=FT+'/detail/',MOSE='https://fortmose.org/',GTM='https://gtmnerr.org/calendars/',ART='https://www.staaa.org/',CM='https://www.grandbohemiancasamonica.com/',LMC='https://www.lincolnvillemuseum.org/',SHRINE='https://missionandshrine.org/',GATOR='https://www.alligatorfarm.com/',MOCA='https://mocajacksonville.unf.edu/',RAM='https://www.riversideartsmarket.org/',ARENA='http://www.jaxarena.com/',CQ='https://colonialquarter.com/',CC='https://www.firstcoastcomedy.com/',UNF='https://unfospreys.com/';
Object.assign(BY_VENUE,{
'The Waterworks':'https://historiccoastculture.com/event/','Fort Mose Historic State Park':MOSE,'Fort Mose State Park':MOSE,'Limelight Theatre':'https://www.limelight-theatre.org/',
'St. Augustine Art Association':ART,'St. Augustine Art Assocation':ART,'The Art House':'https://www.hisawyer.com/the-art-house-1','Ximenez-Fatio House Museum':'https://ximenezfatiohouse.org/',
'Peña-Peck House':'https://penapeckhouse.com/special-exhibit-and-events/','Anastasia State Park':'https://www.floridastateparks.org/anastasia','Colonial Quarter':CQ,'Colonial Quarter Museum':CQ,
'St. Augustine Lighthouse & Maritime Museum':'https://www.staugustinelighthouse.org/events/','GTM Research Reserve':GTM,'GTM Research Reserve Trailhead':GTM,'GTM Research Reserve’s Trailhead Pavilion':GTM,
'St. Augustine Sailing':'https://www.sta-sail.com/','Spinster Abbott\'s':'https://www.spinsterabbotts.com/','Black Raven Pirate Ship':'https://blackravenadventures.com/','Lincolnville Museum & Cultural Center':LMC,'The Lincolnville Museum and Cultural Center':LMC,
'Grand Bohemian Casa Monica St. Augustine':CM,'Grand Bohemian Casa Monica, St. Augustine':CM,'St. Augustine Alligator Farm':GATOR,'St. Augustine Alligator Farm Zoological Park':GATOR,'Fountain of Youth Archaeological Park':'https://www.fountainofyouthflorida.com/',
'Mission Nombre de Dios':SHRINE,'National Shrine of Our Lady of La Leche at Mission Nombre de Dios':SHRINE,'Schooner Freedom Charters':'https://schoonerfreedom.com/','Florida Water Tours':'https://floridawatertour.com/','Beerhammers Haunted Spirits':'https://ghostaugustine.com/',
'Cafe Eleven':'https://www.originalcafe11.com/','The Colonial Oak Music Park':'https://www.thecolonialoakmusicpark.com/',
'11852 UNF Drive':UNF,'1 UNF Dr. bldg 61 room 1200':UNF,'301 A Philip Randolph Blvd.':'https://www.milb.com/jacksonville/schedule','300 A Philip Randolph Blvd.':ARENA,'300 A Philip Randolph Blvd':ARENA,
'829 Riverside Ave.':'https://www.cummermuseum.org/','1528 Hendricks Avenue':'https://jaxlive.com/events/','1528 Hendricks Ave':'https://jaxlive.com/events/','2032 San Marco Blvd':'https://www.theatrejax.com/','333 N. Laura St':MOCA,'333 N Laura St.':MOCA,
'12000 Beach Blvd.':'https://www.alhambrajax.com/','370 Zoo Pkwy':'https://www.jacksonvillezoo.org/','11964 Mandarin Rd.':'http://www.mandarinmuseum.net/','715 Riverside Ave.':RAM,'715 Riverside Ave':RAM,'2292 Mayport Road':CC,
'0 Atlantic Blvd, Neptune Beach':'https://www.nbaw.org/','1000 Water St':'http://www.primefosborn.com/','829 N Davis St.':'http://www.ritzjacksonville.com/','1028 Park Street , FL':'https://fivejax.com/'});
Object.assign(BY_EVENT,{
'a-drag-queen-christmas':D+'a-drag-queen-christmas','straight-no-chaser':D+'straight-no-chaser','nutcracker-magical-christmas-ballet-jacksonville':D+'nutcracker-magical-christmas-ballet-3','mike-delguidice':D+'mike-delguidice','elvis-birthday-bash':D+'elvis-birthday-bash-3','space-oddity':D+'space-oddity',
'bachman-turner-overdrive':D+'bachman-turner-overdrive','pink-martini':D+'pink-martini-2','the-string-cheese-incident':D+'the-string-cheese-incident','mutts-gone-nuts':D+'mutts-gone-nuts-1','mania-the-abba-tribute':D+'mania-the-abba-tribute-3','leonid-friends':D+'leonid-friends-2',
'first-friday-artwalk':'https://www.staaa.org/art-galleries-of-st-augustine/','saint-augustine-film-festival':'https://staugfilmfest.com/','gtm-research-reserve-beach-clean-up':GTM,
'flight-to-freedom':'https://fortmose.org/flight-to-freedom','deck-the-chairs':'https://deckthechairs.org/','ironman-jacksonville':'https://www.ironman.com/races/im-jacksonville','annual/collectivecon':'http://www.collectivecon.com/','shakedown-citi-at-jack-rabbits-live-grateful-dead-tribute':'https://jaxlive.com/events/'});
// Florida Theatre shows, matched to the theater's 2026-27 schedule
const FT_SHOWS=['winehoused','the-sixties-show','gregory-porter','step-afrika-2','yacht-rock-revue','young-strange-delusionists','chris-botti','jimmy-buffett-tribute-show','38-special','serenade','april-wine','orchestra-noir','mj-live','stayin-alive','rupauls-drag-race','napoleon-dynamite-live','marty-stuart','the-temptations','charlie-berens','yamato','terry-fator','little-river-band','neil-diamond-celebration','travis-tritt','tusk','gianmarco-soresi','bianca-del-rio','an-evening-with-neil-degrasse-tyson','dusty-slay','get-the-led-out','ednita-nazario','scott-bradlee','the-righteous-brothers','forever-k-pop','brit-floyd','paul-anka','swan-lake','jeff-arcuri','history-of-rb','the-psychedelic-furs','ben-folds-five','brian-culbertson','terminator-2','afro-cuban-all-stars','michael-blaustein','voyage','one-night-of-queen','happy-together-tour-2027','jimmy-carr-2'];
for(const x of FT_SHOWS)BY_EVENT[x]??=FT;
// events known by who presents them, wherever they are held
const BY_NAME=[[/^Jacksonville Icemen/,'https://jacksonvilleicemen.com/'],[/Jacksonville Waves/,'https://wavesupshot.com/'],[/^Theatreworks:/,FT+'/theatreworks'],[/ - Jacksonville$/,'https://www.comedyzone.com/'],
[/^(The Blue Show|The Main Event|Spotlight: A Showcase|Full Disclosure|Front and Center)/,CC],[/^Fort Mose Jazz/,'https://www.discoverfortmose.com/'],[/^EMMA Concert/,'https://emmaconcerts.com/'],[/^St\. Augustine Music Festival/,'https://staugustinemusicfestival.org/'],
[/^Beaches Fine Arts Series/,'https://www.beachesfinearts.org/'],[/Seawalk Music Festival/,'http://www.communityfirstseawalkmusicfest.com/'],[/First Coast Opera/,'https://www.firstcoastopera.org/'],[/^Searle/,'https://hfm.club/about/events/searles-raid-for-visitors/'],[/^Drake/,'https://hfm.club/about/mom/drakes-raid-for-participants/'],
[/Spanish Food & Wine/,'https://spanishwinefestival.com/'],[/Kingfish Shootout/,'https://www.oldschoolkingfish.com/'],[/Game Fish Association Kingfish/,'https://www.acgfa.com/our-tournaments/kingfish-challenge/'],[/^Run for Peace/,'https://www.runforpeace5k.org/'],[/Hastings Boulevard Car Show/,'https://www.facebook.com/hastingsboulevardcarshow'],[/Fort Mose Golf/,MOSE],[/at Caf[eé] Eleven$/,'https://www.originalcafe11.com/']];
// tells the venue's own analytics that the visitor came from the guide
const tag=u=>u+(u.includes('?')?'&':'?')+'utm_source=guestinsidersguide&utm_medium=referral';
window.gigEventLinks=BY_EVENT;window.gigTag=tag;
if(window.GIG_EVENTS)for(const e of GIG_EVENTS.items){
  e.src=e.u;e.slug=e.u.split('/events/')[1].replace(/\/$/,'');
  const u=BY_EVENT[e.slug]||(BY_NAME.find(([r])=>r.test(e.n))||[])[1]||BY_VENUE[e.v];if(u)e.u=tag(u);
  // sailing details from the operators' own schedules
  if(e.slug==='sunset-night-of-lights')e.t='4:15–6:15 pm';
  if(e.slug==='black-raven-nights-of-lights'){e.t='4–6 pm';e.x=e.x.map(x=>x.replace('2027-01-17','2027-01-08'))}
}
}

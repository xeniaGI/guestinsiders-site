// Every Guest Insiders city. Add a city here and it appears in the header picker,
// the globe, the All cities page and its own coming-soon page (city.html?c=slug).
// status: 'live' links to the city's guide; 'soon' opens its coming-soon page.
window.GIG_CITIES=[
{slug:'st-augustine',n:'St. Augustine',st:'Florida',ab:'FL',lat:29.90,lon:-81.31,status:'live',home:'st-augustine.html',img:'hero-bay-lights',tag:'America’s oldest city'},
{slug:'vilano-beach',n:'Vilano Beach',st:'Florida',ab:'FL',lat:29.92,lon:-81.30,status:'soon',tag:'A quiet barrier-island beach just north of St. Augustine',cats:['Eat & drink','Things to do','Beaches & water']},
{slug:'jax-beach',n:'Jax Beach',st:'Florida',ab:'FL',lat:30.29,lon:-81.39,status:'preview',home:'jax-beach.html',img:'city-jax-beach',cr:'Quintin Soloviev, CC BY 4.0',tag:'Jacksonville, Neptune and Atlantic Beach',cats:['Eat & drink','Things to do','Beaches & water']},
{slug:'daytona-beach',n:'Daytona Beach',st:'Florida',ab:'FL',lat:29.21,lon:-81.02,status:'soon',tag:'The beach, the boardwalk and the Speedway',cats:['Eat & drink','Things to do','Beaches & water']},
{slug:'tampa',n:'Tampa',st:'Florida',ab:'FL',area:'Tampa Bay',lat:27.95,lon:-82.46,status:'soon',tag:'The Riverwalk, Ybor City and the bay',cats:['Eat & drink','Things to do','On the water']},
{slug:'st-pete',n:'St. Pete',st:'Florida',ab:'FL',area:'Tampa Bay',lat:27.77,lon:-82.64,status:'preview',home:'st-pete.html',img:'city-st-pete',cr:'Myotus, CC0',tag:'St. Petersburg and the Gulf beaches',cats:['Eat & drink','Things to do','Beaches & water']},
{slug:'clearwater',n:'Clearwater',st:'Florida',ab:'FL',area:'Tampa Bay',lat:27.97,lon:-82.80,status:'preview',home:'clearwater.html',img:'city-clearwater',cr:'Ken Cheung, Unsplash',tag:'Clearwater Beach and downtown',cats:['Eat & drink','Things to do','Beaches & water']},
{slug:'sarasota',n:'Sarasota',st:'Florida',ab:'FL',lat:27.34,lon:-82.53,status:'soon',tag:'Siesta Key, St. Armands and the arts',cats:['Eat & drink','Things to do','Beaches & water']},
{slug:'fort-myers',n:'Fort Myers',st:'Florida',ab:'FL',lat:26.64,lon:-81.87,status:'soon',tag:'The River District, the Edison and Ford estates and the Gulf beaches',cats:['Eat & drink','Things to do','Beaches & water']},
{slug:'fort-lauderdale',n:'Fort Lauderdale',st:'Florida',ab:'FL',lat:26.12,lon:-80.14,status:'soon',tag:'Las Olas, the beach and the canals',cats:['Eat & drink','Things to do','Beaches & water']},
{slug:'miami',n:'Miami',st:'Florida',ab:'FL',lat:25.76,lon:-80.19,status:'soon',tag:'South Beach, Wynwood and Little Havana',cats:['Eat & drink','Things to do','Beaches & water']},
{slug:'key-west',n:'Key West',st:'Florida',ab:'FL',lat:24.56,lon:-81.78,status:'preview',home:'key-west.html',img:'city-key-west',cr:'Zoshua Colah, Unsplash',tag:'Old Town, the Seaport and the Southernmost Point',
  cats:['Eat & drink','Things to do','On the water']},
{slug:'savannah',n:'Savannah',st:'Georgia',ab:'GA',lat:32.08,lon:-81.09,status:'soon',tag:'Squares, River Street and Southern charm',cats:['Eat & drink','Things to do','Tours']},
{slug:'charleston',n:'Charleston',st:'South Carolina',ab:'SC',lat:32.78,lon:-79.93,status:'soon',tag:'King Street, the Battery and the Lowcountry',cats:['Eat & drink','Things to do','Beaches & water']},
{slug:'new-orleans',n:'New Orleans',st:'Louisiana',ab:'LA',lat:29.95,lon:-90.07,status:'preview',home:'new-orleans.html',img:'city-new-orleans',cr:'Stella He, Unsplash',tag:'The French Quarter and beyond',cats:['Eat & drink','Things to do','Music & nightlife']}];
// live: open to everyone; preview: built guide (shown as a live guide); soon: coming-soon page
window.GIG_OPEN=c=>c.status!=='soon';
window.GIG_LABEL=c=>({live:'Live guide',preview:'Live guide',soon:'Coming soon'})[c.status];
// "Tampa, FL"
window.GIG_WHERE=c=>c.ctry?(c.ctry===c.n?c.n:c.n+', '+c.ctry):c.n+', '+c.ab;
window.GIG_CITY_URL=c=>GIG_OPEN(c)?c.home:'city.html?c='+c.slug;

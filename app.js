const aotyRows = [
  [1997, "The Score", "Fugees", false],
  [1999, "The Miseducation of Lauryn Hill", "Lauryn Hill", true],
  [2001, "The Marshall Mathers LP", "Eminem", false],
  [2002, "Stankonia", "OutKast", false],
  [2003, "The Eminem Show", "Eminem", false],
  [2003, "Nellyville", "Nelly", false],
  [2004, "Speakerboxxx/The Love Below", "OutKast", true],
  [2004, "Under Construction", "Missy Elliott", false],
  [2005, "The College Dropout", "Kanye West", false],
  [2006, "Late Registration", "Kanye West", false],
  [2008, "Graduation", "Kanye West", false],
  [2009, "Tha Carter III", "Lil Wayne", false],
  [2011, "Recovery", "Eminem", false],
  [2016, "To Pimp a Butterfly", "Kendrick Lamar", false],
  [2017, "Views", "Drake", false],
  [2018, "4:44", "Jay-Z", false],
  [2019, "Invasion of Privacy", "Cardi B", false],
  [2022, "Donda", "Kanye West", false],
  [2023, "Mr. Morale & the Big Steppers", "Kendrick Lamar", false],
];

const categorySlots = year => year <= 2018 ? 5 : year <= 2021 ? 8 : year <= 2023 ? 10 : 8;
const annualRapCounts = new Map();
for (const [year] of aotyRows) annualRapCounts.set(year, (annualRapCounts.get(year) || 0) + 1);
const aotyWins = new Set([1999, 2004]);
const aotyCeremonyWinners = [
  [1990,"Nick of Time","Bonnie Raitt"], [1991,"Back on the Block","Quincy Jones"],
  [1992,"Unforgettable... with Love","Natalie Cole"], [1993,"Unplugged","Eric Clapton"],
  [1994,"The Bodyguard – Original Soundtrack Album","Whitney Houston"], [1995,"MTV Unplugged","Tony Bennett"],
  [1996,"Jagged Little Pill","Alanis Morissette"], [1997,"Falling into You","Céline Dion"],
  [1998,"Time Out of Mind","Bob Dylan"], [1999,"The Miseducation of Lauryn Hill","Lauryn Hill"],
  [2000,"Supernatural","Santana"], [2001,"Two Against Nature","Steely Dan"],
  [2002,"O Brother, Where Art Thou? – Soundtrack","Various Artists"], [2003,"Come Away with Me","Norah Jones"],
  [2004,"Speakerboxxx/The Love Below","OutKast"], [2005,"Genius Loves Company","Ray Charles"],
  [2006,"How to Dismantle an Atomic Bomb","U2"], [2007,"Taking the Long Way","Dixie Chicks"],
  [2008,"River: The Joni Letters","Herbie Hancock"], [2009,"Raising Sand","Robert Plant & Alison Krauss"],
  [2010,"Fearless","Taylor Swift"], [2011,"The Suburbs","Arcade Fire"], [2012,"21","Adele"],
  [2013,"Babel","Mumford & Sons"], [2014,"Random Access Memories","Daft Punk"],
  [2015,"Morning Phase","Beck"], [2016,"1989","Taylor Swift"], [2017,"25","Adele"],
  [2018,"24K Magic","Bruno Mars"], [2019,"Golden Hour","Kacey Musgraves"],
  [2020,"When We All Fall Asleep, Where Do We Go?","Billie Eilish"], [2021,"Folklore","Taylor Swift"],
  [2022,"We Are","Jon Batiste"], [2023,"Harry’s House","Harry Styles"], [2024,"Midnights","Taylor Swift"],
  [2025,"Cowboy Carter","Beyoncé"], [2026,"Debí Tirar Más Fotos","Bad Bunny"]
];

// Generated from the permitted local songs_normalize.csv by
// scripts/build_spotify_summaries.py. The source CSV is not bundled while its
// course instructor reports redistribution permission for the class package. Counts describe rows/tags in a curated sample.
const spotifyData = window.rapRecognitionSpotify;
if (!spotifyData) throw new Error("Missing generated Spotify summaries. See README.md for rebuild instructions.");
const spotify = spotifyData.yearly.map(row => ({
  year: row.year, total: row.total, rap: row.rap, share: row.share
}));
const artistRows = spotifyData.artistTop;
const genreRows = spotifyData.genreTags;
const genrePopularityRows = spotifyData.genrePopularity;
const artistPeriodRows = spotifyData.artistPeriodTop10;

const criticLeaders = [
  [1990,"Public Enemy","Fear of a Black Planet",92,8,"Political hip-hop",true],
  [1991,"Massive Attack","Blue Lines",96,7,"Trip-hop",false],
  [1992,"R.E.M.","Automatic for the People",97,6,"Alternative rock",false],
  [1993,"Wu-Tang Clan","Enter the Wu-Tang (36 Chambers)",96,9,"Hip-hop",true],
  [1994,"Soundgarden","Superunknown",97,7,"Grunge / alternative rock",false],
  [1995,"Pulp","Different Class",92,11,"Britpop",false],
  [1996,"DJ Shadow","Endtroducing.....",93,15,"Instrumental hip-hop",true],
  [1997,"Radiohead","OK Computer",95,16,"Alternative rock",false],
  [1998,"Lucinda Williams","Car Wheels on a Gravel Road",90,11,"Alt-country / Americana",false],
  [1999,"The Magnetic Fields","69 Love Songs",91,15,"Indie pop",false],
  [2000,"OutKast","Stankonia",90,16,"Southern hip-hop",true],
  [2001,"Wilco","Yankee Hotel Foxtrot",91,17,"Indie rock",false],
  [2002,"The Streets","Original Pirate Material",88,16,"UK garage / UK hip-hop",true],
  [2003,"Dizzee Rascal","Boy in da Corner",89,20,"Grime / UK hip-hop",true],
  [2004,"Brian Wilson","SMiLE",92,19,"Baroque pop",false],
  [2005,"Sufjan Stevens","Illinois",92,28,"Chamber pop / folk",false],
  [2006,"Tom Waits","Orphans: Brawlers, Bawlers & Bastards",89,22,"Singer-songwriter / blues",false],
  [2007,"Burial","Untrue",92,17,"Future garage / dubstep",false],
  [2008,"Fleet Foxes","Fleet Foxes",88,29,"Indie folk",false],
  [2009,"Animal Collective","Merriweather Post Pavilion",91,39,"Indietronica / psychedelic pop",false],
  [2010,"Kanye West","My Beautiful Dark Twisted Fantasy",91,47,"Pop rap / experimental hip-hop",true],
  [2011,"PJ Harvey","Let England Shake",88,45,"Art rock / folk rock",false],
  [2012,"Frank Ocean","channel ORANGE",90,44,"Alternative R&B / neo-soul",false],
  [2013,"my bloody valentine","m b v",87,43,"Shoegaze / dream pop",false],
  [2014,"D'Angelo and The Vanguard","Black Messiah",92,32,"Neo-soul",false],
  [2015,"Kendrick Lamar","To Pimp a Butterfly",95,47,"Conscious hip-hop / jazz rap",true],
  [2016,"Nick Cave & The Bad Seeds","Skeleton Tree",91,40,"Singer-songwriter / art rock",false],
  [2017,"Kendrick Lamar","DAMN.",93,44,"Conscious hip-hop",true],
  [2018,"IDLES","Joy as an Act of Resistance.",88,36,"Post-punk / post-hardcore",false],
  [2019,"Nick Cave and the Bad Seeds","Ghosteen",93,37,"Singer-songwriter / ambient",false],
  [2020,"Fiona Apple","Fetch the Bolt Cutters",93,35,"Art pop / singer-songwriter",false],
  [2021,"Self Esteem","Prioritise Pleasure",93,17,"Electropop / art pop",false],
  [2022,"Black Country, New Road","Ants From Up There",88,34,"Art rock / post-rock",false],
  [2023,"Mitski","The Land Is Inhospitable and So Are We",88,34,"Indie folk / chamber pop",false],
  [2024,"The Cure","Songs of a Lost World",91,34,"Gothic rock / alternative rock",false],
  [2025,"ROSALÍA","LUX",93,24,"Art pop / classical crossover",false]
];

const opinionGenres = [
  { name: "Rap / hip-hop", values: [23, 28, 21, 21, 8] },
  { name: "Pop", values: [27, 48, 13, 4, 7] },
  { name: "Classic rock", values: [43, 39, 10, 3, 6] },
  { name: "Country", values: [28, 41, 15, 9, 7] }
];
const opinionLabels = ["Love it", "Like it", "Dislike it", "Hate it", "Not sure"];
const opinionClasses = ["stack-love", "stack-like", "stack-dislike", "stack-hate", "stack-unsure"];

const timeline = [
  { date: "APR 19", title: "Push Ups", artist: "Drake", note: "Official release. The track had circulated online earlier in April; the chart uses the official release date." },
  { date: "APR 19", title: "Taylor Made Freestyle", artist: "Drake", note: "A second release followed on the same day, extending the exchange and bringing outside voices into the conversation." },
  { date: "APR 30", title: "Euphoria", artist: "Kendrick Lamar", note: "Kendrick’s first full response of this sequence became a major turning point in the public discussion." },
  { date: "MAY 3", title: "6:16 in LA", artist: "Kendrick Lamar", note: "A short release arrived on the same day as Drake’s next major track." },
  { date: "MAY 3", title: "Family Matters", artist: "Drake", note: "Drake answered with a longer release. The rapid pace made the sequence feel like a live event." },
  { date: "MAY 3", title: "Meet the Grahams", artist: "Kendrick Lamar", note: "Kendrick released another response shortly after “Family Matters.” We omit the tracks’ personal claims and lyrics here." },
  { date: "MAY 4", title: "Not Like Us", artist: "Kendrick Lamar", note: "The song quickly became the most widely recognized track from the battle and later appeared in the Super Bowl halftime show." },
  { date: "MAY 5", title: "The Heart Part 6", artist: "Drake", note: "Drake’s response became the final major release in the rapid exchange tracked here." }
];

function renderStats() {
  const slots = Array.from({ length: 36 }, (_, i) => categorySlots(1990 + i)).reduce((a, b) => a + b, 0);
  const rapNoms = aotyRows.length;
  const rapCriticLeaders = criticLeaders.filter(row => row[6]).length;
  const criticYears = criticLeaders.length;
  const ceremonyCount = 36; // measured Grammy window: 1990–2025
  const stats = [
    [`${rapNoms} / ${slots}`, `rap-led AOTY nomination slots · ${(rapNoms / slots * 100).toFixed(1)}%`],
    [`${aotyWins.size} / ${ceremonyCount}`, `rap-led Album of the Year wins · ${(aotyWins.size / ceremonyCount * 100).toFixed(1)}%`],
    [`${rapCriticLeaders} / ${criticYears}`, `rap / hip-hop-led critics’ chart leaders · ${(rapCriticLeaders / criticYears * 100).toFixed(0)}%`]
  ];
  const root = document.getElementById("grammy-stats");
  root.innerHTML = stats.map(([number, label]) => `<div class="stat"><strong>${number}</strong><span>${label}</span></div>`).join("");
  root.setAttribute("aria-label", `${rapNoms} rap-led nominations out of ${slots} slots and ${aotyWins.size} rap-led wins in 36 measured ceremonies, 1990–2025`);
  renderGenreContext();
}

function renderGenreContext() {
  const slots = Array.from({ length: 36 }, (_, index) => categorySlots(1990 + index)).reduce((sum, value) => sum + value, 0);
  const rapNominations = aotyRows.length;
  const otherNominations = slots - rapNominations;
  const rapWins = aotyWins.size;
  const otherWins = 36 - rapWins;
  const card = (label, nominations, wins) => {
    const share = nominations / slots * 100;
    const conversion = wins / nominations * 100;
    return `<article class="genre-rate-card"><span class="genre-rate-label">${label}</span><strong>${nominations} / ${slots}<small> nomination slots</small></strong><div class="genre-rate-track" aria-hidden="true"><i style="width:${share.toFixed(1)}%"></i></div><p><b>${share.toFixed(1)}%</b> of all AOTY slots</p><p><b>${wins} / ${nominations} (${conversion.toFixed(1)}%)</b> of nominated albums won AOTY</p></article>`;
  };
  document.getElementById("genre-rate-grid").innerHTML =
    card("Rap / hip-hop-coded", rapNominations, rapWins) +
    card("All other styles combined", otherNominations, otherWins);

  const groupFor = row => {
    if (row[6]) return "Rap / hip-hop";
    const style = row[5].toLowerCase();
    if (/r&b|soul/.test(style)) return "R&B / soul";
    if (/trip-hop|garage|dubstep|indietronica/.test(style)) return "Electronic / adjacent";
    if (/rock|grunge|shoegaze|post-punk|post-hardcore/.test(style)) return "Rock / alternative";
    if (/country|americana/.test(style)) return "Country / Americana";
    return "Pop / folk / singer-songwriter";
  };
  const groups = new Map();
  criticLeaders.forEach(row => {
    const label = groupFor(row);
    const group = groups.get(label) || { count: 0, score: 0 };
    group.count += 1;
    group.score += row[3];
    groups.set(label, group);
  });
  document.getElementById("genre-leader-summary").innerHTML = [...groups.entries()]
    .sort((a, b) => b[1].count - a[1].count || a[0].localeCompare(b[0]))
    .map(([label, group]) => `<tr><td>${label}</td><td>${group.count} / 36</td><td>${(group.count / 36 * 100).toFixed(1)}%</td><td>${(group.score / group.count).toFixed(1)} / 100</td></tr>`)
    .join("");
}

function renderAotyChart() {
  const root = document.getElementById("aoty-chart");
  const years = Array.from({ length: 36 }, (_, i) => 1990 + i);
  const width = 1080, height = 278, left = 44, right = 12, top = 18, bottom = 238;
  const plotWidth = width - left - right, plotHeight = bottom - top;
  const step = plotWidth / years.length, barWidth = Math.min(15, step * .58), scale = plotHeight / 10;
  const bars = years.map((year, index) => {
    const slots = categorySlots(year), rap = annualRapCounts.get(year) || 0;
    const x = left + index * step + (step - barWidth) / 2;
    const fullHeight = slots * scale, rapHeight = rap * scale, y = bottom - fullHeight;
    const titleRows = aotyRows.filter(row => row[0] === year).map(row => `${row[1]} — ${row[2]}`).join("; ");
    const titleText = titleRows ? `${year}: ${rap} rap-led nomination(s) of ${slots} available. ${titleRows}${aotyWins.has(year) ? " Includes the winner." : ""}` : `${year}: 0 rap-led nominations of ${slots} available.`;
    return `<g><title>${titleText}</title><rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barWidth}" height="${fullHeight.toFixed(1)}" rx="2" fill="#75695d" opacity=".58"/><rect x="${x.toFixed(1)}" y="${(bottom - rapHeight).toFixed(1)}" width="${barWidth}" height="${rapHeight.toFixed(1)}" rx="2" fill="#c56a42"/>${aotyWins.has(year) ? `<rect x="${x.toFixed(1)}" y="${(bottom - scale).toFixed(1)}" width="${barWidth}" height="${scale.toFixed(1)}" rx="2" fill="#e3b65b"/>` : ""}${rap ? `<text x="${(x + barWidth / 2).toFixed(1)}" y="${(bottom - rapHeight - 5).toFixed(1)}" text-anchor="middle">${rap}</text>` : ""}</g>`;
  }).join("");
  const labels = [1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025].map(year => {
    const idx = year - 1990, x = left + idx * step + step / 2;
    return `<text x="${x.toFixed(1)}" y="260" text-anchor="middle">${year}</text>`;
  }).join("");
  root.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="aoty-svg-title aoty-svg-desc"><title id="aoty-svg-title">Rap-led Album of the Year nominations by Grammy ceremony year</title><desc id="aoty-svg-desc">Bars compare the annual number of rap-led nominees with the total number of nomination slots. Rap received 19 of 205 available slots from 1990 through 2025, and two rap-led albums won in that 36-ceremony window. The 2026 winner appears only as context for the 2025 critics comparison.</desc><line x1="${left}" y1="${bottom}" x2="${width - right}" y2="${bottom}" stroke="#796d61" stroke-width="1"/><text x="${left - 10}" y="${(bottom - 5 * scale).toFixed(1)}" text-anchor="end">5</text><text x="${left - 10}" y="${(bottom - 10 * scale + 4).toFixed(1)}" text-anchor="end">10</text>${bars}${labels}</svg>`;
}

function renderAotyAwardTable() {
  const body = document.getElementById("aoty-award-table-body");
  body.innerHTML = aotyCeremonyWinners.slice().reverse().map(([year, album, artist]) => {
    const rapNominees = aotyRows.filter(row => row[0] === year).map(row => `${row[1]} — ${row[2]}`);
    const nomineeCell = year > 2025 ? "Nominations excluded from measured window" : rapNominees.length ? rapNominees.join("; ") : "—";
    return `<tr><td>${year}</td><td><strong>${artist}</strong> — <em>${album}</em></td><td>${nomineeCell}</td></tr>`;
  }).join("");
}

function renderCriticLinks() {
  const select = document.getElementById("critic-year");
  const years = criticLeaders.map(row => row[0]);
  select.innerHTML = years.map(year => `<option value="${year}" ${year === 2015 ? "selected" : ""}>${year}</option>`).join("");
  const update = () => {
    const year = Number(select.value);
    const row = criticLeaders.find(item => item[0] === year);
    const ceremonyYear = year + 1;
    const grammyWinner = aotyCeremonyWinners.find(item => item[0] === ceremonyYear);
    document.getElementById("critic-leader-display").innerHTML = `<div class="comparison-pair"><article class="comparison-card"><span>GRAMMY AOTY · CEREMONY ${ceremonyYear}</span><strong>${grammyWinner[2]} — <em>${grammyWinner[1]}</em></strong><small>Album of the Year winner</small></article><article class="comparison-card comparison-critic"><span>AOTY CRITIC RATING · RELEASE ${year}</span><strong>${row[1]} — <em>${row[2]}</em></strong><small>${row[3]}/100 · ${row[4]} reviews<br>${row[5]}</small></article></div>`;
  };
  select.addEventListener("change", update);
  update();
}

function renderCriticChart() {
  const root = document.getElementById("critic-leader-chart");
  const width = 1100, height = 288, left = 42, right = 10, top = 22, bottom = 238;
  const plotWidth = width - left - right, plotHeight = bottom - top;
  const step = plotWidth / criticLeaders.length, barWidth = Math.min(16, step * .55);
  const grid = [60, 80, 100].map(tick => {
    const y = bottom - tick / 100 * plotHeight;
    return `<line x1="${left}" y1="${y.toFixed(1)}" x2="${width - right}" y2="${y.toFixed(1)}" stroke="#5d5247"/><text x="${left - 8}" y="${(y + 3).toFixed(1)}" text-anchor="end">${tick}</text>`;
  }).join("");
  const bars = criticLeaders.map((row, index) => {
    const [year, artist, album, score, reviews, style, rap] = row;
    const x = left + index * step + (step - barWidth) / 2;
    const barHeight = score / 100 * plotHeight;
    const color = rap ? "#e3b65b" : "#877969";
    return `<g class="critic-bar" data-year="${year}"><title>${year} · ${artist}, ${album} · critic score ${score}/100 · ${reviews} reviews · ${style}${rap ? " · rap / hip-hop-led" : ""}</title><rect x="${x.toFixed(1)}" y="${(bottom - barHeight).toFixed(1)}" width="${barWidth.toFixed(1)}" height="${barHeight.toFixed(1)}" rx="2" fill="${color}"/></g>`;
  }).join("");
  const labels = criticLeaders.filter(([year]) => year % 5 === 0 || year === 2025).map(([year]) => {
    const index = year - 1990, x = left + index * step + step / 2;
    return `<text x="${x.toFixed(1)}" y="260" text-anchor="middle">${year}</text>`;
  }).join("");
  root.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="critic-title critic-desc"><title id="critic-title">Annual leaders on Album of the Year’s highest-rated critic chart, 1990–2025</title><desc id="critic-desc">Thirty-six bars show the displayed critic score, from 0 to 100, for the annual highest-rated album on Album of the Year’s critic chart. Gold bars are hip-hop or rap-led albums. Kendrick Lamar’s To Pimp a Butterfly leads the 2015 chart with 95 out of 100 from 47 critic reviews.</desc>${grid}${bars}${labels}</svg>`;
  root.querySelectorAll(".critic-bar").forEach(bar => {
    bar.addEventListener("click", () => {
      const select = document.getElementById("critic-year");
      select.value = bar.dataset.year;
      select.dispatchEvent(new Event("change"));
      select.focus();
    });
  });
}

function renderCriticTable() {
  const body = document.getElementById("critic-leader-table-body");
  body.innerHTML = criticLeaders.map(([year, artist, album, score, reviews, style, rap]) => `<tr><td>${year}</td><td><strong>${artist}</strong> — <em>${album}</em></td><td>${style}${rap ? " · rap / hip-hop-led" : ""}</td><td>${score} / 100 · ${reviews} reviews</td></tr>`).join("");
}

function renderSpotifyChart() {
  const root = document.getElementById("spotify-chart");
  const width = 760, height = 280, left = 42, right = 12, top = 20, bottom = 228;
  const plotWidth = width - left - right, plotHeight = bottom - top, max = 60;
  const step = plotWidth / spotify.length, barWidth = Math.min(20, step * .58);
  const grid = [0, 20, 40, 60].map(tick => {
    const y = bottom - tick / max * plotHeight;
    return `<line x1="${left}" y1="${y.toFixed(1)}" x2="${width - right}" y2="${y.toFixed(1)}" stroke="#d7cec2"/><text x="${left - 8}" y="${(y + 3).toFixed(1)}" text-anchor="end">${tick}%</text>`;
  }).join("");
  const bars = spotify.map((row, index) => {
    const x = left + index * step + (step - barWidth) / 2;
    const barHeight = row.share / max * plotHeight, y = bottom - barHeight;
    return `<g><title>${row.year}: ${row.rap} of ${row.total} listed tracks tagged rap, hip-hop, or trap (${row.share.toFixed(1)}%).</title><rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barWidth.toFixed(1)}" height="${barHeight.toFixed(1)}" rx="2" fill="#9e4f32"/></g>`;
  }).join("");
  const labels = spotify.filter((_, i) => i % 2 === 0).map(row => {
    const idx = row.year - 2000, x = left + idx * step + step / 2;
    return `<text x="${x.toFixed(1)}" y="250" text-anchor="middle">${row.year}</text>`;
  }).join("");
  const totalRows = spotify.reduce((a, row) => a + row.total, 0);
  const rapRows = spotify.reduce((a, row) => a + row.rap, 0);
  const overall = rapRows / totalRows * 100;
  document.getElementById("spotify-overall-tag").textContent = `${overall.toFixed(1)}% overall`;
  document.getElementById("spotify-row-audit").textContent = `The source has ${spotifyData.source.rawRows.toLocaleString()} raw rows; exact full-row deduplication leaves ${spotifyData.source.deduplicatedRows.toLocaleString()}, and filtering to 2000–2019 leaves ${spotifyData.source.analysisRows.toLocaleString()}.`;
  const low = spotify.reduce((a, row) => row.share < a.share ? row : a, spotify[0]);
  const high = spotify.reduce((a, row) => row.share > a.share ? row : a, spotify[0]);
  root.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="spotify-title spotify-desc"><title id="spotify-title">Share of Spotify Top Hits rows with rap, hip-hop, or trap tags by year</title><desc id="spotify-desc">Across ${totalRows.toLocaleString()} deduplicated listed tracks from 2000 through 2019, ${rapRows} carried a rap-related genre tag (${overall.toFixed(1)}%). The yearly share ranged from ${low.share.toFixed(1)}% in ${low.year} to ${high.share.toFixed(1)}% in ${high.year}.</desc>${grid}${bars}${labels}</svg>`;
}

function renderArtists() {
  const root = document.getElementById("artist-chart");
  const max = Math.max(...artistRows.map(row => row.count));
  const tied = artistRows.filter(row => row.count === max).map(row => row.name);
  document.getElementById("artist-tie-note").textContent = `${tied.join(" and ")} tie for the most appearances at ${max} rows; tied names are alphabetized. These are source credit strings. `;
  root.innerHTML = artistRows.map(({name, count}) => `<div class="artist-row"><span class="artist-name">${name}</span><div class="artist-track" role="img" aria-label="${name}: ${count} appearances"><div class="artist-fill" style="width:${count / max * 100}%"></div></div><span class="artist-count">${count}</span></div>`).join("");
}

function renderArtistPeriods() {
  const root = document.getElementById("artist-period-chart");
  const periods = [...new Set(artistPeriodRows.map(row => row.period))];
  root.innerHTML = periods.map(period => {
    const candidates = artistPeriodRows.filter(row => row.period === period);
    const cutoff = candidates[Math.min(4, candidates.length - 1)]?.count ?? 0;
    const rows = candidates.filter(row => row.count >= cutoff);
    const [start, end] = period.split("-");
    const shortPeriod = `${start}–${end.slice(-2)}`;
    return `<section class="artist-period-column"><h4>${shortPeriod}</h4><ol>${rows.map(row => `<li><span class="period-artist">${row.name}</span><span class="period-count">${row.count}</span></li>`).join("")}</ol></section>`;
  }).join("");
}

function renderGenreTags() {
  const root = document.getElementById("genre-chart");
  const display = { "hip hop": "Hip-hop", "Dance/Electronic": "Dance / electronic", "Folk/Acoustic": "Folk / acoustic", "World/Traditional": "World / traditional" };
  const rows = genreRows.slice(0, 10);
  const max = Math.max(...rows.map(row => row.count));
  root.innerHTML = rows.map(({tag, count}) => {
    const label = display[tag] || `${tag[0].toUpperCase()}${tag.slice(1)}`;
    return `<div class="artist-row"><span class="artist-name">${label}</span><div class="artist-track" role="img" aria-label="${label}: ${count} tagged track rows"><div class="artist-fill" style="width:${count / max * 100}%"></div></div><span class="artist-count">${count}</span></div>`;
  }).join("");
}

function renderGenreScores() {
  const root = document.getElementById("genre-score-chart");
  const display = { "hip hop": "Hip-hop", "Dance/Electronic": "Dance / electronic", "Folk/Acoustic": "Folk / acoustic", "World/Traditional": "World / traditional" };
  const rows = genrePopularityRows.filter(row => row.n >= 60).slice(0, 7);
  const hiphop = genrePopularityRows.find(row => row.tag.toLowerCase() === "hip hop");
  const pop = genrePopularityRows.find(row => row.tag.toLowerCase() === "pop");
  document.getElementById("genre-score-note").textContent = hiphop && pop
    ? `Hip-hop-tagged rows average ${hiphop.mean.toFixed(2)} (n=${hiphop.n.toLocaleString()}); pop-tagged rows average ${pop.mean.toFixed(2)} (n=${pop.n.toLocaleString()}).`
    : "See the full table for the per-tag sample sizes and means.";
  root.innerHTML = rows.map(({tag, n, mean}) => {
    const label = display[tag] || `${tag[0].toUpperCase()}${tag.slice(1)}`;
    return `<div class="artist-row score-row"><span class="artist-name">${label}</span><div class="score-track" role="img" aria-label="${label}: mean score ${mean.toFixed(1)} out of 100 across ${n} tagged tracks"><div class="score-fill" style="width:${mean}%"></div></div><span class="artist-count">${mean.toFixed(1)} · ${n}</span></div>`;
  }).join("");
}

function renderOpinions() {
  const root = document.getElementById("opinion-chart");
  const rows = opinionGenres.map(genre => {
    const total = genre.values.reduce((a, b) => a + b, 0);
    const spans = genre.values.map((value, index) => {
      const width = value / total * 100;
      const label = width >= 9 ? `${value}%` : "";
      return `<span class="${opinionClasses[index]}" style="width:${width.toFixed(2)}%" title="${opinionLabels[index]}: ${value}%">${label}</span>`;
    }).join("");
    const valueText = genre.values.map((value, index) => `${opinionLabels[index]} ${value}%`).join(", ");
    return `<div class="opinion-row"><span class="opinion-label">${genre.name}</span><div class="stacked-bar" role="img" aria-label="${genre.name}: ${valueText}">${spans}</div></div>`;
  }).join("");
  const legend = opinionLabels.map((label, index) => `<span><i class="${opinionClasses[index]}"></i>${label}</span>`).join("");
  root.innerHTML = `${rows}<div class="opinion-legend">${legend}</div>`;
}

function renderBeefChart(currentIndex = 0) {
  const root = document.getElementById("beef-chart");
  const status = document.getElementById("beef-chart-status");
  const width = 760, height = 300, left = 68, right = 178, top = 28, bottom = 226;
  const plotRight = width - right, plotHeight = bottom - top;
  const x1 = left, x2 = plotRight;
  const valueY = value => bottom - value / 40 * plotHeight;
  const samples = { startIndex: 2, endIndex: timeline.length - 1, kendrick: [26, 33], drake: [18, 21] };
  const grids = [0, 10, 20, 30, 40].map(value => {
    const y = valueY(value);
    return `<g><line x1="${left}" y1="${y}" x2="${plotRight}" y2="${y}" class="beef-gridline"/><text x="${left - 12}" y="${y + 3}" text-anchor="end">${value}%</text></g>`;
  }).join("");
  const lerp = ([a, b], t) => a + (b - a) * t;
  const fraction = currentIndex < samples.startIndex ? null : Math.max(0, Math.min(1, (currentIndex - samples.startIndex) / (samples.endIndex - samples.startIndex)));
  const markerX = fraction === null ? null : x1 + (x2 - x1) * fraction;
  const kNow = fraction === null ? null : lerp(samples.kendrick, fraction);
  const dNow = fraction === null ? null : lerp(samples.drake, fraction);
  const initialX = markerX ?? x1;
  const progress = `<line id="beef-tracker-line" x1="${initialX}" y1="${top}" x2="${initialX}" y2="${bottom}" class="beef-tracker-line"/><circle id="beef-tracker-kendrick" cx="${initialX}" cy="${valueY(kNow ?? samples.kendrick[0])}" r="7" class="beef-tracker-kendrick"/><circle id="beef-tracker-drake" cx="${initialX}" cy="${valueY(dNow ?? samples.drake[0])}" r="7" class="beef-tracker-drake"/>`;
  const lineK = `<path d="M ${x1} ${valueY(samples.kendrick[0])} L ${x2} ${valueY(samples.kendrick[1])}" class="beef-line-kendrick"/>`;
  const lineD = `<path d="M ${x1} ${valueY(samples.drake[0])} L ${x2} ${valueY(samples.drake[1])}" class="beef-line-drake"/>`;
  const points = `<circle cx="${x1}" cy="${valueY(samples.kendrick[0])}" r="5" class="beef-point-kendrick"/><circle cx="${x2}" cy="${valueY(samples.kendrick[1])}" r="5" class="beef-point-kendrick"/><circle cx="${x1}" cy="${valueY(samples.drake[0])}" r="5" class="beef-point-drake"/><circle cx="${x2}" cy="${valueY(samples.drake[1])}" r="5" class="beef-point-drake"/>`;
  const labels = `<text x="${x1 + 10}" y="${valueY(26) - 8}" class="beef-label-kendrick">26%</text><text x="${x1 + 10}" y="${valueY(18) + 14}" class="beef-label-drake">18%</text><text x="${plotRight + 12}" y="${valueY(33) + 4}" class="beef-label-kendrick">Kendrick · 33%</text><text x="${plotRight + 12}" y="${valueY(21) + 4}" class="beef-label-drake">Drake · 21%</text><text x="${x1}" y="255" class="beef-axis-label">MAY 1–2 · AFTER EUPHORIA</text><text x="${x2}" y="255" text-anchor="end" class="beef-axis-label">MAY 10–14 · AFTER RELEASE RUN</text>`;
  if (!root.querySelector("svg")) {
    root.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="beef-chart-title beef-chart-desc"><title id="beef-chart-title">YouGov snapshots of who hip-hop fans thought was ahead</title><desc id="beef-chart-desc">Kendrick Lamar rose from 26 to 33 percent between polls; Drake rose from 18 to 21 percent. A moving marker follows the selected timeline entry. Values between the two poll dates are illustrative linear interpolations, not survey observations.</desc>${grids}${lineD}${lineK}${points}${progress}${labels}</svg>`;
  }
  const trackerVisibility = fraction === null ? "hidden" : "visible";
  ["beef-tracker-line", "beef-tracker-kendrick", "beef-tracker-drake"].forEach(id => root.querySelector(`#${id}`).setAttribute("visibility", trackerVisibility));
  root.querySelector("#beef-tracker-line").setAttribute("x1", initialX);
  root.querySelector("#beef-tracker-line").setAttribute("x2", initialX);
  root.querySelector("#beef-tracker-kendrick").setAttribute("cx", initialX);
  root.querySelector("#beef-tracker-kendrick").setAttribute("cy", valueY(kNow ?? samples.kendrick[0]));
  root.querySelector("#beef-tracker-drake").setAttribute("cx", initialX);
  root.querySelector("#beef-tracker-drake").setAttribute("cy", valueY(dNow ?? samples.drake[0]));
  if (fraction === null) {
    status.textContent = "No poll snapshot yet at this point in the timeline. The first survey was fielded May 1–2.";
  } else if (fraction === 0) {
    status.textContent = `First poll snapshot after “Euphoria”: ${samples.kendrick[0]}% said Kendrick was ahead; ${samples.drake[0]}% said Drake.`;
  } else if (fraction === 1) {
    status.textContent = `Second poll snapshot after the rapid release run: ${samples.kendrick[1]}% said Kendrick was ahead; ${samples.drake[1]}% said Drake.`;
  } else {
    status.textContent = `Between polls · illustrative interpolation at this timeline point: about ${Math.round(kNow)}% Kendrick and ${Math.round(dNow)}% Drake. This is not a measured result.`;
  }
}

function renderTimeline() {
  const tabs = document.getElementById("timeline-track");
  const panel = document.getElementById("timeline-detail");
  tabs.innerHTML = timeline.map((track, index) => `<button class="timeline-tab" id="track-tab-${index}" type="button" role="tab" aria-controls="timeline-detail" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}" data-index="${index}"><span class="timeline-node" aria-hidden="true"></span><span class="timeline-date">${track.date}</span><span class="timeline-name">${track.title}</span></button>`).join("");
  const show = index => {
    const track = timeline[index];
    tabs.querySelectorAll(".timeline-tab").forEach((tab, i) => {
      tab.setAttribute("aria-selected", i === index ? "true" : "false");
      tab.tabIndex = i === index ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", `track-tab-${index}`);
    panel.innerHTML = `<div><span class="detail-byline">${track.date} · ${track.artist}</span><br><strong>“${track.title}”</strong></div><p>${track.note}</p>`;
    renderBeefChart(index);
  };
  tabs.addEventListener("click", event => {
    const button = event.target.closest(".timeline-tab");
    if (button) show(Number(button.dataset.index));
  });
  tabs.addEventListener("keydown", event => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const current = Number(document.activeElement.dataset.index || 0);
    const next = event.key === "Home" ? 0 : event.key === "End" ? timeline.length - 1 : (current + (event.key === "ArrowRight" ? 1 : -1) + timeline.length) % timeline.length;
    tabs.querySelector(`[data-index="${next}"]`).focus();
    show(next);
  });
  show(0);
}

function setupMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector("span").textContent = open ? "−" : "＋";
    nav.classList.toggle("open", open);
  });
  nav.addEventListener("click", event => {
    if (event.target.closest("a")) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.querySelector("span").textContent = "＋";
    }
  });
}

function initializeGrammySimulation() {
  const form = document.getElementById("grammy-simulation-form");
  const summary = document.getElementById("simulation-summary");
  const eligibleInput = document.getElementById("simulation-eligible-share");
  const nominationInput = document.getElementById("simulation-nomination-odds");
  const winInput = document.getElementById("simulation-win-odds");
  const observedNominations = aotyRows.length;
  const observedWins = aotyWins.size;
  const simulationYears = Array.from({ length: 36 }, (_, index) => 1990 + index);
  const simulationSlots = simulationYears.map(year => categorySlots(year));
  const slotTotal = simulationSlots.reduce((total, slots) => total + slots, 0);
  const replicates = 10000;
  const seed = 0x5EED2026;

  if (!form || !summary) return;
  if (simulationYears.length !== 36 || slotTotal !== 205) {
    summary.textContent = "The simulation stopped because its year window or slot total does not match the documented 1990–2025 record.";
    form.querySelector("button").disabled = true;
    return;
  }

  const compactNumber = value => Number(value).toFixed(2).replace(/\.?0+$/, "");
  const updateOutputs = () => {
    document.getElementById("simulation-eligible-share-output").textContent = eligibleInput.value + "%";
    document.getElementById("simulation-nomination-odds-output").textContent = compactNumber(nominationInput.value) + "×";
    document.getElementById("simulation-win-odds-output").textContent = compactNumber(winInput.value) + "×";
  };
  const seededRandom = initialSeed => {
    let state = initialSeed >>> 0;
    return () => {
      state += 0x6D2B79F5;
      let value = state;
      value = Math.imul(value ^ (value >>> 15), value | 1);
      value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
  };
  const percentile = (sorted, probability) => sorted[Math.floor((sorted.length - 1) * probability)];
  const summarize = values => {
    const sorted = [...values].sort((a, b) => a - b);
    return {
      mean: values.reduce((sum, value) => sum + value, 0) / values.length,
      low: percentile(sorted, 0.025),
      high: percentile(sorted, 0.975)
    };
  };
  const rangePosition = (observed, low, high) => {
    if (observed < low) return "below";
    if (observed > high) return "above";
    return "within";
  };

  function renderDistribution(containerId, values, observed, maximum, axisLabel, chartTitle) {
    const root = document.getElementById(containerId);
    const statistics = summarize(values);
    const proposedDomain = Math.max(observed + 2, Math.ceil(statistics.high * 1.2), 8);
    const domain = Math.min(maximum, proposedDomain);
    const width = 740, height = 286, left = 68, right = 24, top = 42, bottom = 220;
    const plotWidth = width - left - right, plotHeight = bottom - top, binCount = 22;
    const bins = Array(binCount).fill(0);
    values.forEach(value => {
      const index = Math.min(binCount - 1, Math.floor(value / domain * binCount));
      bins[Math.max(0, index)] += 1;
    });
    const highestBin = Math.max(...bins, 1);
    const bars = bins.map((count, index) => {
      const barWidth = plotWidth / binCount;
      const barHeight = count / highestBin * plotHeight;
      const x = left + index * barWidth + 1;
      const y = bottom - barHeight;
      return '<rect class="simulation-bar" x="' + x.toFixed(2) + '" y="' + y.toFixed(2) + '" width="' + Math.max(1, barWidth - 2).toFixed(2) + '" height="' + barHeight.toFixed(2) + '"><title>' + count + ' simulated runs</title></rect>';
    }).join("");
    const yTickValues = [0, Math.round(highestBin / 2), highestBin];
    const yGrid = yTickValues.map(count => {
      const y = bottom - count / highestBin * plotHeight;
      return '<g><line class="simulation-gridline" x1="' + left + '" y1="' + y + '" x2="' + (width - right) + '" y2="' + y + '"></line><text class="simulation-axis" x="' + (left - 7) + '" y="' + (y + 3) + '" text-anchor="end">' + count + '</text></g>';
    }).join("");
    const tickValues = [0, Math.round(domain / 2), domain];
    const grid = tickValues.map(value => {
      const x = left + value / domain * plotWidth;
      return '<g><line class="simulation-gridline" x1="' + x + '" y1="' + top + '" x2="' + x + '" y2="' + bottom + '"></line><text class="simulation-axis" x="' + x + '" y="' + (bottom + 18) + '" text-anchor="middle">' + value + '</text></g>';
    }).join("");
    const observedX = left + observed / domain * plotWidth;
    const observedLine = '<line class="simulation-observed" x1="' + observedX + '" y1="' + top + '" x2="' + observedX + '" y2="' + bottom + '"></line><text class="simulation-observed-label" x="' + observedX + '" y="17" text-anchor="' + (observedX > width * 0.76 ? "end" : "start") + '">Observed: ' + observed + '</text>';
    root.innerHTML = '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-labelledby="' + containerId + '-title ' + containerId + '-desc"><title id="' + containerId + '-title">' + chartTitle + '</title><desc id="' + containerId + '-desc">Histogram of ' + replicates + ' simulated counts. The vertical line marks the observed project count, ' + observed + '. The central 95 percent simulation range is ' + statistics.low + ' to ' + statistics.high + '.</desc>' + yGrid + grid + bars + observedLine + '<text class="simulation-axis-label" x="' + (left + plotWidth / 2) + '" y="' + (height - 8) + '" text-anchor="middle">' + axisLabel + '</text></svg>';
    return statistics;
  }

  function runScenario() {
    updateOutputs();
    const poolShare = Number(eligibleInput.value) / 100;
    const nominationOdds = Number(nominationInput.value);
    const winOdds = Number(winInput.value);
    const slotRapProbability = poolShare * nominationOdds / (1 - poolShare + poolShare * nominationOdds);
    const random = seededRandom(seed);
    const nominationTotals = [];
    const winTotals = [];

    for (let run = 0; run < replicates; run += 1) {
      let nominations = 0;
      let wins = 0;
      simulationSlots.forEach(slots => {
        let rapNominees = 0;
        for (let slot = 0; slot < slots; slot += 1) {
          if (random() < slotRapProbability) rapNominees += 1;
        }
        nominations += rapNominees;
        const denominator = (slots - rapNominees) + rapNominees * winOdds;
        const rapWinProbability = denominator === 0 ? 0 : rapNominees * winOdds / denominator;
        if (random() < rapWinProbability) wins += 1;
      });
      nominationTotals.push(nominations);
      winTotals.push(wins);
    }

    const nominations = renderDistribution("simulation-nomination-chart", nominationTotals, observedNominations, slotTotal, "Rap-led nomination slots in one simulated 36-year run", "Simulated rap-led nomination counts");
    const wins = renderDistribution("simulation-win-chart", winTotals, observedWins, simulationYears.length, "Rap-led wins in one simulated 36-year run", "Simulated rap-led win counts");
    const nominationPosition = rangePosition(observedNominations, nominations.low, nominations.high);
    const winPosition = rangePosition(observedWins, wins.low, wins.high);

    summary.innerHTML = '<p class="scenario-assumptions">Assumptions: ' + (poolShare * 100).toFixed(0) + '% rap-led eligible-pool share; nomination odds ×' + compactNumber(nominationOdds) + '; win odds ×' + compactNumber(winOdds) + '. The implied rap-led share of nomination slots is ' + (slotRapProbability * 100).toFixed(1) + '%.</p><div class="scenario-stat-grid"><div><span>Mean nominations</span><strong>' + nominations.mean.toFixed(1) + '</strong><small>95% scenario range: ' + nominations.low + '–' + nominations.high + '</small></div><div><span>Mean wins</span><strong>' + wins.mean.toFixed(1) + '</strong><small>95% scenario range: ' + wins.low + '–' + wins.high + '</small></div></div><p class="scenario-observed">Observed project counts: <strong>' + observedNominations + ' of ' + slotTotal + ' nomination slots</strong> and <strong>' + observedWins + ' of ' + simulationYears.length + ' wins</strong>. The observed nomination count is ' + nominationPosition + ' the simulated 95% range; the win count is ' + winPosition + ' it.</p><p class="scenario-caveat">This describes the selected model, not a probability that the Grammy record is fair or unfair. The unknown eligible-pool share can change the comparison substantially.</p>';
  }

  [eligibleInput, nominationInput, winInput].forEach(input => input.addEventListener("input", updateOutputs));
  form.addEventListener("submit", event => {
    event.preventDefault();
    runScenario();
  });
  updateOutputs();
  runScenario();
}

renderStats();
renderAotyChart();
renderAotyAwardTable();
renderCriticLinks();
renderCriticChart();
renderCriticTable();
renderSpotifyChart();
renderArtists();
renderArtistPeriods();
renderGenreTags();
renderGenreScores();
renderOpinions();
renderTimeline();
setupMenu();
initializeGrammySimulation();

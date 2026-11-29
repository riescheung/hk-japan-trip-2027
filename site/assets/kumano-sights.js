(() => {
  const bureau = "https://www.tb-kumano.jp/en/";
  const honguSource = `${bureau}kumano-kodo/world-heritage/kumano-hongu-taisha/`;
  const nachiSource = `${bureau}kumano-kodo/nakahechi/daimon-zaka/`;
  const ridgeSource = `${bureau}kumano-kodo/nakahechi/kogumotori-goe/`;
  const crossingSource = `${bureau}kumano-kodo/nakahechi/ogumotori-goe/`;
  const coast = "https://kamenoi-hotels.com/en/nachikatsuura/room/";
  const places = {
    forest: { title: "Forest & village walk · Hosshinmon to Hongu", label: "Forest start · Hosshinmon", kind: "must", mark: "1", x: 140, y: 110, photo: "fushiogami.jpg", source: `${bureau}kumano-kodo/nakahechi/tsugizakura-oji-to-kumano-hongu-taisha/hosshinmon-oji-to-kumano-hongu-taisha/`, when: "May 13 · arrival-day hike", body: "Walk about 7–7.5 km / 2–3 hours through forest and small settlements, including the Fushiogami viewpoint. Early train from Osaka to Kii-Tanabe, then a verified bus connection to the trailhead.", note: "Budget roughly 3–4.5 hours walking overall with the Hongu sights and village strolls. If transport runs late, use the arrival-day fallback rather than starting the forest walk late." },
    hongu: { title: "Grand shrine · Kumano Hongu Taisha", label: "Hongu shrine", kind: "must", mark: "2", x: 365, y: 150, photo: "hongu.jpg", source: honguSource, when: "May 13 · after the forest walk", body: "Visit the grand shrine at the end of the walk, then continue to the nearby giant torii. Allow around 30–45 minutes for the shrine as a planning estimate.", note: "Check admission/stamp-office hours and leave enough time to reach the inn for check-in and dinner." },
    torii: { title: "Giant gate in the fields · Oyunohara", label: "Giant torii", kind: "must", mark: "3", x: 370, y: 265, photo: "torii.jpg", source: honguSource, when: "May 13 · beside Hongu village", body: "The enormous torii and original shrine grounds are a short walk from Hongu shrine. Allow roughly 20–40 minutes, then bus/taxi to Yunomine for the first night.", note: "Do not add the steep Dainichi crossing after a late arrival. Flowers in the reference photo are not a guarantee of May conditions." },
    hyakken: { title: "Mountain-panorama lookout · Hyakken-gura", label: "Mountain-panorama lookout", kind: "must", mark: "4", x: 565, y: 335, photo: "hyakken-gura.jpg", source: ridgeSource, when: "May 14 · main mountain hiking day", body: "The forest opens onto layers of mountain ridges. This is a stop on the Kogumotori-goe hike, not a separate excursion. Bus/taxi to Ukegawa, then hike about 13 km / 4.5–6 hours to Koguchi.", note: "Roughly 670 m ascent and 690 m descent. Allow about 5–7 hours walking overall with lodge access. Carry a lunchbox and water; there are no mountain restaurants. The panorama depends on visibility." },
    mountain: { title: "Full mountain crossing · Ogumotori-goe", label: "Full mountain crossing", kind: "must", mark: "5", x: 890, y: 335, photo: "funami-jaya.jpg", source: crossingSource, when: "May 15 · hardest day, Koguchi to Nachi", body: "The full approximately 14 km / 7–9-hour traverse, with around 1,260 m ascent and 930 m descent. Forest, stonework, mountain passes and the Funami coastal lookout lead to Nachi. This is not a shorter out-and-back.", note: "Start early from Koguchi with an early/packed breakfast, lunchbox and safety gear. No easy mid-hike bus escape. Check weather and official trail closures. Photo: the Funami lookout, one part of this much longer stage." },
    nachi: { title: "Nachi shrine, red pagoda & waterfall", label: "Nachi sights · hiking finish", kind: "must", mark: "6", x: 915, y: 110, photo: "nachi.jpg", source: nachiSource, when: "May 15 · finish, then bus to the coast", body: "Finish the mountain crossing at the Nachi sanctuary, then visit the shrine, Seiganto-ji/red pagoda and waterfall as time, opening hours and the last coast bus allow. Allow roughly 8–10+ hours walking overall if visiting the cluster, plus breaks and transport.", note: "Daimonzaka is not automatically included when arriving from the mountains above. Treat its extra descent as optional, not another compulsory walk. Confirm the last bus or a prearranged taxi; late arrival may limit interior visits." },
    yunomineso: {
      title: "Ryokan Yunomineso · Yunomine", label: "A · Yunomine night", kind: "stay", mark: "A", x: 180, y: 415, source: "https://www.kumano-travel.com/en/accommodations/ryokan-yunomineso", when: "May 13–14 · first night",
      room: "10-tatami Japanese room · 3 adults", beds: "3 floor futons", price: [386, 386], meals: "Dinner + breakfast.",
      summary: "A traditional ryokan with seasonal meals and hot-spring baths. The closest match to their Yunomine overnight area, not a claim that they used this inn.",
      tradeoff: "No ensuite bath. Shared/reservable baths; three separate sleeping surfaces, but none is a raised bed.",
      body: "Stay on the edge of Yunomine village. If arrival and dinner timing allow, stroll through the village and cook eggs in the communal hot-spring cooking basin. Use a short bus/taxi ride to Ukegawa the next morning.",
      note: "Check the exact room, meal plan, bath arrangements and all charges. The village visit is optional if check-in is tight. No availability is confirmed.",
      priceSource: "https://www.kumano-travel.com/en/accommodations/ryokan-yunomineso/4251",
      priceBasis: "Published weekday rate from April 2027: JPY 19,300 per person sharing as three, with dinner and breakfast. May 13 availability and final charges are unconfirmed."
    },
    shizen: {
      title: "Koguchi Shizen-no-Ie · trail lodge", label: "B · Koguchi trail night", kind: "stay", mark: "B", x: 740, y: 510, source: "https://www.kumano-travel.com/en/accommodations/koguchi-shizen-no-ie", when: "May 14–15 · second night",
      room: "Private Japanese room · 3 adults", beds: "3 floor futons", price: [210, 260], meals: "Dinner + breakfast + hiking lunchbox.",
      summary: "The practical on-route choice: a converted schoolhouse about five minutes' walk from tomorrow's mountain trailhead.",
      tradeoff: "Simple, not luxury. Shared toilets and baths. This is the main comfort compromise of copying the three-day route.",
      body: "Sleep in Koguchi rather than transferring to the coast and back. Current check-in is 15:00–17:30. Arrange an early/packed breakfast for the final crossing before reserving.",
      note: "Secure this night first. Momofuku currently accepts a maximum of TWO guests, so it is not an alternative for our group of three. No three-raised-bed Koguchi stay has been verified.",
      priceSource: "https://www.kumano-travel.com/en/accommodations/koguchi-shizen-no-ie/3094",
      priceBasis: "Published rate from April 2027: JPY 10,500 per person sharing as three, with dinner, breakfast and a lunchbox. Confirm fees and May 14 availability."
    },
    kamenoi: {
      title: "Kamenoi · 97 m² Corner Suite", label: "C · Kamenoi", kind: "stay", mark: "C", x: 980, y: 605, photo: "kamenoi-corner-suite.jpg", source: coast, when: "May 15–16 · ONE coast night",
      room: "97 m² Corner Suite · 1 room for 3", beds: "2 semi-double beds + 1 stackable bed", price: [650, 950], meals: "Budget assumes dinner + breakfast.",
      summary: "The coast choice for three separate beds. Sea views, private bathroom and no boat transfer.",
      tradeoff: "Request the third bed explicitly. After a long hike, confirm the dinner cutoff or choose a room/breakfast-only plan.",
      body: "The official room listing permits stacking beds for guests three and four. The booking description lists two main beds and 110 × 190 cm stacking beds. Around ten minutes’ walk from Kii-Katsuura Station.",
      note: "One bed is an extra stacking bed, not a third permanent main bed. The previously suggested 63.4 m² suite uses futons and is no longer our three-bed recommendation.",
      priceSource: "https://booking.iconia.co.jp/booking/result?code=ab149f9e-6139-4923-91b5-507f80eeb9e4&type=rooms&room_type_codes=U6Nnew2&search_type=undated&nights=1&adults=3&room_count=1&locale=en",
      priceBasis: "Per-person estimate assuming three share the suite. Select May 15–16 and three adults to check the live rate."
    },
    fujiya: {
      title: "Fujiya · 2 Modern rooms", label: "D · First-night bed upgrade", kind: "stay", mark: "D", x: 340, y: 580, photo: "fujiya-modern.jpg", source: "https://www.fuziya.co.jp/room/", when: "May 13–14 alternative · instead of A",
      room: "Two Kumano Modern rooms · sleep 2 + 1", beds: "2 fixed beds per room · use 3 of the 4 beds", price: [750, 1100], meals: "Dinner + breakfast.",
      summary: "The more-upscale first-night option if all three want raised beds. Each Modern room has twin Sealy beds and a private bathroom.",
      tradeoff: "One Modern room only takes two guests. Two rooms and the single-use plan must both be available; Kawayu adds a local transfer.",
      body: "Reserve one Modern room for two people and another for one. These adult-oriented 50.6–54 m² rooms include a private open-air bath and private-room dining. There are only three Modern rooms in the property.",
      note: "Do not book one room for three. Confirm age policy and the 2+1 allocation. This changes the first overnight village to Kawayu; a Yunomine visit needs extra local transport and time. It does not solve the next night's futon compromise in Koguchi.",
      priceSource: "https://reserve.489ban.net/client/fuziya/4/plan/room/4458/stay?roomCount=1",
      priceBasis: "Per-person estimate if three split the cost of both rooms evenly. For May 13–14, check a double-use room plus a single-use room."
    },
    villa: {
      title: "Villa KUMANO · Hongu", label: "E · Villa KUMANO", kind: "stay", mark: "E", x: 505, y: 182, source: "https://villa-kumano.com/", when: "May 13–14 · alternative in Hongu",
      room: "Private house near the giant torii · 3 adults", beds: "2 raised beds + 1 floor futon", price: [373, 538], meals: "Room only / breakfast / dinner + breakfast.",
      tradeoff: "Private bathroom. Stay in Hongu after the walk; Yunomine is a separate outing. Arrange a ride to Ukegawa the next morning.",
      body: "A private house near Hongu shrine and the giant torii, rather than an inn in Yunomine.",
      note: "Confirm the futon setup for the third guest and the morning trailhead ride.",
      priceSource: "https://villa-kumano.com/",
      priceBasis: "Published plans for three: JPY 18,000–26,000 per person before the 3.5% fee, included in the displayed range. Check the calendar and meal plan for May 13."
    },
    sansaro: {
      title: "Sansaro Cafe & Guesthouse · off-trail", label: "F · Sansaro", kind: "stay", mark: "F", x: 583, y: 520, source: "https://www.kumano-travel.com/en/accommodations/sansaro-cafe-and-guesthouse", when: "May 14–15 · off-trail backup",
      room: "Two rooms for three (2 + 1), subject to approval", beds: "Café room has sofa beds; house rooms have floor futons", price: [346, 373], meals: "Dinner + breakfast; ask for an early breakfast box.",
      tradeoff: "Shared toilet; bathe at nearby Satsuki Onsen. About 15 minutes from Koguchi by bus; secure evening and dawn rides before choosing it.",
      body: "A backup in Kumano-gawa near the Kanmaru bus stop, not at the Day 3 trailhead. It works only if both rooms and the early ride back to Koguchi are confirmed.",
      note: "No three-raised-bed setup verified. The plan mentions use of the house bath if Satsuki Onsen is closed.",
      priceSource: "https://www.kumano-travel.com/en/accommodations/sansaro-cafe-and-guesthouse/4461",
      priceBasis: "2027 single + double rates, split evenly across three: about US$115–124 each across the listed seasons. Excludes transfers; both rooms must be available."
    },
    urashima: {
      title: "Hotel Urashima · Honkan", label: "G · Urashima", kind: "stay", mark: "G", x: 971, y: 483, source: "https://www.kumano-travel.com/en/accommodations/hotel-urashima", when: "May 15–16 · coast alternative",
      room: "Honkan main building · Japanese room for 3", beds: "3 floor futons", price: [386, 508], meals: "Dinner + breakfast.",
      tradeoff: "Private bath/toilet and shared cave hot springs. Extra ferry or hotel shuttle; check the last transfer after the hike and the first one before the Toyama train.",
      body: "A resort on the peninsula with cave hot springs. The Honkan is the building where the ferry arrives and the main reception is located.",
      note: "If you choose this instead of Kamenoi, don't send luggage to Kamenoi. Confirm the new hotel's acceptance or forward the bags to Toyama instead.",
      priceSource: "https://www.kumano-travel.com/en/accommodations/hotel-urashima/4144",
      priceBasis: "April 2027 onward Honkan plan lists JPY 19,300–25,400 per person for three sharing across four date bands. Confirm the May 15 band and availability."
    },
    bagDrop: {
      title: "Suitcase drop-off · Kansai Airport", kind: "bag",
      when: "May 12 · after landing · outside this trail map", source: "https://www.kansai-airport.or.jp/en/service/delivery/delivery-service",
      body: "Bring the suitcases to Yamato at Terminal 1, 1F north. No reservation needed. Show your Kamenoi booking, prepay and keep the tracking slips.",
      note: "Ask for May 14 delivery if Kamenoi confirms it can hold the bags. Mark each suitcase with your booking name and May 15 check-in date."
    },
    bagPickup: {
      title: "Suitcase pickup · Kamenoi Hotel", kind: "bag",
      when: "May 15 · after Nachi Falls", source: "https://kamenoi-hotels.com/en/nachikatsuura/access/",
      body: "If staying at Kamenoi, collect the bags at the front desk at check-in. The hotel is about 10 minutes on foot from JR Kii-Katsuura Station.",
      note: "Kamenoi accepts luggage before check-in; confirm the date for your booking. If you pick another coast hotel, send the bags there only if it accepts them, or forward them to Toyama."
    }
  };
  const host = document.querySelector("[data-sights-map]");
  if (!host) return;
  const pin = (id, p) => `<g class="landmark-pin ${p.kind}" data-place="${id}"><rect class="landmark-hit" role="button" tabindex="0" aria-label="Explore ${p.title}" aria-pressed="false" data-place="${id}" x="${p.x - 31}" y="${p.y - 31}" width="62" height="62" rx="7"/>${p.kind === "must" ? `<circle class="pin-disc" cx="${p.x}" cy="${p.y}" r="16"/>` : `<rect class="pin-disc" x="${p.x - 16}" y="${p.y - 16}" width="32" height="32" rx="5"/>`}<text class="pin-number" x="${p.x}" y="${p.y + 6}">${p.mark}</text><text class="landmark-label" x="${p.x}" y="${p.y + 47}" text-anchor="middle">${p.label}</text></g>`;
  host.innerHTML = `<svg class="sights-map" viewBox="0 0 1100 710" role="group" aria-labelledby="hike-map-title hike-map-desc" xmlns="http://www.w3.org/2000/svg">
    <title id="hike-map-title">Our three-day Kumano hike to Nachi, May 13–15</title>
    <desc id="hike-map-desc">Schematic, not for navigation. The hike runs from Hosshinmon via Hongu and Koguchi to Nachi, then a bus to the coast. C marks Kamenoi, the proposed suitcase pickup hotel.</desc>
    <rect width="1100" height="710" fill="var(--sea)"/><path class="map-land" d="M0 0 H1045 L1035 470 Q990 610 1020 640 L1100 710 H0Z"/>
    <text class="map-region-label" x="460" y="90">Kumano mountains</text>
    <path class="sights-line" d="M140 110 Q250 130 365 150 L370 265 M350 340 Q450 260 565 335 Q650 350 740 510 M740 510 Q870 500 890 335 Q1040 250 915 110"/>
    <path class="map-route access" d="M370 265 Q230 250 180 415 M180 415 Q240 375 350 340 M915 110 Q1090 280 980 605"/>
    <path class="sights-side-path" d="M180 415 Q225 545 340 580"/>
    <text class="map-small" x="175" y="225">May 13 · forest walk</text>
    <text class="map-small" x="285" y="365">Ukegawa trailhead</text>
    <text class="map-small" x="420" y="435">May 14 · 13 km / 4.5–6 h</text>
    <text class="map-small" x="815" y="435">May 15 · 7–9 h</text>
    <text class="map-small" x="45" y="665">Solid: walk · dotted: bus/taxi · gray: alternative hotel connection</text>
    ${Object.entries(places).filter(([, p]) => p.kind !== "bag").map(([id, p]) => pin(id, p)).join("")}</svg>`;
  const panel = document.querySelector("[data-sights-panel]");
  const handoffs = document.querySelector("#bag-handoffs");
  const handoffDetail = handoffs.querySelector("[data-handoff-detail]");
  const usd = ([low, high]) => `US$${low.toLocaleString("en-US")}${low === high ? "" : `–${high.toLocaleString("en-US")}`}`;
  const perPerson = range => usd(range.map(n => Math.round(n / 3)));
  const nightlyPrice = p => `${p.price[0] === p.price[1] ? "About " : ""}${perPerson(p.price)} per person`;
  const cost = p => p.price ? `<div class="stay-cost"><p>${nightlyPrice(p)} / night</p><p><strong>Beds:</strong> ${p.beds}</p><p class="caption">${p.meals}</p></div>` : "";
  const total = (...stays) => perPerson([0, 1].map(i => stays.reduce((sum, p) => sum + p.price[i], 0)));
  document.querySelector("[data-stay-budget]").textContent = `Per person for all three nights: ${total(places.yunomineso, places.shizen, places.kamenoi)} for Yunomineso + Koguchi lodge + Kamenoi, or ${total(places.yunomineso, places.shizen, places.urashima)} if you swap Kamenoi for Urashima. Transport and luggage are extra.`;
  const show = (id, move = false) => {
    const p = places[id];
    if (!p) return;
    const isBag = p.kind === "bag";
    handoffDetail.hidden = !isBag;
    if (isBag) {
      handoffDetail.innerHTML = `<p>${p.body}</p><p>${p.note} <a href="${p.source}" target="_blank" rel="noopener noreferrer">${id === "bagDrop" ? "Yamato forwarding" : "Kamenoi address and directions"}</a></p>`;
    } else {
      panel.innerHTML = `<div class="landmark-copy"><span class="status ${p.kind}">${p.kind === "stay" ? "Stay shortlist · not booked" : "Main walking / sightseeing goal"}</span><h3 tabindex="-1">${p.title}</h3><p class="landmark-status">${p.when}</p>${p.room ? `<p><strong>${p.room}</strong></p>` : ""}${cost(p)}<p>${p.body}</p><p class="caption landmark-caveat">${p.note}</p>${p.priceBasis ? `<details class="rate-basis"><summary>Price details</summary><p class="caption">${p.priceBasis} <a href="${p.priceSource}" target="_blank" rel="noopener noreferrer">Rate source</a></p></details>` : ""}<a href="${p.source}" target="_blank" rel="noopener noreferrer">${p.kind === "stay" ? "See actual rooms + official details" : "Official guide + photos"}</a><p><button class="text-button" data-map-return>Back to map</button></p></div>`;
    }
    document.querySelectorAll("[data-place]").forEach(n => {
      const active = n.dataset.place === id;
      if (n.classList.contains("landmark-pin")) n.classList.toggle("is-selected", active || (id === "bagPickup" && n.dataset.place === "kamenoi"));
      else n.setAttribute("aria-pressed", String(active));
    });
    const mapPoint = id === "bagPickup" ? places.kamenoi : p;
    if (mapPoint.x !== undefined) {
      const pWidth = host.querySelector("svg").getBoundingClientRect().width;
      host.scrollLeft = mapPoint.x / 1100 * pWidth - host.clientWidth / 2;
    }
    if (move && !isBag && matchMedia("(max-width:1100px)").matches) {
      panel.scrollIntoView({ block: "start", behavior: "instant" });
      panel.querySelector("h3").focus({ preventScroll: true });
    }
  };
  document.querySelector("[data-sights-directory]").innerHTML = Object.entries(places).map(([id, p]) => `<button type="button" data-place="${id}" aria-pressed="false">${p.kind === "bag" ? "" : `${p.mark}. `}${p.title}</button>`).join("");
  const nights = [
    ["night-1", "Hongu & hot springs", ["yunomineso", "fujiya", "villa"], "Hot-spring village and meals included. Pick Fujiya instead if all three want raised beds."],
    ["night-2", "Koguchi", ["shizen", "sansaro"], "Request this night first: the lodge is by the trailhead, so there's no dawn transfer."],
    ["night-3", "Kii-Katsuura coast", ["kamenoi", "urashima"], "Three separate beds, no ferry, and our proposed bag pickup. This isn't a confirmed creator stay."]
  ];
  document.querySelector("[data-premium-stays]").innerHTML = nights.map(([id, area, options, note], index) => `
    <section class="stay-night" id="${id}" aria-labelledby="${id}-heading" tabindex="-1">
      <div class="night-label"><p class="date">${places[options[0]].when.split(" · ")[0]}</p><h3 id="${id}-heading">Night ${index + 1} · ${area}</h3><p class="caption">${note}</p></div>
      <div class="night-options">${options.map((key, i) => {
        const p = places[key];
        const rateType = p.price[0] === p.price[1] ? "published rate" : ["villa", "sansaro", "urashima"].includes(key) ? "published range" : "estimate";
        const price = `${nightlyPrice(p)} · ${rateType}`;
        const bookingLabel = { fujiya: "Check room plans", kamenoi: "Check suite availability", sansaro: "Check both rooms" }[key] || "View booking plan";
        return `<article class="stay-choice${i === 0 ? " recommended-stay" : ""}">
          <h4>${p.title}</h4><p class="date">Map ${p.mark} · ${i === 0 ? '<span class="stay-recommendation">Recommended</span>' : "Alternative"}</p>
          <p>${p.room}<br>${p.beds}<br>${p.meals}</p>
          <p>${price}<br><span class="caption">${p.tradeoff}</span></p>
          <p class="stay-links"><a href="${p.source}" target="_blank" rel="noopener noreferrer">${key === "villa" ? "Rooms, calendar &amp; booking" : "Official photos &amp; rooms"}</a>${p.priceSource === p.source ? "" : `<a href="${p.priceSource}" target="_blank" rel="noopener noreferrer">${bookingLabel}</a>`}</p>
          <details class="rate-basis"><summary>Price details</summary><p class="caption">${p.priceBasis}</p></details>
          <button type="button" class="text-button" data-place="${key}">Show on trail map</button>
        </article>`;
      }).join("")}</div>
    </section>`).join("");
  const focusMapControl = () => {
    const handoff = handoffs.querySelector('[aria-pressed="true"]');
    const control = handoff || host.querySelector('.landmark-hit[aria-pressed="true"]');
    (handoff ? handoffs : host).scrollIntoView({ block: "start", behavior: "instant" });
    control?.focus({ preventScroll: true });
  };
  document.addEventListener("click", e => {
    const n = e.target.closest("[data-place]");
    if (n) {
      const fromOutsideMap = Boolean(n.closest(".stay-choice, #luggage"));
      show(n.dataset.place, !fromOutsideMap && !handoffs.contains(n));
      if (fromOutsideMap || (places[n.dataset.place]?.kind === "bag" && !handoffs.contains(n))) focusMapControl();
    }
    if (e.target.closest("[data-map-return]")) focusMapControl();
  });
  document.addEventListener("keydown", e => {
    const n = e.target.closest(".landmark-hit[data-place]");
    if (n && ["Enter", " "].includes(e.key)) { e.preventDefault(); show(n.dataset.place, true); }
  });
  show("forest");
})();

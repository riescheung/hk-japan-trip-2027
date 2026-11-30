(() => {
  "use strict";
  const row = (time, text, options = [], proposed = false) => ({ time, text, options, proposed });
  const linkedRow = (time, text, label, url) => ({ ...row(time, text), link: { label, url } });
  const foodRow = (time, meal, ...food) => ({ ...row(time, meal), food });
  const foodVideo = "https://www.youtube.com/watch?v=hDgSm6v_rs4";
  const foodSpots = {
    taiHing: {
      name: "Tai Hing", address: "Shop 51, 3/F, Shatin Plaza, 21-27 Sha Tin Centre Street",
      dish: "char siu rice", xy: [22.383580, 114.189292], day: "may09", region: "hongkong1"
    },
    paradise: {
      name: "Paradise Dynasty", address: "Shop A132, L1, New Town Plaza Phase III, Sha Tin",
      dish: "soup dumplings", xy: [22.379528, 114.187542], day: "may09", region: "hongkong1"
    },
    linHeung: {
      name: "Lin Heung Lau", address: "Tung Ning Building, 249-253 Des Voeux Road Central, Sheung Wan",
      dish: "cart-served dim sum", xy: [22.286684, 114.152294], day: "may10", region: "hongkong2", videoAt: 1115
    },
    lanCentral: {
      name: "Lan Fong Yuen (Central)", address: "2 Gage Street, Central",
      dish: "silk-stocking milk tea and Hong Kong French toast", xy: [22.282561, 114.153951],
      day: "may10", region: "hongkong2", featured: true, videoAt: 211,
      note: "The original stall from the video normally closes on Sundays. Our Central visit is Monday; check opening hours.",
      alternative: "lanKowloon"
    },
    taiCheong: {
      name: "Tai Cheong Bakery", address: "35 Lyndhurst Terrace, Central",
      dish: "egg tart", xy: [22.282594, 114.153615], day: "may10", region: "hongkong2"
    },
    yungKee: {
      name: "Yung Kee", address: "32-40 Wellington Street, Central",
      dish: "roast goose", xy: [22.281580, 114.155567], day: "may10", region: "hongkong2"
    },
    lanKowloon: {
      name: "Lan Fong Yuen (Tsim Sha Tsui)", address: "Heath, basement of Chungking Mansions, 36-44 Nathan Road, Tsim Sha Tsui",
      dish: "silk-stocking milk tea and Hong Kong French toast", xy: [22.296487, 114.172468],
      day: "may11", region: "hongkong3", featured: true, note: "This is the Tuesday Kowloon option. The video shows the original Central stall."
    },
    whampoa: {
      name: "NOC Whampoa", address: "Shop G42, Whampoa Garden Site 9, Tak Fung Street, Hung Hom",
      dish: "coffee by the harbour", xy: [22.302067, 114.191089], day: "may11", region: "hongkong3"
    },
    makManKee: {
      name: "Mak Man Kee", address: "51 Parkes Street, Jordan",
      dish: "shrimp wonton noodles", xy: [22.304666, 114.170564], day: "may11", region: "hongkong3", videoAt: 1851
    },
    hingKee: {
      name: "Hing Kee", address: "15 Temple Street, Yau Ma Tei",
      mapQuery: "Hing Kee Claypot Rice Temple Street Yau Ma Tei Hong Kong",
      dish: "claypot rice", xy: [22.311360, 114.170107], day: "may11", region: "hongkong3"
    }
  };
  const foodMapsUrl = spot => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(spot.mapQuery || `${spot.name}, ${spot.address}, Hong Kong`)}`;
  const task = (status, text, label, url) => ({ status, text, label, url });
  const shaTinHotel = "https://www.royalpark.com.hk/room-reservation/";
  const shaTinBreakfast = "https://www.google.com/maps/search/?api=1&query=2%2B2%20Cafe%20Royal%20Park%20Hotel%20Sha%20Tin";
  const tennojiBreakfast = "https://en.miyakohotels.ne.jp/tennoji/stay/breakfast/";
  const yunomineStay = "https://yunominesou.com/en";
  const yunominePlan = "https://www.jhpds.net/yunominesou.com/uw/uwp3200/uww3201init.do?yadNo=300603&stayYear=2027&stayMonth=05&stayDay=13&stayCount=1&roomCount=1&adultNum=3&roomCrack=300000&screenId=HRW3101&planCd=L2759703&roomTypeCd=0141643&planListNumPlan=3_0_0&ccnt=pc-plan-sort-300603-L2759703-1-0141643-1-detail-button";
  const koguchiStay = "https://www.booking.com/hotel/jp/koguchi-village-by-whykumano.en-gb.html?checkin=2027-05-14&checkout=2027-05-15&group_adults=3&group_children=0&no_rooms=2#availability";
  const ogumotori = "https://www.tb-kumano.jp/en/kumano-kodo/nakahechi/ogumotori-goe/";
  const coastHotel = "https://kamenoi-hotels.com/en/nachikatsuura/room/";
  const coastDining = "https://kamenoi-hotels.com/en/nachikatsuura/restaurant/";
  const coastAccess = "https://kamenoi-hotels.com/en/nachikatsuura/access/";
  const toyamaHotel = "https://www.tokyuhotels.co.jp/en/toyama-e/";
  const tokyoHotel = "https://global.southerntower.co.jp/";
  const tokyoBreakfast = "https://global.southerntower.co.jp/restaurants-and-lounge/st-dining/";
  const chibo = "https://shop.chibo.com/detail/28/";
  const imahan = "https://www.asakusaimahan.co.jp/en/kokusai";
  const tsunahachi = "https://www.tablecheck.com/en/shops/tunahachi-tunohazu/reserve";
  const jrWest = "https://www.westjr.co.jp/global/en/ticket/overview/";
  const nankiTimetable = "https://jr-group.jp/nanki-timetable/";
  const toyamaTimetable = "https://jr-group.jp/shirasagi-timetable/";
  const nozomiInfo = "https://www.japan-guide.com/e/e3302.html";
  const smartEx = "https://smart-ex.jp/en/";
  const alpineTransport = "https://www.alpen-route.com/en/transportation/";
  const alpineCourse = "https://www.alpen-route.com/en/how-to-enjoy/sightseeing/from-toyama/";
  const hokuriku = "https://www.jreast.co.jp/en/multi/routemaps/hokurikushinkansen.html";
  const sumo = "https://sumo.or.jp/EnTicket/year_schedule";
  const fujiResort = "https://www.fujimotosuko-resort.jp/en/";
  const fujiBus = "https://bus.fujikyu.co.jp/en/lp/shinjuku-kawaguchiko/";
  const lakeGuide = "https://www.japan-guide.com/e/e6906.html";
  const harajukuGuide = "https://www.gotokyo.org/en/destinations/western-tokyo/harajuku/index.html";
  const kamakuraGuide = "https://www.japan-guide.com/e/e3115.html";
  const ogizawaBus = "https://visit-nagano.alpico.co.jp/timetable/omachi-ogizawa-nagano";
  const kanazawaGuide = "https://visitkanazawa.jp/en/";
  const kenrokuenGuide = "https://www.japan-guide.com/e/e4200.html";
  const matsumotoAccess = "https://visitmatsumoto.com/en/access/";
  const kamikochiBus = "https://visit-nagano.alpico.co.jp/timetable/kamikochi-matsumoto";
  const kamikochiWalk = "https://www.kamikochi.org/thingstodo/walking";
  const azusaInfo = "https://www.jreast.co.jp/en/multi/traininformation/azusa_kaiji/";
  const trailheadBus = "https://www2.tb-kumano.jp/en/transport/pdf/Tanabe-Hongu-Hosshinmon-oji-bus.pdf";
  const osakaFlight = "https://mybooking.hkexpress.com/en-HK/flight-booking/select?SearchType=oneWay&Adults=3&Children=0&Infants=0&OriginStation=HKG&DestinationStation=KIX&DepartureDate=2027-05-12&currency=HKD";
  const airportBags = "https://www.kansai-airport.or.jp/en/service/delivery/delivery-service";
  const toyamaSample = {
    nanki: { window: "08:54\u201312:41", duration: "3 h 47 min" },
    shirasagi: { window: "13:48\u201315:26", duration: "1 h 38 min" },
    tsurugi: { window: "15:41\u201317:03", duration: "1 h 22 min" }
  };
  const kanazawaSample = { window: "15:41\u201316:38", duration: "57 min" };
  const routes = {
    alps: { name: "Keep the Alps", mapLabel: "Toyama & Alpine Route", arrivalMap: "alpineOnward", stays: [["toyama", "May 16"], ["tokyo", "From May 17 if connections work"]],
      japanStops: ["nagoya", "tsuruga", "kanazawa", "toyama", "murodo", "nagano", "tokyo"] },
    "skip-alps": { name: "Skip the Alps", mapLabel: "Tokyo-first route", arrivalMap: "directTokyo", stays: [["shinjukuRail", "From May 16"]],
      japanStops: ["katsuura", "nagoya", "shinjukuRail"] },
    kanazawa: { name: "Kanazawa instead", mapLabel: "Kanazawa route", arrivalMap: "kanazawaOnward", stays: [["kanazawa", "May 16"], ["shinjukuRail", "From May 17"]],
      japanStops: ["katsuura", "nagoya", "tsuruga", "kanazawa", "shinjukuRail"] },
    kamikochi: { name: "Kamikochi instead", mapLabel: "Kamikochi route", arrivalMap: "kamikochiOnward", stays: [["matsumoto", "May 16"], ["shinjukuRail", "From May 17"]],
      japanStops: ["katsuura", "nagoya", "matsumoto", "shinjukuRail"] }
  };
  const params = new URLSearchParams(location.search);
  const requestedRoute = params.get("route");
  const routeId = Object.hasOwn(routes, requestedRoute) ? requestedRoute : "alps";
  const route = routes[routeId];
  const tokyoFirst = routeId === "skip-alps";
  const keepsAlps = routeId === "alps";
  const fujiDay = tokyoFirst ? "may17" : "may19";
  const coastToNagoya = [
    linkedRow("07:00\u201308:00", "Sit-down breakfast at Kamenoi.", "Kamenoi dining", coastDining),
    linkedRow("Around 08:30", "Take your suitcases and walk about 10 minutes to JR Kii-Katsuura Station.", "Hotel access", coastAccess),
    linkedRow(toyamaSample.nanki.window, `Sample train: Nanki limited express to Nagoya (${toyamaSample.nanki.duration}). These are reference times, not confirmed May 2027 departures.`, "Nanki reference timetable", nankiTimetable)
  ];
  const lunchAndTsuruga = [
    linkedRow("12:41\u201313:48", "67 minutes for lunch and the platform change at Nagoya. Try miso pork cutlet if the queue is short; get an ekiben (station bento) if it isn't.", "Yabaton, Nagoya Station ESCA", "https://japantravel.navitime.com/en/area/jp/spot/02301-4500225/"),
    linkedRow(toyamaSample.shirasagi.window, `Shirasagi limited express from Nagoya to Tsuruga (${toyamaSample.shirasagi.duration}). Stay on through Maibara.`, "Shirasagi and Tsurugi reference timetable", toyamaTimetable),
    row("15:26\u201315:41", "15-minute transfer to the Shinkansen platforms at Tsuruga.")
  ];
  const originalDays = [
    {
      id: "may09", date: "Sun, May 9", short: "9 May", country: "Hong Kong", title: "Arrive in Hong Kong", tab: "Sha Tin", area: "hongkong1", sleep: "Sha Tin",
      items: [
        row("Afternoon", "Land in Hong Kong, airport bus or taxi to Sha Tin (1 h), check in"),
        row("16:00–18:30", "New Town Plaza: Midwest Vintage, snacks"),
        foodRow("18:30–20:00", "Dinner in Sha Tin", "taiHing", "paradise"),
        row("20:00–21:00", "Walk along the Shing Mun River, early night")
      ],
      note: "Breakfast and lunch are before arrival or in transit; no Hong Kong restaurant planned before you land.",
      bookings: [
        task("Book", "Sha Tin hotel, May 9–12 for three. Royal Park is the suggested base; add the breakfast rate.", "Royal Park Hotel", shaTinHotel)
      ]
    },
    {
      id: "may10", date: "Mon, May 10", short: "10 May", country: "Hong Kong", title: "Central and the Peak", tab: "Peak night", area: "hongkong2", sleep: "Sha Tin",
      items: [
        linkedRow("08:30–09:30", "Sit-down breakfast buffet at the suggested Sha Tin hotel.", "2+2 Café, Royal Park", shaTinBreakfast),
        row("09:30–10:30", "MTR to Central (40 min), walk to Sheung Wan"),
        row("10:30–12:30", "Sheung Wan: Select 18 vintage shop and the antique streets"),
        foodRow("12:30–14:00", "Lunch", "linHeung"),
        row("14:00–17:00", "PMQ: make a light-up neon sign at NEON DEPT (2 h) / Tai Kwun old police station"),
        foodRow("17:00–18:00", "Snack", "taiCheong", "lanCentral"),
        foodRow("18:00–19:30", "Dinner", "yungKee"),
        row("19:30–20:00", "Bus or tram up the Peak"),
        row("20:00–21:30", "The Peak at night: Sky Terrace (paid) / Peak Galleria rooftop (free)"),
        row("21:30–22:30", "Bus and MTR back to Sha Tin")
      ],
      note: "Try the original Lan Fong Yuen in Central if open. Its Tsim Sha Tsui branch is also an option on May 11. If it is foggy, move the Peak to May 11 night.",
      bookings: [
        task("Book", "Roast goose dinner for three around 18:00.", "Yung Kee reservations", "https://yungkee.com.hk/en/reservation/"),
        task("Optional", "Book ahead only if choosing the neon workshop instead of Tai Kwun.", "PMQ shop directory", "https://www.pmq.org.hk/shop/"),
        task("Optional", "Check the weather before paying for Sky Terrace. The Peak Galleria rooftop is the free option.", "Peak Tram and Sky Terrace tickets", "https://www.thepeak.com.hk/en/ticket-and-booking")
      ]
    },
    {
      id: "may11", date: "Tue, May 11", short: "11 May", country: "Hong Kong", title: "Basketball and Kowloon", tab: "Basketball", area: "hongkong3", sleep: "Sha Tin",
      items: [
        linkedRow("07:30–08:30", "Sit-down breakfast buffet before basketball.", "2+2 Café, Royal Park", shaTinBreakfast),
        row("09:00–11:00", "Basketball at Yuen Wo Playground (bring a ball)"),
        row("11:00–12:30", "Shower, rest"),
        foodRow("12:30–14:00", "Sit-down lunch in Sha Tin", "paradise"),
        row("14:00–16:00", "MTR to Mong Kok: Mee & Gee vintage shops"),
        foodRow("16:00–17:30", "Afternoon break", "lanKowloon", "whampoa"),
        foodRow("18:30–20:00", "Dinner", "makManKee", "hingKee"),
        row("20:00–21:00", "Tsim Sha Tsui harbour walk"),
        row("21:00–22:00", "MTR back to Sha Tin, pack")
      ],
      note: "",
      bookings: [task("No advance booking", "Keep basketball, soup dumplings and the Kowloon food stops flexible. Allow for queues at dinner.")]
    },
    {
      id: "may12", date: "Wed, May 12", short: "12 May", country: "Japan", title: "Hong Kong → Osaka", tab: "Osaka", area: "osaka", sleep: "Osaka (Tennoji)",
      items: [
        row("Around 07:30", "Taxi from Sha Tin to Hong Kong Airport (HKG)"),
        linkedRow("Before boarding", "Sit-down congee breakfast in Terminal 1 if there is time after security. Plan lunch for the flight.", "Tasty Congee & Noodle Wantun Shop", "https://www.hongkongairport.com/en/shop-dine/dining/tasty-congee-noodle-wantun-shop"),
        linkedRow("11:20–16:05", "HK Express UO898: Hong Kong to Osaka Kansai. Departs 11:20 HKT, lands 16:05 JST (not booked).", "Search May 12 on HK Express", osakaFlight),
        linkedRow("After landing", "Clear immigration and collect bags, then send the big suitcases from Yamato at Terminal 1, 1F north. Continue by train to Tennoji and check in.", "Kansai Airport luggage counter", airportBags),
        linkedRow("Around 19:30", "Sit-down okonomiyaki and teppan dinner in Dotonbori. Keep it flexible in case the flight or suitcase handoff runs late.", "Chibo Dotonbori Building", chibo),
        row("After dinner", "Optional short walk: Hozenji alley, Glico sign and Dotonbori canal"),
        row("21:00–22:00", "Subway back to Tennoji, pack the hiking bag"),
        row("22:00", "Sleep")
      ],
      note: "With a 16:05 landing, dinner and a short walk are the plan. Shinsekai, the Tower Slider and Amerikamura are not scheduled. If arrival runs late, eat near Tennoji and skip Namba.",
      bookings: [
        task("Book", "HK Express UO898 for three; compare the fare with the bags you need.", "HK Express May 12", osakaFlight),
        task("Book", "Tennoji hotel May 12–13. Miyako City is the breakfast pick; confirm occupancy, bedding and the 07:00 breakfast start.", "Miyako City Osaka Tennoji", "https://en.miyakohotels.ne.jp/tennoji/"),
        task("Book", "Chibo dinner for three; avoid a prepaid booking you cannot move if the flight is late.", "Chibo reservations", "https://booking.ebica.jp/webrsv/search/e014054901/21812"),
        task("Confirm", "Arrange the Sha Tin taxi. Confirm Kamenoi can hold the bags from May 14, then check airport courier timing. The Yamato counter does not require a reservation.", "Luggage plan and cutoffs", "lessons/0002-kumano-sights-first.html#luggage")
      ]
    },
    {
      id: "may13", date: "Thu, May 13", short: "13 May", country: "Japan", title: "Kumano Day 1: Hongu & Yunomine", tab: "Kumano Day 1", tabDetail: "Hongu / Yunomine", area: "kumano1", sleep: "Yunomine",
      items: [
        linkedRow("07:00–07:35", "Hotel breakfast buffet, then walk to Tennoji Station. Use packed food only if the required train leaves too early.", "Sky Restaurant Étoile", tennojiBreakfast),
        linkedRow("07:59–10:00", "JR Kuroshio No. 1 from Tennoji to Kii-Tanabe. Reference weekday times only; recheck before booking.", "JR West train reservations", jrWest),
        linkedRow("10:00–10:30", "Pick up a lunchbox near Kii-Tanabe Station; eat before hiking. The current reference bus connection in Hongu leaves only 10 minutes.", "Ajizanmai bento shop", "https://www.tb-kumano.jp/en/cuisine_guide/12345/"),
        linkedRow("10:30–12:05", "Bus from Kii-Tanabe Station to Hongu Taisha-mae; recheck the 2027 connection.", "Trailhead bus timetable", trailheadBus),
        linkedRow("12:15–12:30", "Change at Hongu Taisha-mae for the bus to Hosshinmon-oji trailhead.", "Trailhead bus timetable", trailheadBus),
        row("12:30–15:15", "Forest and village walk back down to Hongu (7.5 km, 2–3 h)"),
        row("15:15–16:30", "Hongu shrine and the giant torii gate"),
        linkedRow("16:40–16:59", "Bus from Hongu Taisha-mae to Yunomine Onsen. Confirm the connection and inn dinner cutoff.", "Yunomine bus timetable", "https://www2.tb-kumano.jp/en/transport/pdf/Hongu-Kawayu-Yunomine-bus.pdf"),
        row("17:00–18:00", "Onsen bath, rest"),
        linkedRow("18:00–19:30", "Sit-down seasonal ryokan dinner at the hot-spring inn.", "Ryokan Yunomineso dining and stay", yunomineStay),
        row("19:30–21:00", "Boil eggs in the village hot spring, walk around"),
        row("22:00", "Sleep")
      ],
      note: "Keep the packed lunch unless the 2027 buses leave a real sit-down lunch window without shortening the hike.",
      bookings: [
        task("Book", "Kuroshio seats from Tennoji to Kii-Tanabe. Standard sales open April 13 at 10:00 JST; recheck the weekday train and bus times.", "JR West", jrWest),
        task("Book", "Yunomineso May 13–14: one private 10-tatami room with three floor futons, dinner and breakfast. Pay cash at the inn and ask for next day's lunchboxes.", "Book Yunomineso directly", yunominePlan),
        task("Confirm", "Arrange station lunch pickup if available; recheck the Hongu and Yunomine buses and the inn's dinner cutoff.", "Trailhead bus timetable", trailheadBus),
        task("Optional", "Sit-down lunch near the heritage centre only if the bus schedule allows; check opening hours first.", "B&B Cafe’Hongu", "https://kumano-experience.com/cafe/")
      ]
    },
    {
      id: "may14", date: "Fri, May 14", short: "14 May", country: "Japan", title: "Kumano Day 2: Ukegawa to Koguchi", tab: "Kumano Day 2", tabDetail: "Mountain lookout", area: "kumano2", sleep: "Koguchi",
      items: [
        row("06:30–07:00", "Wake up, pack"),
        linkedRow("07:00–07:45", "Sit-down Japanese breakfast at the inn, then collect the trail lunch.", "Ryokan Yunomineso", yunomineStay),
        linkedRow("07:45–08:00", "Prearranged taxi from Yunomine to Ukegawa trailhead", "Local taxi contacts", "https://www.tb-kumano.jp/en/transport/taxi/#chapter1"),
        row("08:00–10:30", "Hike up through the forest to the ridge"),
        row("10:30–11:00", "Hyakken-gura lookout: the big mountain view"),
        row("11:00–12:00", "Keep hiking along the ridge"),
        linkedRow("12:00–12:30", "Packed lunch from the inn. There is no restaurant on this stage.", "Ask Yunomineso for a hiking bento", yunomineStay),
        row("12:30–14:30", "Hike down to Koguchi (13 km for the day, 4.5–6 h of walking)"),
        linkedRow("15:00–17:00", "Check in at Koguchi Village by WhyKumano. Two private twins for three (2 + 1), with shared bathrooms.", "Koguchi Village rooms", koguchiStay),
        linkedRow("Evening", "Sit-down dinner at Koguchi Village, included with the selected rate. Confirm dinner time with the lodge.", "Koguchi Village by WhyKumano", koguchiStay),
        row("After dinner", "Confirm early key return and collect any prearranged breakfast and lunchboxes. Pack food as a backup."),
        row("20:30", "Sleep")
      ],
      note: "",
      bookings: [
        task("Book first", "Koguchi Village May 14–15: choose the two free-cancellation Standard Twins with dinner and breakfast, one for two adults and one for one. The original lodge showed no availability for May 14.", "Check Koguchi Village", koguchiStay),
        task("Confirm", "Ask Koguchi Village about key return before 06:00, packed breakfast and lunchboxes. A lunchbox is not included in the displayed rate.", "Koguchi Village", koguchiStay),
        task("Book", "Taxi from Yunomine to the Ukegawa trailhead for three. Confirm pickup with the inn.", "Local taxi contacts", "https://www.tb-kumano.jp/en/transport/taxi/#chapter1")
      ]
    },
    {
      id: "may15", date: "Sat, May 15", short: "15 May", country: "Japan", title: "Kumano Day 3: Nachi Falls & the coast", tab: "Kumano Day 3", tabDetail: "Nachi / Kii-Katsuura", area: "kumano3", sleep: "Kii-Katsuura",
      items: [
        linkedRow("Before 06:00", "Leave Koguchi Village early with a packed breakfast if arranged. Allow about 5 minutes on foot to the Ogumotori-goe trailhead.", "Koguchi Village by WhyKumano", koguchiStay),
        row("06:00–08:45", "Start hiking at the Ogumotori-goe trailhead: the long steep climb out of Koguchi"),
        row("08:45–11:30", "Along the mountain passes"),
        row("11:30–12:00", "Packed trail lunch. Ask the lodge about a lunchbox or bring your own food; there is no restaurant on the crossing."),
        row("12:00–13:00", "Hike on to Funami lookout: first view of the ocean"),
        row("13:00–14:30", "Downhill to Nachi (14 km for the day, 7–9 h of walking, the hardest day)"),
        row("14:30–16:20", "Nachi shrine, red pagoda, waterfall"),
        linkedRow("Late afternoon", "Bus to Kii-Katsuura. Confirm the last bus before hiking", "Nachi bus timetable", "https://www2.tb-kumano.jp/en/transport/pdf/Nachi-Kii-Katsuura-bus.pdf"),
        linkedRow("17:00–18:30", "Check in and collect forwarded bags if arranged. Suggested stay: Kamenoi 97 m² Corner Suite; confirm the third bed and dinner cutoff", "Kamenoi rooms and booking", "https://kamenoi-hotels.com/en/nachikatsuura/room/"),
        linkedRow("18:30–20:00", "Sit-down coastal dinner at Kamenoi. Choose the dinner plan only if you can make its cutoff after the hike.", "Kamenoi dining", coastDining),
        row("20:00–21:00", "Repack"),
        row("21:00", "Sleep")
      ],
      note: "Choose the breakfast-only plan if you can't reliably make the hotel dinner cutoff. Check the alternative's hours, too, before starting the hike.",
      bookings: [
        task("Book", "Kamenoi May 15–16 for three; request the third bed. Confirm dinner cutoff before selecting half board.", "Kamenoi rooms and plans", coastHotel),
        task("Optional", "If skipping hotel dinner, check Saturday hours for a sit-down local tuna dinner across from Kii-Katsuura Station.", "Bodai seafood restaurant", "https://s.tabelog.com/en/wakayama/A3005/A300502/30000523/"),
        task("Confirm", "Confirm Kamenoi will accept the forwarded suitcases and check the last Nachi bus.", "Nachi bus timetable", "https://www2.tb-kumano.jp/en/transport/pdf/Nachi-Kii-Katsuura-bus.pdf")
      ]
    },
    {
      id: "may16", date: "Sun, May 16", short: "16 May", country: "Japan", title: "Train day to Toyama", tab: "Toyama", area: "toyamaTransfer", sleep: "Toyama",
      items: [
        ...coastToNagoya,
        ...lunchAndTsuruga,
        row(toyamaSample.tsurugi.window, `Tsurugi Shinkansen from Tsuruga to Toyama (${toyamaSample.tsurugi.duration}). Stay aboard through Kanazawa unless you're stopping for dinner there.`),
        linkedRow("Optional Kanazawa stop", "Instead of dinner in Toyama, get off at Kanazawa around 16:40 for a Higashi Chaya stroll and sit-down seafood dinner. Take a later Shinkansen to Toyama (20\u201325 min); you still sleep in Toyama.", "Kanazawa sights and dining", kanazawaGuide),
        row("On arrival", "Check in near JR Toyama Station. Toyama Excel Hotel Tokyu is a 3-minute walk. No Snow Wall today."),
        linkedRow("Dinner if in Toyama", "Sit-down Toyama Bay sushi. Try white shrimp if available.", "Sushidama, Toyama Station", "https://www.tripadvisor.com/Restaurant_Review-g298126-d7891270-Reviews-Sushidama_Toyama_Station-Toyama_Toyama_Prefecture_Hokuriku_Chubu.html"),
        row("20:00–21:00", "Optional Kansui Park canal walk; pick up a backup breakfast for the early start"),
        row("22:00", "Sleep")
      ],
      note: "The scheduled windows show the through route to Toyama. If you choose dinner in Kanazawa, confirm the later train and hotel check-in before booking.",
      bookings: [
        task("Book", "Nanki to Nagoya, Shirasagi to Tsuruga, then Hokuriku Shinkansen to Toyama. Leave time for a seated lunch in Nagoya.", "JR West train booking information", jrWest),
        task("Book", "One night near Toyama Station. Confirm breakfast opening and arrival time before paying for it.", "Toyama Excel Hotel Tokyu", toyamaHotel)
      ]
    },
    {
      id: "may17", date: "Mon, May 17", short: "17 May", country: "Japan", title: "Snow wall and the Alpine Route", tab: "Snow wall", area: "alpine", sleep: "Tokyo",
      items: [
        linkedRow("Around 06:30", "Sit-down breakfast at the suggested hotel only if the confirmed train and Alpine ticket leave enough time. Otherwise eat the packed backup.", "Ricco Monte breakfast", "https://www.tokyuhotels.co.jp/en/toyama-e/eat/ricomonte/menu/139609/index.html"),
        row("Early morning", "Dentetsu Toyama to Tateyama (65 min), cable car to Bijodaira (7 min), then highland bus to Murodo (50 min). Allow 2.5\u20133 hours to the Snow Wall including connections."),
        row("Mid-morning", "Murodo: allow 45\u201360 minutes for the Snow Wall walk and photos. The tallest section is about 15 minutes from the entrance."),
        linkedRow("Late morning", "Sit-down lunch at Murodo Terminal. Allow for queues and work back from the Ogizawa bus.", "Restaurant Tateyama (not the standing soba counter)", "https://www.alpen-route.com/en/how-to-enjoy/food/"),
        row("Early afternoon", "Tunnel bus to Daikanbo (10 min), ropeway to Kurobedaira (7 min), then cable car to Kurobeko (5 min). Stop at the Daikanbo viewpoint if clear."),
        row("Mid-afternoon", "Walk across Kurobe Dam (15 min, plus a photo stop if time), then electric bus to Ogizawa (16 min)."),
        linkedRow("Late afternoon", "Ogizawa to Nagano by bus (about 1 h 50 min). Check the final departure before booking the mountain ticket.", "Alpico timetable", ogizawaBus),
        linkedRow("If time allows", "Sit-down dinner: Shinshu soba opposite Nagano Station.", "Sobatei Aburaya", "https://shokutabinagano.com/149/"),
        row("Evening", "Hokuriku Shinkansen from Nagano to Tokyo (about 80\u2013100 min), then JR Chuo Rapid to Shinjuku (about 15 min) for the hotel.")
      ],
      note: "Don't count on a fixed connection: check for a later Ogizawa bus or transport via Shinano-Omachi. If you reach Nagano too late for Tokyo, stay there and go in the morning.",
      bookings: [
        task("Book", "Early west-to-east Alpine Route ticket from Tateyama toward Ogizawa. Check the 2027 sales date and snow-wall operation.", "Official Alpine Route web tickets", "https://tateyama-kurobe-webservice.jp/AlpenTour/html/VW001W0010.html?lang=en"),
        task("Confirm", "Ogizawa to Nagano bus is currently non-reserved. Check schedule and queue early; choose a flexible onward Tokyo train.", "Ogizawa bus timetable", ogizawaBus),
        task("Book", "Tokyo hotel in Shinjuku. For the Fuji extension, book May 17–20 (three nights); otherwise match checkout to your flight. Choose flexible terms for the first night.", "Hotel Century Southern Tower", tokyoHotel)
      ]
    },
    {
      id: "may18", date: "Tue, May 18", short: "18 May", country: "Japan", title: "Old Tokyo and live sumo", tab: "Tokyo + sumo", area: "tokyo", sleep: "Tokyo",
      items: [
        linkedRow("08:00–09:00", "Sit-down miso soup and rice-ball breakfast in Asakusa.", "MISOJYU Asakusa", "https://s.tabelog.com/en/tokyo/A1311/A131102/13223128/"),
        row("09:00–11:15", "Senso-ji and Nakamise; optional kitchenware browsing in Kappabashi"),
        linkedRow("11:30–12:45", "Sit-down lunch: classic Asakusa tendon, a tempura rice bowl.", "Daikokuya Tempura, main shop", "https://s.tabelog.com/en/tokyo/A1311/A131102/13003696/"),
        row("13:00–14:15", "Head to Ryogoku and enter the arena before the top divisions"),
        linkedRow("14:15–18:00", "May Grand Sumo Tournament at Ryogoku Kokugikan, if tickets are secured.", "Japan Sumo Association schedule", sumo),
        linkedRow("18:45–20:15", "Sit-down wagyu sukiyaki dinner back in Asakusa. Book by the restaurant's latest seating.", "Asakusa Imahan, Kokusai Street", imahan)
      ],
      note: "If sumo sells out, keep the same meals and use the afternoon for Kappabashi or Akihabara. Any workshop is an optional replacement, not an extra obligation.",
      bookings: [
        task("Book", "Three seats at the May tournament. The official calendar lists April 10, 2027 as the advance-sale date.", "Official sumo schedule and ticket information", sumo),
        task("Book", "Asakusa Imahan dinner for three. Ask for 18:45 and confirm the reservation cutoff.", "Imahan restaurant and reservations", imahan)
      ]
    },
    {
      id: "may19", date: "Wed, May 19", short: "19 May", country: "Japan", title: "Mt. Fuji flower fields (proposed extension)", tab: "Fuji flowers", tabDetail: "Proposed extension", area: "fuji", sleep: "Tokyo if staying on",
      items: [
        linkedRow("06:30–07:10", "Sit-down hotel breakfast by Shinjuku Station before the bus.", "Southern Tower Dining", tokyoBreakfast),
        linkedRow("Early morning", "Reserved highway bus from Shinjuku to Kawaguchiko. Connect by local bus to the flower festival near Lake Motosuko.", "Fujikyu bus information", fujiBus),
        linkedRow("Mid-morning", "Fuji Shibazakura Festival: pink moss phlox fields with a Fuji view if clear.", "Fuji Motosuko Resort and bloom updates", fujiResort),
        linkedRow("Around 13:00", "Sit-down lunch near Kawaguchiko Station: thick local noodles and vegetables in miso broth.", "Houtou Fudou, Kawaguchiko Station branch", "https://www.houtou-fudou.jp/english.html"),
        row("Early afternoon", "Optional lakeside stroll if visibility and the return bus leave time"),
        linkedRow("Late afternoon", "Return to Shinjuku by reserved highway bus.", "Fujikyu bus information", fujiBus),
        linkedRow("Around 19:00", "Sit-down tempura dinner in Shinjuku; leave a buffer for highway traffic.", "Tsunahachi Tsunohazuan", tsunahachi)
      ],
      note: "Only use this extension if your onward flight permits a full day. Check 2027 festival dates, live bloom conditions and Fuji visibility; keep Tokyo as the backup if flowers or weather disappoint.",
      bookings: [
        task("Book if extending", "Reserve round-trip Shinjuku–Kawaguchiko seats for three after confirming your flight dates. Check the festival shuttle separately.", "Fujikyu highway bus", fujiBus),
        task("Confirm", "Check the 2027 festival dates, opening hours and admission before buying. The May 19 bloom is not guaranteed.", "Official festival information", fujiResort),
        task("Optional", "Reserve dinner after choosing the return bus, with a generous buffer or flexible terms.", "Tsunahachi reservations", tsunahachi)
      ]
    }
  ];

  const tokyoFirstDays = {
    may16: {
      title: "Kii-Katsuura straight to Tokyo", tab: "Train to Tokyo", area: "directTokyo", sleep: "Tokyo (Shinjuku)",
      items: [
        ...coastToNagoya,
        linkedRow("Midday", "Change trains at Nagoya. Allow 45\u201360 minutes for lunch and the platform change. Try Yabaton miso pork cutlet if the line is short; grab an ekiben if it isn't.", "Yabaton, Nagoya Station ESCA", "https://japantravel.navitime.com/en/area/jp/spot/02301-4500225/"),
        linkedRow("Early afternoon", "Nozomi Shinkansen from Nagoya to Tokyo Station (about 1 h 40 min). Aim to arrive around 15:00\u201315:30.", "Nagoya to Tokyo travel times", nozomiInfo),
        row("Mid-afternoon", "JR Chuo Rapid to Shinjuku (about 15 min), then check in. Allow around 7 hours from Kamenoi to your Tokyo hotel."),
        row("Evening", "Easy dinner near the hotel and a short Shinjuku walk if you have energy.")
      ],
      bookings: [
        task("Book", "Reserve the Nanki to Nagoya after confirming the May 2027 timetable.", "JR West train booking", jrWest),
        task("Book", "Reserve the Nozomi to Tokyo with a lunch buffer in Nagoya. Check the oversized-baggage rules for your suitcases.", "SmartEX", smartEx),
        task("Book", "Stay near Shinjuku Station from May 16. Match checkout to your onward flight. No night in Toyama is needed.", "Suggested Shinjuku hotel", tokyoHotel)
      ]
    },
    may17: {
      title: "Fuji if clear, Tokyo or Kamakura otherwise", tab: "Fuji or Tokyo", tabDetail: "Pick one", area: "fuji", sleep: "Tokyo (same hotel)",
      items: [
        linkedRow("Fuji: morning", "If Fuji is visible, take the direct bus from Busta Shinjuku to Kawaguchiko (about 1 h 45 min each way, traffic permitting).", "Fujikyu highway bus", fujiBus),
        linkedRow("Fuji: late morning", "Take the Red Line bus to Oishi Park for a short lakeside walk and Fuji views. Swap this for the Motosuko pink flower fields only if the festival is open and bloom reports are good.", "Lake Kawaguchiko and Oishi Park", lakeGuide),
        linkedRow("Fuji: lunch", "Sit down for hoto noodles near Kawaguchiko Station. Leave time for the return bus to Shinjuku.", "Houtou Fudou, Kawaguchiko Station branch", "https://www.houtou-fudou.jp/english.html"),
        linkedRow("Tokyo backup", "If Fuji is cloudy or you're tired, start at Meiji Shrine, have lunch in Omotesando, then browse Cat Street on the way to Shibuya Crossing.", "GO TOKYO: Harajuku and Omotesando", harajukuGuide),
        linkedRow("Kamakura option", "If you'd rather see the coast, take a Zushi-bound JR train from Shinjuku (about 1 hour) and the Enoden to Hase. Visit the Great Buddha and Hasedera, then have lunch nearby.", "Kamakura transport and sights", kamakuraGuide),
        row("Evening", "Return to the same Tokyo hotel. May 18 stays reserved for Asakusa and sumo.")
      ],
      note: "Pick one plan, not all three. Keep the Tokyo backup flexible, and skip the extra flower shuttle if the festival is closed or past peak.",
      bookings: [
        task("For Fuji", "Check visibility and the bus change policy. Reserve round-trip seats for three and allow a traffic buffer.", "Fujikyu highway bus", fujiBus),
        task("Optional", "Check the May 2027 festival dates, live blooms and the last shuttle back to Kawaguchiko before choosing the flower fields.", "Official Shibazakura festival", fujiResort)
      ]
    }
  };
  const kanazawaDays = {
    may16: {
      title: "Kii-Katsuura to Kanazawa", tab: "Train to Kanazawa", area: "kanazawaTransfer", sleep: "Kanazawa",
      items: [
        ...coastToNagoya,
        ...lunchAndTsuruga,
        row(kanazawaSample.window, `Tsurugi Shinkansen to Kanazawa (${kanazawaSample.duration}). Get off here rather than continuing to Toyama.`),
        linkedRow("Evening", "Check in near Kanazawa Station. Have a sit-down seafood dinner and keep the garden and market for tomorrow.", "Visit Kanazawa", kanazawaGuide)
      ],
      note: "It's about 7 h 45 min between stations in the sample timetable, plus hotel walks. This route replaces the Snow Wall, not the May 18 sumo plan.",
      bookings: [task("Book", "Confirm the 2027 Nanki, Shirasagi and Tsurugi connections. Stay near Kanazawa Station May 16 and ask about storing bags after checkout.", "JR West train booking", jrWest)]
    },
    may17: {
      title: "Kanazawa markets, garden and old streets", tab: "Kanazawa", area: "kanazawaSights", sleep: "Tokyo (Shinjuku)",
      items: [
        row("Morning", "Check out and leave bags at the hotel if arranged. Walk to Omicho Market for a seafood breakfast."),
        linkedRow("Late morning", "Walk to Kenrokuen Garden. See the pond, stone lantern and bridges; add a short look at Kanazawa Castle Park if you have time.", "Kenrokuen hours and sights", kenrokuenGuide),
        linkedRow("Lunch and early afternoon", "Head to Higashi Chaya for a sit-down lunch, old teahouse streets and a tea or dessert stop.", "Visit Kanazawa", kanazawaGuide),
        row("Late afternoon", "Pick up bags and take the direct Hokuriku Shinkansen from Kanazawa to Tokyo (about 2.5\u20133 h). Change to the JR Chuo Rapid for Shinjuku (about 15 min)."),
        row("Evening", "Check in near Shinjuku Station; have dinner there or pick up a station bento if you arrive late.")
      ],
      note: "Keep the market, Kenrokuen and Higashi Chaya as the three anchors. Pick your Tokyo train first so you know when to collect your bags.",
      bookings: [
        task("Book", "Reserve a direct Shinkansen to Tokyo and leave time to pick up the suitcases. Verify May 2027 times.", "JR East Hokuriku Shinkansen", hokuriku),
        task("Book", "Stay near Shinjuku Station from May 17.", "Suggested Shinjuku hotel", tokyoHotel)
      ]
    }
  };
  const kamikochiDays = {
    may16: {
      title: "Kii-Katsuura to Matsumoto", tab: "Train to Matsumoto", area: "matsumotoTransfer", sleep: "Matsumoto",
      items: [
        ...coastToNagoya,
        linkedRow("Midday", "Allow 45\u201360 minutes in Nagoya for a sit-down lunch and a platform change. Try miso pork cutlet or get an ekiben if the line is long.", "Yabaton, Nagoya Station ESCA", "https://japantravel.navitime.com/en/area/jp/spot/02301-4500225/"),
        linkedRow("Afternoon", "Take the Shinano limited express from Nagoya to Matsumoto (about 2 h). Don't take the train towards Toyama.", "Matsumoto rail access", matsumotoAccess),
        row("Evening", "Stay near Matsumoto Station. Sit down for Shinshu soba and pick up breakfast or a trail snack for the morning.")
      ],
      note: "About 7 hours hotel to hotel with lunch and good connections. Check luggage storage for May 17 so you can take just a daypack to Kamikochi.",
      bookings: [task("Book", "Check the May 2027 Nanki and Shinano connection. Book one night in Matsumoto and confirm late bag pickup on May 17.", "Matsumoto access guide", matsumotoAccess)]
    },
    may17: {
      title: "Kamikochi valley walk, then Tokyo", tab: "Kamikochi", area: "kamikochiValley", sleep: "Tokyo (Shinjuku)",
      items: [
        row("Early morning", "Eat breakfast, check out and leave the suitcases at the hotel or station. Pack a warm layer and a snack."),
        linkedRow("Morning", "Take the Alpico train to Shin-Shimashima (about 30 min), then the reserved bus to Taisho Pond (about 55 min). Allow 1.5\u20132 h from Matsumoto with the transfer.", "Alpico train and bus timetable", kamikochiBus),
        linkedRow("Late morning", "Walk from Taisho Pond past Tashiro Pond to Kappa Bridge (about 75 min before photos). It's an easy valley walk, not a summit hike.", "Kamikochi walking guide", kamikochiWalk),
        row("Lunch", "Sit down for lunch near Kappa Bridge if the restaurants are open, or use the packed backup. Walk 5\u201310 minutes to Kamikochi Bus Terminal."),
        linkedRow("Early afternoon", "Take the reserved return bus to Shin-Shimashima (about 65 min), then the train to Matsumoto (about 30 min). Allow 1.5\u20132 h including the connection.", "Alpico return timetable", kamikochiBus),
        linkedRow("Late afternoon", "Collect the suitcases and take the Azusa to Shinjuku (about 2.5\u20133 h). Leave a buffer between your bus and JR departure.", "JR East Azusa", azusaInfo),
        row("Evening", "Check in near Shinjuku Station and have dinner. May 18 stays reserved for Asakusa and sumo."),
        row("Bad-weather backup", "If the trail is closed or the weather is poor, visit Matsumoto Castle instead, then take the Azusa to Tokyo.")
      ],
      bookings: [
        task("Book", "Reserve both directions for three. Get off at Taisho Pond outbound; book the return from Kamikochi Bus Terminal.", "Alpico bus reservations", kamikochiBus),
        task("Book", "Reserve the Azusa after confirming bus times and bag pickup. Recheck train and bus schedules for May 2027.", "JR East Azusa", azusaInfo),
        task("Book", "Stay near Shinjuku Station from May 17.", "Suggested Shinjuku hotel", tokyoHotel)
      ]
    }
  };
  const dayOverrides = ({ "skip-alps": tokyoFirstDays, kanazawa: kanazawaDays, kamikochi: kamikochiDays })[routeId];
  const days = originalDays.filter(day => !tokyoFirst || day.id !== "may19").map(day => {
    const override = dayOverrides?.[day.id];
    const { id, date, short, country } = day;
    return override ? { id, date, short, country, ...override } : day;
  });
  const dayById = id => days.find(day => day.id === id);
  const transferMap = dayById("may16").area;

  const points = {
    hk: { name: "Hong Kong / Sha Tin base", xy: [22.381, 114.188], day: "may09", type: "stay", label: "Hong Kong", region: "hongkong", detail: "May 9-12: three nights. Hotel not selected." },
    hkg: { name: "Hong Kong airport (HKG)", xy: [22.308, 113.918], day: "may12", type: "stop", region: "hongkong", detail: "May 12: HK Express UO898 departs at 11:20 local time. Not booked." },
    central: { name: "Central / Sheung Wan choices", xy: [22.283, 114.153], day: "may10", type: "optional", region: "hongkong" },
    peak: { name: "The Peak after dark", xy: [22.271, 114.150], day: "may10", type: "stop", region: "hongkong" },
    basketball: { name: "Yuen Wo basketball, Sha Tin", xy: [22.388, 114.195], day: "may11", type: "stop", region: "hongkong" },
    river: { name: "Shing Mun River walk", xy: [22.3820, 114.1930], day: "may09", type: "stop", region: "hongkong1" },
    mongkok: { name: "Mee & Gee vintage, Mong Kok", xy: [22.318142, 114.170678], day: "may11", type: "stop", region: "hongkong3" },
    harbour: { name: "Tsim Sha Tsui harbour walk", xy: [22.2936, 114.1704], day: "may11", type: "stop", region: "hongkong3" },
    kix: { name: "Kansai airport (KIX)", xy: [34.434, 135.244], day: "may12", type: "stop", region: "osakaAirport", detail: "HK Express UO898 lands at 16:05 Japan time. Not booked." },
    osaka: { name: "Osaka / Tennoji overnight", xy: [34.646, 135.513], day: "may12", type: "stay", label: "Osaka", region: "osaka", detail: "May 12: one night near Tennoji Station for the early Kuroshio train." },
    shinsekai: { name: "Shinsekai: kushikatsu and the Tower Slider", xy: [34.6525, 135.5063], day: "may12", type: "stop", region: "osaka", source: "https://www.tsutenkaku.co.jp/tour/tower-slider.html" },
    amerikamura: { name: "Amerikamura vintage shops and LiLo coffee", xy: [34.6722, 135.4984], day: "may12", type: "stop", region: "osaka" },
    namba: { name: "Namba: Hozenji alley and Dotonbori canal", xy: [34.6683, 135.5023], day: "may12", type: "stop", region: "osaka", detail: "See Hozenji alley first, then eat around Dotonbori and walk the canal after dark." },
    hozenji: { name: "Hozenji Yokocho lantern alley", xy: [34.6677, 135.5023], day: "may12", type: "stop", region: "osaka", source: "https://osaka-info.jp/en/spot/hozenji-yokocho/" },
    dotonbori: { name: "Dotonbori: okonomiyaki dinner and neon canal", xy: [34.6687, 135.5013], day: "may12", type: "stop", region: "osaka", source: "https://osaka-info.jp/en/spot/dotonbori/" },
    tanabe: { name: "Kii-Tanabe: rail-to-bus connection", xy: [33.733, 135.384], day: "may13", type: "stop", region: "kumano" },
    hosshinmon: { name: "Forest walk start: Hosshinmon area", xy: [33.8617, 135.7206], day: "may13", type: "stop", region: "kumano", detail: "Approximate trailhead-area pin, not a navigation coordinate." },
    hongu: { name: "Hongu shrine / giant torii area", xy: [33.8409, 135.7736], day: "may13", type: "stop", label: "Kumano", region: "kumano", detail: "May 13-15 Kumano section: Yunomine -> Koguchi -> Nachi/coast, not one hotel." },
    yunomine: { name: "Yunomine first-night area", xy: [33.8287, 135.7574], day: "may13", type: "stay", region: "kumano", detail: "May 13 night; Kawayu is the alternative if choosing Fujiya. Exact inn not booked." },
    ukegawa: { name: "Ukegawa: mountain-day start", xy: [33.8215, 135.7887], day: "may14", type: "stop", region: "kumano" },
    hyakken: { name: "Mountain lookout: Hyakken-gura", xy: [33.8005, 135.8204], day: "may14", type: "stop", region: "kumano", source: "https://www.tb-kumano.jp/en/kumano-kodo/nakahechi/kogumotori-goe/" },
    koguchi: { name: "Koguchi Village by WhyKumano", xy: [33.7600103, 135.8414106], day: "may14", type: "stay", region: "kumanoStays", detail: "New pick for May 14: two private twins and shared bathrooms. Dinner and breakfast included on the selected rate. Not booked.", source: koguchiStay, sourceLabel: "Check rooms for May 14" },
    koguchiOriginal: { name: "Koguchi Shizen-no-Ie (original lodge)", xy: [33.7592519, 135.8401933], day: "may14", type: "optional", region: "kumanoStays", detail: "Original choice for May 14. The lodge's calendar did not show this date open when checked.", source: "https://www.shinguu.jp/en/spots/detail/B0034.html" },
    koguchiTrailhead: { name: "Ogumotori-goe trailhead (start for Nachi)", xy: [33.7574178, 135.8421437], day: "may15", type: "stop", region: "kumanoStays", detail: "Start the May 15 hike here. The mountain crossing to Nachi is unchanged: about 14 km and 7–9 hours.", source: ogumotori },
    nachi: { name: "Nachi shrine / red pagoda finish", xy: [33.6685, 135.8904], day: "may15", type: "stop", region: "kumano" },
    falls: { name: "Nachi Falls", xy: [33.6725, 135.8890], day: "may15", type: "stop", region: "kumano", detail: "Admission time and exit transport must fit after the long crossing." },
    katsuura: { name: "Kii-Katsuura Station / coast overnight area", xy: [33.62815, 135.94142], day: "may15", type: "stay", region: "kumano", detail: "Kamenoi is a 10-minute walk away. Start the May 16 rail journey here." },
    bagDrop: { name: "May 12 drop-off: Yamato at Kansai Airport", xy: [34.43576, 135.24527], day: "may12", type: "stop", region: "luggage", detail: "Terminal 1, 1F north, before security. No courier reservation needed. Ask for delivery on May 14 if Kamenoi approves holding the prepaid bags.", source: airportBags },
    bagPickup: { name: "May 15 pickup: Kamenoi Hotel Nachi Katsuura Kumano Kodo", xy: [33.63357, 135.94310], day: "may15", type: "stop", region: "luggage", detail: "Pick up at reception after Nachi Falls if arranged. 216-19 Katsuura, Nachikatsuura, Wakayama 649-5334. The hotel accepts advance luggage; confirm the date and label each bag with your booking name and check-in date.", source: "https://kamenoi-hotels.com/en/nachikatsuura/faq/" },
    nagoya: { name: "Nagoya Station", xy: [35.1709, 136.8815], day: "may16", type: "stop", region: transferMap, detail: `Lunch and change from the Nanki to the ${tokyoFirst ? "Nozomi for Tokyo" : routeId === "kamikochi" ? "Shinano for Matsumoto" : "Shirasagi for Tsuruga"}. No sightseeing stop.` },
    tsuruga: { name: "Tsuruga Station", xy: [35.645, 136.076], day: "may16", type: "stop", region: routeId === "kanazawa" ? transferMap : "toyamaTransfer", detail: "Change from the Shirasagi to the Tsurugi Shinkansen. No overnight." },
    kanazawa: { name: "Kanazawa Station", xy: [36.578, 136.648], day: "may16", type: routeId === "kanazawa" ? "stay" : "optional", label: "Kanazawa", region: routeId === "kanazawa" ? transferMap : "toyamaTransfer", detail: routeId === "kanazawa" ? "Sleep near the station on May 16. Leave your bags at the hotel or station for sightseeing before the Tokyo train." : "Optional dinner stop. Continue to Toyama tonight (20\u201325 min by Shinkansen).", source: kanazawaGuide },
    omicho: { name: "Omicho Market", xy: [36.5715, 136.6562], day: "may17", type: "stop", region: "kanazawaSights", detail: "Start here for a seafood breakfast. Some stalls close earlier than the restaurants.", source: kanazawaGuide },
    kenrokuen: { name: "Kenrokuen Garden", xy: [36.562, 136.6627], day: "may17", type: "stop", region: "kanazawaSights", detail: "Garden paths, stone lantern and pond. Check hours and admission.", source: kenrokuenGuide },
    higashiChaya: { name: "Higashi Chaya district", xy: [36.5728, 136.6669], day: "may17", type: "stop", region: "kanazawaSights", detail: "Old teahouse streets, sit-down lunch and a tea or dessert stop.", source: kanazawaGuide },
    matsumoto: { name: "Matsumoto Station", xy: [36.2305, 137.964], day: "may16", type: "stay", label: "Matsumoto", region: "matsumotoTransfer", detail: "Stay nearby May 16. Leave the big bags here for Kamikochi and pick them up before the Azusa.", source: matsumotoAccess },
    shinShimashima: { name: "Shin-Shimashima Station", xy: [36.1898, 137.8218], day: "may17", type: "stop", region: "kamikochiValley", detail: "Transfer between the Alpico local train and the reserved Kamikochi bus.", source: kamikochiBus },
    taishoPond: { name: "Taisho Pond bus stop", xy: [36.2285, 137.6194], day: "may17", type: "stop", region: "kamikochiValley", detail: "Get off here to walk the valley in one direction towards Kappa Bridge.", source: kamikochiWalk },
    kappaBridge: { name: "Kappa Bridge", xy: [36.2487, 137.638], day: "may17", type: "stop", label: "Kamikochi", region: "kamikochiValley", detail: "Bridge and mountains at the end of the valley walk. Eat lunch nearby, then walk to the bus terminal.", source: kamikochiWalk },
    kamikochiTerminal: { name: "Kamikochi Bus Terminal", xy: [36.2456, 137.6338], day: "may17", type: "stop", region: "kamikochiOnward", detail: "Board the reserved return bus here, not at Taisho Pond.", source: kamikochiBus },
    toyama: { name: "JR Toyama Station", xy: [36.701, 137.213], day: "may16", type: "stay", label: "Toyama / Alpine", region: "toyamaTransfer", detail: "End of the May 16 train day. Sleep near the station. The May 17 train leaves from Dentetsu Toyama next door." },
    toyamaExcel: { name: "Toyama Excel Hotel Tokyu", xy: [36.69967, 137.21256], day: "may16", type: "optional", region: "toyamaTransfer", detail: "Suggested May 16 hotel, a 3-minute walk from JR Toyama Station.", source: toyamaHotel },
    dentetsuToyama: { name: "Dentetsu Toyama Station", xy: [36.70081, 137.21400], day: "may17", type: "stop", region: "alpine", detail: "Start at this local railway station next to JR Toyama. Don't board a Shinkansen." },
    tateyama: { name: "Tateyama Station", xy: [36.58324, 137.44518], day: "may17", type: "stop", region: "alpine", detail: "Transfer from the local train to the Tateyama Cable Car." },
    bijodaira: { name: "Bijodaira", xy: [36.58344, 137.45876], day: "may17", type: "stop", region: "alpine", detail: "Change from the cable car to the highland bus." },
    murodo: { name: "Murodo / Snow Wall", xy: [36.577, 137.595], day: "may17", type: "stop", region: "alpine", detail: "Snow Wall walk and lunch at Murodo Terminal. Then board the tunnel bus." },
    daikanbo: { name: "Daikanbo", xy: [36.56969, 137.63168], day: "may17", type: "stop", region: "alpine", detail: "Tunnel bus to ropeway transfer. Step out to the viewpoint if clear." },
    kurobedaira: { name: "Kurobedaira", xy: [36.56705, 137.65006], day: "may17", type: "stop", region: "alpine", detail: "Change from the ropeway to the Kurobe Cable Car." },
    kurobeko: { name: "Kurobeko", xy: [36.56656, 137.65865], day: "may17", type: "stop", region: "alpine", detail: "Cable car exit and start of the short walk across the dam." },
    dam: { name: "Kurobe Dam / bus terminal", xy: [36.567, 137.663], day: "may17", type: "stop", region: "alpine", detail: "Cross the dam, see the lake and take the Kanden Tunnel Electric Bus." },
    ogizawa: { name: "Ogizawa Station", xy: [36.559, 137.760], day: "may17", type: "stop", region: "alpine", detail: "End of the Alpine Route. The bus to Nagano is a separate ride." },
    nagano: { name: "Nagano Station", xy: [36.6433, 138.1886], day: "may17", type: "conditional", region: "alpineOnward", detail: "Change from the bus to the Shinkansen. Sleep here if you get in too late for Tokyo." },
    tokyo: { name: "Tokyo Station", xy: [35.6812, 139.7671], day: tokyoFirst ? "may16" : routeId === "kanazawa" ? "may17" : "may18", type: keepsAlps ? "conditional" : "stop", label: "Tokyo", region: tokyoFirst || routeId === "kanazawa" ? route.arrivalMap : "tokyo", detail: keepsAlps ? "May 17 overnight only if connections work; May 18 Tokyo activities planned. Hotel/onward travel TBC." : "If you arrive here by Shinkansen, take the JR Chuo Rapid to Shinjuku for the hotel." },
    asakusa: { name: "Asakusa: experience / Senso-ji", xy: [35.7148, 139.7967], day: "may18", type: "stop", region: "tokyo" },
    kappabashi: { name: "Kappabashi food-replica / kitchenware choices", xy: [35.7145, 139.7882], day: "may18", type: "optional", region: "tokyo" },
    akihabara: { name: "Optional Akihabara gaming shops", xy: [35.6984, 139.7731], day: "may18", type: "optional", region: "tokyo" },
    ryogoku: { name: "Live sumo: Ryogoku Kokugikan", xy: [35.6969, 139.7936], day: "may18", type: "stop", region: "tokyo", source: sumo },
    shinjuku: { name: "Busta Shinjuku: Fuji highway bus", xy: [35.6888, 139.7007], day: fujiDay, type: "stop", region: "fuji", source: fujiBus },
    shinjukuRail: { name: "JR Shinjuku Station", xy: [35.6908, 139.7005], day: tokyoFirst ? "may16" : "may17", type: "stay", label: "Tokyo", region: route.arrivalMap, detail: tokyoFirst ? "Suggested hotel area from May 16. Keep the same base for May 17 and sumo." : "Suggested hotel area from May 17. Stay here for Asakusa and sumo on May 18.", source: tokyoHotel, sourceLabel: "Suggested Shinjuku hotel" },
    kawaguchiko: { name: "Kawaguchiko Station: transfer and lunch", xy: [35.4981, 138.7689], day: fujiDay, type: "stop", region: "fuji", detail: tokyoFirst ? "Choose the Red Line bus to Oishi Park or the flower shuttle. Return buses to Shinjuku leave here." : "Change here for the bus to Motosuko. Return here for lunch and the bus to Shinjuku." },
    motosuko: { name: "Pink moss flower fields: Fuji Motosuko Resort", xy: [35.44225, 138.60296], day: fujiDay, type: tokyoFirst ? "optional" : "stop", region: "fuji", detail: "Visit only if 2027 dates, bloom reports and return shuttle times work.", source: fujiResort },
    ...(tokyoFirst ? {
      oishi: { name: "Oishi Park: north shore of Lake Kawaguchiko", xy: [35.5226, 138.7457], day: "may17", type: "stop", region: "fuji", detail: "Red Line bus from Kawaguchiko Station. Short lakeside walk with Fuji views if clear.", source: lakeGuide, sourceLabel: "Lake Kawaguchiko guide" },
      meiji: { name: "Meiji Jingu shrine", xy: [35.6764, 139.6993], day: "may17", type: "stop", region: "westTokyo", detail: "Start here from Harajuku Station. This is the easy Tokyo backup.", source: harajukuGuide },
      omotesando: { name: "Omotesando lunch area", xy: [35.6678, 139.7085], day: "may17", type: "stop", region: "westTokyo", detail: "Sit-down lunch. Then browse shops on Cat Street towards Shibuya." },
      catStreet: { name: "Cat Street shops", xy: [35.6642, 139.7046], day: "may17", type: "stop", region: "westTokyo" },
      shibuya: { name: "Shibuya Crossing", xy: [35.6595, 139.7006], day: "may17", type: "stop", region: "westTokyo", detail: "End here or get dinner before taking the train back to Shinjuku." },
      kamakuraStation: { name: "Kamakura Station", xy: [35.3191, 139.5506], day: "may17", type: "stop", region: "kamakura", detail: "Change here from JR to the Enoden for Hase.", source: kamakuraGuide, sourceLabel: "Kamakura transport guide" },
      hase: { name: "Hase: Great Buddha and Hasedera", xy: [35.3113, 139.5368], day: "may17", type: "stop", region: "kamakura", detail: "Get off the Enoden at Hase. Walk to the Great Buddha, Hasedera temple and lunch nearby." }
    } : {}),
    ...Object.fromEntries(Object.entries(foodSpots).map(([id, spot]) => [id, { ...spot, type: "food" }]))
  };
  const nankiRide = {
    from: "katsuura", to: "nagoya", kind: "rail", service: "Nanki limited express", ...toyamaSample.nanki,
    via: [[33.725, 135.992], [34.071, 136.19], [34.578, 136.527], [34.734, 136.51]]
  };
  const walkFromKamenoi = { from: "bagPickup", to: "katsuura", kind: "walk", service: "Walk to the station", duration: "10 min" };
  const chuoRide = { from: "tokyo", to: "shinjukuRail", kind: "rail", service: "JR Chuo Rapid", duration: "~15 min", note: "For a hotel near Shinjuku Station." };
  const shirasagiRide = { from: "nagoya", to: "tsuruga", kind: "rail", service: "Shirasagi limited express", ...toyamaSample.shirasagi,
    via: [[35.314, 136.29]], note: "Stay aboard at Maibara. This example leaves 15 min at Tsuruga to change to the Shinkansen." };
  const regionalMaps = {
    kanazawa: {
      kanazawaTransfer: {
        bounds: [[33.57, 135.72], [36.68, 137.02]], ids: ["katsuura", "nagoya", "tsuruga", "kanazawa"], day: "may16", mapTab: "Trains to Kanazawa",
        title: "May 16 \u00b7 Kumano coast to Kanazawa",
        description: "Take the Nanki, Shirasagi and Tsurugi. Get off at Kanazawa instead of continuing to Toyama. Sleep near Kanazawa Station.",
        labels: { bagPickup: "Kamenoi", katsuura: "Kii-Katsuura", nagoya: "Nagoya", tsuruga: "Tsuruga", kanazawa: "Kanazawa" },
        directions: { katsuura: "top", nagoya: "right", tsuruga: "left", kanazawa: "bottom" },
        total: "7 h 44 min between stations in the sample",
        breakdown: "6 h 22 min aboard + 67 min for lunch and the change at Nagoya + 15 min at Tsuruga. Add the hotel walks.",
        caveat: "Reference times, not confirmed May 2027 departures.",
        sources: [["Nanki reference", nankiTimetable], ["Shirasagi & Tsurugi reference", toyamaTimetable]],
        rides: [walkFromKamenoi, { ...nankiRide, note: "Allow 67 min for lunch and the change at Nagoya in this example." }, shirasagiRide,
          { from: "tsuruga", to: "kanazawa", kind: "rail", service: "Tsurugi Shinkansen", ...kanazawaSample, via: [[36.062, 136.223]] }]
      },
      kanazawaSights: {
        bounds: [[36.559, 136.645], [36.581, 136.672]], ids: ["kanazawa", "omicho", "kenrokuen", "higashiChaya"], day: "may17", mapTab: "Market & garden walk",
        title: "May 17 \u00b7 Kanazawa market, garden and old streets",
        description: "Walk from the station area to the market, Kenrokuen Garden and the Higashi Chaya teahouse streets. Return to the station for your bags and the Tokyo train.",
        labels: { kanazawa: "Kanazawa Station", omicho: "Omicho Market", kenrokuen: "Kenrokuen", higashiChaya: "Higashi Chaya" },
        directions: { kanazawa: "top", omicho: "bottom", kenrokuen: "bottom", higashiChaya: "top" },
        total: "About 70\u201390 min of walking",
        breakdown: "Includes roughly 25\u201330 min back to the station. Add time for breakfast, the garden, lunch and a wander through the teahouse streets.",
        caveat: "Walking times are estimates. Check opening hours and work back from your Tokyo train.",
        sources: [["Visit Kanazawa", kanazawaGuide], ["Kenrokuen hours", kenrokuenGuide]],
        rides: [
          { from: "kanazawa", to: "omicho", kind: "walk", service: "Walk to breakfast at the market", duration: "15\u201320 min" },
          { from: "omicho", to: "kenrokuen", kind: "walk", service: "Walk to Kenrokuen Garden", duration: "15\u201320 min" },
          { from: "kenrokuen", to: "higashiChaya", kind: "walk", service: "Walk to the teahouse district", duration: "15\u201320 min", note: "Walk back to Kanazawa Station or take the loop bus before collecting your bags." }
        ]
      },
      kanazawaOnward: {
        bounds: [[35.59, 136.52], [37.15, 139.9]], ids: ["kanazawa", "tokyo"], day: "may17", mapTab: "Trains to Tokyo",
        title: "May 17 \u00b7 Kanazawa to Tokyo",
        description: "Pick up your bags before boarding the direct Hokuriku Shinkansen. Change once at Tokyo Station for Shinjuku.",
        labels: { kanazawa: "Kanazawa", tokyo: "Tokyo Station", shinjukuRail: "JR Shinjuku" },
        directions: { kanazawa: "bottom", tokyo: "left" },
        total: "About 2 h 45 min to 3 h 15 min aboard to Shinjuku",
        breakdown: "Add time to collect your bags in Kanazawa, change trains in Tokyo and walk to the hotel.",
        caveat: "Check May 2027 departure times before booking.",
        sources: [["Hokuriku Shinkansen", hokuriku]],
        rides: [{ from: "kanazawa", to: "tokyo", kind: "rail", service: "Direct Hokuriku Shinkansen", duration: "2.5\u20133 h",
          via: [points.toyama.xy, [37.096, 138.249], points.nagano.xy, [36.322, 139.013], [35.906, 139.624]] }, chuoRide]
      }
    },
    kamikochi: {
      matsumotoTransfer: {
        bounds: [[33.57, 135.72], [36.38, 138.13]], ids: ["katsuura", "nagoya", "matsumoto"], day: "may16", mapTab: "Trains to Matsumoto",
        title: "May 16 \u00b7 Kumano coast to Matsumoto",
        description: "Take the Nanki to Nagoya and change to the Shinano. Sleep near Matsumoto Station so you can leave your bags before Kamikochi.",
        labels: { bagPickup: "Kamenoi", katsuura: "Kii-Katsuura", nagoya: "Nagoya", matsumoto: "Matsumoto" },
        directions: { nagoya: "right", matsumoto: "bottom" },
        total: "About 7 h from Kamenoi to your Matsumoto hotel",
        breakdown: "About 5 h 45 min aboard, plus lunch and a change in Nagoya and the hotel walks.",
        caveat: "Nanki times use a reference timetable. Confirm the Shinano connection for May 2027.",
        sources: [["Nanki reference", nankiTimetable], ["Matsumoto rail access", matsumotoAccess]],
        rides: [walkFromKamenoi, { ...nankiRide, note: "Allow 45\u201360 min for lunch and the change at Nagoya." },
          { from: "nagoya", to: "matsumoto", kind: "rail", service: "Shinano limited express", duration: "~2 h", via: [[35.336, 137.121], [35.498, 137.502], [35.84, 137.694], [36.114, 137.947]] }]
      },
      kamikochiValley: {
        bounds: [[36.173, 137.588], [36.281, 138]], ids: ["matsumoto", "shinShimashima", "kappaBridge"], day: "may17", mapTab: "Bus & valley walk",
        title: "May 17 \u00b7 Matsumoto to Kamikochi and the valley walk",
        description: "Get off at Taisho Pond to walk to Kappa Bridge, then take the return bus from the main bus terminal. Leave suitcases in Matsumoto.",
        labels: { matsumoto: "Matsumoto", shinShimashima: "Shin-Shimashima", taishoPond: "Taisho Pond", kappaBridge: "Kappa Bridge", kamikochiTerminal: "Bus terminal" },
        directions: { matsumoto: "top", shinShimashima: "bottom", kappaBridge: "top" },
        total: "1.5\u20132 h to Taisho Pond, then about 75 min of walking to Kappa Bridge",
        breakdown: "About 30 min on the train and 55 min on the bus, plus transfer time. Allow time to stop for photos and lunch.",
        caveat: "Reserve both buses. Check trail conditions and the May 2027 schedule.",
        sources: [["Alpico trains and reserved buses", kamikochiBus], ["Valley walking guide", kamikochiWalk]],
        rides: [
          { from: "matsumoto", to: "shinShimashima", kind: "rail", service: "Alpico Kamikochi Line", duration: "~30 min" },
          { from: "shinShimashima", to: "taishoPond", kind: "rail", service: "Reserved bus to Taisho Pond", duration: "~55 min", via: [[36.174, 137.693]] },
          { from: "taishoPond", to: "kappaBridge", kind: "walk", service: "Walk past Tashiro Pond", duration: "~75 min", note: "Add photo time at the ponds and lunch near Kappa Bridge." },
          { from: "kappaBridge", to: "kamikochiTerminal", kind: "walk", service: "Walk to the return bus", duration: "5\u201310 min" }
        ]
      },
      kamikochiOnward: {
        bounds: [[35.59, 137.49], [36.35, 139.81]], ids: ["kamikochiTerminal", "matsumoto", "shinjukuRail"], day: "may17", mapTab: "Return bus & Tokyo train",
        title: "May 17 \u00b7 Kamikochi to Shinjuku via Matsumoto",
        description: "Take the reserved bus from Kamikochi Bus Terminal. Change to the local train at Shin-Shimashima, collect your bags in Matsumoto, then take the Azusa to Shinjuku.",
        labels: { kamikochiTerminal: "Kamikochi", shinShimashima: "Shin-Shimashima", matsumoto: "Matsumoto", shinjukuRail: "JR Shinjuku" },
        directions: { kamikochiTerminal: "bottom", matsumoto: "top", shinjukuRail: "left" },
        total: "About 4\u20135 h to Shinjuku before extra waits at Matsumoto",
        breakdown: "Allow 1.5\u20132 h for the bus and local train with the transfer, then 2.5\u20133 h on the Azusa. Add time for bag pickup and the JR connection.",
        caveat: "Book the return bus first, then leave a buffer before the Azusa. Verify May 2027 times.",
        sources: [["Alpico return timetable", kamikochiBus], ["JR East Azusa", azusaInfo]],
        rides: [
          { from: "kamikochiTerminal", to: "shinShimashima", kind: "rail", service: "Reserved bus to Shin-Shimashima", duration: "~65 min", via: [points.taishoPond.xy, [36.174, 137.693]] },
          { from: "shinShimashima", to: "matsumoto", kind: "rail", service: "Alpico Kamikochi Line", duration: "~30 min", note: "Collect stored bags before boarding the Azusa." },
          { from: "matsumoto", to: "shinjukuRail", kind: "rail", service: "Azusa limited express", duration: "2.5\u20133 h", via: [[36.114, 137.947], [36.045, 138.116], [35.667, 138.569], [35.656, 139.338]] }
        ]
      }
    }
  };
  const travelViews = regionalMaps[routeId] || (tokyoFirst ? {
    directTokyo: {
      bounds: [[33.57, 135.72], [35.79, 139.95]], ids: ["katsuura", "nagoya", "tokyo"], day: "may16",
      title: "May 16 \u00b7 Kumano coast straight to Tokyo",
      description: "After your Kamenoi night, change trains at Nagoya instead of heading to Toyama. Stay in Shinjuku from May 16.",
      labels: { bagPickup: "Kamenoi", katsuura: "Kii-Katsuura", nagoya: "Nagoya", tokyo: "Tokyo Station", shinjukuRail: "JR Shinjuku" },
      directions: { katsuura: "top", nagoya: "top", tokyo: "bottom" },
      total: "About 7 h from Kamenoi to your Shinjuku hotel",
      breakdown: "About 6\u20136.5 h to Tokyo Station with lunch in Nagoya. Add the hotel walks, the change at Tokyo and the short Shinjuku train.",
      caveat: "Nanki times are a reference example. Check May 2027 departures before booking.",
      sources: [["Nanki timetable reference", nankiTimetable], ["Nozomi travel times", nozomiInfo], ["Book Shinkansen on SmartEX", smartEx]],
      rides: [
        walkFromKamenoi,
        { ...nankiRide, note: "Nagoya: allow 45\u201360 min for lunch and the change to the Shinkansen." },
        { from: "nagoya", to: "tokyo", kind: "rail", service: "Nozomi Shinkansen", duration: "~1 h 40 min",
          via: [[34.765, 137.382], [34.705, 137.734], [34.972, 138.389], [35.126, 138.911], [35.508, 139.617]],
          note: "Aim for a 15:00\u201315:30 arrival, depending on the Nagoya connection." },
        chuoRide
      ]
    }
  } : {
    toyamaTransfer: {
      bounds: [[33.57, 135.72], [36.76, 137.39]], ids: ["katsuura", "nagoya", "tsuruga", "toyama"], day: "may16", mapTab: "Trains to Toyama",
      title: "May 16 \u00b7 Kumano coast to Toyama",
      description: "Travel day: leave Kamenoi after breakfast, take three trains and sleep near JR Toyama Station. The Snow Wall is tomorrow.",
      labels: { bagPickup: "Kamenoi", katsuura: "Kii-Katsuura", nagoya: "Nagoya", tsuruga: "Tsuruga", toyama: "JR Toyama", toyamaExcel: "Toyama Excel Hotel" },
      directions: { katsuura: "top", nagoya: "right", tsuruga: "left", toyama: "top", bagPickup: "top", toyamaExcel: "bottom" },
      total: "8 h 09 min station to station",
      breakdown: "6 h 47 min on trains + 67 min for lunch and the change in Nagoya + 15 min to change at Tsuruga. Add the hotel walks.",
      caveat: "Example from the October 2026 timetable, not confirmed May 2027 departures.",
      sources: [["Nanki reference", nankiTimetable], ["Shirasagi & Tsurugi reference", toyamaTimetable]],
      rides: [
        walkFromKamenoi,
        { ...nankiRide, note: "Nagoya: 67 min for lunch and the platform change. Try Yabaton if the line is short." },
        shirasagiRide,
        { from: "tsuruga", to: "toyama", kind: "rail", service: "Tsurugi Shinkansen", ...toyamaSample.tsurugi,
          via: [[36.062, 136.223], points.kanazawa.xy], note: "Stay aboard to Toyama, or get off at Kanazawa around 16:40 for dinner and take a later Shinkansen (20\u201325 min) to Toyama." },
        { from: "toyama", to: "toyamaExcel", kind: "walk", service: "Walk to suggested hotel", duration: "3 min" }
      ]
    },
    alpine: {
      bounds: [[36.53, 137.18], [36.75, 137.81]], ids: ["dentetsuToyama", "tateyama", "murodo", "dam", "ogizawa"], day: "may17", mapTab: "Snow Wall & crossing",
      title: "May 17 \u00b7 Snow Wall and Alpine crossing",
      description: "Start at Dentetsu Toyama next to JR Toyama. Allow 2.5\u20133 hours to the Snow Wall; that time is included in the crossing total.",
      labels: { dentetsuToyama: "Dentetsu Toyama", tateyama: "Tateyama", bijodaira: "Bijodaira", murodo: "Murodo", daikanbo: "Daikanbo", kurobedaira: "Kurobedaira", kurobeko: "Kurobeko", dam: "Kurobe Dam", ogizawa: "Ogizawa" },
      directions: { dentetsuToyama: "top", tateyama: "bottom", murodo: "top", daikanbo: "top", kurobeko: "top", dam: "bottom", ogizawa: "top" },
      total: "7\u20138 h Toyama to Ogizawa",
      breakdown: "About 2 h 40 min aboard. The rest is the dam walk, 2\u20133 hours for lunch and sightseeing, and time waiting or changing rides.",
      caveat: "Operator's sample day. Allow extra time in Snow Wall season. Check May 2027 dates and departures before booking.",
      sources: [["Alpine Route ride times", alpineTransport], ["Operator's sample crossing", alpineCourse]],
      rides: [
        { from: "dentetsuToyama", to: "tateyama", kind: "rail", service: "Toyama Chihou Railway", duration: "65 min" },
        { from: "tateyama", to: "bijodaira", kind: "cable", service: "Tateyama Cable Car", duration: "7 min" },
        { from: "bijodaira", to: "murodo", kind: "rail", service: "Tateyama Highland Bus", duration: "50 min",
          note: "Snow Wall: allow 45\u201360 min for the walk and photos. Lunch at Murodo Terminal." },
        { from: "murodo", to: "daikanbo", kind: "rail", service: "Tateyama Tunnel Electric Bus", duration: "10 min", note: "Daikanbo viewpoint if clear." },
        { from: "daikanbo", to: "kurobedaira", kind: "cable", service: "Tateyama Ropeway", duration: "7 min" },
        { from: "kurobedaira", to: "kurobeko", kind: "cable", service: "Kurobe Cable Car", duration: "5 min" },
        { from: "kurobeko", to: "dam", kind: "walk", service: "Walk across Kurobe Dam", duration: "15 min", note: "Add time for photos of the dam and lake." },
        { from: "dam", to: "ogizawa", kind: "rail", service: "Kanden Tunnel Electric Bus", duration: "16 min" }
      ]
    },
    alpineOnward: {
      bounds: [[35.58, 137.64], [36.77, 139.91]], ids: ["ogizawa", "nagano", "tokyo"], day: "may17", mapTab: "Onward to Tokyo",
      title: "May 17 \u00b7 Ogizawa to Tokyo",
      description: "After the crossing, take the bus to Nagano and trains to Shinjuku. Sleep in Tokyo if connections work, or Nagano if you arrive too late.",
      labels: { ogizawa: "Ogizawa", nagano: "Nagano", tokyo: "Tokyo Station", shinjukuRail: "JR Shinjuku" },
      directions: { ogizawa: "bottom", nagano: "top", tokyo: "bottom", shinjukuRail: "left" },
      total: "About 3.5 h aboard after Ogizawa",
      breakdown: "Add time to queue for the bus, change at Nagano and Tokyo, and walk to the hotel.",
      caveat: "Verify the last usable Ogizawa bus before booking Alpine Route tickets. These are ride estimates, not May 2027 connections.",
      sources: [["Alpico bus timetable", ogizawaBus], ["JR East Shinkansen", hokuriku]],
      rides: [
        { from: "ogizawa", to: "nagano", kind: "rail", service: "Alpico express bus", duration: "~1 h 50 min",
          via: [[36.501, 137.861]], note: "Bus seats are currently first-come, first-served." },
        { from: "nagano", to: "tokyo", kind: "rail", service: "Hokuriku Shinkansen", duration: "80\u2013100 min",
          via: [[36.342, 138.635], [36.322, 139.013], [35.906, 139.624]] },
        chuoRide
      ]
    }
  });
  const views = {
    all: { bounds: [[21.7, 113.3], [37.2, 140.4]], ids: ["hk", "osaka", "hongu", ...route.stays.map(([id]) => id)] },
    japan: { bounds: [[33.45, 134.95], [37.15, 140.15]], ids: ["osaka", "hongu", ...route.japanStops] },
    hongkong: {
      bounds: [[22.24, 113.89], [22.42, 114.24]], ids: ["hk", "hkg", "central", "peak", "basketball", "whampoa"],
      title: "Hong Kong overview",
      description: "Pick a day to zoom in on its food options. The gold pin marks Lan Fong Yuen."
    },
    hongkong1: {
      bounds: [[22.375, 114.181], [22.387, 114.197]], ids: ["hk", "taiHing", "paradise", "river"], day: "may09",
      title: "Hong Kong Day 1 \u00b7 Sha Tin",
      description: "Both dinner options are near the Sha Tin base: roast meats at Tai Hing or soup dumplings at Paradise Dynasty."
    },
    hongkong2: {
      bounds: [[22.269, 114.145], [22.289, 114.161]], ids: ["linHeung", "lanCentral", "yungKee", "peak"], day: "may10",
      title: "Hong Kong Day 2 \u00b7 Central and the Peak",
      description: "Monday: dim sum in Sheung Wan, the original Lan Fong Yuen or an egg tart in Central, roast goose, then the Peak."
    },
    hongkong3: {
      bounds: [[22.290, 114.164], [22.322, 114.196]], ids: ["mongkok", "whampoa", "hingKee", "makManKee", "lanKowloon", "harbour"], day: "may11",
      title: "Hong Kong Day 3 \u00b7 Kowloon food stops",
      description: "After basketball and lunch in Sha Tin on Tuesday, head to Mong Kok for vintage shops. The gold pin is the Tsim Sha Tsui Lan Fong Yuen.",
      directions: { lanKowloon: "right" }
    },
    osaka: {
      bounds: [[34.645, 135.493], [34.675, 135.522]], ids: ["osaka", "shinsekai", "amerikamura", "namba"],
      title: "Japan Day 1 · Osaka · May 12",
      description: "Check in at Tennoji, then head to Namba for dinner and a short canal walk if time allows. Shinsekai and Amerikamura are optional reference stops, not part of the evening plan.",
      labels: { osaka: "Tennoji", shinsekai: "Shinsekai", amerikamura: "Amerikamura", namba: "Namba" },
      directions: { osaka: "left", shinsekai: "left", amerikamura: "right", namba: "right" }
    },
    luggage: {
      bounds: [[33.50, 135.12], [34.57, 136.10]], ids: ["bagDrop", "bagPickup"],
      title: "Suitcases · Kansai Airport to Kii-Katsuura",
      description: "1 · May 12: Drop off at Yamato, Kansai Airport Terminal 1, 1F north. 2 · May 15: Pick up at Kamenoi. Ask for May 14 delivery if the hotel confirms it can hold the bags. No shipment is arranged.",
      labels: { bagDrop: "Drop-off · Kansai Airport", bagPickup: "Pickup · Kamenoi" },
      directions: { bagDrop: "top", bagPickup: "bottom" }
    },
    osakaAirport: {
      bounds: [[34.402, 135.199], [34.677, 135.566]], ids: ["kix", "osaka"],
      title: "Japan Day 1 · Kansai Airport to Tennoji",
      description: "16:05 JST arrival on HK Express UO898 (not booked). Forward the suitcases at Kansai Airport, then take the train to Tennoji.",
      labels: { kix: "Kansai Airport", osaka: "Tennoji" },
      directions: { kix: "right", osaka: "left" }
    },
    kumano: {
      bounds: [[33.60, 135.71], [33.90, 135.98]], ids: ["yunomine", "koguchi", "katsuura"],
      title: "Kumano · Three hiking days",
      description: "Overnight stops from north to south: Day 1 Yunomine hot springs → Day 2 Koguchi mountain village → Day 3 Kii-Katsuura on the coast. Pick a day to see its section.",
      labels: { yunomine: "Yunomine", koguchi: "Koguchi", katsuura: "Kii-Katsuura" },
      directions: { katsuura: "left" }
    },
    kumano1: {
      bounds: [[33.809, 135.694], [33.885, 135.805]], ids: ["hosshinmon", "hongu", "yunomine"], day: "may13",
      title: "Kumano Day 1 · Hongu & Yunomine",
      description: "May 13 · Bus to 1 Hosshinmon, then walk through the forest to 2 Hongu shrine and the giant gate. Take the bus to 3 Yunomine for hot springs and the night.",
      labels: { hosshinmon: "Hosshinmon", hongu: "Hongu", yunomine: "Yunomine" },
      directions: { hosshinmon: "right", hongu: "right", yunomine: "left" }
    },
    kumano2: {
      bounds: [[33.741, 135.733], [33.850, 135.875]], ids: ["yunomine", "ukegawa", "hyakken", "koguchi"], day: "may14",
      title: "Kumano Day 2 · Ukegawa to Koguchi",
      description: "May 14 · Taxi from 1 Yunomine to 2 Ukegawa. Hike via 3 Hyakken-gura (mountain lookout) to 4 Koguchi Village by WhyKumano.",
      labels: { yunomine: "Yunomine", ukegawa: "Ukegawa", hyakken: "Mountain lookout", koguchi: "Koguchi Village" },
      directions: { yunomine: "top", ukegawa: "right", hyakken: "left", koguchi: "left" }
    },
    kumano3: {
      bounds: [[33.604, 135.811], [33.787, 135.972]], ids: ["koguchiTrailhead", "nachi", "katsuura"], day: "may15",
      title: "Kumano Day 3 · Nachi Falls & the coast",
      description: "May 15 · Walk to 1 Ogumotori-goe trailhead in Koguchi. Cross the mountains via the Funami lookout to 2 Nachi shrine, pagoda and waterfall (7–9 hours hiking). Bus to 3 Kii-Katsuura.",
      labels: { koguchiTrailhead: "Koguchi trailhead", nachi: "Nachi shrine & falls", katsuura: "Kii-Katsuura" },
      directions: { nachi: "left", katsuura: "left" }
    },
    kumanoStays: {
      bounds: [[33.75695, 135.8398], [33.76048, 135.84265]], ids: ["koguchi", "koguchiOriginal", "koguchiTrailhead"], day: "may14",
      title: "Koguchi · Compare the two stays",
      marks: { koguchi: "N", koguchiOriginal: "O", koguchiTrailhead: "T" },
      labels: { koguchi: "New: WhyKumano", koguchiOriginal: "Original lodge", koguchiTrailhead: "Nachi trailhead" },
      directions: { koguchi: "top", koguchiOriginal: "bottom", koguchiTrailhead: "bottom" }
    },
    ...travelViews,
    tokyo: { bounds: [[35.673, 139.758], [35.729, 139.815]], ids: ["asakusa", "kappabashi", "ryogoku", "akihabara"], day: "may18", title: "Tokyo · Asakusa and Ryogoku", description: "Explore Asakusa for breakfast and lunch, watch sumo across the river in Ryogoku, then return to Asakusa for dinner." },
    fuji: tokyoFirst ? {
      bounds: [[35.42, 138.55], [35.73, 139.75]], ids: ["shinjuku", "kawaguchiko", "oishi", "motosuko"], day: "may17",
      title: "May 17 \u00b7 Fuji if clear",
      description: "About 1 h 45 min each way by highway bus from Shinjuku to Kawaguchiko. Choose the lakeside at Oishi Park or swap it for the pink flower fields if the festival is open and the flowers are in bloom.",
      labels: { shinjuku: "Busta Shinjuku", kawaguchiko: "Kawaguchiko", oishi: "Oishi Park", motosuko: "Pink flowers (optional)" },
      directions: { shinjuku: "top", kawaguchiko: "right", oishi: "left", motosuko: "bottom" }, marks: { motosuko: "?" }
    } : {
      bounds: [[35.42, 138.55], [35.73, 139.75]], ids: ["shinjuku", "kawaguchiko", "motosuko"], day: "may19",
      title: "Mt. Fuji flower fields \u00b7 proposed May 19",
      description: "Highway bus from Shinjuku to Kawaguchiko, then local bus to the flower festival near Lake Motosuko. Return the same way."
    },
    ...(tokyoFirst ? {
      westTokyo: {
        bounds: [[35.654, 139.693], [35.681, 139.715]], ids: ["meiji", "omotesando", "catStreet", "shibuya"], day: "may17",
        title: "May 17 \u00b7 Easy Tokyo backup",
        description: "Take the JR train from Shinjuku to Harajuku. Walk from Meiji Shrine via lunch in Omotesando and Cat Street shops to Shibuya Crossing.",
        labels: { meiji: "Meiji Shrine", omotesando: "Omotesando", catStreet: "Cat Street", shibuya: "Shibuya Crossing" },
        directions: { meiji: "top", omotesando: "top", catStreet: "left", shibuya: "bottom" }
      },
      kamakura: {
        bounds: [[35.288, 139.48], [35.727, 139.758]], ids: ["shinjukuRail", "kamakuraStation", "hase"], day: "may17",
        title: "May 17 \u00b7 Kamakura coast and temples",
        description: "Take a Zushi-bound JR train from Shinjuku to Kamakura (about 1 hour), then the Enoden to Hase. Walk to the Great Buddha and Hasedera, have lunch and return to Shinjuku.",
        labels: { shinjukuRail: "JR Shinjuku", kamakuraStation: "Kamakura Station", hase: "Hase sights" },
        directions: { shinjukuRail: "top", kamakuraStation: "right", hase: "left" }
      }
    } : {})
  };
  const path = (...ids) => ids.map(id => points[id].xy);
  const travelLegs = Object.entries(travelViews).flatMap(([region, view]) => view.rides.map((ride, index) => ({
    ...ride, index, day: view.day, regions: [region], coords: [points[ride.from].xy, ...(ride.via || []), points[ride.to].xy]
  })));
  const legs = [
    ...(tokyoFirst ? [
      { day: "may17", kind: "rail", regions: ["fuji"], coords: path("shinjuku", "kawaguchiko"), title: "Fujikyu highway bus: about 1 h 45 min each way, traffic permitting." },
      { day: "may17", kind: "rail", regions: ["fuji"], coords: path("kawaguchiko", "oishi"), title: "Red Line bus to Oishi Park on the north shore." },
      { day: "may17", kind: "conditional", regions: ["fuji"], coords: path("kawaguchiko", "motosuko"), title: "Optional shuttle to the Fuji Shibazakura Festival. Check dates, blooms and the last return bus." },
      { day: "may17", kind: "walk", regions: ["westTokyo"], coords: path("meiji", "omotesando", "catStreet", "shibuya"), title: "Walk from Meiji Shrine to Shibuya Crossing via Omotesando and Cat Street." },
      { day: "may17", kind: "rail", regions: ["kamakura"], coords: path("shinjukuRail", "kamakuraStation"), title: "JR Shonan-Shinjuku Line: about 1 hour each way on a Zushi-bound train." },
      { day: "may17", kind: "rail", regions: ["kamakura"], coords: path("kamakuraStation", "hase"), title: "Enoden local train to Hase for the Great Buddha and Hasedera." }
    ].map(leg => ({ ...leg, detailOnly: true })) : [
      { day: "may19", kind: "conditional", regions: ["fuji"], coords: path("shinjuku", "kawaguchiko", "motosuko"), title: "Proposed Mt. Fuji day trip: reserved highway bus plus local bus. Schematic connection only." }
    ]),
    { day: "may12", kind: "flight", regions: ["hongkong"], coords: path("hkg", "kix"), title: "HK Express UO898: 11:20 HKT to 16:05 JST, not booked. Not an actual flight track." },
    { day: "may12", kind: "rail", regions: ["osakaAirport"], coords: path("kix", "osaka"), title: "Kansai Airport to Tennoji by train. This line shows the connection, not the tracks." },
    { day: "may12", kind: "rail", regions: ["osaka"], coords: path("osaka", "namba"), title: "Subway between Tennoji and Namba for dinner and the canal walk." },
    { day: "may13", kind: "rail", regions: [], coords: [[34.646, 135.513], [34.232, 135.191], [33.870, 135.150], points.tanabe.xy, points.hosshinmon.xy], title: "Early train Tennoji to Kii-Tanabe, then buses via Hongu to the trailhead. Recheck the weekday 2027 timetable." },
    { day: "may13", kind: "walk", regions: ["kumano", "kumano1"], coords: path("hosshinmon", "hongu"), title: "Forest walk: 7-7.5 km / 2-3 h. Corridor only, not the actual trail geometry." },
    { day: "may13", kind: "rail", regions: ["kumano", "kumano1"], coords: path("hongu", "yunomine"), title: "Hongu -> Yunomine: bus/taxi, not another mountain walk." },
    { day: "may14", kind: "rail", regions: ["kumano", "kumano2"], coords: path("yunomine", "ukegawa"), title: "Morning bus/prearranged taxi to Ukegawa." },
    { day: "may14", kind: "walk", regions: ["kumano", "kumano2"], coords: path("ukegawa", "hyakken", "koguchi"), title: "Mountain-panorama hike: about 13 km / 4.5-6 h. Schematic corridor, not GPS guidance." },
    { day: "may15", kind: "walk", regions: ["kumano", "kumano3"], coords: path("koguchiTrailhead", "nachi"), title: "Full mountain crossing: about 14 km / 7-9 h before extra sightseeing. Not a road or an easy escape route." },
    { day: "may15", kind: "rail", regions: ["kumano", "kumano3"], coords: path("nachi", "katsuura"), title: "Nachi -> Kii-Katsuura coast: bus or prearranged taxi." },
    ...travelLegs,
    { day: "may10", kind: "rail", regions: ["hongkong"], coords: path("hk", "central"), title: "MTR from Sha Tin to Central; schematic connection only." },
    { day: "may10", kind: "rail", regions: ["hongkong", "hongkong2"], coords: path("central", "peak"), title: "Bus or tram to the Peak; schematic connection only." }
  ];

  const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const externalLink = (label, url, className = "") => `<a${className ? ` class="${className}"` : ""} href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
  const rideRoute = (view, ride) => `${view.labels[ride.from]} \u2192 ${view.labels[ride.to]}`;
  const rowLink = item => item.link ? ` ${externalLink(item.link.label, item.link.url)}` : "";
  const mealChoices = (item, render) => item.food ? `: ${item.food.map(id => render(foodSpots[id])).join(" / ")}` : "";
  const mealLinks = item => mealChoices(item, spot => `${esc(spot.dish)} at ${externalLink(spot.name, foodMapsUrl(spot), spot.featured ? "featured-food-link" : "")}`);
  const bookingList = day => `<section class="day-bookings" aria-label="What to book for ${esc(day.date)}"><h4>What to book</h4><ul>${day.bookings.map(item => `<li><strong>${esc(item.status)}:</strong> ${esc(item.text)}${item.url ? ` ${externalLink(item.label, new URL(item.url, location.href).href)}` : ""}</li>`).join("")}</ul></section>`;
  const timeline = day => `<ul class="timeline">${day.items.map(item => `<li><span class="time">${esc(item.time)}</span><span class="timeline-copy">${esc(item.text)}${mealLinks(item)}${item.options.length ? `<span class="meal-options">${item.options.map(option => `<span class="meal-option">&lt;${esc(option)}&gt;</span>`).join(" ")}</span>` : ""}${item.proposed ? '<span class="proposed-label">Proposed addition</span>' : ""}${rowLink(item)}</span></li>`).join("")}</ul>`;
  function dayTable(day) {
    const rows = day.note ? [...day.items, row("Backup", day.note)] : day.items;
    const [weekday, date] = day.date.split(", ");
    return `<table class="day-table" aria-labelledby="day-title">
      <thead><tr><th scope="col">Date</th><th scope="col">Time</th><th scope="col">Meals &amp; Activities</th></tr></thead>
      <tbody>${rows.map((item, i) => `<tr>
        ${i === 0 ? `<td rowspan="${rows.length}">${esc(date)} (${esc(weekday)})<br>${esc(day.title)}<br><br>Sleep: ${esc(day.sleep)}</td>` : ""}
        <td class="table-time">${esc(item.time)}</td>
        <td>${esc([item.text, ...item.options].join(item.options.length ? " / " : ""))}${mealLinks(item)}${item.proposed ? " (proposed)" : ""}${rowLink(item)}</td>
      </tr>`).join("")}</tbody>
    </table>`;
  }
  const plainDay = day => `${day.date.toUpperCase()}, 2027 - ${day.title}\nOvernight: ${day.sleep}\n${day.items.map(item => `- ${item.time} ${item.text}${mealChoices(item, spot => `${spot.dish} at ${spot.name} (${foodMapsUrl(spot)})`)}${item.options.length ? ` ${item.options.map(option => `<${option}>`).join(" ")}` : ""}${item.proposed ? " [PROPOSED ADDITION]" : ""}${item.link ? ` ${item.link.label}: ${item.link.url}` : ""}`).join("\n")}${day.note ? `\nNote: ${day.note}` : ""}\nWhat to book:\n${day.bookings.map(item => `- ${item.status}: ${item.text}${item.url ? ` ${item.label}: ${new URL(item.url, location.href).href}` : ""}`).join("\n")}`;
  const routeUrl = new URL(`?route=${routeId}#trip-route`, location.href);
  const wholeText = () => `HONG KONG + JAPAN | MAY 9-18, 2027${tokyoFirst ? "" : " + OPTIONAL MAY 19"}\nRoute: ${route.name}\nThis guide does not track bookings. Hong Kong time in Hong Kong, Japan time in Japan (+1 hour).\nSlashes are choices, not several meals.\n\n${["Hong Kong", "Japan"].map(country => `${country.toUpperCase()}\n\n${days.filter(day => day.country === country).map(plainDay).join("\n\n")}`).join("\n\n")}\n\nMap: ${routeUrl.href}\n`;
  const linkedView = params.get("map");
  const linkedDay = dayById(params.get("day"));
  let currentView = Object.hasOwn(views, linkedView) ? linkedView : linkedDay?.area || (keepsAlps ? "all" : transferMap);
  let selectedDay = linkedDay?.id || views[currentView].day || "may12";
  let map;
  let markerLayer;
  const routeLayers = [];
  const picker = document.querySelector("[data-day-picker]");
  const panel = document.querySelector("[data-day-panel]");
  const rideGuide = document.querySelector("[data-ride-guide]");
  const travelMaps = document.querySelector("[data-travel-views]");
  const alternateMaps = document.querySelector("[data-alternate-maps]");
  const alternateViewNames = new Set([...alternateMaps.querySelectorAll("[data-view]")].map(button => button.dataset.view));

  document.querySelectorAll("[data-route]").forEach(link => {
    if (link.dataset.route === routeId) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  const routeMapButton = document.querySelector("[data-travel-group]");
  routeMapButton.dataset.view = transferMap;
  routeMapButton.textContent = route.mapLabel;
  if (tokyoFirst) {
    document.querySelector("[data-trip-intro]").textContent = "May 9\u201318, 2027 via Tokyo on May 16. Choose Fuji, an easy Tokyo day or Kamakura on May 17. No extra day needed for Fuji.";
    document.querySelector("[data-fuji-view]").textContent = "Fuji day trip";
  } else {
    travelMaps.innerHTML = Object.entries(travelViews).map(([name, view]) => `<button type="button" data-view="${name}" aria-pressed="false"><span>${esc(dayById(view.day).date.split(", ")[1])}</span> ${esc(view.mapTab)}</button>`).join("");
  }

  picker.innerHTML = days.map(day => `<button type="button" data-day="${day.id}" aria-pressed="false">${esc(day.date.split(", ")[0])} ${esc(day.short)}<span>${esc(day.tab)}</span>${day.tabDetail ? `<small>${esc(day.tabDetail)}</small>` : ""}</button>`).join("");
  const overnightStops = [
    ["hk", "May 9-11"], ["osaka", "May 12"], ["yunomine", "May 13"], ["koguchi", "May 14"], ["katsuura", "May 15"],
    ...route.stays
  ];
  const overnightNames = { hk: "Sha Tin", osaka: "Osaka", yunomine: "Yunomine", koguchi: "Koguchi", katsuura: "Kii-Katsuura", toyama: "Toyama", kanazawa: "Kanazawa", matsumoto: "Matsumoto", tokyo: "Tokyo / Nagano", shinjukuRail: "Tokyo (Shinjuku)" };
  document.querySelector("[data-trip-spine]").innerHTML = overnightStops.map(([id, date]) => `<li><button type="button" data-point="${id}">${esc(overnightNames[id])}<small>${esc(date)}</small></button></li>`).join("");
  document.querySelector("[data-stop-directory]").innerHTML = Object.entries(points).filter(([, point]) => Object.hasOwn(views, point.region))
    .map(([id, point]) => `<button type="button" data-point="${id}">${esc(point.name)}</button>`).join("");
  document.querySelector("[data-all-days]").innerHTML = ["Hong Kong", "Japan"].map(country => `<h2>${country}</h2>${days.filter(day => day.country === country).map(day => `<article class="full-day"><p class="day-date">${esc(day.date)}, 2027</p><h3>${esc(day.title)}</h3><p class="caption">Overnight: ${esc(day.sleep)}</p>${timeline(day)}${day.note ? `<p class="day-note">${esc(day.note)}</p>` : ""}${bookingList(day)}</article>`).join("")}`).join("");

  function selectDay(id, { zoom = true, focus = false } = {}) {
    const day = dayById(id);
    if (!day) return;
    selectedDay = id;
    picker.querySelectorAll("[data-day]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.day === id)));
    const activeButton = picker.querySelector(`[data-day="${id}"]`);
    picker.scrollLeft = activeButton.offsetLeft - (picker.clientWidth - activeButton.offsetWidth) / 2;
    panel.innerHTML = `<p class="day-date">${esc(day.date)}, 2027</p><h3 id="day-title" tabindex="-1">${esc(day.title)}</h3>
      <div class="day-copy-actions">
        <button type="button" class="primary-action" data-copy-table="rows">Copy time + activities</button>
        <button type="button" class="quiet-action" data-copy-table="full">Copy table + bookings</button>
        <button type="button" class="quiet-action" data-return="${day.area}">${travelViews[day.area] && day.area !== "kanazawaSights" ? "Show rides on map" : tokyoFirst && id === "may17" ? "Show option maps" : "Show area map"}</button>
        ${day.area === "alpine" ? '<a class="quiet-action" href="#alps-photos">See Alpine sights &amp; photos</a>' : ""}
      </div>
      <p class="caption day-copy-status" role="status" data-table-status></p>
      ${dayTable(day)}
      ${bookingList(day)}`;
    if (zoom) showView(day.area);
    routeLayers.forEach(({ leg, layer }) => layer.setStyle({ weight: leg.day === id ? 5 : 3, opacity: leg.day === id ? 1 : 0.65 }));
    if (focus) {
      panel.scrollIntoView({ block: "start", behavior: "instant" });
      panel.querySelector("h3").focus({ preventScroll: true });
    }
  }

  function showView(name, extraStop) {
    const view = views[name];
    if (!view) return;
    const comparingStays = name === "kumanoStays";
    const showingAlternateMaps = tokyoFirst && alternateViewNames.has(name);
    currentView = name;
    document.querySelectorAll("[data-view]").forEach(button => {
      const active = button.dataset.view === name
        || (button.dataset.view === "hongkong" && name.startsWith("hongkong"))
        || (button.hasAttribute("data-travel-group") && (showingAlternateMaps || !!view.rides));
      button.setAttribute("aria-pressed", String(active));
    });
    document.querySelector("[data-hongkong-views]").hidden = !name.startsWith("hongkong");
    document.querySelector("[data-kumano-views]").hidden = !name.startsWith("kumano");
    travelMaps.hidden = tokyoFirst || !view.rides;
    alternateMaps.hidden = !showingAlternateMaps;
    document.querySelector("#route-heading").textContent = view.title || "The trip map";
    const description = document.querySelector("[data-map-description]");
    description.hidden = !view.description;
    description.textContent = view.description || "";
    description.parentElement.dataset.mapView = name;
    document.querySelector("[data-koguchi-comparison]").hidden = !comparingStays;
    document.querySelector("[data-map-disclaimer]").hidden = comparingStays;
    renderRideGuide(view);
    if (!map) return;
    map.closePopup();
    map.invalidateSize({ pan: false });
    const ids = extraStop && !view.ids.includes(extraStop) ? [...view.ids, extraStop] : view.ids;
    renderMarkers(name, ids);
    routeLayers.forEach(({ leg, layer }) => {
      const overview = !leg.detailOnly && (name === "all" || (name === "japan" && leg.kind !== "flight" && !leg.regions.includes("hongkong")));
      const visible = overview || leg.regions.includes(name);
      if (visible) layer.addTo(map); else layer.remove();
    });
    map.fitBounds(view.bounds, { padding: [34, 34], animate: false });
  }

  function renderRideGuide(view) {
    rideGuide.hidden = !view.rides;
    if (!view.rides) return;
    rideGuide.innerHTML = `<h3 id="ride-heading">${view.rides.every(ride => ride.kind === "walk") ? "Stop by stop" : "Ride by ride"}</h3>
      <p class="ride-total"><strong>${esc(view.total)}</strong><br>${esc(view.breakdown)}</p>
      ${view === travelViews.alpine ? '<p class="ride-photos"><a href="#alps-photos">See what each stop looks like</a></p>' : ""}
      <p class="caption ride-caveat">${esc(view.caveat)}</p>
      ${map ? '<p class="caption ride-instruction">Select a leg to zoom to its stops. Select the route tab again to reset.</p>' : ""}
      <ol class="ride-steps">${view.rides.map((ride, i) => `<li>
        <button type="button" class="ride-leg" data-ride-index="${i}" ${map ? "" : "disabled"}>
          <span class="ride-numbers" aria-hidden="true">${i + 1}&rarr;${i + 2}</span>
          <span><strong>${esc(ride.service)}</strong><span class="ride-endpoints">${esc(rideRoute(view, ride))}</span></span>
          <span class="ride-time"><strong>${esc(ride.duration)}</strong>${ride.window ? `<span>${esc(ride.window)}</span>` : ""}</span>
        </button>${ride.note ? `<p class="ride-note">${esc(ride.note)}</p>` : ""}
      </li>`).join("")}</ol>
      <p class="caption ride-sources">${view.sources.map(([label, url]) => externalLink(label, url)).join("")}</p>`;
  }

  function renderMarkers(name, ids, directions = views[name].directions) {
    const view = views[name];
    const stopOrder = view.rides ? [view.rides[0].from, ...view.rides.map(ride => ride.to)] : [];
    markerLayer.clearLayers();
    let visitNumber = 0;
    ids.forEach(id => {
      const point = points[id];
      const food = foodSpots[id];
      const pointDay = name === "kumanoStays" ? point.day : view.day || point.day;
      if (!food) visitNumber++;
      const rideStop = stopOrder.indexOf(id);
      const overnightIndex = overnightStops.findIndex(([key]) => key === id);
      const label = view.marks?.[id] ?? (rideStop >= 0 ? String(rideStop + 1) : food ? "F" : overnightIndex >= 0 && point.type === "stay" && !view.labels ? String(overnightIndex + 1) : point.type === "conditional" ? "?" : String(visitNumber));
      const markerType = `${point.type}${food?.featured ? " featured" : ""}`;
      const marker = L.marker(point.xy, {
        icon: L.divIcon({ className: "trip-marker", html: `<span class="map-dot ${markerType}" aria-hidden="true">${esc(label)}</span>`, iconSize: [28, 28], iconAnchor: [14, 14] }),
        zIndexOffset: food?.featured ? 500 : 0,
        title: point.name, alt: point.name, keyboard: true
      });
      // Leaflet creates marker elements only after the map's first view is set.
      marker.on("add", () => marker.getElement().setAttribute("aria-label", point.name));
      marker.addTo(markerLayer);
      const direction = directions?.[id] || ({ lanCentral: "top", hongu: "bottom", osaka: "left", toyama: "top", tokyo: "left" })[id] || "right";
      const labelled = !!view.labels || !!food?.featured;
      marker.bindTooltip(food?.featured ? "Lan Fong Yuen" : view.labels?.[id] || (name === "all" ? point.label : point.name), {
        permanent: name === "all" || labelled,
        className: food?.featured ? "featured-food-label" : view.labels ? "day-map-label" : name === "all" ? "region-label" : "",
        direction, offset: labelled ? ({ left: [-17, 0], right: [17, 0], top: [0, -17], bottom: [0, 17] })[direction] : [5, 0]
      });
      const detail = food ? foodPopup(food) : `<p>${esc(point.detail || dayById(pointDay).date + ": " + dayById(pointDay).title)}</p>${point.source ? `<p>${externalLink(point.sourceLabel || "Official details", point.source)}</p>` : ""}`;
      marker.bindPopup(`<strong>${esc(id === "nachi" && view.day ? "Nachi shrine, pagoda and waterfall area" : point.name)}</strong>${detail}<button type="button" class="quiet-action" data-day="${pointDay}">Show day plan</button>`);
      marker.on("click", () => selectDay(pointDay, { zoom: false }));
    });
  }

  function openRide(index) {
    const entry = routeLayers.find(({ leg }) => leg.index === index && leg.regions.includes(currentView));
    if (!entry) return;
    const { leg, layer } = entry;
    map.closePopup();
    renderMarkers(currentView, [leg.from, leg.to], { [leg.from]: "top", [leg.to]: "bottom" });
    map.fitBounds(layer.getBounds(), { padding: [66, 60], maxZoom: 16, animate: false });
    layer.bringToFront().openPopup();
    const canvas = map.getContainer();
    if (canvas.getBoundingClientRect().bottom < 0) {
      canvas.scrollIntoView({ block: "center", behavior: "instant" });
      canvas.focus({ preventScroll: true });
    }
  }

  function foodPopup(food) {
    const alternative = foodSpots[food.alternative];
    return `<p>Try: ${esc(food.dish)}<br>${esc(food.address)}</p>
      ${food.note ? `<p>${esc(food.note)}</p>` : ""}
      <p>${externalLink("Open in Google Maps", foodMapsUrl(food))}</p>
      ${alternative ? `<p>${externalLink("Tsim Sha Tsui branch in Google Maps", foodMapsUrl(alternative))}</p>` : ""}
      ${food.videoAt ? `<p>${externalLink("Watch this stop in the video", `${foodVideo}&t=${food.videoAt}s`)}</p>` : ""}`;
  }

  function openPoint(id) {
    const point = points[id];
    if (!point) return;
    selectDay(point.day, { zoom: false });
    const area = point.region === "kumano" && id !== "tanabe" ? dayById(point.day).area : point.region;
    const markerId = id === "hozenji" || id === "dotonbori" ? "namba" : id;
    showView(area, markerId);
    if (map) {
      const minZoom = point.type === "food" ? 17 : /^(hongkong|osaka|tokyo)/.test(point.region) ? 13 : 10;
      map.setView(point.xy, Math.max(map.getZoom(), minZoom), { animate: false });
      markerLayer.eachLayer(marker => { if (marker.options.title === points[markerId].name) marker.openPopup(); });
    }
    document.querySelector("#route-heading").scrollIntoView({ block: "start", behavior: "instant" });
  }

  async function copyDayTable(scope) {
    const visible = panel.querySelector(".day-table");
    const bookings = panel.querySelector(".day-bookings");
    const status = panel.querySelector("[data-table-status]");
    const table = visible.cloneNode(true);
    table.removeAttribute("aria-labelledby");
    if (scope === "rows") {
      table.deleteTHead();
      table.rows[0].deleteCell(0);
    }
    const rows = Array.from(visible.rows).flatMap((row, i) => {
      if (scope === "rows" && i === 0) return [];
      const cells = Array.from(row.cells);
      if (scope === "rows" && i === 1) cells.shift();
      else if (scope === "full" && i > 1) cells.unshift(null);
      return cells.map(cell => {
        const urls = [...(cell?.querySelectorAll("a") || [])].map(link => link.href);
        return [(cell?.innerText ?? "").replace(/\n+/g, " / "), ...urls].join(" ");
      }).join("\t");
    }).join("\n");
    const bookingText = scope === "full" ? "\n\nWhat to book\n" + [...bookings.querySelectorAll("li")].map(item => `- ${item.textContent}${item.querySelector("a") ? ` ${item.querySelector("a").href}` : ""}`).join("\n") : "";

    // CSS from the itinerary page does not travel to the destination document.
    table.style.cssText = "border-collapse:collapse;font:11pt Arial,sans-serif";
    table.querySelectorAll("td,th").forEach(cell => {
      cell.style.cssText = "border:1px solid #777;padding:6px 8px;text-align:left;vertical-align:top";
    });
    try {
      await navigator.clipboard.write([new ClipboardItem({
        "text/html": new Blob([table.outerHTML, scope === "full" ? bookings.outerHTML : ""], { type: "text/html" }),
        "text/plain": new Blob([rows, bookingText], { type: "text/plain" })
      })]);
      status.textContent = scope === "rows"
        ? "Copied the time and activity cells, without the date or headers."
        : "Copied the full table, including the merged date cell, and the booking list.";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNode(visible);
      if (scope === "full") range.setEndAfter(bookings);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = scope === "full"
        ? "Clipboard access was blocked. The table and bookings are selected; press Ctrl+C or Command+C."
        : "Clipboard access was blocked. The full table is selected; press Ctrl+C or Command+C.";
    }
  }

  async function copyPlan() {
    const text = wholeText();
    const status = document.querySelector("[data-copy-status]");
    try {
      await navigator.clipboard.writeText(text);
      document.querySelector("[data-manual-copy]").hidden = true;
      status.textContent = `Copied all ${days.length} days and booking checklists for ${route.name}.`;
    } catch {
      const fallback = document.querySelector("[data-manual-copy]");
      fallback.hidden = false;
      fallback.querySelector("textarea").value = text;
      fallback.scrollIntoView({ block: "center", behavior: "instant" });
      fallback.querySelector("textarea").select();
      status.textContent = "Use your browser's Copy command on the selected text.";
    }
  }

  function initMap() {
    if (!window.L) {
      showView(currentView);
      const error = document.querySelector("[data-map-error]");
      error.hidden = false;
      error.textContent = "The map library could not load. Check internet access and reload. All overnight stops, timed plans and copy controls remain available below.";
      document.querySelector("#trip-map").hidden = true;
      return;
    }
    map = L.map("trip-map", { scrollWheelZoom: false, zoomControl: true, attributionControl: true, zoomAnimation: false, fadeAnimation: false });
    const colors = getComputedStyle(document.documentElement);
    const palette = { flight: colors.getPropertyValue("--focus").trim(), rail: colors.getPropertyValue("--compare").trim(), cable: colors.getPropertyValue("--focus").trim(), walk: colors.getPropertyValue("--ours").trim(), conditional: colors.getPropertyValue("--route").trim() };
    const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(map);
    let tileErrors = 0;
    tiles.on("tileerror", () => {
      if (++tileErrors < 3) return;
      const error = document.querySelector("[data-map-error]");
      error.hidden = false;
      error.textContent = "Some basemap tiles did not load. Route lines and pins still work; try reloading when the connection improves.";
    });
    markerLayer = L.layerGroup().addTo(map);
    legs.forEach(leg => {
      const layer = L.polyline(leg.coords, { color: palette[leg.kind], weight: 3, opacity: 0.7, dashArray: leg.kind === "flight" ? "9 8" : leg.kind === "conditional" ? "5 7" : undefined });
      const title = leg.service ? `${leg.service} \u00b7 ${leg.duration}` : leg.title;
      const detail = leg.service ? `<p>${esc(rideRoute(views[leg.regions[0]], leg))}${leg.window ? `<br>Example: ${esc(leg.window)}` : ""}</p>${leg.note ? `<p>${esc(leg.note)}</p>` : ""}` : "<p>Connections are schematic; never use these lines as a hiking track.</p>";
      if (leg.service) layer.bindTooltip(esc(title), { sticky: true });
      layer.bindPopup(`<strong>${esc(title)}</strong>${detail}<button type="button" class="quiet-action" data-day="${leg.day}">Show day plan</button>`);
      routeLayers.push({ leg, layer });
    });
    showView(currentView);
  }

  document.addEventListener("click", event => {
    const view = event.target.closest("[data-view]");
    const day = event.target.closest("[data-day]");
    const point = event.target.closest("[data-point]");
    const copy = event.target.closest("[data-copy]");
    const tableCopy = event.target.closest("[data-copy-table]");
    const returnToMap = event.target.closest("[data-return]");
    const ride = event.target.closest("[data-ride-index]");
    if (view) {
      showView(view.dataset.view);
      const mapDay = views[view.dataset.view]?.day;
      if (mapDay) selectDay(mapDay, { zoom: false });
    }
    if (day) selectDay(day.dataset.day, { focus: true, zoom: !day.closest(".leaflet-popup") });
    if (point) openPoint(point.dataset.point);
    if (ride) openRide(Number(ride.dataset.rideIndex));
    if (copy) copyPlan();
    if (tableCopy) copyDayTable(tableCopy.dataset.copyTable);
    if (returnToMap) {
      if (returnToMap.dataset.return) showView(returnToMap.dataset.return);
      document.querySelector("#route-heading").scrollIntoView({ block: "start", behavior: "instant" });
      const controls = !alternateMaps.hidden ? alternateMaps : !travelMaps.hidden ? travelMaps : document;
      controls.querySelector(`[data-view="${currentView}"]`)?.focus({ preventScroll: true });
    }
    if (event.target.closest("[data-download]")) {
      const url = URL.createObjectURL(new Blob([wholeText()], { type: "text/plain;charset=utf-8" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = `hong-kong-japan-may-2027${keepsAlps ? "" : `-${routeId}`}.txt`;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    }
  });
  window.addEventListener("beforeprint", () => { document.querySelector(".all-plan").open = true; });
  initMap();
  selectDay(selectedDay, { zoom: false });
})();

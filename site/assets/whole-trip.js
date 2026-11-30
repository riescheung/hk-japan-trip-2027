(() => {
  "use strict";
  const row = (time, text, photo, detail, stop) => ({ time, text, photo, detail, stop });
  const linkedRow = (time, text, label, url, photo, detail, stop) => ({ ...row(time, text, photo, detail, stop), link: { label, url } });
  const foodRow = (time, meal, photo, detail, ...food) => ({ ...row(time, meal, photo, detail, food[0]), food });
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
    linkedRow("07:00\u201308:00", "Sit-down breakfast at Kamenoi.", "Kamenoi dining", coastDining,
      "coast", "Breakfast service is 07:00–09:00, last entry 08:30. Eat early enough to check out and collect every bag.", "bagPickup"),
    linkedRow("Around 08:30", "Take your suitcases and walk about 10 minutes to JR Kii-Katsuura Station.", "Hotel access", coastAccess,
      "coast", "Head to the JR station in town, not the waterfront bus stop. Leave extra time if rolling bags in the rain.", "katsuura"),
    linkedRow(toyamaSample.nanki.window, `Sample train: Nanki limited express to Nagoya (${toyamaSample.nanki.duration}). These are reference times, not confirmed May 2027 departures.`, "Nanki reference timetable", nankiTimetable,
      "nanki", "Reserve three seats together. Take water and a snack onto the train rather than counting on onboard food.", "katsuura")
  ];
  const lunchAndTsuruga = [
    linkedRow("12:41\u201313:48", "67 minutes for lunch and the platform change at Nagoya. Try miso pork cutlet if the queue is short; get an ekiben (station bento) if it isn't.", "Yabaton, Nagoya Station ESCA", "https://japantravel.navitime.com/en/area/jp/spot/02301-4500225/",
      "cutlet", "ESCA is by the west (Taiko-dori) side of the station. Check the queue before leaving the gates.", "nagoya"),
    linkedRow(toyamaSample.shirasagi.window, `Shirasagi limited express from Nagoya to Tsuruga (${toyamaSample.shirasagi.duration}). Stay on through Maibara.`, "Shirasagi and Tsurugi reference timetable", toyamaTimetable,
      "shirasagi", "The Tsuruga connection is the one to check when choosing tickets. Keep it together with the onward Shinkansen reservation.", "tsuruga"),
    row("15:26\u201315:41", "15-minute transfer to the Shinkansen platforms at Tsuruga.",
      "hokuriku", "Follow the Shinkansen transfer signs and go straight to the platform. This sample connection isn't a food break.", "tsuruga")
  ];
  const originalDays = [
    {
      id: "may09", date: "Sun, May 9", short: "9 May", country: "Hong Kong", title: "Arrive in Hong Kong", tab: "Sha Tin", area: "hongkong1", sleep: "Sha Tin",
      items: [
        row("Afternoon", "Land in Hong Kong, airport bus or taxi to Sha Tin (1 h), check in",
          "hkg", "Add time for immigration and bags. A taxi is the simplest option if the group is tired and carrying suitcases.", "hkg"),
        row("16:00–18:30", "New Town Plaza: Midwest Vintage, snacks",
          "shaTin", "Keep this a short browse after checking in. Verify the shop's current location and hours before making a special trip.", "newTownPlaza"),
        foodRow("18:30–20:00", "Dinner in Sha Tin", "dimSum", "Pick one restaurant. Tai Hing is for roast meat; choose Paradise Dynasty if the group wants soup dumplings.", "taiHing", "paradise"),
        row("20:00–21:00", "Walk along the Shing Mun River, early night",
          "shaTin", "Go for an easy out-and-back from the centre. Make it short or skip it if the flight runs late.", "river")
      ],
      backup: row("Backup", "Breakfast and lunch are before arrival or in transit; no Hong Kong restaurant planned before you land.",
        "shaTin", "If you land late, go straight to the hotel and have dinner in Sha Tin rather than trying to fit in the shops.", "hk"),
      bookings: [
        task("Book", "Sha Tin hotel, May 9–12 for three. Royal Park is the suggested base; add the breakfast rate.", "Royal Park Hotel", shaTinHotel)
      ]
    },
    {
      id: "may10", date: "Mon, May 10", short: "10 May", country: "Hong Kong", title: "Central and the Peak", tab: "Peak night", area: "hongkong2", sleep: "Sha Tin",
      items: [
        linkedRow("08:30–09:30", "Sit-down breakfast buffet at the suggested Sha Tin hotel.", "2+2 Café, Royal Park", shaTinBreakfast,
          "shaTin", "Check whether breakfast is included in your rate; this plan doesn't rely on finding a café before the MTR.", "hk"),
        row("09:30–10:30", "MTR to Central (40 min), walk to Sheung Wan",
          "peak", "Use the East Rail Line towards Admiralty, then change for Central or walk if you want extra time outdoors.", "central"),
        row("10:30–12:30", "Sheung Wan: Select 18 vintage shop and the antique streets",
          "sheungWan", "Start near Upper Lascar Row. Browse the antique shops while waiting if Select 18 opens later.", "sheungWan"),
        foodRow("12:30–14:00", "Lunch", "dimSum", "At Lin Heung Lau, look for the dim sum trolleys and take the dishes you want as they come round.", "linHeung"),
        row("14:00–17:00", "PMQ: make a light-up neon sign at NEON DEPT (2 h) / Tai Kwun old police station",
          "pmq", "Pick one. Reserve the workshop if that's the priority; Tai Kwun is the simpler drop-in option.", "pmq"),
        foodRow("17:00–18:00", "Snack", "eggTart", "Both options are near Gage Street and Lyndhurst Terrace. Split a snack so you still have room for dinner.", "taiCheong", "lanCentral"),
        foodRow("18:00–19:30", "Dinner", "roastGoose", "Book for three if you want the roast-goose dinner. Keep the Peak transport flexible rather than rushing the meal.", "yungKee"),
        row("19:30–20:00", "Bus or tram up the Peak",
          "peak", "The tram can have a queue. If it's long, compare the bus from Central or note the time before committing.", "peak"),
        row("20:00–21:30", "The Peak at night: Sky Terrace (paid) / Peak Galleria rooftop (free)",
          "peak", "Check cloud and visibility before buying a viewing ticket. The free rooftop is enough if you just want the skyline.", "peak"),
        row("21:30–22:30", "Bus and MTR back to Sha Tin",
          "shaTin", "Check the last downhill service before leaving the viewpoint. Base for the night stays in Sha Tin.", "hk")
      ],
      backup: row("Backup", "Try the original Lan Fong Yuen in Central if open. Its Tsim Sha Tsui branch is also an option on May 11. If it is foggy, move the Peak to May 11 night.",
        "peak", "Check the view before heading uphill. If you skip it tonight, only add it tomorrow if there's time after Kowloon.", "peak"),
      bookings: [
        task("Book", "Roast goose dinner for three around 18:00.", "Yung Kee reservations", "https://yungkee.com.hk/en/reservation/"),
        task("Optional", "Book ahead only if choosing the neon workshop instead of Tai Kwun.", "PMQ shop directory", "https://www.pmq.org.hk/shop/"),
        task("Optional", "Check the weather before paying for Sky Terrace. The Peak Galleria rooftop is the free option.", "Peak Tram and Sky Terrace tickets", "https://www.thepeak.com.hk/en/ticket-and-booking")
      ]
    },
    {
      id: "may11", date: "Tue, May 11", short: "11 May", country: "Hong Kong", title: "Basketball and Kowloon", tab: "Basketball", area: "hongkong3", sleep: "Sha Tin",
      items: [
        linkedRow("07:30–08:30", "Sit-down breakfast buffet before basketball.", "2+2 Café, Royal Park", shaTinBreakfast,
          "shaTin", "Bring a full water bottle back from breakfast so you don't need another stop before the court.", "hk"),
        row("09:00–11:00", "Basketball at Yuen Wo Playground (bring a ball)",
          "shaTin", "Allow for other players using the courts. In heavy rain, stick to the hotel and New Town Plaza instead.", "basketball"),
        row("11:00–12:30", "Shower, rest", "shaTin", "Return to the Sha Tin base to change before going to Kowloon.", "hk"),
        foodRow("12:30–14:00", "Sit-down lunch in Sha Tin", "dimSum", "Choose soup dumplings at New Town Plaza, then take the MTR after lunch.", "paradise"),
        row("14:00–16:00", "MTR to Mong Kok: Mee & Gee vintage shops",
          "mongKok", "Mong Kok East and Mong Kok are different stations. Set the shop as your destination before leaving Sha Tin.", "mongkok"),
        foodRow("16:00–17:30", "Afternoon break", "harbour", "Choose the Tsim Sha Tsui milk-tea stop if you're heading to the waterfront. Whampoa is a separate detour.", "lanKowloon", "whampoa"),
        foodRow("18:30–20:00", "Dinner", "wonton", "Choose Jordan for wonton noodles or Yau Ma Tei for claypot rice. Keep the other as a queue backup.", "makManKee", "hingKee"),
        row("20:00–21:00", "Tsim Sha Tsui harbour walk",
          "harbour", "For the classic skyline view, walk the promenade by the Star Ferry and Clock Tower; shorten the walk if it rains.", "harbour"),
        row("21:00–22:00", "MTR back to Sha Tin, pack",
          "shaTin", "Pack before bed. Put your passport and flight essentials somewhere you can reach without opening the suitcase.", "hk")
      ],
      bookings: [task("No advance booking", "Keep basketball, soup dumplings and the Kowloon food stops flexible. Allow for queues at dinner.")]
    },
    {
      id: "may12", date: "Wed, May 12", short: "12 May", country: "Japan", title: "Hong Kong → Osaka", tab: "Osaka", area: "osaka", sleep: "Osaka (Tennoji)",
      items: [
        row("Around 07:30", "Taxi from Sha Tin to Hong Kong Airport (HKG)",
          "hkg", "Ask the driver for Terminal 1 departures. Build in time for check-in and bag drop before the 11:20 flight.", "hkg"),
        linkedRow("Before boarding", "Sit-down congee breakfast in Terminal 1 if there is time after security. Plan lunch for the flight.", "Tasty Congee & Noodle Wantun Shop", "https://www.hongkongairport.com/en/shop-dine/dining/tasty-congee-noodle-wantun-shop",
          "congee", "Find your gate first. If boarding is close, skip the sit-down meal and grab something quick instead.", "hkg"),
        linkedRow("11:20–16:05", "HK Express UO898: Hong Kong to Osaka Kansai. Departs 11:20 HKT, lands 16:05 JST (not booked).", "Search May 12 on HK Express", osakaFlight,
          "kix", "Japan is one hour ahead of Hong Kong. Check both baggage allowances for the three travellers before paying.", "kix"),
        linkedRow("After landing", "Clear immigration and collect bags, then send the big suitcases from Yamato at Terminal 1, 1F north. Continue by train to Tennoji and check in.", "Kansai Airport luggage counter", airportBags,
          "kix", "Keep clothes and essentials for the hiking days in your daypack. Confirm the delivery date with Yamato and keep the receipt for Kamenoi pickup.", "bagDrop"),
        linkedRow("Around 19:30", "Sit-down okonomiyaki and teppan dinner in Dotonbori. Keep it flexible in case the flight or suitcase handoff runs late.", "Chibo Dotonbori Building", chibo,
          "okonomiyaki", "Order a couple of savoury pancakes to share. If airport logistics run late, eat closer to the hotel instead of rushing to Namba.", "namba"),
        row("After dinner", "Optional short walk: Hozenji alley, Glico sign and Dotonbori canal",
          "dotonbori", "Walk from Hozenji Yokocho to Ebisu Bridge for the Glico sign. The alley and canal are a short loop, not a second outing.", "namba"),
        row("21:00–22:00", "Subway back to Tennoji, pack the hiking bag",
          "tennoji", "Take the Midosuji Line south from Namba. Set out trail clothes, water and the JR booking before bed.", "osaka"),
        row("22:00", "Sleep", "tennoji", "Stay near Tennoji Station to keep the early Kuroshio departure simple.", "osaka")
      ],
      backup: row("Backup", "With a 16:05 landing, dinner and a short walk are the plan. Shinsekai, the Tower Slider and Amerikamura are not scheduled. If arrival runs late, eat near Tennoji and skip Namba.",
        "tennoji", "The overnight and early departure stay the same. Let the restaurant know if you won't make dinner.", "osaka"),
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
        linkedRow("07:00–07:35", "Hotel breakfast buffet, then walk to Tennoji Station. Use packed food only if the required train leaves too early.", "Sky Restaurant Étoile", tennojiBreakfast,
          "tennoji", "Check out before breakfast if it helps you catch the train without rushing.", "osaka"),
        linkedRow("07:59–10:00", "JR Kuroshio No. 1 from Tennoji to Kii-Tanabe. Reference weekday times only; recheck before booking.", "JR West train reservations", jrWest,
          "kuroshio", "Tennoji is the boarding station; don't go to Shin-Osaka. Keep the hiking daypack with you.", "osaka"),
        linkedRow("10:00–10:30", "Pick up a lunchbox near Kii-Tanabe Station; eat before hiking. The current reference bus connection in Hongu leaves only 10 minutes.", "Ajizanmai bento shop", "https://www.tb-kumano.jp/en/cuisine_guide/12345/",
          "bento", "Buy the lunch before the bus, even if you decide to eat it later. The station is your simplest stop for drinks and snacks, too.", "tanabe"),
        linkedRow("10:30–12:05", "Bus from Kii-Tanabe Station to Hongu Taisha-mae; recheck the 2027 connection.", "Trailhead bus timetable", trailheadBus,
          "hongu", "Check your stop and the Hosshinmon connection before boarding. Use the official timetable to check fares and payment.", "tanabe"),
        linkedRow("12:15–12:30", "Change at Hongu Taisha-mae for the bus to Hosshinmon-oji trailhead.", "Trailhead bus timetable", trailheadBus,
          "hongu", "Check the destination on the bus: Hosshinmon-oji is where the walk starts, not where you are sleeping.", "hosshinmon"),
        row("12:30–15:15", "Forest and village walk back down to Hongu (7.5 km, 2–3 h)",
          "trail", "This is a point-to-point walk on marked trails. Follow the signs or the official walking map; the planner line is only an overview.", "hosshinmon"),
        row("15:15–16:30", "Hongu shrine and the giant torii gate",
          "hongu", "The giant gate is at Oyunohara, a separate walk from the present shrine. If you're late, choose one before the bus.", "hongu"),
        linkedRow("16:40–16:59", "Bus from Hongu Taisha-mae to Yunomine Onsen. Confirm the connection and inn dinner cutoff.", "Yunomine bus timetable", "https://www2.tb-kumano.jp/en/transport/pdf/Hongu-Kawayu-Yunomine-bus.pdf",
          "yunomine", "Allow time to walk from the village bus stop to Yunomineso. Call the inn if the bus or hike puts dinner at risk.", "yunomine"),
        row("17:00–18:00", "Check in at Yunomineso by 18:00; onsen bath if there's time.",
          "yunomine", "There is no bath in the room. The shared baths and two lockable private baths are on site; use a private bath when free.", "yunomineso"),
        linkedRow("18:30", "Sit-down seasonal ryokan dinner at the hot-spring inn.", "Ryokan Yunomineso dining and stay", yunomineStay,
          "kaiseki", "Dinner is included. The three May 14 packed lunches were requested separately; ask the inn if it can make them and what they cost.", "yunomineso"),
        row("19:30–21:00", "Boil eggs in the village hot spring, walk around",
          "yunomine", "The egg-cooking spot is in the village, not a hotel bath. Skip the outing if it's late or the group is tired.", "yunomine"),
        row("22:00", "Sleep", "yunomine", "One private tatami room for all three. Set out the trail clothes for the morning taxi.", "yunomineso")
      ],
      backup: row("Backup", "Keep the packed lunch unless the 2027 buses leave a real sit-down lunch window without shortening the hike.",
        "bento", "If the lunch shop is closed before your bus, buy food near Kii-Tanabe Station or pack it in Osaka.", "tanabe"),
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
        row("06:30–07:00", "Wake up, pack", "yunomine", "Fill water bottles and check that everyone has rain gear and the offline trail map.", "yunomineso"),
        linkedRow("07:00–07:45", "Sit-down Japanese breakfast at the inn, then collect the trail lunch if confirmed.", "Ryokan Yunomineso", yunomineStay,
          "bento", "Breakfast is included. Lunch is separate; if the inn can't make it, take food bought in advance.", "yunomineso"),
        linkedRow("07:45–08:00", "Prearranged taxi from Yunomine to Ukegawa trailhead", "Local taxi contacts", "https://www.tb-kumano.jp/en/transport/taxi/#chapter1",
          "yunomine", "Ask for the Kogumotori-goe trailhead at Ukegawa. Tell the inn the pickup time the evening before.", "ukegawa"),
        row("08:00–10:30", "Hike up through the forest to the ridge",
          "trail", "Set an easy pace on the first climb. Stone steps and roots can be slippery after rain.", "ukegawa"),
        row("10:30–11:00", "Hyakken-gura lookout: the big mountain view",
          "trail", "This is the main viewpoint today. Take your photo break here if clear; keep moving if it's cold or foggy.", "hyakken"),
        row("11:00–12:00", "Keep hiking along the ridge",
          "trail", "Stay on the marked Kogumotori-goe route and save enough water for the descent."),
        linkedRow("12:00–12:30", "Packed trail lunch. There is no restaurant on this stage.", "Ask Yunomineso for a hiking bento", yunomineStay,
          "bento", "Carry the packaging out with you. Don't plan to buy lunch after leaving Ukegawa."),
        row("12:30–14:30", "Hike down to Koguchi (13 km for the day, 4.5–6 h of walking)",
          "trail", "The arrival time depends on the group's pace. If you're running late, contact the lodge before the check-in cutoff.", "koguchi"),
        linkedRow("15:00–17:00", "Check in at Koguchi Village by WhyKumano. Two private twins for three (2 + 1), with shared bathrooms.", "Koguchi Village rooms", koguchiStay,
          "koguchiTrail", "Aim to arrive by 17:00. These are private bedrooms, not dorm beds. Confirm the dinner time when you arrive.", "koguchi"),
        linkedRow("Evening", "Sit-down dinner at Koguchi Village, included with the selected rate. Confirm dinner time with the lodge.", "Koguchi Village by WhyKumano", koguchiStay,
          "kaiseki", "Ask about an early or packed breakfast for the 06:00 hike. Dinner and breakfast are separate from trail lunches.", "koguchi"),
        row("After dinner", "Confirm early key return and collect any prearranged breakfast and lunchboxes. Pack food as a backup.",
          "bento", "Ask where to leave the key before reception opens. You need food and water before setting off, not at Nachi.", "koguchi"),
        row("20:30", "Sleep", "koguchiTrail", "The next trailhead is about five minutes on foot. Set alarms for a 06:00 start.", "koguchi")
      ],
      bookings: [
        task("Book first", "Koguchi Village May 14–15: choose the two free-cancellation Standard Twins with dinner and breakfast, one for two adults and one for one. The original lodge showed no availability for May 14.", "Check Koguchi Village", koguchiStay),
        task("Confirm", "Ask Koguchi Village about key return before 06:00, packed breakfast and lunchboxes. A lunchbox is not included in the displayed rate.", "Koguchi Village", koguchiStay),
        task("Book", "Taxi from Yunomine to the Ukegawa trailhead for three. Confirm pickup with the inn.", "Local taxi contacts", "https://www.tb-kumano.jp/en/transport/taxi/#chapter1")
      ]
    },
    {
      id: "may15", date: "Sat, May 15", short: "15 May", country: "Japan", title: "Kumano Day 3: Nachi Falls & the coast", tab: "Kumano Day 3", tabDetail: "Nachi / Kii-Katsuura", area: "kumano3", sleep: "Kii-Katsuura",
      items: [
        linkedRow("Before 06:00", "Leave Koguchi Village early with a packed breakfast if arranged. Allow about 5 minutes on foot to the Ogumotori-goe trailhead.", "Koguchi Village by WhyKumano", koguchiStay,
          "koguchiTrail", "Carry breakfast even if you eat later. Follow the lodge's agreed key-return instructions before leaving.", "koguchi"),
        row("06:00–08:45", "Start hiking at the Ogumotori-goe trailhead: the long steep climb out of Koguchi",
          "trail", "This is the steepest day. Use a sustainable pace from the start rather than trying to bank time on the climb.", "koguchiTrailhead"),
        row("08:45–11:30", "Along the mountain passes", "trail", "Keep the group together and follow the official trail markers. Phone signal may be limited."),
        row("11:30–12:00", "Packed trail lunch. Ask the lodge about a lunchbox or bring your own food; there is no restaurant on the crossing.",
          "bento", "Choose a safe stopping point with room for others to pass. Leave enough water for the remaining climb and descent."),
        row("12:00–13:00", "Hike on to Funami lookout: first view of the ocean",
          "coast", "The coast comes into view here in clear weather. Treat it as a short stop if you are tight on time."),
        row("13:00–14:30", "Downhill to Nachi (14 km for the day, 7–9 h of walking, the hardest day)",
          "trail", "Expect uneven stone and steps on the descent. If behind schedule, prioritise transport over a long visit at the finish.", "nachi"),
        row("14:30–16:20", "Nachi shrine, red pagoda, waterfall",
          "nachi", "The pagoda view and the waterfall base are different vantage points. Decide which you have time for before going down to the falls.", "falls"),
        linkedRow("Late afternoon", "Bus to Kii-Katsuura. Confirm the last bus before hiking", "Nachi bus timetable", "https://www2.tb-kumano.jp/en/transport/pdf/Nachi-Kii-Katsuura-bus.pdf",
          "coast", "Check which bus stop is closest to the final sight. If you're going to miss the last bus, arrange a taxi rather than assuming one will be waiting.", "katsuura"),
        linkedRow("17:00–18:00", "Check in at Kamenoi and collect forwarded bags if arranged.", "Kamenoi rooms", coastHotel,
          "coast", "Aim to arrive by 18:00 for dinner. If delayed, call +81 735-52-0333 to confirm your seating.", "bagPickup"),
        linkedRow("Evening", "Sit-down coastal dinner at Kamenoi.", "Kamenoi dining", coastDining,
          "kaiseki", "The advertised dinner service is 17:30–21:00. Follow the hotel's seating time and their instructions if you arrive late.", "bagPickup"),
        row("20:00–21:00", "Repack", "coast", "Check that each forwarded bag has arrived, then lay out what you need for the train in the morning.", "bagPickup"),
        row("21:00", "Sleep", "coast", "Kii-Katsuura is the overnight base whether or not you keep the Alps.", "bagPickup")
      ],
      backup: row("Backup", "If the hike runs late, call Kamenoi before the dinner cutoff. Check local restaurant hours before hiking in case you need a backup.",
        "coast", "If you need a late meal instead, check options near Kii-Katsuura Station before leaving Koguchi.", "katsuura"),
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
        row(toyamaSample.tsurugi.window, `Tsurugi Shinkansen from Tsuruga to Toyama (${toyamaSample.tsurugi.duration}). Stay aboard through Kanazawa unless you're stopping for dinner there.`,
          "hokuriku", "Going straight to Toyama is the simplest option after a long day. If you stop, check the two separate train bookings.", "toyama"),
        linkedRow("Optional Kanazawa stop", "Instead of dinner in Toyama, get off at Kanazawa around 16:40 for a Higashi Chaya stroll and sit-down seafood dinner. Take a later Shinkansen to Toyama (20\u201325 min); you still sleep in Toyama.", "Kanazawa sights and dining", kanazawaGuide,
          "higashi", "Do one short stop plus dinner, not a full sightseeing circuit. Check luggage storage and the later train first.", "kanazawa"),
        row("On arrival", "Check in near JR Toyama Station. Toyama Excel Hotel Tokyu is a 3-minute walk. No Snow Wall today.",
          "toyama", "Check the quickest walk to Dentetsu Toyama for the morning. It's a separate local station beside JR Toyama.", "toyamaExcel"),
        linkedRow("Dinner if in Toyama", "Sit-down Toyama Bay sushi. Try white shrimp if available.", "Sushidama, Toyama Station", "https://www.tripadvisor.com/Restaurant_Review-g298126-d7891270-Reviews-Sushidama_Toyama_Station-Toyama_Toyama_Prefecture_Hokuriku_Chubu.html",
          "sushi", "This is your dinner if you stay aboard through Kanazawa. Check the station restaurant's last seating if you arrive late.", "toyama"),
        row("20:00–21:00", "Optional Kansui Park canal walk; pick up a backup breakfast for the early start",
          "toyama", "Skip the walk if you arrive late. Have food packed if hotel breakfast starts after you need to leave.", "toyama"),
        row("22:00", "Sleep", "toyama", "Check the morning train and have the Alpine ticket ready before you go to bed.", "toyamaExcel")
      ],
      backup: row("Backup", "The scheduled windows show the through route to Toyama. If you choose dinner in Kanazawa, confirm the later train and hotel check-in before booking.",
        "hokuriku", "If the first trains run late, stay on to Toyama instead of fitting in the dinner detour.", "toyama"),
      bookings: [
        task("Book", "Nanki to Nagoya, Shirasagi to Tsuruga, then Hokuriku Shinkansen to Toyama. Leave time for a seated lunch in Nagoya.", "JR West train booking information", jrWest),
        task("Book", "One night near Toyama Station. Confirm breakfast opening and arrival time before paying for it.", "Toyama Excel Hotel Tokyu", toyamaHotel)
      ]
    },
    {
      id: "may17", date: "Mon, May 17", short: "17 May", country: "Japan", title: "Snow wall and the Alpine Route", tab: "Snow wall", area: "alpine", sleep: "Tokyo",
      items: [
        linkedRow("Around 06:30", "Sit-down breakfast at the suggested hotel only if the confirmed train and Alpine ticket leave enough time. Otherwise eat the packed backup.", "Ricco Monte breakfast", "https://www.tokyuhotels.co.jp/en/toyama-e/eat/ricomonte/menu/139609/index.html",
          "toyama", "Give the early Alpine departure priority. Carry a warm layer and water even if Toyama feels warm.", "dentetsuToyama"),
        row("Early morning", "Dentetsu Toyama to Tateyama (65 min), cable car to Bijodaira (7 min), then highland bus to Murodo (50 min). Allow 2.5\u20133 hours to the Snow Wall including connections.",
          "cedar", "At Bijodaira, see the giant cedar near the station if the bus connection allows. The highland bus takes you to the snow.", "bijodaira"),
        row("Mid-morning", "Murodo: allow 45\u201360 minutes for the Snow Wall walk and photos. The tallest section is about 15 minutes from the entrance.",
          "snowWall", "The snow corridor is the main stop. Add the pond only if the path is open and it won't put your onward connection at risk.", "murodo"),
        linkedRow("Late morning", "Sit-down lunch at Murodo Terminal. Allow for queues and work back from the Ogizawa bus.", "Restaurant Tateyama (not the standing soba counter)", "https://www.alpen-route.com/en/how-to-enjoy/food/",
          "murodo", "If the sit-down queue is long, use the quick meal or packed snack. The crossings don't wait for lunch.", "murodo"),
        row("Early afternoon", "Tunnel bus to Daikanbo (10 min), ropeway to Kurobedaira (7 min), then cable car to Kurobeko (5 min). Stop at the Daikanbo viewpoint if clear.",
          "ropeway", "Look into the gorge from the Daikanbo terrace before boarding the ropeway. Skip the terrace in poor visibility.", "daikanbo"),
        row("Mid-afternoon", "Walk across Kurobe Dam (15 min, plus a photo stop if time), then electric bus to Ogizawa (16 min).",
          "dam", "The summer water release isn't a May activity. The reservoir and gorge are visible from the walkway.", "dam"),
        linkedRow("Late afternoon", "Ogizawa to Nagano by bus (about 1 h 50 min). Check the final departure before booking the mountain ticket.", "Alpico timetable", ogizawaBus,
          "dam", "The bus to Nagano is separate from the Alpine crossing. Leave queue time at Ogizawa.", "ogizawa"),
        linkedRow("If time allows", "Sit-down dinner: Shinshu soba opposite Nagano Station.", "Sobatei Aburaya", "https://shokutabinagano.com/149/",
          "soba", "Get food for the train instead if a seated meal would make you miss the last practical connection.", "nagano"),
        row("Evening", "Hokuriku Shinkansen from Nagano to Tokyo (about 80\u2013100 min), then JR Chuo Rapid to Shinjuku (about 15 min) for the hotel.",
          "hokuriku", "If you can't reach Tokyo at a sensible hour, keep Nagano as the overnight fallback and travel early the next morning.", "shinjukuRail")
      ],
      backup: row("Backup", "Don't count on a fixed connection: check for a later Ogizawa bus or transport via Shinano-Omachi. If you reach Nagano too late for Tokyo, stay there and go in the morning.",
        "hokuriku", "Choose flexible Tokyo hotel terms for the first night so a late mountain connection doesn't lock you into a room you can't reach.", "nagano"),
      bookings: [
        task("Book", "Early west-to-east Alpine Route ticket from Tateyama toward Ogizawa. Check the 2027 sales date and snow-wall operation.", "Official Alpine Route web tickets", "https://tateyama-kurobe-webservice.jp/AlpenTour/html/VW001W0010.html?lang=en"),
        task("Confirm", "Ogizawa to Nagano bus is currently non-reserved. Check schedule and queue early; choose a flexible onward Tokyo train.", "Ogizawa bus timetable", ogizawaBus),
        task("Book", "Tokyo hotel in Shinjuku. For the Fuji extension, book May 17–20 (three nights); otherwise match checkout to your flight. Choose flexible terms for the first night.", "Hotel Century Southern Tower", tokyoHotel)
      ]
    },
    {
      id: "may18", date: "Tue, May 18", short: "18 May", country: "Japan", title: "Old Tokyo and live sumo", tab: "Tokyo + sumo", area: "tokyo", sleep: "Tokyo",
      items: [
        linkedRow("08:00–09:00", "Sit-down miso soup and rice-ball breakfast in Asakusa.", "MISOJYU Asakusa", "https://s.tabelog.com/en/tokyo/A1311/A131102/13223128/",
          "asakusa", "Start in the main Asakusa district so you're close to the temple after breakfast.", "asakusa"),
        row("09:00–11:15", "Senso-ji and Nakamise; optional kitchenware browsing in Kappabashi",
          "asakusa", "See Senso-ji first. Walk west to Kappabashi only if it leaves time for lunch and getting across the river.", "asakusa"),
        linkedRow("11:30–12:45", "Sit-down lunch: classic Asakusa tendon, a tempura rice bowl.", "Daikokuya Tempura, main shop", "https://s.tabelog.com/en/tokyo/A1311/A131102/13003696/",
          "tendon", "Keep the arena arrival fixed. If the main shop's queue is long, use a nearby lunch option.", "asakusa"),
        row("13:00–14:15", "Head to Ryogoku and enter the arena before the top divisions",
          "kokugikan", "Go to Ryogoku Kokugikan, next to JR Ryogoku Station. Allow time for ticket checks and finding your seats.", "ryogoku"),
        linkedRow("14:15–18:00", "May Grand Sumo Tournament at Ryogoku Kokugikan, if tickets are secured.", "Japan Sumo Association schedule", sumo,
          "kokugikan", "Use the official schedule for the actual day's bouts and ticket rules. The upper-division matches happen later in the day.", "ryogoku"),
        linkedRow("18:45–20:15", "Sit-down wagyu sukiyaki dinner back in Asakusa. Book by the restaurant's latest seating.", "Asakusa Imahan, Kokusai Street", imahan,
          "sukiyaki", "Reserve the Kokusai Street branch for three. Allow for the post-sumo crowd before choosing a seating time.", "asakusa")
      ],
      backup: row("Backup", "If sumo sells out, keep the same meals and use the afternoon for Kappabashi or Akihabara. Any workshop is an optional replacement, not an extra obligation.",
        "asakusa", "Kappabashi is close to Asakusa, so it's the simpler backup if you want to keep the dinner reservation.", "kappabashi"),
      bookings: [
        task("Book", "Three seats at the May tournament. The official calendar lists April 10, 2027 as the advance-sale date.", "Official sumo schedule and ticket information", sumo),
        task("Book", "Asakusa Imahan dinner for three. Ask for 18:45 and confirm the reservation cutoff.", "Imahan restaurant and reservations", imahan)
      ]
    },
    {
      id: "may19", date: "Wed, May 19", short: "19 May", country: "Japan", title: "Mt. Fuji flower fields (proposed extension)", tab: "Fuji flowers", tabDetail: "Proposed extension", area: "fuji", sleep: "Tokyo if staying on",
      items: [
        linkedRow("06:30–07:10", "Sit-down hotel breakfast by Shinjuku Station before the bus.", "Southern Tower Dining", tokyoBreakfast,
          "shinjuku", "Check breakfast hours against your bus ticket and leave time to find the coach departure floor.", "shinjuku"),
        linkedRow("Early morning", "Reserved highway bus from Shinjuku to Kawaguchiko. Connect by local bus to the flower festival near Lake Motosuko.", "Fujikyu bus information", fujiBus,
          "fuji", "The festival isn't at Kawaguchiko Station. Check the seasonal shuttle both ways before buying the highway bus.", "kawaguchiko"),
        linkedRow("Mid-morning", "Fuji Shibazakura Festival: pink moss phlox fields with a Fuji view if clear.", "Fuji Motosuko Resort and bloom updates", fujiResort,
          "flowers", "This is a flower-season reference, not a forecast: check both the bloom report and mountain visibility.", "motosuko"),
        linkedRow("Around 13:00", "Sit-down lunch near Kawaguchiko Station: thick local noodles and vegetables in miso broth.", "Houtou Fudou, Kawaguchiko Station branch", "https://www.houtou-fudou.jp/english.html",
          "hoto", "Hoto is a hearty local dish. Eat after the festival shuttle returns, with enough buffer for the highway bus.", "kawaguchiko"),
        row("Early afternoon", "Optional lakeside stroll if visibility and the return bus leave time",
          "fuji", "Pick a nearby shore stop rather than trying to circle the lake. Save time to collect anything at the station."),
        linkedRow("Late afternoon", "Return to Shinjuku by reserved highway bus.", "Fujikyu bus information", fujiBus,
          "shinjuku", "Use the departure point on your ticket and allow for highway traffic on the way back.", "kawaguchiko"),
        linkedRow("Around 19:00", "Sit-down tempura dinner in Shinjuku; leave a buffer for highway traffic.", "Tsunahachi Tsunohazuan", tsunahachi,
          "tendon", "Choose a flexible dinner reservation after you have a return coach time.", "shinjuku")
      ],
      backup: row("Backup", "Only use this extension if your onward flight permits a full day. Check 2027 festival dates, live bloom conditions and Fuji visibility; keep Tokyo as the backup if flowers or weather disappoint.",
        "shinjuku", "If you skip Fuji, don't add another hotel change. Stay in Tokyo for the day and leave time for your flight.", "shinjuku"),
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
        linkedRow("Midday", "Change trains at Nagoya. Allow 45\u201360 minutes for lunch and the platform change. Try Yabaton miso pork cutlet if the line is short; grab an ekiben if it isn't.", "Yabaton, Nagoya Station ESCA", "https://japantravel.navitime.com/en/area/jp/spot/02301-4500225/",
          "cutlet", "Eat before boarding if you have time. Keep the SmartEX departure and platform handy while you're in the station.", "nagoya"),
        linkedRow("Early afternoon", "Nozomi Shinkansen from Nagoya to Tokyo Station (about 1 h 40 min). Aim to arrive around 15:00\u201315:30.", "Nagoya to Tokyo travel times", nozomiInfo,
          "nozomi", "This is the direct Tokaido Shinkansen. Check if your suitcases require oversized-baggage seats.", "tokyo"),
        row("Mid-afternoon", "JR Chuo Rapid to Shinjuku (about 15 min), then check in. Allow around 7 hours from Kamenoi to your Tokyo hotel.",
          "shinjuku", "Check your hotel's nearest exit before carrying bags through Shinjuku Station.", "shinjukuRail"),
        row("Evening", "Easy dinner near the hotel and a short Shinjuku walk if you have energy.",
          "shinjuku", "Keep the first evening flexible. Check tomorrow's Fuji weather and confirm the bus or choose a backup.", "shinjukuRail")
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
        linkedRow("Fuji: morning", "If Fuji is visible, take the direct bus from Busta Shinjuku to Kawaguchiko (about 1 h 45 min each way, traffic permitting).", "Fujikyu highway bus", fujiBus,
          "fuji", "Check visibility before committing. Reserve outbound and return seats together if the change policy works for you.", "shinjuku"),
        linkedRow("Fuji: late morning", "Take the Red Line bus to Oishi Park for a short lakeside walk and Fuji views. Swap this for the Motosuko pink flower fields only if the festival is open and bloom reports are good.", "Lake Kawaguchiko and Oishi Park", lakeGuide,
          "fuji", "Oishi Park is the simpler choice. Lake Motosuko is a different stop and needs its own shuttle connection.", "oishi"),
        linkedRow("Fuji: lunch", "Sit down for hoto noodles near Kawaguchiko Station. Leave time for the return bus to Shinjuku.", "Houtou Fudou, Kawaguchiko Station branch", "https://www.houtou-fudou.jp/english.html",
          "hoto", "Eat after your lakeside stop. If the queue is long, don't risk missing the reserved coach.", "kawaguchiko"),
        linkedRow("Tokyo backup", "If Fuji is cloudy or you're tired, start at Meiji Shrine, have lunch in Omotesando, then browse Cat Street on the way to Shibuya Crossing.", "GO TOKYO: Harajuku and Omotesando", harajukuGuide,
          "shibuya", "This is the lowest-effort option after Kumano. Start later and drop either the shops or the shrine if tired.", "meiji"),
        linkedRow("Kamakura option", "If you'd rather see the coast, take a Zushi-bound JR train from Shinjuku (about 1 hour) and the Enoden to Hase. Visit the Great Buddha and Hasedera, then have lunch nearby.", "Kamakura transport and sights", kamakuraGuide,
          "kamakura", "Check temple closing times first. The Buddha and Hasedera are both walkable from Hase Station.", "hase"),
        row("Evening", "Return to the same Tokyo hotel. May 18 stays reserved for Asakusa and sumo.",
          "shinjuku", "No hotel move tonight. Leave the evening flexible depending on how far you went.", "shinjukuRail")
      ],
      backup: row("Backup", "Pick one plan, not all three. Keep the Tokyo backup flexible, and skip the extra flower shuttle if the festival is closed or past peak.",
        "shibuya", "Decide the night before if bus reservations or bad weather make the choice easy. The Tokyo plan needs no intercity ticket.", "meiji"),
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
        row(kanazawaSample.window, `Tsurugi Shinkansen to Kanazawa (${kanazawaSample.duration}). Get off here rather than continuing to Toyama.`,
          "hokuriku", "Keep the transfer at Tsuruga short. Check the exit closest to your Kanazawa hotel when you arrive.", "kanazawa"),
        linkedRow("Evening", "Check in near Kanazawa Station. Have a sit-down seafood dinner and keep the garden and market for tomorrow.", "Visit Kanazawa", kanazawaGuide,
          "sushi", "If arriving after the shops close, eat near the station. Ask whether you can leave suitcases after checkout.", "kanazawa")
      ],
      backup: row("Timing", "It's about 7 h 45 min between stations in the sample timetable, plus hotel walks. This route replaces the Snow Wall, not the May 18 sumo plan.",
        "hokuriku", "If you end up arriving late, have dinner near the hotel and leave the sights for the next morning.", "kanazawa"),
      bookings: [task("Book", "Confirm the 2027 Nanki, Shirasagi and Tsurugi connections. Stay near Kanazawa Station May 16 and ask about storing bags after checkout.", "JR West train booking", jrWest)]
    },
    may17: {
      title: "Kanazawa markets, garden and old streets", tab: "Kanazawa", area: "kanazawaSights", sleep: "Tokyo (Shinjuku)",
      items: [
        row("Morning", "Check out and leave bags at the hotel if arranged. Walk to Omicho Market for a seafood breakfast.",
          "omicho", "Allow 15–20 minutes from the station area. Confirm the stall or restaurant opens early enough for breakfast.", "omicho"),
        linkedRow("Late morning", "Walk to Kenrokuen Garden. See the pond, stone lantern and bridges; add a short look at Kanazawa Castle Park if you have time.", "Kenrokuen hours and sights", kenrokuenGuide,
          "kenrokuen", "Go to the lantern by Kasumigaike Pond. Castle Park is next door, but skip it if you want more time in Higashi Chaya.", "kenrokuen"),
        linkedRow("Lunch and early afternoon", "Head to Higashi Chaya for a sit-down lunch, old teahouse streets and a tea or dessert stop.", "Visit Kanazawa", kanazawaGuide,
          "higashi", "Leave about half an hour to get back to the station area and extra time to reclaim your bags.", "higashiChaya"),
        row("Late afternoon", "Pick up bags and take the direct Hokuriku Shinkansen from Kanazawa to Tokyo (about 2.5\u20133 h). Change to the JR Chuo Rapid for Shinjuku (about 15 min).",
          "hokuriku", "Pick a direct service when checking trains. Work back from its departure to set your last sightseeing stop.", "tokyo"),
        row("Evening", "Check in near Shinjuku Station; have dinner there or pick up a station bento if you arrive late.",
          "shinjuku", "Sleep in Shinjuku so there's no intercity travel before the Asakusa and sumo day.", "shinjukuRail")
      ],
      backup: row("Timing", "Keep the market, Kenrokuen and Higashi Chaya as the three anchors. Pick your Tokyo train first so you know when to collect your bags.",
        "kenrokuen", "If short on time, skip the extra castle stop rather than rushing through the garden or missing the train.", "kenrokuen"),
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
        linkedRow("Midday", "Allow 45\u201360 minutes in Nagoya for a sit-down lunch and a platform change. Try miso pork cutlet or get an ekiben if the line is long.", "Yabaton, Nagoya Station ESCA", "https://japantravel.navitime.com/en/area/jp/spot/02301-4500225/",
          "cutlet", "Choose your Shinano first so you know how much lunch time you really have.", "nagoya"),
        linkedRow("Afternoon", "Take the Shinano limited express from Nagoya to Matsumoto (about 2 h). Don't take the train towards Toyama.", "Matsumoto rail access", matsumotoAccess,
          "shinano", "Check the stop list on the train to make sure it serves Matsumoto. Reserve seats for the group.", "matsumoto"),
        row("Evening", "Stay near Matsumoto Station. Sit down for Shinshu soba and pick up breakfast or a trail snack for the morning.",
          "soba", "Confirm the latest time you can pick bags up after your visit to Kamikochi.", "matsumoto")
      ],
      backup: row("Timing", "About 7 hours hotel to hotel with lunch and good connections. Check luggage storage for May 17 so you can take just a daypack to Kamikochi.",
        "matsumoto", "If the hotel can't hold your bags, check the station locker sizes and hours before checkout.", "matsumoto"),
      bookings: [task("Book", "Check the May 2027 Nanki and Shinano connection. Book one night in Matsumoto and confirm late bag pickup on May 17.", "Matsumoto access guide", matsumotoAccess)]
    },
    may17: {
      title: "Kamikochi valley walk, then Tokyo", tab: "Kamikochi", area: "kamikochiValley", sleep: "Tokyo (Shinjuku)",
      items: [
        row("Early morning", "Eat breakfast, check out and leave the suitcases at the hotel or station. Pack a warm layer and a snack.",
          "matsumoto", "Take just the daypack. Keep the bag-storage receipt and train and bus reservations accessible.", "matsumoto"),
        linkedRow("Morning", "Take the Alpico train to Shin-Shimashima (about 30 min), then the reserved bus to Taisho Pond (about 55 min). Allow 1.5\u20132 h from Matsumoto with the transfer.", "Alpico train and bus timetable", kamikochiBus,
          "kamikochi", "Get off at Taisho Pond to walk one way. You don't need to ride all the way to the terminal on the way in.", "taishoPond"),
        linkedRow("Late morning", "Walk from Taisho Pond past Tashiro Pond to Kappa Bridge (about 75 min before photos). It's an easy valley walk, not a summit hike.", "Kamikochi walking guide", kamikochiWalk,
          "kamikochi", "Use the signed trails and add time for photos. If the path is closed, don't try to complete the walk.", "kappaBridge"),
        row("Lunch", "Sit down for lunch near Kappa Bridge if the restaurants are open, or use the packed backup. Walk 5\u201310 minutes to Kamikochi Bus Terminal.",
          "kamikochi", "Check the return bus on your reservation and end the walk near the terminal, not back at Taisho Pond.", "kamikochiTerminal"),
        linkedRow("Early afternoon", "Take the reserved return bus to Shin-Shimashima (about 65 min), then the train to Matsumoto (about 30 min). Allow 1.5\u20132 h including the connection.", "Alpico return timetable", kamikochiBus,
          "kamikochi", "Leave time for the train connection and bag pickup before the Azusa.", "kamikochiTerminal"),
        linkedRow("Late afternoon", "Collect the suitcases and take the Azusa to Shinjuku (about 2.5\u20133 h). Leave a buffer between your bus and JR departure.", "JR East Azusa", azusaInfo,
          "azusa", "Book the Azusa after you know your bus times; don't make the connection too tight.", "shinjukuRail"),
        row("Evening", "Check in near Shinjuku Station and have dinner. May 18 stays reserved for Asakusa and sumo.",
          "shinjuku", "Go straight to the hotel before dinner if you're carrying the suitcases.", "shinjukuRail"),
        row("Bad-weather backup", "If the trail is closed or the weather is poor, visit Matsumoto Castle instead, then take the Azusa to Tokyo.",
          "matsumoto", "Check castle opening hours and keep the same onward Tokyo train unless you deliberately move it.", "matsumotoCastle")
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
    newTownPlaza: { name: "New Town Plaza", xy: [22.3808, 114.1884], day: "may09", type: "stop", region: "hongkong1" },
    sheungWan: { name: "Sheung Wan antique streets", xy: [22.2840, 114.1501], day: "may10", type: "stop", region: "hongkong2" },
    pmq: { name: "PMQ workshops", xy: [22.2830, 114.1510], day: "may10", type: "optional", region: "hongkong2", source: "https://www.pmq.org.hk/shop/" },
    taiKwun: { name: "Tai Kwun", xy: [22.2816, 114.1542], day: "may10", type: "optional", region: "hongkong2", source: "https://www.taikwun.hk/en/" },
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
    yunomine: { name: "Yunomine Onsen village", xy: [33.8287, 135.7574], day: "may13", type: "stop", region: "kumano", detail: "Bus stop and hot-spring village; continue on foot to Yunomineso for the night." },
    yunomineso: { name: "Ryokan Yunomineso", xy: [33.824054, 135.754311], day: "may13", type: "stay", region: "kumano", detail: "May 13 overnight. Plan to check in by 18:00 for dinner at 18:30.", source: "https://yunominesou.com/access-en" },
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
    matsumotoCastle: { name: "Matsumoto Castle", xy: [36.2387, 137.9690], day: "may17", type: "optional", region: "kamikochiValley", source: "https://www.matsumoto-castle.jp/lang/" },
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

  const connect = (kind, ...ids) => ({ kind, coords: path(...ids) });
  const dailyScenes = {
    hkArrival: { overview: "hongkong", tab: "Airport transfer", ids: ["hkg", "hk"], extra: [connect("rail", "hkg", "hk")],
      details: { hkg: "Arrival at Terminal 1. Allow time for immigration and baggage before the bus or taxi." },
      note: "Arrive at HKG, then take a bus or taxi to the Sha Tin base.", regions: [] },
    hongkong1: { tab: "Sha Tin", ids: ["hk", "newTownPlaza", "taiHing", "paradise", "river"] },
    hkCentralTransfer: { overview: "hongkong", tab: "MTR from Sha Tin", ids: ["hk", "central"], regions: [],
      extra: [connect("rail", "hk", "central")],
      note: "Start in Sha Tin, then take the MTR to Central. Return to Sha Tin after the Peak." },
    hongkong2: { tab: "Central & the Peak", ids: ["central", "sheungWan", "linHeung", "pmq", "taiKwun", "lanCentral", "taiCheong", "yungKee", "peak"],
      extra: [connect("walk", "sheungWan", "linHeung", "pmq", "yungKee")],
      note: "Walk between Sheung Wan and Central, then take the bus or tram up the Peak." },
    hkBasketball: { overview: "hongkong1", tab: "Sha Tin morning", ids: ["hk", "basketball", "paradise"],
      note: "Start at the Sha Tin base, walk to the Yuen Wo courts and have lunch before the MTR." },
    hongkong3: { tab: "Kowloon afternoon", ids: ["mongkok", "lanKowloon", "whampoa", "makManKee", "hingKee", "harbour"],
      extra: [connect("walk", "mongkok", "hingKee", "makManKee", "harbour")],
      note: "Take the MTR from Sha Tin to Mong Kok. End with dinner and a harbour walk." },
    osaka: { tab: "Osaka evening", ids: ["osaka", "namba"], labels: { namba: "Dotonbori & Hozenji" },
      note: "Tennoji is your base. Dinner and the optional short walk are in Dotonbori." },
    osakaFlight: { overview: "hongkong", tab: "Hong Kong to Osaka", ids: ["hk", "hkg", "kix"],
      regions: ["hongkong"], extra: [connect("rail", "hk", "hkg")],
      note: "Leave Sha Tin for HKG. Depart at 11:20 Hong Kong time and land at 16:05 Japan time (reference only)." },
    osakaAirport: { tab: "Kansai Airport to Tennoji", ids: ["kix", "bagDrop", "osaka"],
      labels: { bagDrop: "Yamato bag drop" } },
    kumanoArrival: { overview: "kumano1", tab: "Train & buses", ids: ["osaka", "tanabe", "hongu", "hosshinmon"],
      regions: [], extra: [connect("rail", "osaka", "tanabe"), connect("rail", "tanabe", "hongu", "hosshinmon")],
      note: "Train from Tennoji to Kii-Tanabe, then change buses in Hongu for Hosshinmon-oji." },
    kumano1: { tab: "Forest walk & onsen", ids: ["hosshinmon", "hongu", "yunomine", "yunomineso"],
      extra: [connect("walk", "yunomine", "yunomineso")],
      note: "Walk from Hosshinmon to Hongu, then take the bus to Yunomine. Map lines are approximate, not trail directions." },
    kumano2: { ids: ["yunomineso", "ukegawa", "hyakken", "koguchi"],
      regions: [], extra: [connect("rail", "yunomineso", "ukegawa"), connect("walk", "ukegawa", "hyakken", "koguchi")],
      note: "Taxi to Ukegawa, then hike via the lookout to Koguchi. Use the official trail map for navigation." },
    kumano3: { ids: ["koguchi", "koguchiTrailhead", "nachi", "falls", "katsuura", "bagPickup"],
      extra: [connect("walk", "koguchi", "koguchiTrailhead"), connect("walk", "katsuura", "bagPickup")],
      labels: { bagPickup: "Kamenoi hotel" },
      note: "Hike from Koguchi to Nachi, then take the bus to Kamenoi on the coast. Use the official trail map for navigation." },
    toyamaTransfer: { ids: ["bagPickup", "katsuura", "nagoya", "tsuruga", "kanazawa", "toyama", "toyamaExcel"],
      labels: { kanazawa: "Kanazawa (optional)" } },
    alpine: { tab: "Snow Wall & crossing" },
    alpineOnward: { tab: "Onward to Tokyo" },
    kanazawaSights: { tab: "Kanazawa walk", extra: [connect("walk", "higashiChaya", "kanazawa")] },
    kanazawaOnward: { tab: "Onward to Tokyo" },
    kamikochiValley: { tab: "Kamikochi valley" },
    kamikochiOnward: { tab: "Onward to Tokyo" },
    matsumotoBackup: { overview: "matsumotoTransfer", tab: "Matsumoto backup", ids: ["matsumoto", "matsumotoCastle"],
      regions: [], extra: [connect("walk", "matsumoto", "matsumotoCastle")],
      note: "If the valley walk isn't practical, see Matsumoto Castle and take the same Azusa onward." },
    tokyo: { extra: [connect("rail", "asakusa", "ryogoku")],
      labels: { asakusa: "Asakusa / Senso-ji", kappabashi: "Kappabashi (optional)", ryogoku: "Sumo at Ryogoku", akihabara: "Akihabara (backup)" } },
    fuji: { tab: "Fuji", ids: tokyoFirst ? [...views.fuji.ids, "shinjukuRail"] : views.fuji.ids },
    westTokyo: { tab: "Tokyo backup" },
    kamakura: { tab: "Kamakura option" }
  };
  const dailyScenesByArea = {
    hongkong1: ["hongkong1", "hkArrival"],
    hongkong2: ["hongkong2", "hkCentralTransfer"],
    hongkong3: ["hongkong3", "hkBasketball"],
    osaka: ["osaka", "osakaFlight", "osakaAirport"],
    kumano1: ["kumano1", "kumanoArrival"],
    alpine: ["alpine", "alpineOnward"],
    kanazawaSights: ["kanazawaSights", "kanazawaOnward"],
    kamikochiValley: ["kamikochiValley", "kamikochiOnward", "matsumotoBackup"],
    fuji: tokyoFirst ? ["fuji", "westTokyo", "kamakura"] : ["fuji"]
  };
  const scenesFor = day => dailyScenesByArea[day.area] || [day.area];
  function dailyScene(key, day) {
    const scene = dailyScenes[key] || {};
    const overview = scene.overview || key;
    const view = views[overview];
    const rideStops = [...new Set(view.rides?.flatMap(ride => [ride.from, ride.to]) || [])];
    const regions = scene.regions || [overview];
    return {
      overview,
      ids: scene.ids || (rideStops.length ? rideStops : view.ids),
      labels: { ...view.labels, ...scene.labels },
      details: scene.details || {},
      note: scene.note || view.description,
      routes: [...legs.filter(leg => leg.day === day.id && leg.regions.some(region => regions.includes(region))), ...(scene.extra || [])]
    };
  }

  const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const externalLink = (label, url, className = "") => `<a${className ? ` class="${className}"` : ""} href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
  const rideRoute = (view, ride) => `${view.labels[ride.from]} \u2192 ${view.labels[ride.to]}`;
  const rowLink = item => item.link ? ` ${externalLink(item.link.label, item.link.url)}` : "";
  const mealChoices = (item, render) => item.food ? `: ${item.food.map(id => render(foodSpots[id])).join(" / ")}` : "";
  const foodLinks = item => item.food.map(id => {
    const spot = foodSpots[id];
    return `${esc(spot.dish)} at ${externalLink(spot.name, foodMapsUrl(spot), spot.featured ? "featured-food-link" : "")}`;
  }).join(" / ");
  const bookingList = day => `<section class="day-bookings" aria-label="What to book for ${esc(day.date)}"><h4>What to book</h4><ul>${day.bookings.map(item => `<li><strong>${esc(item.status)}:</strong> ${esc(item.text)}${item.url ? ` ${externalLink(item.label, new URL(item.url, location.href).href)}` : ""}</li>`).join("")}</ul></section>`;
  const plainActivity = item => `${esc(item.text)}${item.food ? `: ${foodLinks(item)}` : ""}${rowLink(item)}`;
  const imageCredit = photo => `${externalLink(photo.author, photo.source)} &middot; ${externalLink(photo.licence, photo.licenceUrl)}`;
  function activityToggle(item) {
    const photo = typeof tripPhotos === "undefined" ? null : tripPhotos[item.photo];
    const pin = points[item.stop];
    return `<details class="activity-toggle">
      <summary>${esc(item.text)}</summary>
      <div class="activity-details">
        ${photo ? `<figure>
          <img src="${esc(photo.src)}" alt="${esc(photo.alt)}" loading="lazy" decoding="async">
          <figcaption>${esc(photo.caption)} &middot; ${imageCredit(photo)}</figcaption>
        </figure>` : ""}
        <div>
          <p>${esc(item.detail)}</p>
          ${pin ? `<p class="activity-pin">${window.L
            ? `<button type="button" class="map-overview-link" data-daily-focus="${esc(item.stop)}" aria-label="Show ${esc(pin.name)} on the day map">Show on day map</button>`
            : externalLink("Open stop in Google Maps", pointMapsUrl(pin))}</p>` : ""}
        </div>
      </div>
    </details>${item.food || item.link ? `<p class="activity-links">${item.food ? foodLinks(item) : rowLink(item)}</p>` : ""}`;
  }

  function dayTable(day, interactive = false) {
    const rows = day.backup ? [...day.items, day.backup] : day.items;
    const [weekday, date] = day.date.split(", ");
    return `<table class="day-table" aria-label="${esc(day.date)}: ${esc(day.title)}">
      <thead><tr><th scope="col" class="table-date">Date</th><th scope="col">Time</th><th scope="col">Meals &amp; Activities</th></tr></thead>
      <tbody>${rows.map((item, i) => `<tr>
        ${i === 0 ? `<td rowspan="${rows.length}" class="table-date">${esc(date)} (${esc(weekday)})<br>${esc(day.title)}<br><br>Sleep: ${esc(day.sleep)}</td>` : ""}
        <td class="table-time">${esc(item.time)}</td>
        ${interactive ? `<td class="activity-cell">${activityToggle(item)}</td>` : `<td>${plainActivity(item)}</td>`}
      </tr>`).join("")}</tbody>
    </table>`;
  }
  const plainDay = day => `${day.date.toUpperCase()}, 2027 - ${day.title}\nOvernight: ${day.sleep}\n${day.items.map(item => `- ${item.time} ${item.text}${mealChoices(item, spot => `${spot.dish} at ${spot.name} (${foodMapsUrl(spot)})`)}${item.link ? ` ${item.link.label}: ${item.link.url}` : ""}`).join("\n")}${day.backup ? `\n${day.backup.time}: ${day.backup.text}` : ""}\nWhat to book:\n${day.bookings.map(item => `- ${item.status}: ${item.text}${item.url ? ` ${item.label}: ${new URL(item.url, location.href).href}` : ""}`).join("\n")}`;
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
  const dayHeading = document.querySelector("[data-day-heading]");
  const dailyCanvas = document.querySelector("#daily-map");
  const dailyViews = document.querySelector("[data-daily-views]");
  const dailyStops = document.querySelector("[data-daily-stops]");
  const dailyNote = document.querySelector("[data-daily-note]");
  const dailyOverviewLink = document.querySelector(".daily-location [data-return]");
  const dailyReset = document.querySelector("[data-daily-reset]");
  const dailyMarkers = new Map();
  let dailyMap;
  let dailyLayers;
  let activeDailyScene;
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
    ["hk", "May 9-11"], ["osaka", "May 12"], ["yunomineso", "May 13"], ["koguchi", "May 14"], ["katsuura", "May 15"],
    ...route.stays
  ];
  const overnightNames = { hk: "Sha Tin", osaka: "Osaka", yunomineso: "Yunomine", koguchi: "Koguchi", katsuura: "Kii-Katsuura", toyama: "Toyama", kanazawa: "Kanazawa", matsumoto: "Matsumoto", tokyo: "Tokyo / Nagano", shinjukuRail: "Tokyo (Shinjuku)" };
  document.querySelector("[data-trip-spine]").innerHTML = overnightStops.map(([id, date]) => `<li><button type="button" data-point="${id}">${esc(overnightNames[id])}<small>${esc(date)}</small></button></li>`).join("");
  document.querySelector("[data-stop-directory]").innerHTML = Object.entries(points).filter(([, point]) => Object.hasOwn(views, point.region))
    .map(([id, point]) => `<button type="button" data-point="${id}">${esc(point.name)}</button>`).join("");
  document.querySelector("[data-all-days]").innerHTML = ["Hong Kong", "Japan"].map(country => `<h2>${country}</h2>${days.filter(day => day.country === country).map(day => `<article class="full-day"><p class="day-date">${esc(day.date)}, 2027 &middot; Sleep: ${esc(day.sleep)}</p><h3>${esc(day.title)}</h3>${dayTable(day)}${bookingList(day)}</article>`).join("")}`).join("");

  const pointMapsUrl = point => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(point.xy.join(","))}`;
  const palette = Object.fromEntries(Object.entries({ flight: "--focus", rail: "--compare", cable: "--focus", walk: "--ours", conditional: "--route" })
    .map(([kind, token]) => [kind, getComputedStyle(document.documentElement).getPropertyValue(token).trim()]));
  const routeStroke = kind => ({ color: palette[kind], weight: 3, opacity: 0.8, dashArray: kind === "flight" ? "9 8" : kind === "conditional" ? "5 7" : undefined });
  const mapIcon = (label, type) => L.divIcon({ className: "trip-marker", html: `<span class="map-dot ${type}" aria-hidden="true">${esc(label)}</span>`, iconSize: [28, 28], iconAnchor: [14, 14] });
  function addMapTiles(target, error) {
    let failedTiles = 0;
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' })
      .on("loading", () => { failedTiles = 0; error.hidden = true; })
      .on("tileerror", () => {
        if (++failedTiles !== 3) return;
        error.textContent = "Some map tiles did not load. Pins and stop lists still work.";
        error.hidden = false;
      })
      .addTo(target);
  }

  function renderDailyScene(key) {
    const day = dayById(selectedDay);
    const { overview, ids, labels, details, note, routes: sceneRoutes } = dailyScene(key, day);
    activeDailyScene = key;
    dailyViews.querySelectorAll("[data-daily-view]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.dailyView === key)));
    dailyCanvas.setAttribute("aria-label", `${day.date}: ${dailyScenes[key]?.tab || day.title}`);
    dailyOverviewLink.dataset.return = overview;
    dailyOverviewLink.hidden = !dailyMap || key !== overview;
    dailyOverviewLink.textContent = views[overview].rides ? "See times by leg" : "Open larger map";
    dailyNote.textContent = dailyMap ? note : "The map could not load. Select a stop to open it in Google Maps.";
    dailyStops.innerHTML = ids.map((id, i) => {
      const point = points[id];
      const type = `${point.type}${foodSpots[id]?.featured ? " featured" : ""}`;
      const label = `<span class="map-dot ${type}" aria-hidden="true">${i + 1}</span>${esc(labels[id] || point.name)}`;
      return `<li>${dailyMap ? `<button type="button" data-daily-pin="${id}" aria-pressed="false">${label}</button>`
        : `<a href="${esc(pointMapsUrl(point))}" target="_blank" rel="noopener noreferrer">${label}</a>`}</li>`;
    }).join("");
    if (!dailyMap) return;
    dailyMap.closePopup();
    dailyLayers.clearLayers();
    dailyMarkers.clear();
    sceneRoutes.forEach(leg => L.polyline(leg.coords, { ...routeStroke(leg.kind), interactive: false }).addTo(dailyLayers));
    ids.forEach((id, i) => {
      const point = points[id];
      const food = foodSpots[id];
      const type = `${point.type}${food?.featured ? " featured" : ""}`;
      const marker = L.marker(point.xy, { icon: mapIcon(i + 1, type), title: point.name, alt: point.name });
      marker.on("add", () => marker.getElement().setAttribute("aria-label", point.name));
      const note = details[id] || point.detail;
      const popup = food ? foodPopup(food) : `${note ? `<p>${esc(note)}</p>` : ""}
        <p>${externalLink("Open in Google Maps", pointMapsUrl(point))}${point.source ? ` &middot; ${externalLink(point.sourceLabel || "Official details", point.source)}` : ""}</p>`;
      marker.bindPopup(`<strong>${esc(point.name)}</strong>${popup}`, { maxHeight: 140, maxWidth: 245 });
      marker.on("popupopen", () => dailyStops.querySelector(`[data-daily-pin="${id}"]`)?.setAttribute("aria-pressed", "true"));
      marker.on("popupclose", () => dailyStops.querySelector(`[data-daily-pin="${id}"]`)?.setAttribute("aria-pressed", "false"));
      dailyLayers.addLayer(marker);
      dailyMarkers.set(id, marker);
    });
    dailyMap.invalidateSize({ pan: false });
    dailyMap.fitBounds([...path(...ids), ...sceneRoutes.flatMap(leg => leg.coords)], { padding: [27, 26], maxZoom: 16, animate: false });
  }

  function focusDailyStop(id, scroll = false) {
    if (!dailyMap) return;
    if (!dailyMarkers.has(id)) {
      const day = dayById(selectedDay);
      const scene = scenesFor(day).find(key => dailyScene(key, day).ids.includes(id));
      if (!scene) return;
      renderDailyScene(scene);
    }
    if (scroll) {
      dailyCanvas.scrollIntoView({ block: "center" });
      dailyCanvas.focus({ preventScroll: true });
    }
    const marker = dailyMarkers.get(id);
    dailyMap.setView(marker.getLatLng(), Math.max(dailyMap.getZoom(), 15), { animate: false });
    marker.openPopup();
  }

  function selectDay(id, { zoom = true, focus = false } = {}) {
    const day = dayById(id);
    if (!day) return;
    selectedDay = id;
    picker.querySelectorAll("[data-day]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.day === id)));
    const activeButton = picker.querySelector(`[data-day="${id}"]`);
    picker.scrollLeft = activeButton.offsetLeft - (picker.clientWidth - activeButton.offsetWidth) / 2;
    const scenes = scenesFor(day);
    dailyViews.hidden = scenes.length === 1;
    dailyViews.innerHTML = scenes.length > 1 ? scenes.map(key => `<button type="button" data-daily-view="${key}" aria-pressed="false">${esc(dailyScenes[key].tab)}</button>`).join("") : "";
    renderDailyScene(!zoom && scenes.includes(currentView) ? currentView : scenes[0]);
    document.querySelector("[data-osaka-reels]").hidden = id !== "may12";
    dayHeading.innerHTML = `<h3 id="day-title" tabindex="-1">${esc(day.title)}</h3>
      <p class="caption day-overnight">${esc(day.date)}, 2027 &middot; <strong>Sleep:</strong> ${esc(day.sleep)}</p>`;
    panel.innerHTML = `<div class="day-copy-actions">
        <button type="button" class="primary-action" data-copy-table="rows">Copy time + activities</button>
        <button type="button" class="quiet-action" data-copy-table="full">Copy table + bookings</button>
        ${day.area === "alpine" ? '<a class="quiet-action" href="#alps-photos">See Alpine sights &amp; photos</a>' : ""}
      </div>
      <p class="caption day-copy-status" role="status" data-table-status></p>
      <textarea class="day-copy-fallback" aria-label="Itinerary text to copy" rows="6" data-day-copy-fallback readonly hidden></textarea>
      ${dayTable(day, true)}
      ${bookingList(day)}`;
    if (zoom) showView(day.area);
    routeLayers.forEach(({ leg, layer }) => layer.setStyle({ weight: leg.day === id ? 5 : 3, opacity: leg.day === id ? 1 : 0.65 }));
    if (focus) {
      dayHeading.scrollIntoView({ block: "start", behavior: "instant" });
      dayHeading.querySelector("h3").focus({ preventScroll: true });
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
        icon: mapIcon(label, markerType),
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
    const bookings = panel.querySelector(".day-bookings");
    const status = panel.querySelector("[data-table-status]");
    const fallback = panel.querySelector("[data-day-copy-fallback]");
    const template = document.createElement("template");
    template.innerHTML = dayTable(dayById(selectedDay));
    const table = template.content.querySelector("table");
    table.removeAttribute("aria-label");
    const rows = Array.from(table.rows).flatMap((row, i) => {
      if (scope === "rows" && i === 0) return [];
      const cells = Array.from(row.cells);
      if (scope === "rows" && i === 1) cells.shift();
      else if (scope === "full" && i > 1) cells.unshift(null);
      return cells.map(cell => {
        if (!cell) return "";
        const urls = [...cell.querySelectorAll("a")].map(link => link.href);
        const text = Array.from(cell.childNodes, node => node.nodeName === "BR" ? "\n" : node.textContent).join("").replace(/\n+/g, " / ");
        return [text.replace(/\s+/g, " ").trim(), ...urls].join(" ");
      }).join("\t");
    }).join("\n");
    if (scope === "rows") {
      table.deleteTHead();
      table.rows[0].deleteCell(0);
    }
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
      fallback.hidden = true;
      status.textContent = scope === "rows"
        ? "Copied the time and activity cells, without the date or headers."
        : "Copied the full table, including the merged date cell, and the booking list.";
    } catch {
      fallback.value = rows + bookingText;
      fallback.hidden = false;
      status.textContent = "Clipboard access was blocked. Use your browser's Copy command on the selected text.";
      fallback.focus();
      fallback.select();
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
    const error = document.querySelector("[data-map-error]");
    if (!window.L) {
      showView(currentView);
      error.hidden = false;
      error.textContent = "The map library could not load. Check internet access and reload. All overnight stops, timed plans and copy controls remain available below.";
      document.querySelector("#trip-map").hidden = true;
      return;
    }
    map = L.map("trip-map", { scrollWheelZoom: false, zoomControl: true, attributionControl: true, zoomAnimation: false, fadeAnimation: false });
    addMapTiles(map, error);
    markerLayer = L.layerGroup().addTo(map);
    legs.forEach(leg => {
      const layer = L.polyline(leg.coords, routeStroke(leg.kind));
      const title = leg.service ? `${leg.service} \u00b7 ${leg.duration}` : leg.title;
      const detail = leg.service ? `<p>${esc(rideRoute(views[leg.regions[0]], leg))}${leg.window ? `<br>Example: ${esc(leg.window)}` : ""}</p>${leg.note ? `<p>${esc(leg.note)}</p>` : ""}` : "<p>Connections are schematic; never use these lines as a hiking track.</p>";
      if (leg.service) layer.bindTooltip(esc(title), { sticky: true });
      layer.bindPopup(`<strong>${esc(title)}</strong>${detail}<button type="button" class="quiet-action" data-day="${leg.day}">Show day plan</button>`);
      routeLayers.push({ leg, layer });
    });
    showView(currentView);
  }

  function initDailyMap() {
    dailyCanvas.hidden = !window.L;
    dailyReset.hidden = !window.L;
    if (!window.L) return;
    dailyMap = L.map(dailyCanvas, { scrollWheelZoom: false, zoomAnimation: false, fadeAnimation: false });
    dailyLayers = L.layerGroup().addTo(dailyMap);
    const error = document.querySelector("[data-daily-map-error]");
    if (!window.IntersectionObserver) {
      addMapTiles(dailyMap, error);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      addMapTiles(dailyMap, error);
      observer.disconnect();
    }, { rootMargin: "160px" });
    observer.observe(dailyCanvas);
  }

  panel.addEventListener("error", event => {
    const image = event.target;
    if (!image.matches(".activity-details img") || image.hidden) return;
    image.hidden = true;
    image.nextElementSibling.prepend("Photo unavailable. ");
  }, true);

  document.addEventListener("click", event => {
    const view = event.target.closest("[data-view]");
    const day = event.target.closest("[data-day]");
    const point = event.target.closest("[data-point]");
    const copy = event.target.closest("[data-copy]");
    const tableCopy = event.target.closest("[data-copy-table]");
    const returnToMap = event.target.closest("[data-return]");
    const ride = event.target.closest("[data-ride-index]");
    const dailyView = event.target.closest("[data-daily-view]");
    const dailyPin = event.target.closest("[data-daily-pin]");
    const dailyFocus = event.target.closest("[data-daily-focus]");
    if (view) {
      showView(view.dataset.view);
      const mapDay = views[view.dataset.view]?.day;
      if (mapDay) selectDay(mapDay, { zoom: false });
    }
    if (day) {
      const fromPicker = picker.contains(day);
      selectDay(day.dataset.day, { focus: !fromPicker, zoom: !day.closest(".leaflet-popup") });
      if (fromPicker) {
        const url = new URL(location.href);
        url.searchParams.set("day", day.dataset.day);
        url.searchParams.delete("map");
        url.hash = "day-plan";
        history.replaceState(null, "", url);
      }
    }
    if (dailyView) renderDailyScene(dailyView.dataset.dailyView);
    if (dailyPin) focusDailyStop(dailyPin.dataset.dailyPin);
    if (dailyFocus) focusDailyStop(dailyFocus.dataset.dailyFocus, true);
    if (event.target === dailyReset) renderDailyScene(activeDailyScene);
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
  initDailyMap();
  selectDay(selectedDay, { zoom: false });
})();

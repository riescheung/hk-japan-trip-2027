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
  const toyamaHotel = "https://www.tokyuhotels.co.jp/en/toyama-e/";
  const tokyoHotel = "https://global.southerntower.co.jp/";
  const tokyoBreakfast = "https://global.southerntower.co.jp/restaurants-and-lounge/st-dining/";
  const chibo = "https://shop.chibo.com/detail/28/";
  const imahan = "https://www.asakusaimahan.co.jp/en/kokusai";
  const tsunahachi = "https://www.tablecheck.com/en/shops/tunahachi-tunohazu/reserve";
  const jrWest = "https://www.westjr.co.jp/global/en/ticket/overview/";
  const sumo = "https://sumo.or.jp/EnTicket/year_schedule";
  const fujiResort = "https://www.fujimotosuko-resort.jp/en/";
  const fujiBus = "https://bus.fujikyu.co.jp/en/lp/shinjuku-kawaguchiko/";
  const ogizawaBus = "https://visit-nagano.alpico.co.jp/timetable/omachi-ogizawa-nagano";
  const trailheadBus = "https://www2.tb-kumano.jp/en/transport/pdf/Tanabe-Hongu-Hosshinmon-oji-bus.pdf";
  const osakaFlight = "https://mybooking.hkexpress.com/en-HK/flight-booking/select?SearchType=oneWay&Adults=3&Children=0&Infants=0&OriginStation=HKG&DestinationStation=KIX&DepartureDate=2027-05-12&currency=HKD";
  const airportBags = "https://www.kansai-airport.or.jp/en/service/delivery/delivery-service";
  const days = [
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
      id: "may16", date: "Sun, May 16", short: "16 May", country: "Japan", title: "Train day to Toyama", tab: "Toyama", area: "japan", sleep: "Toyama",
      items: [
        linkedRow("07:00–08:00", "Sit-down hotel breakfast before the long train day.", "Kamenoi dining", coastDining),
        linkedRow("Morning", "Nanki train from Kii-Katsuura to Nagoya; recheck Sunday departures.", "Nanki reference timetable", "https://jr-group.jp/nanki-timetable/"),
        linkedRow("Around 13:00", "Sit-down lunch at Nagoya Station: local miso pork cutlet. Leave a real lunch buffer when booking the next train.", "Yabaton, Nagoya Station ESCA", "https://japantravel.navitime.com/en/area/jp/spot/02301-4500225/"),
        row("13:30–16:45", "Train Nagoya → Tsuruga, then shinkansen to Toyama"),
        row("17:00–18:30", "Check in near Toyama Station, rest"),
        linkedRow("18:30–20:00", "Sit-down Toyama Bay sushi. Try white shrimp if available.", "Sushidama, Toyama Station", "https://www.tripadvisor.com/Restaurant_Review-g298126-d7891270-Reviews-Sushidama_Toyama_Station-Toyama_Toyama_Prefecture_Hokuriku_Chubu.html"),
        row("20:00–21:00", "Optional Kansui Park canal walk; pick up a backup breakfast for the early start"),
        row("22:00", "Sleep")
      ],
      note: "Kanazawa is on the rail corridor before Toyama, but not a sightseeing stop on this already-long transfer.",
      bookings: [
        task("Book", "Nanki to Nagoya, Shirasagi to Tsuruga, then Hokuriku Shinkansen to Toyama. Leave time for a seated lunch in Nagoya.", "JR West train booking information", jrWest),
        task("Book", "One night near Toyama Station. Confirm breakfast opening and arrival time before paying for it.", "Toyama Excel Hotel Tokyu", toyamaHotel)
      ]
    },
    {
      id: "may17", date: "Mon, May 17", short: "17 May", country: "Japan", title: "Snow wall and the Alpine Route", tab: "Snow wall", area: "alpine", sleep: "Tokyo",
      items: [
        linkedRow("Around 06:30", "Sit-down breakfast at the suggested hotel only if the confirmed train and Alpine ticket leave enough time. Otherwise eat the packed backup.", "Ricco Monte breakfast", "https://www.tokyuhotels.co.jp/en/toyama-e/eat/ricomonte/menu/139609/index.html"),
        row("Early morning", "Train Toyama → Tateyama, then cable car and mountain bus to Murodo. Set the start time around the booked cable car."),
        row("10:00–12:00", "Murodo: walk the snow wall"),
        linkedRow("11:45–12:45", "Sit-down lunch at Murodo Terminal; check last order and leave time for queues.", "Restaurant Tateyama (not the standing soba counter)", "https://www.alpen-route.com/en/how-to-enjoy/food/"),
        row("13:00–16:00", "Tunnel bus, ropeway and cable car down to Kurobe Dam, walk across it, bus to Ogizawa"),
        linkedRow("Late afternoon", "Bus Ogizawa → Nagano. Verify the last usable bus, then leave enough time to eat.", "Alpico timetable", ogizawaBus),
        linkedRow("Around 18:30", "Sit-down dinner: Shinshu soba opposite Nagano Station.", "Sobatei Aburaya", "https://shokutabinagano.com/149/"),
        row("19:15–20:45", "Shinkansen to Tokyo"),
        row("21:00", "Check in, sleep")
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
    katsuura: { name: "Kii-Katsuura coast overnight", xy: [33.6285, 135.9416], day: "may15", type: "stay", region: "kumano", detail: "May 15 night only; near the station for tomorrow's long rail journey." },
    bagDrop: { name: "May 12 drop-off: Yamato at Kansai Airport", xy: [34.43576, 135.24527], day: "may12", type: "stop", region: "luggage", detail: "Terminal 1, 1F north, before security. No courier reservation needed. Ask for delivery on May 14 if Kamenoi approves holding the prepaid bags.", source: airportBags },
    bagPickup: { name: "May 15 pickup: Kamenoi Hotel Nachi Katsuura Kumano Kodo", xy: [33.63357, 135.94310], day: "may15", type: "stop", region: "luggage", detail: "Pick up at reception after Nachi Falls if arranged. 216-19 Katsuura, Nachikatsuura, Wakayama 649-5334. The hotel accepts advance luggage; confirm the date and label each bag with your booking name and check-in date.", source: "https://kamenoi-hotels.com/en/nachikatsuura/faq/" },
    nagoya: { name: "Nagoya rail interchange", xy: [35.1709, 136.8815], day: "may16", type: "stop", region: "japan", detail: "Transfer, not a planned sightseeing stop." },
    tsuruga: { name: "Tsuruga rail interchange", xy: [35.645, 136.076], day: "may16", type: "stop", region: "japan", detail: "Transfer, not another overnight." },
    kanazawa: { name: "Kanazawa: pass through on the way to Toyama", xy: [36.578, 136.648], day: "may16", type: "optional", region: "japan", detail: "Kanazawa is about 20 minutes west of Toyama by bullet train. No sightseeing stop is planned.", source: "https://visitkanazawa.jp/en/" },
    toyama: { name: "Toyama station overnight area", xy: [36.701, 137.213], day: "may16", type: "stay", label: "Toyama / Alpine", region: "alpine", detail: "May 16 night; early Alpine Route departure on May 17." },
    tateyama: { name: "Tateyama station / cable-car connection", xy: [36.583, 137.445], day: "may17", type: "stop", region: "alpine" },
    murodo: { name: "Snow corridor: Murodo", xy: [36.577, 137.595], day: "may17", type: "stop", region: "alpine" },
    dam: { name: "Kurobe Dam / viewpoints", xy: [36.567, 137.663], day: "may17", type: "stop", region: "alpine" },
    ogizawa: { name: "Ogizawa: Alpine Route exit", xy: [36.559, 137.760], day: "may17", type: "stop", region: "alpine" },
    nagano: { name: "Nagano: transfer / overnight fallback", xy: [36.6433, 138.1886], day: "may17", type: "conditional", region: "japan", detail: "Sleep here if Tokyo connections do not work. This changes May 18's start." },
    tokyo: { name: "Tokyo: conditional May 17 arrival", xy: [35.6812, 139.7671], day: "may18", type: "conditional", label: "Tokyo", region: "tokyo", detail: "May 17 overnight only if connections work; May 18 Tokyo activities planned. Hotel/onward travel TBC." },
    asakusa: { name: "Asakusa: experience / Senso-ji", xy: [35.7148, 139.7967], day: "may18", type: "stop", region: "tokyo" },
    kappabashi: { name: "Kappabashi food-replica / kitchenware choices", xy: [35.7145, 139.7882], day: "may18", type: "optional", region: "tokyo" },
    akihabara: { name: "Optional Akihabara gaming shops", xy: [35.6984, 139.7731], day: "may18", type: "optional", region: "tokyo" },
    ryogoku: { name: "Live sumo: Ryogoku Kokugikan", xy: [35.6969, 139.7936], day: "may18", type: "stop", region: "tokyo", source: sumo },
    shinjuku: { name: "Shinjuku: highway bus terminal", xy: [35.6888, 139.7007], day: "may19", type: "stop", region: "fuji", source: fujiBus },
    kawaguchiko: { name: "Kawaguchiko: transfer and lunch", xy: [35.4981, 138.7689], day: "may19", type: "stop", region: "fuji" },
    motosuko: { name: "Pink moss flower fields: Fuji Motosuko Resort", xy: [35.44225, 138.60296], day: "may19", type: "stop", region: "fuji", source: fujiResort },
    ...Object.fromEntries(Object.entries(foodSpots).map(([id, spot]) => [id, { ...spot, type: "food" }]))
  };
  const views = {
    all: { bounds: [[21.7, 113.3], [37.2, 140.4]], ids: ["hk", "osaka", "hongu", "toyama", "tokyo"] },
    japan: { bounds: [[33.45, 134.95], [37.05, 140.15]], ids: ["osaka", "hongu", "nagoya", "tsuruga", "kanazawa", "toyama", "murodo", "nagano", "tokyo"] },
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
    alpine: { bounds: [[36.49, 137.16], [36.74, 137.83]], ids: ["toyama", "tateyama", "murodo", "dam", "ogizawa"] },
    tokyo: { bounds: [[35.673, 139.758], [35.729, 139.815]], ids: ["asakusa", "kappabashi", "ryogoku", "akihabara"], day: "may18", title: "Tokyo · Asakusa and Ryogoku", description: "Explore Asakusa for breakfast and lunch, watch sumo across the river in Ryogoku, then return to Asakusa for dinner." },
    fuji: { bounds: [[35.42, 138.55], [35.73, 139.75]], ids: ["shinjuku", "kawaguchiko", "motosuko"], day: "may19", title: "Mt. Fuji flower fields · proposed May 19", description: "Highway bus from Shinjuku to Kawaguchiko, then local bus to the flower festival near Lake Motosuko. Return the same way." }
  };
  const path = (...ids) => ids.map(id => points[id].xy);
  const legs = [
    { day: "may19", kind: "conditional", regions: ["fuji"], coords: path("shinjuku", "kawaguchiko", "motosuko"), title: "Proposed Mt. Fuji day trip: reserved highway bus plus local bus. Schematic connection only." },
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
    { day: "may16", kind: "rail", regions: ["alpine"], coords: [points.katsuura.xy, [33.725, 135.992], [34.059, 136.10], [34.578, 136.527], points.nagoya.xy, [35.314, 136.29], points.tsuruga.xy, [36.062, 136.223], [36.578, 136.648], points.toyama.xy], title: "Full travel day: coast -> Nagoya -> Tsuruga -> Toyama, about 8-10+ h with connections. Not a confirmed timetable." },
    { day: "may17", kind: "rail", regions: ["alpine"], coords: path("toyama", "tateyama", "murodo", "dam", "ogizawa"), title: "Alpine Route: multiple train/cable-car/bus/ropeway segments, roughly 7-8 h with sightseeing." },
    { day: "may17", kind: "conditional", regions: ["alpine", "tokyo"], coords: path("ogizawa", "nagano", "tokyo"), title: "Conditional onward bus/rail via Nagano to Tokyo. Nagano overnight is the fallback." },
    { day: "may10", kind: "rail", regions: ["hongkong"], coords: path("hk", "central"), title: "MTR from Sha Tin to Central; schematic connection only." },
    { day: "may10", kind: "rail", regions: ["hongkong", "hongkong2"], coords: path("central", "peak"), title: "Bus or tram to the Peak; schematic connection only." }
  ];

  const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const dayById = id => days.find(day => day.id === id);
  const externalLink = (label, url, className = "") => `<a${className ? ` class="${className}"` : ""} href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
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
  const wholeText = () => `HONG KONG + JAPAN | MAY 9-18, 2027 + OPTIONAL MAY 19\nNothing is booked yet. Hong Kong time in Hong Kong, Japan time in Japan (+1 hour).\nSlashes are choices, not several meals.\n\n${["Hong Kong", "Japan"].map(country => `${country.toUpperCase()}\n\n${days.filter(day => day.country === country).map(plainDay).join("\n\n")}`).join("\n\n")}\n\nMap: ${new URL("./", location.href).href}\n`;
  const params = new URLSearchParams(location.search);
  const linkedView = params.get("map");
  const linkedDay = dayById(params.get("day"));
  let currentView = linkedView && Object.prototype.hasOwnProperty.call(views, linkedView) ? linkedView : linkedDay?.area || "all";
  let selectedDay = linkedDay?.id || views[currentView].day || "may12";
  let map;
  let markerLayer;
  const routeLayers = [];
  const picker = document.querySelector("[data-day-picker]");
  const panel = document.querySelector("[data-day-panel]");

  picker.innerHTML = days.map(day => `<button type="button" data-day="${day.id}" aria-pressed="false">${esc(day.date.split(", ")[0])} ${esc(day.short)}<span>${esc(day.tab)}</span>${day.tabDetail ? `<small>${esc(day.tabDetail)}</small>` : ""}</button>`).join("");
  const overnightStops = [["hk", "May 9-11"], ["osaka", "May 12"], ["yunomine", "May 13"], ["koguchi", "May 14"], ["katsuura", "May 15"], ["toyama", "May 16"], ["tokyo", "From May 17 if connections work"]];
  const overnightNames = { hk: "Sha Tin", osaka: "Osaka", yunomine: "Yunomine", koguchi: "Koguchi", katsuura: "Kii-Katsuura", toyama: "Toyama", tokyo: "Tokyo / Nagano" };
  document.querySelector("[data-trip-spine]").innerHTML = overnightStops.map(([id, date]) => `<li><button type="button" data-point="${id}">${esc(overnightNames[id])}<small>${esc(date)}</small></button></li>`).join("");
  document.querySelector("[data-stop-directory]").innerHTML = Object.entries(points).map(([id, point]) => `<button type="button" data-point="${id}">${esc(point.name)}</button>`).join("");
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
        <button type="button" class="quiet-action" data-return="${day.area}">Show area map</button>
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
    currentView = name;
    document.querySelectorAll("[data-view]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.view === name || (button.dataset.view === "hongkong" && name.startsWith("hongkong")))));
    document.querySelector("[data-hongkong-views]").hidden = !name.startsWith("hongkong");
    document.querySelector("[data-kumano-views]").hidden = !name.startsWith("kumano");
    document.querySelector("#route-heading").textContent = view.title || "The trip map";
    const description = document.querySelector("[data-map-description]");
    description.hidden = !view.description;
    description.textContent = view.description || "";
    description.parentElement.dataset.mapView = name;
    document.querySelector("[data-koguchi-comparison]").hidden = !comparingStays;
    document.querySelector("[data-map-disclaimer]").hidden = comparingStays;
    if (!map) return;
    markerLayer.clearLayers();
    const ids = extraStop && !view.ids.includes(extraStop) ? [...view.ids, extraStop] : view.ids;
    let visitNumber = 0;
    ids.forEach(id => {
      const point = points[id];
      const food = foodSpots[id];
      const pointDay = comparingStays ? point.day : view.day || point.day;
      if (!food) visitNumber++;
      const label = view.marks?.[id] ?? (food ? "F" : point.type === "stay" && !view.labels ? String(overnightStops.findIndex(([key]) => key === id) + 1) : point.type === "conditional" ? "?" : String(visitNumber));
      const markerType = `${point.type}${food?.featured ? " featured" : ""}`;
      const marker = L.marker(point.xy, {
        icon: L.divIcon({ className: "trip-marker", html: `<span class="map-dot ${markerType}" aria-hidden="true">${esc(label)}</span>`, iconSize: [28, 28], iconAnchor: [14, 14] }),
        zIndexOffset: food?.featured ? 500 : 0,
        title: point.name, alt: point.name, keyboard: true
      });
      // Leaflet creates marker elements only after the map's first view is set.
      marker.on("add", () => marker.getElement().setAttribute("aria-label", point.name));
      marker.addTo(markerLayer);
      const direction = view.directions?.[id] || ({ lanCentral: "top", hongu: "bottom", osaka: "left", toyama: "top", tokyo: "left" })[id] || "right";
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
    routeLayers.forEach(({ leg, layer }) => {
      const visible = name === "all" || (name === "japan" && leg.kind !== "flight" && !leg.regions.includes("hongkong")) || leg.regions.includes(name);
      if (visible) layer.addTo(map); else layer.remove();
    });
    map.fitBounds(view.bounds, { padding: [34, 34], animate: false });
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
      status.textContent = `Copied all ${days.length} days and their booking checklists.`;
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
    showView(currentView);
    if (!window.L) {
      const error = document.querySelector("[data-map-error]");
      error.hidden = false;
      error.textContent = "The map library could not load. Check internet access and reload. All overnight stops, timed plans and copy controls remain available below.";
      document.querySelector("#trip-map").hidden = true;
      return;
    }
    map = L.map("trip-map", { scrollWheelZoom: false, zoomControl: true, attributionControl: true, zoomAnimation: false, fadeAnimation: false });
    const colors = getComputedStyle(document.documentElement);
    const palette = { flight: colors.getPropertyValue("--focus").trim(), rail: colors.getPropertyValue("--compare").trim(), walk: colors.getPropertyValue("--ours").trim(), conditional: colors.getPropertyValue("--route").trim() };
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
      layer.bindPopup(`<strong>${esc(leg.title)}</strong><p>Connections are schematic; never use these lines as a hiking track.</p><button type="button" class="quiet-action" data-day="${leg.day}">Show day plan</button>`);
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
    if (view) {
      showView(view.dataset.view);
      const mapDay = views[view.dataset.view]?.day;
      if (mapDay) selectDay(mapDay, { zoom: false });
    }
    if (day) selectDay(day.dataset.day, { focus: true });
    if (point) openPoint(point.dataset.point);
    if (copy) copyPlan();
    if (tableCopy) copyDayTable(tableCopy.dataset.copyTable);
    if (returnToMap) {
      if (returnToMap.dataset.return) showView(returnToMap.dataset.return);
      document.querySelector("#route-heading").scrollIntoView({ block: "start", behavior: "instant" });
      document.querySelector(`[data-view="${currentView}"]`).focus({ preventScroll: true });
    }
    if (event.target.closest("[data-download]")) {
      const url = URL.createObjectURL(new Blob([wholeText()], { type: "text/plain;charset=utf-8" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = "hong-kong-japan-may-2027.txt";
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

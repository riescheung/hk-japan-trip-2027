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
  const alpineTransport = "https://www.alpen-route.com/en/transportation/";
  const alpineCourse = "https://www.alpen-route.com/en/how-to-enjoy/sightseeing/from-toyama/";
  const alpineSeason = "https://www.alpen-route.com/en/2027info";
  const hokuriku = "https://www.jreast.co.jp/en/multi/routemaps/hokurikushinkansen.html";
  const sumo = "https://sumo.or.jp/EnTicket/year_schedule";
  const fujiResort = "https://www.fujimotosuko-resort.jp/en/";
  const fujiBus = "https://bus.fujikyu.co.jp/en/lp/shinjuku-kawaguchiko/";
  const lakeGuide = "https://www.japan-guide.com/e/e6906.html";
  const harajukuGuide = "https://www.gotokyo.org/en/destinations/western-tokyo/harajuku/index.html";
  const ogizawaBus = "https://visit-nagano.alpico.co.jp/timetable/omachi-ogizawa-nagano";
  const kanazawaGuide = "https://visitkanazawa.jp/en/";
  const kenrokuenGuide = "https://www.japan-guide.com/e/e4200.html";
  const zenkoji = "https://www.zenkoji.jp/en/";
  const trailheadBus = "https://www2.tb-kumano.jp/en/transport/pdf/Tanabe-Hongu-Hosshinmon-oji-bus.pdf";
  const osakaFlight = { number: "HB352", departure: "08:15", arrival: "13:00" };
  const airportBags = "https://www.kansai-airport.or.jp/en/service/delivery/delivery-service";
  const toyamaSample = {
    nanki: { window: "08:54\u201312:41", duration: "3 h 47 min" },
    shirasagi: { window: "13:48\u201315:26", duration: "1 h 38 min" }
  };
  const kanazawaSample = { window: "15:41\u201316:38", duration: "57 min" };
  const snowWallDay = "may18";
  const tokyoArrival = "may19";
  const tokyoDay = "may20";
  const fujiDay = "may21";
  const westTokyoDay = "may22";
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
  const kanazawaWalk = [
    row("Morning", "Leave bags at the hotel or station. Start at Omicho Market for a seafood breakfast.",
      "omicho", "Allow 15\u201320 minutes on foot from the station. Check when your chosen stall or restaurant opens.", "omicho"),
    linkedRow("Late morning", "Walk to Kenrokuen Garden. See Kasumigaike Pond and the stone lantern; add Kanazawa Castle Park next door if there's time.", "Kenrokuen hours and sights", kenrokuenGuide,
      "kenrokuen", "If you're running late, skip the castle rather than rushing the garden.", "kenrokuen"),
    linkedRow("Lunch and early afternoon", "Explore Higashi Chaya's old teahouse streets, with time for a sit-down lunch and tea or dessert.", "Visit Kanazawa", kanazawaGuide,
      "higashi", "Allow about half an hour to get back to the station area, plus time to reclaim your bags.", "higashiChaya")
  ];
  const days = [
    {
      id: "may09", date: "Sun, May 9", short: "9 May", country: "Hong Kong", title: "Arrive in Hong Kong", tab: "Sha Tin", tabDetail: "Ries arrives", area: "hongkong1", sleep: "Sha Tin",
      riesFlight: {
        time: "05:00", title: "Arrive in Hong Kong (HKG)",
        detail: "Cathay Pacific CX811 nonstop from Boston (BOS), departing May 8 at 01:45."
      },
      items: [
        row("19:05", "Group flight: planned Cathay CX831 arrival from JFK. Clear immigration, then take a taxi or airport bus to Sha Tin and check in.",
          "hkg", "Verify the arrival on your ticket. Allow time for bags and immigration before leaving HKG.", "hkg"),
        foodRow("After check-in", "Late dinner in Sha Tin if open", "dimSum", "Check last orders at either restaurant. If both have closed, eat near the hotel or pick up food at the airport.", "taiHing", "paradise"),
        row("If you arrive in time", "Short walk along the Shing Mun River",
          "shaTin", "Go for an easy out-and-back from the centre. Make it short or skip it if the flight runs late.", "river")
      ],
      backup: row("Backup", "No group breakfast or lunch is scheduled on arrival day.",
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
        row("Before the flight", "Prearrange a taxi from Sha Tin to Hong Kong Airport (HKG).",
          "hkg", "Allow time for the ride and aim to arrive around three hours before the departure on your ticket.", "hkg"),
        row("Before boarding", "Grab a quick breakfast after security if there's time.",
          "congee", "Find your gate first; this plan doesn't rely on a restaurant being open early.", "hkg"),
        row(`${osakaFlight.departure}\u2013${osakaFlight.arrival}`, `Hong Kong to Osaka Kansai is already booked. The shared flight link shows Greater Bay Airlines ${osakaFlight.number}.`,
          "kix", "Confirm the carrier and times against your ticket. Japan is one hour ahead of Hong Kong; both times are local.", "kix"),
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
      backup: row("Backup", "If the airport and check-in go smoothly, there is time for a short Osaka stroll before dinner. If arrival runs late, eat near Tennoji and skip Namba.",
        "tennoji", "The overnight and early departure stay the same. Let the restaurant know if you won't make dinner.", "osaka"),
      bookings: [
        task("Booked", "Hong Kong to Osaka on May 12. Check your ticket for the carrier, times and baggage allowance."),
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
      id: "may16", date: "Sun, May 16", short: "16 May", country: "Japan", title: "Kumano coast to Kanazawa", tab: "Train to Kanazawa", area: "kanazawaTransfer", sleep: "Kanazawa",
      items: [
        ...coastToNagoya,
        ...lunchAndTsuruga,
        row(kanazawaSample.window, `Tsurugi Shinkansen to Kanazawa (${kanazawaSample.duration} in the sample timetable). Get off here for the night.`,
          "hokuriku", "Tsuruga is a transfer, not a sightseeing break. Check the station exit nearest your Kanazawa hotel.", "kanazawa"),
        linkedRow("Evening", "Check in near Kanazawa Station and have a seafood dinner. Save the market, garden and teahouse streets for tomorrow.", "Visit Kanazawa", kanazawaGuide,
          "sushi", "Ask the hotel if it can hold suitcases after checkout tomorrow.", "kanazawa")
      ],
      backup: row("Timing", "About 7 h 45 min between stations in the sample, plus hotel walks. Keep Nagoya for lunch and save sightseeing for Kanazawa.",
        "hokuriku", "If you arrive late, eat near the hotel rather than trying to fit in an evening sight.", "kanazawa"),
      bookings: [
        task("Book", "Confirm the May 2027 Nanki, Shirasagi and Tsurugi connections.", "JR West train booking information", jrWest),
        task("Book", "Stay near Kanazawa Station May 16 and confirm you can leave bags after checkout.")
      ]
    },
    {
      id: "may17", date: "Mon, May 17", short: "17 May", country: "Japan", title: "Kanazawa market and garden, then Toyama", tab: "Kanazawa + Toyama", area: "kanazawaSights", sleep: "Toyama",
      items: [
        ...kanazawaWalk,
        linkedRow("Late afternoon", "Collect your bags and ride the Hokuriku Shinkansen from Kanazawa to Toyama (about 20\u201325 min). Check in near JR Toyama Station.", "Hokuriku Shinkansen", hokuriku,
          "hokuriku", "Pick a train that stops in Toyama. Tomorrow's local train leaves from Dentetsu Toyama next to the JR station.", "toyama"),
        row("Evening", "Have Toyama Bay sushi near the station. Take a short Kansui Park canal walk if you have energy.",
          "toyama", "If you need to leave before hotel breakfast tomorrow, pick up a packed breakfast tonight.", "kansui")
      ],
      bookings: [
        task("Book", "One night near Toyama Station on May 17, before the early Alpine start.", "Toyama Excel Hotel Tokyu", toyamaHotel),
        task("Confirm", "Ask whether the hotel can forward your larger suitcase to Tokyo in time for arrival. Take a small overnight bag across the Alps.", "Alpine Route baggage information", "https://www.alpen-route.com/en/baggage/")
      ]
    },
    {
      id: snowWallDay, date: "Tue, May 18", short: "18 May", country: "Japan", title: "Snow Wall and the Alpine Route", tab: "Snow Wall", area: "alpine", sleep: "Nagano",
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
        linkedRow("Evening", "Check in near Nagano Station and have Shinshu soba. No Tokyo train tonight.", "Sobatei Aburaya", "https://shokutabinagano.com/149/",
          "soba", "Pick up something near the station if the soba shop has closed by the time you arrive.", "nagano")
      ],
      backup: row("Backup", "If the Snow Wall is closed or the crossing is suspended, check the Hokuriku Shinkansen from Toyama to Nagano. If you miss the Nagano bus at Ogizawa, check connections via Shinano-Omachi.",
        "hokuriku", "Check the last mountain rides and bus before leaving Toyama, not at Ogizawa.", "nagano"),
      bookings: [
        task("Book", "Early west-to-east Alpine Route ticket toward Ogizawa. The operator tentatively expects online sales in early March 2027.", "2027 Alpine Route operating dates and tickets", alpineSeason),
        task("Confirm", "Check the last May 2027 Ogizawa-to-Nagano bus and whether reservations are needed.", "Ogizawa bus timetable", ogizawaBus),
        task("Book", "One night near Nagano Station on May 18. Check late check-in in case the crossing runs long.")
      ]
    },
    {
      id: "may19", date: "Wed, May 19", short: "19 May", country: "Japan", title: "Nagano to Tokyo", tab: "Nagano + Tokyo", area: "naganoTokyo", sleep: "Tokyo (Shinjuku)",
      items: [
        linkedRow("Morning, optional", "Visit Zenko-ji and its temple street. Leave your bags at the hotel or station and have a relaxed breakfast or lunch.", "Zenko-ji temple", zenkoji,
          null, "Skip the temple if you'd rather get more time in Tokyo. Allow time to go back for your bags.", "zenkoji"),
        linkedRow("Late morning or afternoon", "Take the Hokuriku Shinkansen from Nagano to Tokyo (about 80\u2013100 min), then the JR Chuo Rapid to Shinjuku (about 15 min).", "Hokuriku Shinkansen", hokuriku,
          "hokuriku", "If you forwarded bags from Toyama, confirm their arrival at your Tokyo hotel.", "shinjukuRail"),
        row("Evening", "Check in and have a low-key dinner near the hotel.", "shinjuku", "Stay in the same hotel through the May 23 flight.", "shinjukuRail")
      ],
      bookings: [
        task("Book", "Shinjuku hotel for May 19\u201323 (four nights).", "Hotel Century Southern Tower", tokyoHotel),
        task("Book", "Reserve the Nagano-to-Tokyo train once you know whether you're visiting Zenko-ji.", "JR East Hokuriku Shinkansen", hokuriku)
      ]
    },
    {
      id: tokyoDay, date: "Thu, May 20", short: "20 May", country: "Japan",
      title: "Asakusa and an open Tokyo afternoon", tab: "Asakusa + Tokyo", area: "tokyo", sleep: "Tokyo",
      items: [
        linkedRow("08:00–09:00", "Sit-down miso soup and rice-ball breakfast in Asakusa.", "MISOJYU Asakusa", "https://s.tabelog.com/en/tokyo/A1311/A131102/13223128/",
          "asakusa", "Start in the main Asakusa district so you're close to the temple after breakfast.", "asakusa"),
        row("09:00–11:15", "Senso-ji and Nakamise.",
          "asakusa", "See Senso-ji first, then browse the Nakamise stalls before lunch.", "asakusa"),
        linkedRow("11:30–12:45", "Sit-down lunch: classic Asakusa tendon, a tempura rice bowl.", "Daikokuya Tempura, main shop", "https://s.tabelog.com/en/tokyo/A1311/A131102/13003696/",
          "tendon", "If the main shop's queue is long, use a nearby lunch option.", "asakusa"),
        row("Afternoon", "Browse Kappabashi kitchenware or go to Akihabara for shops and arcades. Pick one and take your time.",
          "asakusa", "Kappabashi is the easier walk from Asakusa. Akihabara is a separate neighborhood.", "kappabashi"),
        linkedRow("Optional swap", "See the May sumo tournament in Ryogoku only if the group wants to go and can get tickets. Don't plan the day around it.", "Japan Sumo Association schedule", sumo,
          "kokugikan", "Check the day's schedule and ticket rules. The upper-division matches are later in the day.", "ryogoku"),
        linkedRow("18:45–20:15", "Sit-down wagyu sukiyaki dinner back in Asakusa. Book by the restaurant's latest seating.", "Asakusa Imahan, Kokusai Street", imahan,
          "sukiyaki", "Reserve the Kokusai Street branch for three.", "asakusa")
      ],
      bookings: [
        task("Book", "Asakusa Imahan dinner for three. Ask for 18:45 and confirm the reservation cutoff.", "Imahan restaurant and reservations", imahan)
      ]
    },
    {
      id: fujiDay, date: "Fri, May 21", short: "21 May", country: "Japan",
      title: "Group Fuji day trip, weather permitting", tab: "Fuji if clear", tabDetail: "Ries departs", area: "fuji", sleep: "Tokyo (group); Boston (Ries)",
      riesFlight: {
        time: "09:25", title: "Depart from Tokyo Narita (NRT)",
        detail: "Cathay Pacific via Hong Kong (connection only), arriving in Boston (BOS) at 23:05 the same day."
      },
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
      backup: row("Backup", "Check 2027 festival dates, live bloom conditions and Fuji visibility. If the festival isn't worth the extra shuttle, choose Kawaguchiko lakeside or stay in Tokyo.",
        "shinjuku", "Stay at the same Tokyo hotel either way.", "shinjuku"),
      bookings: [
        task("Book if going", "Reserve the round-trip Shinjuku\u2013Kawaguchiko bus. Check the festival shuttle separately.", "Fujikyu highway bus", fujiBus),
        task("Confirm", "Check the 2027 festival dates, opening hours and live bloom reports before buying.", "Official festival information", fujiResort),
        task("Optional", "Reserve dinner after choosing the return bus, with a generous buffer or flexible terms.", "Tsunahachi reservations", tsunahachi)
      ]
    },
    {
      id: "may22", date: "Sat, May 22", short: "22 May", country: "Japan", title: "Last Tokyo day and flight prep", tab: "Tokyo buffer", area: "westTokyo", sleep: "Tokyo",
      items: [
        linkedRow("Daytime", "Keep this flexible: Meiji Shrine and Shibuya, last-minute shopping, or a weather swap for Fuji.", "GO TOKYO: Harajuku and Omotesando", harajukuGuide,
          "shibuya", "If you're swapping Fuji, check visibility and both bus reservations first. Don't make it a late night.", "meiji"),
        row("Evening", "Pack and confirm the route from your hotel to Haneda for tomorrow's morning flight.", "shinjuku",
          "Confirm the terminal and baggage cutoff on your ticket.", "shinjukuRail")
      ],
      bookings: [task("Confirm", "Check the May 23 Haneda flight and allow time for international check-in.")]
    },
    {
      id: "may23", date: "Sun, May 23", short: "23 May", country: "Hong Kong", title: "Tokyo to Hong Kong for the stopover", tab: "Hong Kong return", area: "hanedaFlight", sleep: "Hong Kong",
      items: [
        row("10:05\u201313:50", "Planned nonstop Cathay CX543 from Tokyo Haneda to Hong Kong. Both times are local.",
          "hkg", "This is the start of the second Hong Kong stay, not a connection to Boston that day.", "hkgReturn"),
        row("Afternoon", "Clear immigration, check in, and take a short harbour walk or have dinner near the hotel.",
          "harbour", "Tsim Sha Tsui is one practical base for the stopover. Pick the hotel after deciding how many nights you want.", "hkStopover")
      ],
      bookings: [task("Confirm", "Book or verify the Cathay multi-city itinerary with CX543 on May 23 and CX812 on May 25 or 26. Match the Hong Kong hotel dates to the Boston flight.")]
    },
    {
      id: "may24", date: "Mon, May 24", short: "24 May", country: "Hong Kong", title: "A full day back in Hong Kong", tab: "Hong Kong free day", area: "hkStopover", sleep: "Hong Kong",
      items: [
        row("Daytime", "Keep it easy on the return: walk the West Kowloon waterfront, take the Star Ferry, or go back for a favourite meal.",
          "harbour", "Choose one main outing. This is a full Hong Kong day with either Boston flight.", "westKowloon")
      ],
      bookings: [task("No advance booking", "Check individual opening hours if you add a museum or restaurant.")]
    },
    {
      id: "may25", date: "Tue, May 25", short: "25 May", country: "Hong Kong", title: "Fly to Boston or stay a third night", tab: "2-night option", area: "hkDeparture", sleep: "Boston if flying today; otherwise Hong Kong",
      items: [
        row("If staying", "Use today for another Hong Kong outing. Fly to Boston tomorrow instead.", "harbour",
          "Only add a third hotel night if your Boston flight is on May 26.", "hkStopover"),
        row("19:10\u201323:05", "Two-night option: planned Cathay CX812 nonstop to Boston, arriving the same day.",
          "hkg", "Leave for the airport with enough time for international check-in. Both flight times are local.", "hkgReturn")
      ],
      bookings: [task("Confirm", "If choosing the two-night option, check out on May 25 and store bags until you leave for the airport.")]
    },
    {
      id: "may26", date: "Wed, May 26", short: "26 May", country: "Hong Kong", title: "Fly to Boston after three nights", tab: "3-night option", area: "hkDeparture", sleep: "Boston",
      items: [
        row("19:10\u201323:05", "Three-night option only: planned Cathay CX812 nonstop to Boston, arriving the same day.",
          "hkg", "If you flew on May 25, this day does not apply. Both flight times are local.", "hkgReturn")
      ],
      bookings: [task("Confirm", "For the three-night option, book or verify May 26 CX812 and check out of the Hong Kong hotel that day.")]
    }
  ];

  const dayById = id => days.find(day => day.id === id);

  const points = {
    hk: { name: "Hong Kong / Sha Tin base", xy: [22.381, 114.188], day: "may09", type: "stay", label: "Hong Kong", region: "hongkong", detail: "May 9-12: three nights. Hotel not selected." },
    hkg: { name: "Hong Kong airport (HKG)", xy: [22.308, 113.918], day: "may12", type: "stop", region: "hongkong", detail: `Shared May 12 flight: ${osakaFlight.number} at ${osakaFlight.departure} local time. Check your ticket.` },
    haneda: { name: "Tokyo Haneda Airport (HND)", xy: [35.549, 139.780], day: "may23", type: "stop", region: "hanedaFlight", detail: "May 23: planned Cathay CX543 to Hong Kong at 10:05." },
    hkgReturn: { name: "Hong Kong International Airport (HKG)", xy: [22.308, 113.918], day: "may23", type: "stop", region: "hanedaFlight", detail: "Arrive from Haneda May 23. Leave for Boston May 25 or 26." },
    hkStopover: { name: "Tsim Sha Tsui: suggested stopover base", xy: [22.299, 114.172], day: "may24", type: "stay", label: "Hong Kong stopover", region: "hkStopover", detail: "May 23-25 or 26: two or three nights. Choose a hotel after you pick the Boston flight." },
    westKowloon: { name: "West Kowloon waterfront", xy: [22.299, 114.156], day: "may24", type: "optional", region: "hkStopover" },
    starFerry: { name: "Star Ferry pier, Tsim Sha Tsui", xy: [22.294, 114.168], day: "may24", type: "optional", region: "hkStopover" },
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
    kix: { name: "Kansai airport (KIX)", xy: [34.434, 135.244], day: "may12", type: "stop", region: "osakaAirport", detail: `${osakaFlight.arrival} Japan time on the shared ${osakaFlight.number} itinerary. Check your ticket.` },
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
    nagoya: { name: "Nagoya Station", xy: [35.1709, 136.8815], day: "may16", type: "stop", region: "kanazawaTransfer", detail: "Lunch and change from the Nanki to the Shirasagi for Tsuruga." },
    tsuruga: { name: "Tsuruga Station", xy: [35.645, 136.076], day: "may16", type: "stop", region: "kanazawaTransfer", detail: "Change from the Shirasagi to the Tsurugi Shinkansen. No overnight." },
    kanazawa: { name: "Kanazawa Station", xy: [36.578, 136.648], day: "may16", type: "stay", label: "Kanazawa", region: "kanazawaTransfer", detail: "Sleep near the station on May 16. On May 17, store your bags for sightseeing before the train to Toyama.", source: kanazawaGuide },
    omicho: { name: "Omicho Market", xy: [36.5715, 136.6562], day: "may17", type: "stop", region: "kanazawaSights", detail: "Start here for a seafood breakfast. Some stalls close earlier than the restaurants.", source: kanazawaGuide },
    kenrokuen: { name: "Kenrokuen Garden", xy: [36.562, 136.6627], day: "may17", type: "stop", region: "kanazawaSights", detail: "Garden paths, stone lantern and pond. Check hours and admission.", source: kenrokuenGuide },
    higashiChaya: { name: "Higashi Chaya district", xy: [36.5728, 136.6669], day: "may17", type: "stop", region: "kanazawaSights", detail: "Old teahouse streets, sit-down lunch and a tea or dessert stop.", source: kanazawaGuide },
    toyama: { name: "JR Toyama Station", xy: [36.701, 137.213], day: "may17", type: "stay", label: "Toyama", region: "toyamaTransfer", detail: "Sleep near the station May 17. The May 18 train leaves from Dentetsu Toyama next door." },
    toyamaExcel: { name: "Toyama Excel Hotel Tokyu", xy: [36.69967, 137.21256], day: "may17", type: "optional", region: "toyamaTransfer", detail: "Suggested May 17 hotel, a 3-minute walk from JR Toyama Station.", source: toyamaHotel },
    kansui: { name: "Kansui Park", xy: [36.7102, 137.2136], day: "may17", type: "optional", region: "toyamaTransfer", detail: "Optional canal walk before or after dinner in Toyama." },
    dentetsuToyama: { name: "Dentetsu Toyama Station", xy: [36.70081, 137.21400], day: "may18", type: "stop", region: "alpine", detail: "Start at this local railway station next to JR Toyama. Don't board a Shinkansen." },
    tateyama: { name: "Tateyama Station", xy: [36.58324, 137.44518], day: "may18", type: "stop", region: "alpine", detail: "Transfer from the local train to the Tateyama Cable Car." },
    bijodaira: { name: "Bijodaira", xy: [36.58344, 137.45876], day: "may18", type: "stop", region: "alpine", detail: "Change from the cable car to the highland bus." },
    murodo: { name: "Murodo / Snow Wall", xy: [36.577, 137.595], day: "may18", type: "stop", region: "alpine", detail: "Snow Wall walk and lunch at Murodo Terminal. Then board the tunnel bus." },
    daikanbo: { name: "Daikanbo", xy: [36.56969, 137.63168], day: "may18", type: "stop", region: "alpine", detail: "Tunnel bus to ropeway transfer. Step out to the viewpoint if clear." },
    kurobedaira: { name: "Kurobedaira", xy: [36.56705, 137.65006], day: "may18", type: "stop", region: "alpine", detail: "Change from the ropeway to the Kurobe Cable Car." },
    kurobeko: { name: "Kurobeko", xy: [36.56656, 137.65865], day: "may18", type: "stop", region: "alpine", detail: "Cable car exit and start of the short walk across the dam." },
    dam: { name: "Kurobe Dam / bus terminal", xy: [36.567, 137.663], day: "may18", type: "stop", region: "alpine", detail: "Cross the dam, see the lake and take the Kanden Tunnel Electric Bus." },
    ogizawa: { name: "Ogizawa Station", xy: [36.559, 137.760], day: "may18", type: "stop", region: "alpine", detail: "End of the Alpine Route. The bus to Nagano is a separate ride." },
    nagano: { name: "Nagano Station", xy: [36.6433, 138.1886], day: "may18", type: "stay", label: "Nagano", region: "alpineOnward", detail: "Stay here after the crossing on May 18. Train to Tokyo May 19." },
    zenkoji: { name: "Zenko-ji temple", xy: [36.6616, 138.1876], day: "may19", type: "optional", region: "naganoTokyo", source: zenkoji },
    tokyo: { name: "Tokyo Station", xy: [35.6812, 139.7671], day: tokyoArrival, type: "stop", label: "Tokyo", region: "naganoTokyo", detail: "Take the JR Chuo Rapid to Shinjuku for the hotel." },
    asakusa: { name: "Asakusa: Senso-ji", xy: [35.7148, 139.7967], day: tokyoDay, type: "stop", region: "tokyo" },
    kappabashi: { name: "Kappabashi kitchenware shops", xy: [35.7145, 139.7882], day: tokyoDay, type: "optional", region: "tokyo" },
    akihabara: { name: "Optional Akihabara gaming shops", xy: [35.6984, 139.7731], day: tokyoDay, type: "optional", region: "tokyo" },
    ryogoku: { name: "Ryogoku Kokugikan (optional sumo)", xy: [35.6969, 139.7936], day: tokyoDay, type: "optional", region: "tokyo", source: sumo },
    shinjuku: { name: "Busta Shinjuku: Fuji highway bus", xy: [35.6888, 139.7007], day: fujiDay, type: "stop", region: "fuji", source: fujiBus },
    shinjukuRail: { name: "JR Shinjuku Station", xy: [35.6908, 139.7005], day: tokyoArrival, type: "stay", label: "Tokyo", region: "naganoTokyo", detail: "Suggested hotel area through the May 23 Haneda flight.", source: tokyoHotel, sourceLabel: "Suggested Shinjuku hotel" },
    kawaguchiko: { name: "Kawaguchiko Station: transfer and lunch", xy: [35.4981, 138.7689], day: fujiDay, type: "stop", region: "fuji", detail: "Change here for the bus to Motosuko. Return here for lunch and the bus to Shinjuku." },
    motosuko: { name: "Pink moss flower fields: Fuji Motosuko Resort", xy: [35.44225, 138.60296], day: fujiDay, type: "stop", region: "fuji", detail: "Visit only if 2027 dates, bloom reports and return shuttle times work.", source: fujiResort },
    oishi: { name: "Oishi Park: north shore of Lake Kawaguchiko", xy: [35.5226, 138.7457], day: fujiDay, type: "optional", region: "fuji", detail: "Red Line bus from Kawaguchiko Station. Short lakeside walk with Fuji views if clear.", source: lakeGuide, sourceLabel: "Lake Kawaguchiko guide" },
    meiji: { name: "Meiji Jingu shrine", xy: [35.6764, 139.6993], day: westTokyoDay, type: "stop", region: "westTokyo", detail: "Start here from Harajuku Station.", source: harajukuGuide },
    omotesando: { name: "Omotesando lunch area", xy: [35.6678, 139.7085], day: westTokyoDay, type: "stop", region: "westTokyo", detail: "Sit-down lunch. Then browse shops on Cat Street towards Shibuya." },
    catStreet: { name: "Cat Street shops", xy: [35.6642, 139.7046], day: westTokyoDay, type: "stop", region: "westTokyo" },
    shibuya: { name: "Shibuya Crossing", xy: [35.6595, 139.7006], day: westTokyoDay, type: "stop", region: "westTokyo", detail: "End here or get dinner before taking the train back to Shinjuku." },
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
  const travelViews = {
    kanazawaTransfer: {
      bounds: [[33.57, 135.72], [36.68, 137.02]], ids: ["katsuura", "nagoya", "tsuruga", "kanazawa"], day: "may16", mapTab: "Trains to Kanazawa",
      title: "May 16 \u00b7 Kumano coast to Kanazawa",
      description: "Take the Nanki to Nagoya, the Shirasagi to Tsuruga and the Tsurugi to Kanazawa. Stay near Kanazawa Station.",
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
      description: "Walk from the station area to the market, Kenrokuen Garden and the Higashi Chaya teahouse streets. Return to the station for your bags and the train to Toyama.",
      labels: { kanazawa: "Kanazawa Station", omicho: "Omicho Market", kenrokuen: "Kenrokuen", higashiChaya: "Higashi Chaya" },
      directions: { kanazawa: "top", omicho: "bottom", kenrokuen: "bottom", higashiChaya: "top" },
      total: "About 70\u201390 min of walking",
      breakdown: "Includes roughly 25\u201330 min back to the station. Add time for breakfast, the garden, lunch and a wander through the teahouse streets.",
      caveat: "Walking times are estimates. Check opening hours and work back from your train.",
      sources: [["Visit Kanazawa", kanazawaGuide], ["Kenrokuen hours", kenrokuenGuide]],
      rides: [
        { from: "kanazawa", to: "omicho", kind: "walk", service: "Walk to breakfast at the market", duration: "15\u201320 min" },
        { from: "omicho", to: "kenrokuen", kind: "walk", service: "Walk to Kenrokuen Garden", duration: "15\u201320 min" },
        { from: "kenrokuen", to: "higashiChaya", kind: "walk", service: "Walk to the teahouse district", duration: "15\u201320 min", note: "Walk back to Kanazawa Station or take the loop bus before collecting your bags." }
      ]
    },
    toyamaTransfer: {
      bounds: [[36.53, 136.60], [36.75, 137.26]], ids: ["kanazawa", "toyama", "toyamaExcel", "kansui"], day: "may17", mapTab: "Train to Toyama",
      title: "May 17 \u00b7 Kanazawa to Toyama",
      description: "After exploring Kanazawa, take a short Shinkansen ride to Toyama and sleep near the station for the early Snow Wall start.",
      labels: { kanazawa: "Kanazawa", toyama: "JR Toyama", toyamaExcel: "Toyama Excel Hotel", kansui: "Kansui Park (optional)" },
      directions: { kanazawa: "bottom", toyama: "right", toyamaExcel: "bottom", kansui: "top" },
      total: "About 20\u201325 min on the train",
      breakdown: "Add time for bag pickup in Kanazawa and the walk to your Toyama hotel.",
      caveat: "Check May 2027 departures and choose a train that stops at Toyama.",
      sources: [["Visit Kanazawa rail access", "https://visitkanazawa.jp/en/getting-to-kanazawa"], ["Hokuriku Shinkansen", hokuriku]],
      rides: [
        { from: "kanazawa", to: "toyama", kind: "rail", service: "Hokuriku Shinkansen", duration: "20\u201325 min", via: [[36.709, 137.011]] },
        { from: "toyama", to: "toyamaExcel", kind: "walk", service: "Walk to suggested hotel", duration: "3 min" }
      ]
    },
    alpine: {
      bounds: [[36.53, 137.18], [36.75, 137.81]], ids: ["dentetsuToyama", "tateyama", "murodo", "dam", "ogizawa"], day: snowWallDay, mapTab: "Snow Wall & crossing",
      title: "May 18 \u00b7 Snow Wall and Alpine crossing",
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
      bounds: [[36.48, 137.71], [36.71, 138.23]], ids: ["ogizawa", "nagano"], day: snowWallDay, mapTab: "Bus to Nagano",
      title: "May 18 \u00b7 Ogizawa to Nagano",
      description: "Take the express bus from the east end of the Alpine Route to Nagano Station and stay nearby. Save the Tokyo train for tomorrow.",
      labels: { ogizawa: "Ogizawa", nagano: "Nagano Station" },
      directions: { ogizawa: "bottom", nagano: "top" },
      total: "About 1 h 50 min on the bus",
      breakdown: "Add queue time and the walk from Nagano Station to your hotel.",
      caveat: "Check the last Ogizawa bus and its boarding rules before booking the crossing.",
      sources: [["Alpico bus timetable", ogizawaBus]],
      rides: [{ from: "ogizawa", to: "nagano", kind: "rail", service: "Alpico express bus", duration: "~1 h 50 min", via: [[36.501, 137.861]] }]
    },
    naganoTokyo: {
      bounds: [[35.59, 138.05], [36.78, 139.91]], ids: ["nagano", "zenkoji", "tokyo", "shinjukuRail"], day: "may19", mapTab: "Nagano to Tokyo",
      title: "May 19 \u00b7 Nagano to Tokyo",
      description: "Visit Zenko-ji if you're interested, then take the Shinkansen to Tokyo and a local train to Shinjuku.",
      labels: { nagano: "Nagano Station", zenkoji: "Zenko-ji (optional)", tokyo: "Tokyo Station", shinjukuRail: "JR Shinjuku" },
      directions: { nagano: "bottom", zenkoji: "top", tokyo: "right", shinjukuRail: "left" },
      total: "About 1 h 35 min to 1 h 55 min aboard",
      breakdown: "Add transfer and hotel time. The temple is an optional morning stop.",
      caveat: "Check May 2027 departures before booking.",
      sources: [["JR East Shinkansen", hokuriku], ["Zenko-ji temple", zenkoji]],
      rides: [
        { from: "nagano", to: "tokyo", kind: "rail", service: "Hokuriku Shinkansen", duration: "80\u2013100 min",
          via: [[36.342, 138.635], [36.322, 139.013], [35.906, 139.624]] },
        chuoRide
      ]
    }
  };
  const views = {
    all: { bounds: [[21.7, 113.3], [37.2, 140.4]], ids: ["hk", "osaka", "hongu", "kanazawa", "toyama", "nagano", "shinjukuRail"] },
    japan: { bounds: [[33.45, 134.95], [37.15, 140.15]], ids: ["osaka", "hongu", "nagoya", "tsuruga", "kanazawa", "toyama", "murodo", "nagano", "tokyo"] },
    hongkong: {
      bounds: [[22.24, 113.89], [22.42, 114.24]], ids: ["hk", "hkg", "central", "peak", "basketball", "whampoa"],
      title: "Hong Kong overview",
      description: "Pick a day to zoom in on its food options or see the return stopover. The gold pin marks Lan Fong Yuen."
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
    hanedaFlight: {
      bounds: [[21.7, 113.3], [36.1, 140.4]], ids: ["haneda", "hkgReturn", "hkStopover"], day: "may23",
      title: "May 23 \u00b7 Haneda to Hong Kong",
      description: "Fly to Hong Kong and check in for your two- or three-night stay. There is no Boston flight today."
    },
    hkStopover: {
      bounds: [[22.285, 114.143], [22.310, 114.180]], ids: ["hkStopover", "westKowloon", "starFerry"], day: "may24",
      title: "May 24 \u00b7 Hong Kong stopover",
      description: "A free day in Hong Kong. The West Kowloon waterfront and Star Ferry both work from Tsim Sha Tsui."
    },
    hkDeparture: {
      bounds: [[22.255, 113.875], [22.335, 114.205]], ids: ["hkStopover", "hkgReturn"],
      title: "May 25 or 26 \u00b7 Hong Kong airport departure",
      description: "Take your chosen May 25 or 26 Cathay flight nonstop to Boston. Check the airport transfer and terminal before leaving."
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
      description: "Forward the suitcases at Kansai Airport, then take the train to Tennoji.",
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
    tokyo: { bounds: [[35.673, 139.758], [35.729, 139.815]], ids: ["asakusa", "kappabashi", "akihabara", "ryogoku"], day: tokyoDay,
      title: "Tokyo \u00b7 Asakusa and an open afternoon", description: "Explore Asakusa, then pick Kappabashi, Akihabara or optional sumo in Ryogoku. Dinner is back in Asakusa." },
    fuji: {
      bounds: [[35.42, 138.55], [35.73, 139.75]], ids: ["shinjuku", "kawaguchiko", "oishi", "motosuko"], day: fujiDay,
      title: "Mt. Fuji flower fields or Kawaguchiko",
      description: "Highway bus from Shinjuku to Kawaguchiko, then local bus to the flower festival near Lake Motosuko. Return the same way."
    },
    westTokyo: {
      bounds: [[35.654, 139.693], [35.681, 139.715]], ids: ["meiji", "omotesando", "catStreet", "shibuya"], day: westTokyoDay,
      title: "West Tokyo \u00b7 Meiji Shrine to Shibuya",
      description: "Take the JR train from Shinjuku to Harajuku. Walk from Meiji Shrine via Omotesando and Cat Street to Shibuya Crossing.",
      labels: { meiji: "Meiji Shrine", omotesando: "Omotesando", catStreet: "Cat Street", shibuya: "Shibuya Crossing" },
      directions: { meiji: "top", omotesando: "top", catStreet: "left", shibuya: "bottom" }
    }
  };
  const path = (...ids) => ids.map(id => points[id].xy);
  const travelLegs = Object.entries(travelViews).flatMap(([region, view]) => view.rides.map((ride, index) => ({
    ...ride, index, day: view.day, regions: [region], coords: [points[ride.from].xy, ...(ride.via || []), points[ride.to].xy]
  })));
  const legs = [
    { day: fujiDay, kind: "rail", detailOnly: true, regions: ["fuji"], coords: path("shinjuku", "kawaguchiko"), title: "Fujikyu highway bus: about 1 h 45 min each way, traffic permitting." },
    { day: fujiDay, kind: "conditional", detailOnly: true, regions: ["fuji"], coords: path("kawaguchiko", "oishi"), title: "Red Line bus to Oishi Park on the north shore." },
    { day: fujiDay, kind: "conditional", detailOnly: true, regions: ["fuji"], coords: path("kawaguchiko", "motosuko"), title: "Optional shuttle to the Fuji Shibazakura Festival. Check dates, blooms and the last return bus." },
    { day: westTokyoDay, kind: "walk", detailOnly: true, regions: ["westTokyo"], coords: path("meiji", "omotesando", "catStreet", "shibuya"), title: "Walk from Meiji Shrine to Shibuya Crossing via Omotesando and Cat Street." },
    { day: "may12", kind: "flight", regions: ["hongkong"], coords: path("hkg", "kix"), title: "May 12: booked Hong Kong to Osaka flight. Not an actual flight track." },
    { day: "may23", kind: "flight", regions: ["hanedaFlight"], coords: path("haneda", "hkgReturn"), title: "Planned CX543: 10:05 JST to 13:50 HKT. Not an actual flight track." },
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
    hongkong1: { tab: "Sha Tin", ids: ["hk", "taiHing", "paradise", "river"] },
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
      note: "Take a taxi from Sha Tin to HKG. Check your booking for the flight time and terminal." },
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
    toyamaTransfer: { tab: "Train & Toyama stops", ids: ["kanazawa", "toyama", "toyamaExcel", "kansui"] },
    alpine: { tab: "Snow Wall & crossing" },
    alpineOnward: { tab: "Bus to Nagano" },
    naganoTokyo: { ids: ["nagano", "zenkoji", "tokyo", "shinjukuRail"] },
    kanazawaSights: { tab: "Kanazawa walk", extra: [connect("walk", "higashiChaya", "kanazawa")] },
    tokyo: { extra: [connect("walk", "asakusa", "kappabashi"), connect("conditional", "asakusa", "ryogoku")],
      labels: { asakusa: "Asakusa / Senso-ji", kappabashi: "Kappabashi", ryogoku: "Sumo (optional)", akihabara: "Akihabara" } },
    fuji: { tab: "Fuji" },
    westTokyo: { tab: "West Tokyo" },
    hanedaFlight: { extra: [connect("rail", "hkgReturn", "hkStopover")] },
    hkStopover: { extra: [connect("walk", "westKowloon", "hkStopover", "starFerry")] },
    hkDeparture: { extra: [connect("rail", "hkStopover", "hkgReturn")] }
  };
  const dailyScenesByArea = {
    hongkong1: ["hongkong1", "hkArrival"],
    hongkong2: ["hongkong2", "hkCentralTransfer"],
    hongkong3: ["hongkong3", "hkBasketball"],
    osaka: ["osaka", "osakaFlight", "osakaAirport"],
    kumano1: ["kumano1", "kumanoArrival"],
    alpine: ["alpine", "alpineOnward"],
    kanazawaSights: ["kanazawaSights", "toyamaTransfer"]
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
      routes: [...legs.filter(leg => leg.day === (view.day || day.id) && leg.regions.some(region => regions.includes(region))), ...(scene.extra || [])]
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
  const dayItems = day => day.riesFlight
    ? [{ time: day.riesFlight.time, text: `Ries (confirmed): ${day.riesFlight.title}. ${day.riesFlight.detail}` }, ...day.items]
    : day.items;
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
    const items = dayItems(day);
    const rows = day.backup ? [...items, day.backup] : items;
    const [weekday, date] = day.date.split(", ");
    return `<table class="day-table" aria-label="${esc(day.date)}: ${esc(day.title)}">
      <thead><tr><th scope="col" class="table-date">Date</th><th scope="col">Time</th><th scope="col">Meals &amp; Activities</th></tr></thead>
      <tbody>${rows.map((item, i) => `<tr>
        ${i === 0 ? `<td rowspan="${rows.length}" class="table-date">${esc(date)} (${esc(weekday)})<br>${esc(day.title)}<br><br>Sleep: ${esc(day.sleep)}</td>` : ""}
        <td class="table-time">${esc(item.time)}</td>
        ${interactive && item.detail ? `<td class="activity-cell">${activityToggle(item)}</td>` : `<td>${plainActivity(item)}</td>`}
      </tr>`).join("")}</tbody>
    </table>`;
  }
  const plainDay = day => `${day.date.toUpperCase()}, 2027 - ${day.title}\nOvernight: ${day.sleep}\n${dayItems(day).map(item => `- ${item.time} ${item.text}${mealChoices(item, spot => `${spot.dish} at ${spot.name} (${foodMapsUrl(spot)})`)}${item.link ? ` ${item.link.label}: ${item.link.url}` : ""}`).join("\n")}${day.backup ? `\n${day.backup.time}: ${day.backup.text}` : ""}\nWhat to book:\n${day.bookings.map(item => `- ${item.status}: ${item.text}${item.url ? ` ${item.label}: ${new URL(item.url, location.href).href}` : ""}`).join("\n")}`;
  const tripSections = [
    { title: "Hong Kong: first stay", days: days.filter(day => day.id < "may12") },
    { title: "Japan", days: days.filter(day => day.country === "Japan") },
    { title: "Hong Kong: return stopover", days: days.filter(day => day.id >= "may23") }
  ];
  const mapUrl = new URL(`${location.pathname}#map-panel`, location.href);
  const wholeText = () => `HONG KONG + JAPAN | MAY 8-25 OR 26, 2027\nMay 8 group flight: planned CX831 from JFK to Hong Kong, arriving May 9.\nAll times are local. Recheck provisional flights and transfers before booking.\nSlashes are choices, not several meals.\n\n${tripSections.map(section => `${section.title.toUpperCase()}\n\n${section.days.map(plainDay).join("\n\n")}`).join("\n\n")}\n\nMap: ${mapUrl.href}\n`;
  const params = new URLSearchParams(location.search);
  const linkedView = params.get("map");
  const linkedSection = document.getElementById(location.hash.slice(1));
  const linkedExtra = linkedSection?.closest("[data-day-extra]");
  const linkedDay = dayById(linkedExtra?.dataset.dayExtra || params.get("day"));
  let currentView = Object.hasOwn(views, linkedView) ? linkedView : linkedDay?.area || "all";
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
  const dayExtras = document.querySelectorAll("[data-day-extra]");
  const dailyMarkers = new Map();
  let dailyMap;
  let dailyLayers;
  let activeDailyScene;
  const rideGuide = document.querySelector("[data-ride-guide]");
  const travelMaps = document.querySelector("[data-travel-views]");
  const hongKongMaps = document.querySelector("[data-hongkong-views]");
  const hongKongViewNames = new Set(["hongkong", ...[...hongKongMaps.querySelectorAll("[data-view]")].map(button => button.dataset.view)]);

  travelMaps.innerHTML = Object.entries(travelViews).map(([name, view]) => `<button type="button" data-view="${name}" aria-pressed="false"><span>${esc(dayById(view.day).date.split(", ")[1])}</span> ${esc(view.mapTab)}</button>`).join("");

  document.querySelector("[data-ries-flights]").innerHTML = days.filter(day => day.riesFlight).map(({ id, date, riesFlight }) =>
    `<li><a href="?day=${esc(id)}#day-plan">${esc(date.split(", ")[1])}: ${esc(riesFlight.title)} at ${esc(riesFlight.time)}</a></li>`).join("");
  picker.innerHTML = days.map(day => `<button type="button" data-day="${day.id}" aria-pressed="false">${esc(day.date.split(", ")[0])} ${esc(day.short)}<span>${esc(day.tab)}</span>${day.tabDetail ? `<small>${esc(day.tabDetail)}</small>` : ""}</button>`).join("");
  const overnightStops = [
    ["hk", "May 9-11"], ["osaka", "May 12"], ["yunomineso", "May 13"], ["koguchi", "May 14"], ["katsuura", "May 15"],
    ["kanazawa", "May 16"], ["toyama", "May 17"], ["nagano", "May 18"], ["shinjukuRail", "May 19-22"], ["hkStopover", "May 23-24 or 25"]
  ];
  const overnightNames = { hk: "Sha Tin", osaka: "Osaka", yunomineso: "Yunomine", koguchi: "Koguchi", katsuura: "Kii-Katsuura", toyama: "Toyama", kanazawa: "Kanazawa", nagano: "Nagano", shinjukuRail: "Tokyo (Shinjuku)", hkStopover: "Hong Kong stopover" };
  document.querySelector("[data-trip-spine]").innerHTML = overnightStops.map(([id, date]) => `<li><button type="button" data-point="${id}">${esc(overnightNames[id])}<small>${esc(date)}</small></button></li>`).join("");
  document.querySelector("[data-stop-directory]").innerHTML = Object.entries(points).filter(([, point]) => Object.hasOwn(views, point.region))
    .map(([id, point]) => `<button type="button" data-point="${id}">${esc(point.name)}</button>`).join("");
  document.querySelector("[data-all-days]").innerHTML = tripSections.map(section => `<h2>${esc(section.title)}</h2>${section.days.map(day => `<article class="full-day"><p class="day-date">${esc(day.date)}, 2027 &middot; Sleep: ${esc(day.sleep)}</p><h3>${esc(day.title)}</h3>${dayTable(day)}${bookingList(day)}</article>`).join("")}`).join("");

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
    dayExtras.forEach(section => { section.hidden = section.dataset.dayExtra !== id; });
    dayHeading.innerHTML = `<h3 id="day-title" tabindex="-1">${esc(day.title)}</h3>
      <p class="caption day-overnight">${esc(day.date)}, 2027 &middot; <strong>Sleep:</strong> ${esc(day.sleep)}</p>
      ${day.riesFlight ? `<p class="day-flight-note"><strong>Ries (confirmed):</strong> ${esc(day.riesFlight.title)} at ${esc(day.riesFlight.time)}.</p>` : ""}`;
    panel.innerHTML = `<div class="day-copy-actions">
        <button type="button" class="primary-action" data-copy-table="rows">Copy time + activities</button>
        <button type="button" class="quiet-action" data-copy-table="full">Copy table + bookings</button>
        ${id === snowWallDay ? '<a class="quiet-action" href="#alps-photos">See Alpine sights &amp; photos</a>' : ""}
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
    currentView = name;
    document.querySelectorAll("[data-view]").forEach(button => {
      const active = button.dataset.view === name
        || (button.dataset.view === "hongkong" && hongKongViewNames.has(name))
        || (button.hasAttribute("data-travel-group") && !!view.rides);
      button.setAttribute("aria-pressed", String(active));
    });
    hongKongMaps.hidden = !hongKongViewNames.has(name);
    document.querySelector("[data-kumano-views]").hidden = !name.startsWith("kumano");
    travelMaps.hidden = !view.rides;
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
      ${view === travelViews.alpine ? `<p class="ride-photos"><a href="?day=${snowWallDay}#alps-photos">See what each stop looks like</a></p>` : ""}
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
      status.textContent = `Copied all ${days.length} days and booking checklists.`;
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
        url.searchParams.delete("route");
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
      const controls = travelMaps.hidden ? document : travelMaps;
      controls.querySelector(`[data-view="${currentView}"]`)?.focus({ preventScroll: true });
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
  initDailyMap();
  selectDay(selectedDay, { zoom: false });
  if (linkedExtra) linkedSection.scrollIntoView({ block: "start", behavior: "instant" });
})();

// Source of truth for the trip: stops in driving order. Personal and booking data removed.
window.TRIP = {
  "title": "Southwest Road Trip · Dec 18–23, 2026 · 5 people, 1 car",
  "roadFactor": 1.3,
  "expenses": [],
  "stops": [
    {
      "id": "berkeley",
      "name": "San Jose: car pickup (Turo)",
      "plans": [
        "A"
      ],
      "day": "Fri 18 Dec",
      "time": "11:30 AM",
      "lat": 37.3382,
      "lng": -121.8863,
      "kind": "pickup",
      "see": [],
      "note": "Check tires and spare, then drive to Costco."
    },
    {
      "id": "costco-start",
      "name": "Santa Clara Costco: fill the tank",
      "plans": [
        "A"
      ],
      "day": "Fri 18 Dec",
      "time": "~3:00 PM",
      "lat": 37.356,
      "lng": -121.934,
      "kind": "costco",
      "nav": "Costco Gasoline, 1601 Coleman Ave, Santa Clara, CA",
      "see": [
        "1601 Coleman Ave, Santa Clara"
      ],
      "note": "A Costco membership card is needed at the pump (Visa credit or PIN debit). Check before Friday who has one."
    },
    {
      "id": "bakersfield",
      "name": "Bakersfield Costco: fill + dinner",
      "plans": [
        "A"
      ],
      "day": "Fri 18 Dec",
      "time": "~8:00 PM",
      "lat": 35.3846,
      "lng": -119.048,
      "kind": "costco",
      "nav": "Costco, 3800 Rosedale Hwy, Bakersfield, CA",
      "see": [
        "3800 Rosedale Hwy, Bakersfield"
      ],
      "note": "Fill to full: Kingman is about 5 hours away. The pumps may close at 9:30 PM, so do not arrive later. First driver change."
    },
    {
      "id": "kingman",
      "name": "Kingman AZ: fill the tank (no Costco)",
      "plans": [
        "A"
      ],
      "day": "Sat 19 Dec",
      "time": "~6:15 AM",
      "lat": 35.1894,
      "lng": -114.053,
      "kind": "gas",
      "nav": "gas station, Kingman, AZ",
      "see": [],
      "note": "No Costco here. Fill again in Williams (Sat) and Cameron (Sun): Kingman to Kayenta is about 370 miles, too close to one tank. If you are below a quarter tank before Kingman, stop in Barstow or Needles."
    },
    {
      "id": "mather",
      "name": "Grand Canyon South Rim: Mather Point",
      "plans": [
        "A"
      ],
      "day": "Sat 19 Dec",
      "time": "~9:30 AM",
      "lat": 36.0614,
      "lng": -112.1258,
      "kind": "sight",
      "nav": "Mather Point, Grand Canyon",
      "see": [
        "Park entry: one $250 Nonresident Annual Pass covers the car at Grand Canyon, Bryce and Zion",
        "Rim Trail Mather to Yavapai to Village, ~2.5 flat miles; breakfast at Market Plaza or Yavapai Lodge",
        "South Kaibab Trail to Ooh Aah Point, ~1.8 mi round trip (microspikes, likely icy)",
        "Hermit Road open to private cars under 22 ft in winter",
        "5:15 PM sunset at Hopi Point"
      ],
      "note": "Parking is hard at Mather Point: arrive early. Sunrise (7:35) is missed: arrival is about 9:30. Rest a few hours after the night drive."
    },
    {
      "id": "tusayan",
      "name": "Tusayan: Grand Canyon Hotel & Suites",
      "plans": [
        "A"
      ],
      "day": "Sat 19 Dec",
      "time": "Night",
      "lat": 35.9749,
      "lng": -112.148,
      "kind": "sleep",
      "nav": "Grand Canyon Hotel & Suites, Tusayan, AZ",
      "see": [],
      "note": ""
    },
    {
      "id": "desertview",
      "name": "Desert View Drive",
      "plans": [
        "A"
      ],
      "day": "Sun 20 Dec",
      "time": "8:00 AM",
      "lat": 36.0213,
      "lng": -111.8235,
      "kind": "sight",
      "nav": "Desert View Watchtower, Grand Canyon",
      "see": [
        "Grandview Point, Lipan Point, Desert View Watchtower",
        "Exit through the East Entrance"
      ],
      "note": "Gas is scarce on the Navajo Nation. Buy a few gallons in Cameron or Tuba City if the tank is below half."
    },
    {
      "id": "kayenta-gas",
      "name": "Kayenta: gas + lunch (no Costco)",
      "plans": [
        "A"
      ],
      "day": "Sun 20 Dec",
      "time": "~11:30 AM",
      "lat": 36.715,
      "lng": -110.255,
      "kind": "gas",
      "nav": "gas station, Kayenta, AZ",
      "see": [],
      "note": "Fill the tank."
    },
    {
      "id": "monument",
      "name": "Monument Valley: Valley Drive + Forrest Gump Point",
      "plans": [
        "A"
      ],
      "day": "Sun 20 Dec",
      "time": "12:30 PM",
      "lat": 36.9983,
      "lng": -110.099,
      "kind": "sight",
      "nav": "Monument Valley Navajo Tribal Park Visitor Center",
      "see": [
        "Valley Drive: 17-mile dirt loop, 2-3 h, last entry 2:30 PM in winter",
        "Fee: $10 pp + $15 per car (Navajo Tribal Park, park passes not accepted)",
        "3:45 PM Forrest Gump Point (25 min north on US-163)",
        "5:10 PM sunset over the Mittens from the visitor center terrace"
      ],
      "note": "Rental contracts often exclude unpaved-road damage. Drive only if dry. If muddy or icy: skip, or take a Navajo-guided tour."
    },
    {
      "id": "kayenta",
      "name": "Kayenta: Hampton Inn",
      "plans": [
        "A"
      ],
      "day": "Sun 20 Dec",
      "time": "Night",
      "lat": 36.7291,
      "lng": -110.2591,
      "kind": "sleep",
      "nav": "Hampton Inn Kayenta, AZ",
      "see": [],
      "note": ""
    },
    {
      "id": "horseshoe",
      "name": "Horseshoe Bend",
      "plans": [
        "A"
      ],
      "day": "Mon 21 Dec",
      "time": "~11:15 AM",
      "lat": 36.8791,
      "lng": -111.5103,
      "kind": "sight",
      "nav": "Horseshoe Bend parking, Page, AZ",
      "see": [
        "About a 1-hour walk each way from the lot. Very windy: stay back from the edge",
        "Parking $10 per car (City of Page lot, not a federal site)"
      ],
      "note": ""
    },
    {
      "id": "page-gas",
      "name": "Page: gas + lunch (no Costco)",
      "plans": [
        "A"
      ],
      "day": "Mon 21 Dec",
      "time": "~12:15 PM",
      "lat": 36.9147,
      "lng": -111.4558,
      "kind": "gas",
      "nav": "gas station, Page, AZ",
      "see": [],
      "note": "Fill to full: it has to last through Bryce and Zion to St. George (about 300 miles): top up in Kanab."
    },
    {
      "id": "bryce-hotel",
      "name": "Bryce Canyon City: Best Western Plus",
      "plans": [
        "A"
      ],
      "day": "Mon 21 Dec",
      "time": "~3:30 PM (sunset 5:00 PM at Sunset Point)",
      "lat": 37.6375,
      "lng": -112.1668,
      "kind": "sleep",
      "nav": "Best Western Plus Bryce Canyon, UT",
      "see": [
        "Sunset at Sunset Point (if you make it in time)",
        "Bryce can drop to 14°F (-10°C): warm layers"
      ],
      "note": ""
    },
    {
      "id": "bryce-rim",
      "name": "Bryce: Sunrise Point + Queen's Garden",
      "plans": [
        "A"
      ],
      "day": "Tue 22 Dec",
      "time": "7:45 AM",
      "lat": 37.63,
      "lng": -112.168,
      "kind": "sight",
      "nav": "Sunrise Point, Bryce Canyon",
      "see": [
        "7:45 AM sunrise at Sunrise Point (can be 14°F)",
        "8:00 AM Queen's Garden + Navajo Loop, ~3 mi, 2 h, microspikes"
      ],
      "note": "Leave for Zion by 10:30 AM (~1h20 to the East Entrance)."
    },
    {
      "id": "zion",
      "name": "Zion: Canyon Overlook + Scenic Drive",
      "plans": [
        "A"
      ],
      "day": "Tue 22 Dec",
      "time": "12:00 PM",
      "lat": 37.2,
      "lng": -112.98,
      "kind": "sight",
      "nav": "Canyon Overlook Trailhead, Zion",
      "see": [
        "Canyon Overlook Trail, 1 mi round trip before the tunnel",
        "1:00 PM Zion Canyon Scenic Drive (open to cars until Dec 25): Riverside Walk, Court of the Patriarchs"
      ],
      "note": "Shuttles don't run until Dec 25. Parking fills up. Leave by 3:00 PM at the latest."
    },
    {
      "id": "stgeorge",
      "name": "St. George Costco: fill the tank",
      "plans": [
        "A"
      ],
      "day": "Tue 22 Dec",
      "time": "~4:15 PM",
      "lat": 37.118,
      "lng": -113.523,
      "kind": "costco",
      "nav": "Costco, 835 N 3050 E, St. George, UT",
      "see": [
        "835 N 3050 E, St. George"
      ],
      "note": "Utah time. Nevada and California are one hour behind."
    },
    {
      "id": "vegas",
      "name": "Las Vegas Costco: fill + dinner",
      "plans": [
        "A"
      ],
      "day": "Tue 22 Dec",
      "time": "~5:30 PM",
      "lat": 36.1695,
      "lng": -115.1565,
      "kind": "costco",
      "nav": "Costco Business Center, 222 S Martin L King Blvd, Las Vegas, NV",
      "see": [
        "Costco Business Center, 222 S Martin L King Blvd"
      ],
      "note": "Fill to full. Then Barstow, CA-58 and I-5 overnight."
    },
    {
      "id": "topup",
      "name": "Buttonwillow: small top-up (no Costco)",
      "plans": [
        "A"
      ],
      "day": "Wed 23 Dec",
      "time": "~12:00 AM",
      "lat": 35.4,
      "lng": -119.45,
      "kind": "gas",
      "nav": "gas station, Buttonwillow, CA",
      "see": [],
      "note": "Costco is closed at night. Buy about 9 gallons, enough to reach Santa Clara."
    },
    {
      "id": "costco-return",
      "name": "Santa Clara Costco: refuel for return",
      "plans": [
        "A"
      ],
      "day": "Wed 23 Dec",
      "time": "when it opens",
      "lat": 37.356,
      "lng": -121.934,
      "kind": "costco",
      "nav": "Costco Gasoline, 1601 Coleman Ave, Santa Clara, CA",
      "see": [
        "1601 Coleman Ave, Santa Clara"
      ],
      "note": "Refuel to the pickup level. Check the opening time the night before (about 5 to 6 AM)."
    },
    {
      "id": "berkeley-return",
      "name": "San Jose: return car (Turo)",
      "plans": [
        "A"
      ],
      "day": "Wed 23 Dec",
      "time": "by 11:30 AM",
      "lat": 37.3382,
      "lng": -121.8863,
      "kind": "home",
      "see": [],
      "note": "Photograph fuel, mileage and condition in the Turo app."
    }
  ]
};

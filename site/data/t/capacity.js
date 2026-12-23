// Term cards, primary topic Capacity planning and colocation terms. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "installed-capacity",
    "term": "Installed capacity",
    "full": "",
    "topic": "capacity",
    "match": [
      "installed capacity"
    ],
    "short": "All the capacity physically in place, including redundant units.",
    "more": "It overstates what can be sold. In 2N, installed is twice the usable figure.",
    "ex": "Two 1,000 kW UPS systems: 2,000 kW installed.",
    "vs": "Usable capacity keeps the redundancy whole.",
    "test": "Never quote installed capacity as available to sell.",
    "see": [
      "usable-capacity",
      "two-n"
    ],
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:installed-capacity"
    ]
  },
  {
    "id": "usable-capacity",
    "term": "Usable capacity",
    "full": "design capacity with redundancy intact",
    "topic": "capacity",
    "match": [
      "usable capacity",
      "design capacity"
    ],
    "short": "What the system can carry while keeping its redundancy whole.",
    "more": "For 2N it is one side; for N+1 it is N units. A safety margin may be taken off it too.",
    "ex": "Two 1,000 kW sides in 2N: 1,000 kW usable.",
    "vs": "Installed capacity includes the spare units.",
    "test": "Sellable power = usable − margin − contracted.",
    "see": [
      "installed-capacity",
      "contracted-capacity",
      "safety-margin"
    ],
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:usable-capacity"
    ]
  },
  {
    "id": "contracted-capacity",
    "term": "Contracted capacity",
    "full": "committed or reserved power",
    "topic": "capacity",
    "match": [
      "contracted capacity",
      "contracted power",
      "committed power",
      "committed capacity"
    ],
    "short": "Power that customers have reserved by contract and can draw at any time.",
    "more": "Capacity is sold against contracts, not against what the meters show.",
    "ex": "Customers have contracted 850 kW in a 1,000 kW hall.",
    "vs": "Drawn power is what they use now; it is usually lower.",
    "test": "The gap between contracted and drawn is a ramp risk, not free capacity.",
    "see": [
      "drawn-power",
      "usable-capacity",
      "idle-capacity"
    ],
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:contracted-capacity"
    ]
  },
  {
    "id": "drawn-power",
    "term": "Drawn power",
    "full": "actual or metered load",
    "topic": "capacity",
    "match": [
      "drawn power",
      "metered load",
      "drawn load",
      "actual load"
    ],
    "short": "The power customers actually use, as measured by meters.",
    "more": "Usually below contracted power. It drives the energy bill and the heat load.",
    "ex": "Meters show 600 kW peak against 850 kW contracted.",
    "vs": "Contracted power is the reservation; drawn power is the use.",
    "test": "Report both and the ratio between them.",
    "see": [
      "contracted-capacity",
      "utilization"
    ],
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:drawn-power"
    ]
  },
  {
    "id": "stranded-capacity",
    "term": "Stranded capacity",
    "full": "",
    "topic": "capacity",
    "match": [
      "stranded capacity",
      "stranded power",
      "stranded",
      "lost capacity"
    ],
    "short": "Capacity that IT loads cannot use because of the design or configuration of the system.",
    "more": "Schneider Electric names five capacities that can run short and strand the rest: floor and rack space, power, power distribution, cooling, and cooling distribution.",
    "ex": "Free power in a hall whose cooling is full is stranded until cooling is added.",
    "vs": "Spare capacity can be used now; stranded capacity cannot.",
    "test": "Find the limit that binds first; the others are stranded behind it.",
    "see": [
      "spare-capacity",
      "idle-capacity",
      "safety-margin",
      "power-density",
      "rack-unit"
    ],
    "topics": [
      "capacity",
      "datacenter"
    ],
    "roles": [
      "dc-capacity",
      "pm"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:stranded-capacity",
      "pm-prep:stranded-capacity"
    ],
    "also": [
      {
        "from": "pm-prep:stranded-capacity",
        "term": "Stranded capacity",
        "short": "Installed space, power or cooling that cannot be used because another resource runs out first.",
        "more": "Usable capacity is set by the most restrictive of space, power and cooling. Uneven growth fragments these resources over time.",
        "ex": "100 cabinet positions, 600 kW power, 500 kW cooling at 8 kW per cabinet: cooling limits you to 62 cabinets, stranding 38 positions and 104 kW.",
        "test": "Do the min() of space, power and cooling, and name what is stranded."
      }
    ]
  },
  {
    "id": "spare-capacity",
    "term": "Spare capacity",
    "full": "",
    "topic": "capacity",
    "match": [
      "spare capacity"
    ],
    "short": "Excess capacity that can be used right now for new IT equipment.",
    "more": "One of four forms of excess capacity in Schneider Electric's capacity white paper, with idle, safety margin, and stranded.",
    "ex": "150 kW of power with cooling and space to match.",
    "vs": "Idle capacity is held for existing equipment's maximum draw.",
    "test": "Spare capacity is what can be sold.",
    "see": [
      "stranded-capacity",
      "idle-capacity"
    ],
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:spare-capacity"
    ]
  },
  {
    "id": "idle-capacity",
    "term": "Idle capacity",
    "full": "",
    "topic": "capacity",
    "match": [
      "idle capacity"
    ],
    "short": "Excess capacity held to meet the maximum power or cooling demand that installed equipment could reach as configured.",
    "more": "It cannot be given to new deployments without risk.",
    "ex": "Servers with a 400 kW nameplate drawing 260 kW: the gap is partly idle capacity.",
    "vs": "Spare capacity is free for new equipment.",
    "test": "Explains why metered draw alone overstates free capacity.",
    "see": [
      "spare-capacity",
      "drawn-power"
    ],
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:idle-capacity"
    ]
  },
  {
    "id": "safety-margin",
    "term": "Safety margin",
    "full": "",
    "topic": "capacity",
    "match": [
      "safety margin",
      "capacity margin"
    ],
    "short": "Capacity kept unused on purpose to cover measurement error and unexpected growth.",
    "more": "Schneider Electric calls 10% to 20% typical, and 30% or more where change control is weak.",
    "ex": "A plan keeps 15% of usable power as margin.",
    "vs": "Not stranded capacity, which is blocked by another limit.",
    "test": "Take it off usable capacity before computing what can be sold.",
    "see": [
      "usable-capacity",
      "stranded-capacity"
    ],
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:safety-margin"
    ]
  },
  {
    "id": "power-density",
    "term": "Power density",
    "full": "kW per rack",
    "topic": "capacity",
    "match": [
      "power density",
      "kW per rack",
      "rack density",
      "high density",
      "kW/rack"
    ],
    "short": "Power per rack or per unit of floor area, usually stated in kW per rack.",
    "more": "Uptime Institute's 2026 survey treats 30 kW per rack as the lower bound of high density. Some sites now run racks above 100 kW, and these often need liquid cooling.",
    "ex": "A hall designed for 10 kW per rack cannot take 40 kW racks without new power and cooling distribution.",
    "vs": "Average density hides hot spots; plan by rack.",
    "test": "Density changes the limit that binds first: dense racks run out of cooling and power before space.",
    "see": [
      "liquid-cooling",
      "stranded-capacity",
      "rack-unit"
    ],
    "topics": [
      "capacity",
      "datacenter"
    ],
    "roles": [
      "dc-capacity",
      "pm"
    ],
    "from": [
      "datacenter-ops-prep:power-density",
      "pm-prep:power-density"
    ],
    "also": [
      {
        "from": "pm-prep:power-density",
        "term": "Power density",
        "short": "Power drawn per cabinet, in kW per rack, a key design and capacity number.",
        "more": "Uptime Institute's 2026 survey found that the average of each site's most common rack density passed 11 kW for the first time, or 7.8 kW without a few new sites whose typical rack is above 30 kW. 24% of operators now have some racks at 30 kW or more, up from 19% in 2025.",
        "ex": "A row of GPU servers at 40 kW per rack needs very different cooling than a row at 6 kW.",
        "test": "Explain how rising density can strand space while power and cooling run out."
      }
    ]
  },
  {
    "id": "dcim",
    "term": "DCIM",
    "full": "data center infrastructure management",
    "topic": "capacity",
    "match": [
      "DCIM",
      "data center infrastructure management"
    ],
    "short": "Software that keeps the inventory of space, power, cooling, and connections, and collects readings from meters and sensors.",
    "more": "Capacity analysts use it as the source of truth for what is installed and where. CoreSite's posting names inventory management software without naming a product.",
    "ex": "A DCIM report lists every cabinet with its contracted kW, measured peak, and free circuits.",
    "vs": "A BMS (building management system) controls the mechanical plant; DCIM manages the IT space inventory.",
    "test": "Talk about data quality: an inventory is only useful if installs and removals are recorded.",
    "see": [
      "utilization",
      "capacity-forecast"
    ],
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:dcim"
    ]
  },
  {
    "id": "capacity-forecast",
    "term": "Capacity forecast",
    "full": "",
    "topic": "capacity",
    "match": [
      "capacity forecast",
      "run-out date",
      "exhaustion date"
    ],
    "short": "A projection of when each limit (power, cooling, space) will be used up, given current commitments and expected growth.",
    "more": "Work back from the run-out date by the lead time of new capacity to get the date a decision is needed.",
    "ex": "240 kW left at 30 kW per month: 8 months; with 6 months to build, decide by month 2.",
    "vs": "A budget is money; a capacity forecast is kW, cabinets, and dates.",
    "test": "Show a range of growth rates, not one line.",
    "see": [
      "stranded-capacity",
      "long-lead",
      "absorption"
    ],
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:capacity-forecast"
    ]
  },
  {
    "id": "absorption",
    "term": "Absorption",
    "full": "net absorption",
    "topic": "capacity",
    "match": [
      "absorption",
      "net absorption"
    ],
    "short": "The amount of capacity leased and occupied in a market over a period, net of what was vacated.",
    "more": "Market reports such as CBRE's use it with vacancy and preleasing to describe demand.",
    "ex": "A market absorbs 500 MW in a half year.",
    "vs": "Not the same as new supply delivered.",
    "test": "Use it when talking about the market, not one hall.",
    "see": [
      "vacancy",
      "preleasing"
    ],
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:absorption"
    ]
  },
  {
    "id": "vacancy",
    "term": "Vacancy rate",
    "full": "",
    "topic": "capacity",
    "match": [
      "vacancy",
      "vacancy rate"
    ],
    "short": "Unleased capacity as a share of total capacity in a market.",
    "more": "CBRE reported Northern Virginia colocation vacancy at 0.24% in H1 2026.",
    "ex": "At near-zero vacancy, new demand must wait for buildings under construction.",
    "vs": "Not the same as stranded capacity inside one hall.",
    "test": "Quote it with its date; it changes every report.",
    "see": [
      "absorption",
      "preleasing"
    ],
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "skip"
    },
    "from": [
      "datacenter-ops-prep:vacancy"
    ]
  },
  {
    "id": "preleasing",
    "term": "Preleasing",
    "full": "",
    "topic": "capacity",
    "match": [
      "preleasing",
      "preleased",
      "prelease"
    ],
    "short": "Leasing capacity before the building or hall is finished.",
    "more": "CBRE reported that all Northern Virginia capacity delivering in 2026 was already committed, pushing preleasing into 2027 and beyond.",
    "ex": "A customer signs for 10 MW in a hall due in 18 months.",
    "vs": "Not a reservation in an existing hall.",
    "test": "Preleasing ties sales to construction and equipment dates.",
    "see": [
      "vacancy",
      "long-lead"
    ],
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:preleasing"
    ]
  },
  {
    "id": "colo-pricing",
    "term": "Colocation pricing",
    "full": "",
    "topic": "capacity",
    "match": [
      "colocation pricing",
      "colocation",
      "colo"
    ],
    "short": "The price of renting data center space, built from space, power, connectivity, and services, as CoreSite describes it.",
    "more": "Space is sold by cabinet, cage, or suite; power by committed kW or metered kWh; connectivity as cross connects; services such as remote hands.",
    "ex": "A cage with 20 cabinets, 100 kW committed, 12 cross connects, and remote hands.",
    "vs": "In colocation the customer owns its servers; in cloud, the provider does.",
    "test": "CoreSite says power is often the largest part of the bill.",
    "see": [
      "flat-rate-power",
      "metered-power",
      "cross-connect",
      "mrc-nrc"
    ],
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:colo-pricing"
    ]
  },
  {
    "id": "flat-rate-power",
    "term": "Flat-rate power",
    "full": "committed kW billing",
    "topic": "capacity",
    "match": [
      "flat-rate power",
      "flat rate",
      "all-in power",
      "committed kW"
    ],
    "short": "Power billed on the committed kW, the same each month, whatever is drawn; overage fees may apply above the commitment.",
    "more": "Predictable for the customer; the provider carries the energy cost risk.",
    "ex": "50 kW committed at a fixed monthly price, drawing 30 kW.",
    "vs": "Metered power bills the kWh used.",
    "test": "Know which model a customer has when you explain a bill.",
    "see": [
      "metered-power",
      "colo-pricing"
    ],
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:flat-rate-power"
    ]
  },
  {
    "id": "metered-power",
    "term": "Metered power",
    "full": "",
    "topic": "capacity",
    "match": [
      "metered power",
      "metered plan",
      "metered"
    ],
    "short": "Power billed on the kWh actually used, so the bill changes month to month.",
    "more": "Wholesale leases often pass energy through at cost, sometimes with a PUE factor.",
    "ex": "A customer pays for 21,900 kWh this month and 24,000 next month.",
    "vs": "Flat-rate bills the committed kW.",
    "test": "Metered billing needs accurate meters per customer.",
    "see": [
      "flat-rate-power",
      "pue"
    ],
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:metered-power"
    ]
  },
  {
    "id": "cross-connect",
    "term": "Cross connect",
    "full": "",
    "topic": "capacity",
    "match": [
      "cross connect",
      "cross connects",
      "cross-connect",
      "interconnection",
      "cross-connects",
      "A-side",
      "Z-side",
      "meet-me room",
      "meet me room",
      "MMR"
    ],
    "short": "A physical or virtual link from a customer's equipment to another party in the facility: a carrier, a cloud on-ramp, or a partner.",
    "more": "Usually billed with a one-time installation fee and a monthly fee. A strong revenue line for interconnection-heavy operators: at Equinix, interconnection was 19% of recurring revenue in 2024.",
    "ex": "A customer orders a fiber cross connect to a cloud provider's cage.",
    "vs": "Cabling inside the customer's own rack is not a cross connect.",
    "test": "Mention it as part of colocation revenue and inventory.",
    "see": [
      "colo-pricing",
      "mrc-nrc",
      "letter-of-authorization",
      "cage",
      "remote-hands"
    ],
    "topics": [
      "capacity",
      "datacenter"
    ],
    "roles": [
      "dc-capacity",
      "pm"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:cross-connect",
      "pm-prep:cross-connect"
    ],
    "also": [
      {
        "from": "pm-prep:cross-connect",
        "term": "Cross connect",
        "short": "Dedicated physical cabling between two parties inside a data center, from the A-side demarcation to the Z-side demarcation.",
        "more": "Carriers often land in a meet-me room (MMR), the space where networks in a building interconnect. An extended cross connect to a third-party building needs a letter of authorization for the far-end panel.",
        "ex": "Fiber from your cage patch panel (A-side) to a carrier's panel (Z-side) in the meet-me room.",
        "test": "Explain A-side and Z-side and when an LOA is required."
      }
    ]
  },
  {
    "id": "mrc-nrc",
    "term": "MRC and NRC",
    "full": "monthly recurring charge, non-recurring charge",
    "topic": "capacity",
    "match": [
      "MRC",
      "NRC",
      "monthly recurring charge",
      "non-recurring charge"
    ],
    "short": "MRC is the monthly charge for an ongoing service; NRC is a one-time charge, such as installation.",
    "more": "A colocation order usually has both: an NRC for setup and an MRC for space, power, and each cross connect.",
    "ex": "2 MW at $150 per kW per month = $300,000 MRC.",
    "vs": "Not the same as revenue recognized; contract terms decide that.",
    "test": "Read an order form as NRC plus MRC × term.",
    "see": [
      "colo-pricing",
      "cross-connect"
    ],
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:mrc-nrc"
    ]
  },
  {
    "id": "wholesale-retail",
    "term": "Wholesale and retail colocation",
    "full": "",
    "topic": "capacity",
    "local": true,
    "match": [
      "wholesale colocation",
      "retail colocation",
      "wholesale",
      "retail",
      "hyperscale"
    ],
    "short": "Wholesale sells large blocks (about 5 to 40 MW) on longer leases; retail sells cabinets and cages (about 1 to 10 MW per site) on short terms at a higher price per kW; hyperscale is 40 to 100+ MW for one tech tenant.",
    "more": "Ranges are from a 2026 CRE Finance Council primer citing KBRA and CBRE. They are market ranges, not rules.",
    "ex": "A cloud company leases 30 MW wholesale for 10 years; a bank rents 8 retail cabinets for 3 years.",
    "vs": "Not a quality difference: the same building may serve both.",
    "test": "Expect lease length, price per kW, and who pays power to differ.",
    "see": [
      "nnn",
      "colo-pricing"
    ],
    "topics": [
      "capacity",
      "datacenter",
      "planning",
      "industry"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:wholesale-retail"
    ]
  },
  {
    "id": "nnn",
    "term": "Triple net lease",
    "full": "NNN",
    "topic": "capacity",
    "match": [
      "NNN",
      "triple net",
      "triple-net"
    ],
    "short": "A lease where the tenant pays base rent plus property taxes, insurance, and maintenance, and its utilities.",
    "more": "Typical for hyperscale tenants in powered shell or built-to-suit space. A full-service or gross lease bundles everything into one rate.",
    "ex": "A hyperscaler pays rent per kW plus its share of taxes, insurance, maintenance, and its power bill.",
    "vs": "Modified gross plus electric: the tenant pays rent plus metered power; the landlord covers taxes, insurance, and common areas.",
    "test": "Know who pays what under each lease type.",
    "see": [
      "wholesale-retail",
      "powered-shell"
    ],
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:nnn"
    ]
  },
  {
    "id": "powered-shell",
    "term": "Powered shell",
    "full": "",
    "topic": "capacity",
    "match": [
      "powered shell",
      "powered base building"
    ],
    "short": "A building delivered with structure, utility power to the site, and basic services, for the tenant to fit out with its own electrical and mechanical systems.",
    "more": "Common for hyperscale tenants that use their own designs.",
    "ex": "A tenant leases a powered shell with 60 MW of utility power and installs its own UPS and cooling.",
    "vs": "A turnkey data center comes fully fitted out.",
    "test": "Ties to triple net leases and owner-furnished equipment.",
    "see": [
      "nnn",
      "ofci"
    ],
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:powered-shell"
    ]
  }
]);

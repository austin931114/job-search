// Quiz questions, primary topic Cooling and efficiency. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, imp (more, less or skip per role), q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "cl-01",
    "t": "cooling",
    "topics": [
      "cooling",
      "rack"
    ],
    "roles": [
      "dc-capacity",
      "dc-tech"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "What inlet air temperature range does ASHRAE TC 9.9 recommend for IT equipment in classes A1 to A4?",
    "o": [
      "15 to 32 °C",
      "18 to 27 °C",
      "20 to 25 °C",
      "5 to 45 °C"
    ],
    "a": [
      1
    ],
    "e": "The recommended envelope is 18 to 27 °C (64 to 81 °F) dry-bulb at the equipment inlet, the same for all four A classes. It is the range facilities should be designed and run to. The wider allowable ranges differ by class.",
    "w": [
      "15 to 32 °C is the allowable range for class A1, not the recommended range.",
      "",
      "20 to 25 °C was the recommended range in the first edition of 2004. It was widened to 18 to 27 °C.",
      "5 to 45 °C is the allowable range of class A4, the widest class."
    ],
    "s": "https://www.ashrae.org/file%20library/technical%20resources/bookstore/supplemental%20files/therm-gdlns-5th-r-e-refcard.pdf",
    "from": [
      "datacenter-ops-prep:cl-01",
      "technician-prep:rk-04"
    ]
  },
  {
    "id": "cl-03",
    "t": "cooling",
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "skip"
    },
    "q": "A zone holds high-density air-cooled servers that their maker assigns to ASHRAE class H1. How does its recommended range compare with class A1 to A4?",
    "o": [
      "The same, 18 to 27 °C",
      "Narrower and cooler: 18 to 22 °C",
      "Wider: 15 to 32 °C",
      "Warmer: 27 to 35 °C"
    ],
    "a": [
      1
    ],
    "e": "The 5th edition added H1 for high-density air-cooled products. Its recommended range is 18 to 22 °C and its allowable range 15 to 25 °C. In practice that means a zone run cooler than the rest of the hall, which costs more cooling energy per kW.",
    "w": [
      "18 to 27 °C applies to A1 to A4. H1 is a separate, tighter class.",
      "",
      "15 to 32 °C is the A1 allowable range.",
      "No ASHRAE class has a recommended range that warm."
    ],
    "s": "https://www.ashrae.org/file%20library/technical%20resources/bookstore/supplemental%20files/therm-gdlns-5th-r-e-refcard.pdf",
    "from": [
      "datacenter-ops-prep:cl-03"
    ]
  },
  {
    "id": "cl-04",
    "t": "cooling",
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "skip"
    },
    "q": "ASHRAE names liquid cooling classes W17, W27, W32, W40, W45, and W+. What does the number stand for?",
    "o": [
      "The maximum kW per rack",
      "The facility water supply temperature in °C",
      "The flow rate in liters per minute",
      "The year the class was published"
    ],
    "a": [
      1
    ],
    "e": "The number is the facility water supply temperature: W32 means water supplied at up to 32 °C. Warmer classes need less mechanical cooling. ASHRAE notes that W32 and W40 typically run without chillers in most locations, while W17 and W27 typically need a chiller.",
    "w": [
      "The classes say nothing about rack power.",
      "",
      "Flow rate is a design value for each system, not the class name.",
      "The classes were published together in the thermal guidelines; the number is a temperature."
    ],
    "s": "https://www.ashrae.org/file%20library/technical%20resources/bookstore/supplemental%20files/therm-gdlns-5th-r-e-refcard.pdf",
    "from": [
      "datacenter-ops-prep:cl-04"
    ]
  },
  {
    "id": "cl-05",
    "t": "cooling",
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "What is an economizer in a data center?",
    "o": [
      "A cheaper brand of chiller",
      "A way of cooling with outdoor air or water directly, so that the compressors run less or not at all",
      "A software tool that lowers the price of power",
      "A backup cooling unit that starts when a chiller fails"
    ],
    "a": [
      1
    ],
    "e": "Economization uses cool outdoor conditions to reject heat without running compressors. ASHRAE names air-side, water-side, and refrigerant economizers. It notes that many locations can economize for up to half the hours in a year within the 18 to 27 °C recommended range.",
    "w": [
      "An economizer is a mode or a piece of equipment, not a brand.",
      "",
      "It saves energy, not the price per kWh.",
      "A standby unit for redundancy is an N+1 cooling unit, not an economizer."
    ],
    "s": "https://www.ashrae.org/File%20Library/Technical%20Resources/Bookstore/ASHRAE_TC0909_Power_White_Paper_22_June_2016_REVISED.pdf",
    "from": [
      "datacenter-ops-prep:cl-05"
    ]
  },
  {
    "id": "cl-06",
    "t": "cooling",
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity",
      "dc-tech"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "In a hot aisle and cold aisle layout, what is the cold aisle?",
    "o": [
      "The aisle between the backs of two rows of racks",
      "The aisle between the fronts of two rows of racks, where cool supply air enters the equipment",
      "The space above the ceiling tiles",
      "The corridor outside the data hall"
    ],
    "a": [
      1
    ],
    "e": "Equipment draws air in at the front and exhausts it at the back. Rows face front to front across a cold aisle and back to back across a hot aisle, so supply and exhaust air stay apart. Power gear placed in the hot aisle, such as rack PDUs, must be rated for the warmer air.",
    "w": [
      "Between the backs is the hot aisle, where exhaust leaves the equipment.",
      "",
      "The ceiling plenum can carry hot return air, but it is not an aisle.",
      "A corridor is outside the data hall. It is not an aisle between rows of racks."
    ],
    "s": "https://www.ashrae.org/File%20Library/Technical%20Resources/Bookstore/ASHRAE_TC0909_Power_White_Paper_22_June_2016_REVISED.pdf",
    "from": [
      "datacenter-ops-prep:cl-06"
    ]
  },
  {
    "id": "cl-08",
    "t": "cooling",
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "An operator reports a PUE of 1.12, measured at 02:00 on the coldest night of January. Why is this not a fair PUE figure?",
    "o": [
      "PUE must be measured in kVA, not kW",
      "The standard PUE is an energy ratio over a full year, so one cold night leaves out the hot months when cooling works hardest",
      "PUE can only be measured by Uptime Institute",
      "PUE must include the energy used by the office building next door"
    ],
    "a": [
      1
    ],
    "e": "The Green Grid's PUE paper bases PUE on energy measured over a full year, and says that if a full year cannot be monitored, use a period of at least one month with typical loading. ISO/IEC 30134-2, revised in 2026, standardizes the same metric. Cooling load changes with the weather, so a single instant on a cold night flatters the result. When a figure looks very low, ask for the period and the measurement points.",
    "w": [
      "PUE uses energy in kWh, or power in kW for an instant reading. kVA is not part of it.",
      "",
      "Anyone can measure PUE. The standard says how, not who.",
      "PUE covers the energy of the data center; separate buildings are not part of it unless they share the measured supply."
    ],
    "s": "https://www.thegreengrid.org/system/files/store/WP49-PUE%20A%20Comprehensive%20Examination%20of%20the%20Metric_v6.pdf",
    "from": [
      "datacenter-ops-prep:cl-08"
    ]
  },
  {
    "id": "cl-09",
    "t": "cooling",
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "Why does raising the supply air temperature from 20 °C to 24 °C usually lower a site's cooling energy?",
    "o": [
      "Servers draw less power when they are warmer",
      "Warmer supply air means more hours in the year when outdoor air or water is cool enough to economize, and chillers work less when they do run",
      "It does not. Warmer air always costs more energy",
      "Warmer air holds less moisture, so the humidifiers turn off"
    ],
    "a": [
      1
    ],
    "e": "The warmer the air you need to deliver, the more often the outdoors can supply it without compressors. ASHRAE created the warmer allowable classes A3 and A4 partly to support economization. The limit is the IT equipment: above a point, server fans speed up and eat into the savings.",
    "w": [
      "Server fans speed up as inlet air warms, so servers often draw slightly more power, not less.",
      "",
      "Within the recommended range, raising the set point usually saves energy, which is why ASHRAE widened it.",
      "Warmer air can hold more moisture, not less. Humidity is controlled by dew point."
    ],
    "s": "https://www.ashrae.org/File%20Library/Technical%20Resources/Bookstore/ASHRAE_TC0909_Power_White_Paper_22_June_2016_REVISED.pdf",
    "from": [
      "datacenter-ops-prep:cl-09"
    ]
  },
  {
    "id": "cl-10",
    "t": "cooling",
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A hall adds racks with direct-to-chip liquid cooling. How should the capacity plan treat the room air cooling for these racks?",
    "o": [
      "Ignore it: liquid takes all the heat",
      "Keep some air cooling: in hybrid solutions the liquid removes most but not all of the IT heat, and the rest goes to room air",
      "Double it, because liquid cooling adds heat",
      "Turn the air cooling off and open the doors"
    ],
    "a": [
      1
    ],
    "e": "The 2024 DOE data center design guide calls several liquid-cooled solutions hybrid: the majority, but not all, of the heat load from IT equipment is captured by the liquid, and the rest is removed by traditional air cooling. Memory, drives, and power supplies may still be air-cooled. A plan must track both the liquid loop capacity and the air capacity the remainder uses.",
    "w": [
      "Only some approaches, such as full immersion, remove practically all heat by liquid. Typical direct-to-chip leaves a share in the air.",
      "",
      "Liquid cooling does not add heat; it moves it more efficiently.",
      "Uncontrolled outside air can break the ASHRAE ranges for temperature and humidity."
    ],
    "s": "https://www.energy.gov/sites/default/files/2024-07/best-practice-guide-data-center-design.pdf",
    "from": [
      "datacenter-ops-prep:cl-10"
    ]
  },
  {
    "id": "cl-11",
    "t": "cooling",
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity",
      "dc-tech"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "A procurement list for a new hall includes 24 CRAH units and four chillers. What is the difference between a CRAH and a CRAC?",
    "o": [
      "None; the names are interchangeable",
      "A CRAH has a chilled water coil and fans and depends on a central chiller plant; a CRAC is a direct expansion (DX) unit with its own refrigeration",
      "A CRAC is only used outdoors",
      "A CRAH heats the room in winter"
    ],
    "a": [
      1
    ],
    "e": "The DOE data center design guide describes CRAC units as direct expansion (DX) computer room air conditioners, and computer room air handlers (CRAHs) as units served by chilled water. A CRAH needs the chiller plant, pumps, and piping to deliver its capacity, so a CRAH order without the plant is not cooling capacity.",
    "w": [
      "The difference changes what else you must buy and what fails together.",
      "",
      "Both sit in or next to the data hall.",
      "Neither is a heater; both remove heat."
    ],
    "s": "https://www.energy.gov/sites/default/files/2024-07/best-practice-guide-data-center-design.pdf",
    "from": [
      "datacenter-ops-prep:cl-11"
    ]
  },
  {
    "id": "cl-12",
    "t": "cooling",
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity",
      "pm",
      "dc-tech"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "A hall has hot spots even though its cooling units are only 70% loaded. Hot exhaust is curling over the racks into the cold aisle. Which change is usually the first fix?",
    "o": [
      "Buy more cooling units",
      "Separate or contain the aisles (with blanking panels in empty rack spaces) so exhaust cannot mix with the supply air",
      "Lower every set point by 5 °C",
      "Move the racks further apart at random"
    ],
    "a": [
      1
    ],
    "e": "The DOE guide says a hot aisle and cold aisle layout is meant to prevent the hot rack exhaust from mixing with the cool supply air, and that sealing or containing the aisles improves on it. Mixing wastes cooling capacity: the units have spare capacity but the air does not reach the right place. Fix the airflow before buying more cooling. Empty rack slots and open cable holes let hot air flow back to the server inlets, so the top servers run hottest. Put in blanking panels and seal the holes.",
    "w": [
      "More units do not stop the mixing, and the existing ones are not full.",
      "",
      "Colder supply air costs energy and still mixes with exhaust.",
      "Spacing does not stop recirculation over the racks."
    ],
    "s": "https://www.energy.gov/sites/default/files/2024-07/best-practice-guide-data-center-design.pdf",
    "from": [
      "datacenter-ops-prep:cl-12",
      "pm-prep:dc-12",
      "technician-prep:rk-05"
    ]
  },
  {
    "id": "cl-13",
    "t": "cooling",
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity",
      "dc-tech"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "In the refrigeration cycle, where does the refrigerant take heat from the room?",
    "o": [
      "In the compressor, as it is squeezed",
      "In the evaporator, as it boils into a gas",
      "In the condenser, as it turns into a liquid",
      "In the expansion valve, as it speeds up"
    ],
    "a": [
      1
    ],
    "e": "The cold, low-pressure liquid takes heat from the room air or chilled water in the evaporator and boils into a gas. The compressor then raises its pressure and temperature, the condenser rejects the heat outside, and the expansion valve drops the pressure again.",
    "w": [
      "The compressor adds energy and raises the pressure and temperature; it does not take heat from the room.",
      "",
      "The condenser is where the heat leaves, to the outdoor air or water.",
      "The valve drops the pressure, which cools the liquid before the evaporator."
    ],
    "s": "https://courses.ems.psu.edu/egee102/node/2426",
    "from": [
      "supply-gaps-2026-12-23:cl-13"
    ]
  },
  {
    "id": "cl-14",
    "t": "cooling",
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "In a water-side economizer, what does the heat exchanger do?",
    "o": [
      "It adds refrigerant to the chilled water",
      "It mixes cooling tower water into the chilled water loop",
      "It passes heat between the loops, keeping them apart",
      "It replaces the cooling towers in hot weather"
    ],
    "a": [
      2
    ],
    "e": "A heat exchanger moves heat from the chilled water loop to the cooling tower water loop while keeping the two loops separate. In mild weather that cools the chilled water with little or no chiller work.",
    "w": [
      "Refrigerant stays in the chillers; the economizer is a water-to-water exchange.",
      "The point of the exchanger is that the loops do not mix.",
      "",
      "The economizer depends on the towers and works in mild, not hot, weather."
    ],
    "s": "https://www.energy.gov/sites/default/files/2024-07/best-practice-guide-data-center-design.pdf",
    "from": [
      "supply-gaps-2026-12-23:cl-14"
    ]
  },
  {
    "id": "cl-15",
    "t": "cooling",
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "Perforated tiles right next to a CRAH get too little air. What is a likely cause?",
    "o": [
      "Fast air there has low static pressure",
      "Air is warmer near the cooling unit",
      "The tiles are placed too far away from the unit",
      "The room set point is too low"
    ],
    "a": [
      0
    ],
    "e": "By Bernoulli, where air moves fast its static pressure is low. High velocity near a unit can leave low or even negative static pressure under the nearest tiles, so they deliver little air or draw room air down. Deeper floors and careful unit layout help.",
    "w": [
      "",
      "Air is coldest near the unit; temperature is not the issue.",
      "They are close to the unit, which is exactly where the fast air is.",
      "The set point changes the temperature, not how much air the tiles get."
    ],
    "s": "https://www.energy.gov/sites/default/files/2024-07/best-practice-guide-data-center-design.pdf",
    "from": [
      "supply-gaps-2026-12-23:cl-15"
    ]
  },
  {
    "id": "cl-16",
    "t": "cooling",
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "imp": {
      "dc-tech": "less",
      "dc-capacity": "less"
    },
    "q": "Outside it is 95 °F, with a wet bulb of 78 °F. How cold can a cooling tower make its water at best?",
    "o": [
      "A few degrees warmer than 78 °F",
      "A few degrees colder than 78 °F",
      "55 °F, when all fans run at full speed",
      "95 °F, the temperature of the air"
    ],
    "a": [
      0
    ],
    "e": "Wet bulb is the lowest temperature that evaporation alone can reach. A real tower stays some degrees above it. That distance is called the approach.",
    "w": [
      "",
      "The wet bulb is the limit of evaporation. No tower gets below it.",
      "More air brings the water closer to the wet bulb, but not below it.",
      "Evaporation cools the water below the temperature of the air."
    ],
    "s": "https://betterbuildingssolutioncenter.energy.gov/sites/default/files/resources_BP/Tipsheet%201%20-%20Replace%20Once%20Through%20Cooling.pdf",
    "from": [
      "dc-ops-2026-12-24:cl-16"
    ]
  },
  {
    "id": "cl-17",
    "t": "cooling",
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "imp": {
      "dc-tech": "more",
      "dc-capacity": "less"
    },
    "q": "A water-cooled chiller stops on high pressure. What do you check first?",
    "o": [
      "The flow and the temperature of the condenser water",
      "Whether refrigerant has leaked out",
      "The flow of the chilled water",
      "The set point in the data hall"
    ],
    "a": [
      0
    ],
    "e": "High pressure means that the condenser can't give off its heat. So look at its water first: the pump, the valves and the cooling tower. Then at dirty tubes. Too much refrigerant, or air in the circuit, is rarer and mostly comes after service.",
    "w": [
      "",
      "That is rarer. Too much refrigerant raises this pressure, and so does air in the circuit, which a leak lets in when the chiller runs in a vacuum.",
      "Chilled water is on the cold side, at the evaporator. High pressure is on the hot side, at the condenser.",
      "It changes how much the chiller has to cool. It is not the reason why the condenser can't give off its heat."
    ],
    "s": "https://www.achrnews.com/articles/142802-determining-the-cause-of-higher-than-normal-discharge-pressure",
    "from": [
      "dc-ops-2026-12-24:cl-17"
    ]
  },
  {
    "id": "cl-18",
    "t": "cooling",
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "imp": {
      "dc-tech": "less",
      "dc-capacity": "less"
    },
    "q": "Why is some water drained from a cooling tower on purpose?",
    "o": [
      "To take out the minerals that evaporation leaves behind",
      "To make the rest of the water colder",
      "To lower the pressure in the chiller",
      "To get rid of the heat from the data hall"
    ],
    "a": [
      0
    ],
    "e": "When water evaporates, its minerals stay behind and get stronger. Too strong, they form scale and cause corrosion. So a part is drained, called blowdown, and fresh water comes in, called make-up.",
    "w": [
      "",
      "Evaporation cools the water. Draining does not.",
      "The pressure in the chiller is that of the refrigerant, which never mixes with this water.",
      "Almost all of the heat leaves with the water that evaporates."
    ],
    "s": "https://www.energy.gov/cmei/femp/best-management-practice-10-cooling-tower-management",
    "from": [
      "dc-ops-2026-12-24:cl-18"
    ]
  }
]);

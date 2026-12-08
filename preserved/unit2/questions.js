// Three hundred original questions grounded in the two supplied lecture decks.
window.QUIZ_DATA = {
  "version": 3,
  "topics": [
    {
      "id": "distribution",
      "name": "Distribution & density",
      "short": "Density",
      "count": 35
    },
    {
      "id": "rates",
      "name": "Population measures",
      "short": "Rates",
      "count": 30
    },
    {
      "id": "dtm",
      "name": "Demographic transition",
      "short": "DTM",
      "count": 45
    },
    {
      "id": "pyramids",
      "name": "Pyramids & dependency",
      "short": "Pyramids",
      "count": 35
    },
    {
      "id": "policies",
      "name": "Population policies",
      "short": "Policies",
      "count": 20
    },
    {
      "id": "health",
      "name": "Theories & health",
      "short": "Theories & health",
      "count": 35
    },
    {
      "id": "migration",
      "name": "Migration",
      "short": "Migration",
      "count": 100
    }
  ],
  "questions": [
    {
      "id": 1,
      "topic": "distribution",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 11
      },
      "prompt": "Which set matches the four major population clusters identified in the lecture?",
      "choices": [
        "East Asia, South Asia, Southeast Asia, Western Europe",
        "East Asia, North America, North Africa, Western Europe",
        "South Asia, Central Asia, South America, Western Europe",
        "Southeast Asia, Australia, North America, Central Asia"
      ],
      "answer": 0,
      "hint": "Three of the clusters are in Asia.",
      "explanation": "The lecture identifies three Asian clusters and Western Europe. These clusters show how unevenly people are distributed across Earth.",
      "tags": [
        "population clusters",
        "population distribution"
      ],
      "math": false
    },
    {
      "id": 2,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 11
      },
      "prompt": "A river valley attracts settlers because its soil is fertile. Fertile soil is which kind of factor?",
      "choices": [
        "A site factor",
        "A situation factor",
        "An economic pull",
        "A distribution pattern"
      ],
      "answer": 0,
      "hint": "Site refers to characteristics of the place itself.",
      "explanation": "Fertile soil is a physical characteristic of the location, so it is a site factor. Situation describes a place in relation to other places.",
      "tags": [
        "site",
        "situation"
      ],
      "math": false
    },
    {
      "id": 3,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 11
      },
      "prompt": "A town benefits from a river that connects it to an ocean port. Which concept best describes this advantage?",
      "choices": [
        "Situation",
        "Site",
        "Ecumene",
        "Density"
      ],
      "answer": 0,
      "hint": "Focus on the connection with another place.",
      "explanation": "Situation describes relative location and connections. The river gives the town access to other places through the port.",
      "tags": [
        "situation",
        "site"
      ],
      "math": false
    },
    {
      "id": 4,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 15
      },
      "prompt": "Which physical constraint best explains sparse settlement in the Sahara example?",
      "choices": [
        "Limited available water",
        "Persistent extreme cold",
        "Excessive tropical rainfall",
        "Steep high-mountain slopes"
      ],
      "answer": 0,
      "hint": "Match the Sahara to the lecture’s dry-land category.",
      "explanation": "The Sahara illustrates dry lands where water scarcity limits settlement and agriculture. Other sparsely settled environments have different constraints.",
      "tags": [
        "non-ecumene",
        "dry lands"
      ],
      "math": false
    },
    {
      "id": 5,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 15
      },
      "prompt": "The lecture uses the Amazon rainforest as an example of which sparsely settled environment?",
      "choices": [
        "Wet lands",
        "Cold lands",
        "Highlands",
        "Dry lands"
      ],
      "answer": 0,
      "hint": "Consider the amount of moisture in a rainforest.",
      "explanation": "The Amazon is the lecture’s wet-land example. Too much moisture, like too little moisture, can constrain certain settlement and farming activities.",
      "tags": [
        "non-ecumene",
        "wet lands"
      ],
      "math": false
    },
    {
      "id": 6,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 15
      },
      "prompt": "Why does the Arctic fit the lecture’s cold-land example of sparse population?",
      "choices": [
        "Severe cold limits many activities",
        "Its low elevation prevents settlement",
        "Its fertile soil attracts most residents",
        "Its ocean connections prevent farming"
      ],
      "answer": 0,
      "hint": "Choose the explanation tied to the named physical environment.",
      "explanation": "Extreme cold constrains many activities that support dense settlement. The lecture distinguishes this constraint from dryness, excess moisture, and steep terrain.",
      "tags": [
        "cold lands",
        "population distribution"
      ],
      "math": false
    },
    {
      "id": 7,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 15
      },
      "prompt": "Which constraint is most directly associated with the Himalayas example in the slides?",
      "choices": [
        "High, steep terrain",
        "Fertile river plains",
        "Ocean connections",
        "Flat arable fields"
      ],
      "answer": 0,
      "hint": "The Himalayas illustrate the highlands category.",
      "explanation": "Highlands can have steep slopes and other physical limits on farming and settlement. This is the highland example used in the lecture.",
      "tags": [
        "highlands",
        "non-ecumene"
      ],
      "math": false
    },
    {
      "id": 8,
      "topic": "distribution",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 15
      },
      "prompt": "Which term describes the part of Earth occupied by permanent human settlement?",
      "choices": [
        "Ecumene",
        "Non-ecumene",
        "Concentration",
        "Distribution"
      ],
      "answer": 0,
      "hint": "The term refers to inhabited space, not a population ratio.",
      "explanation": "Ecumene is the inhabited portion of Earth. It includes many kinds of permanent settlements, rather than only cities or farms.",
      "tags": [
        "ecumene"
      ],
      "math": false
    },
    {
      "id": 9,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 15
      },
      "prompt": "A map marks areas with no permanent settlement. Which concept is the map most directly illustrating?",
      "choices": [
        "Non-ecumene",
        "Ecumene",
        "Concentration",
        "Distribution"
      ],
      "answer": 0,
      "hint": "Look for the opposite of inhabited permanent settlement.",
      "explanation": "Non-ecumene refers to areas outside permanent human settlement. Harsh physical environments help explain many of these areas.",
      "tags": [
        "non-ecumene",
        "ecumene"
      ],
      "math": false
    },
    {
      "id": 10,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 14
      },
      "prompt": "A country’s residents are concentrated near a few rivers. Which statement best describes its population distribution?",
      "choices": [
        "Uneven and clustered",
        "Even and dispersed",
        "Random and unclustered",
        "Uniform across regions"
      ],
      "answer": 0,
      "hint": "Distribution describes where people are located.",
      "explanation": "Clustering along rivers is an uneven spatial distribution. A national density gives an average and does not show the locations of those clusters.",
      "tags": [
        "population distribution",
        "population concentration"
      ],
      "math": false
    },
    {
      "id": 11,
      "topic": "distribution",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 21
      },
      "prompt": "A country has a low arithmetic density but a crowded coastal region. What does this reveal?",
      "choices": [
        "Averages can hide regional variation",
        "All regions share one density",
        "Coasts are excluded from averages",
        "Low density prevents clustering"
      ],
      "answer": 0,
      "hint": "A statistic for an entire country combines very different places.",
      "explanation": "A national average can combine crowded and sparsely settled areas. Examining smaller regions reveals variation that the country-wide average conceals.",
      "tags": [
        "regional variation",
        "scale of analysis"
      ],
      "math": false
    },
    {
      "id": 12,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 21
      },
      "prompt": "The slides contrast more populated eastern Brazil with its sparsely inhabited interior. Which idea does this example support?",
      "choices": [
        "Regional variation",
        "Uniform distribution",
        "Crude birth rates",
        "Sex composition"
      ],
      "answer": 0,
      "hint": "Think about differences within a single country.",
      "explanation": "The Brazil example shows variation in population and development within one country. National-level descriptions do not necessarily describe each region equally well.",
      "tags": [
        "regional variation",
        "Brazil"
      ],
      "math": false
    },
    {
      "id": 13,
      "topic": "distribution",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 13
      },
      "prompt": "On a population cartogram, what determines a country’s displayed size?",
      "choices": [
        "Population size",
        "Land area",
        "Birth rate",
        "Death rate"
      ],
      "answer": 0,
      "hint": "A cartogram resizes geographic areas to represent a variable.",
      "explanation": "This cartogram represents population through area. A populous country can therefore appear large even if its physical land area is relatively small.",
      "tags": [
        "population cartogram"
      ],
      "math": false
    },
    {
      "id": 14,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 13
      },
      "prompt": "A small country looks much larger on a population cartogram than on a conventional land-area map. What is the best interpretation?",
      "choices": [
        "It has a relatively large population",
        "Its physical area has expanded",
        "Its land boundaries are inaccurate",
        "Its fertility must be unusually high"
      ],
      "answer": 0,
      "hint": "Compare what the two maps use to determine displayed area.",
      "explanation": "The cartogram enlarges the country to reflect its population. Its physical area has not changed; the maps represent different variables.",
      "tags": [
        "population cartogram",
        "population distribution"
      ],
      "math": false
    },
    {
      "id": 15,
      "topic": "distribution",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 32
      },
      "prompt": "Which measure uses total population divided by total land area?",
      "choices": [
        "Arithmetic density",
        "Physiological density",
        "Agricultural density",
        "Natural increase"
      ],
      "answer": 0,
      "hint": "The denominator includes all land, not only arable land.",
      "explanation": "Arithmetic density compares the population with the entire land area. It is an average that does not show how evenly people are distributed.",
      "tags": [
        "arithmetic density"
      ],
      "math": false
    },
    {
      "id": 16,
      "topic": "distribution",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 32
      },
      "prompt": "Which measure compares all residents with land suitable for growing crops?",
      "choices": [
        "Physiological density",
        "Arithmetic density",
        "Agricultural density",
        "Population concentration"
      ],
      "answer": 0,
      "hint": "Suitable farming land is called arable land.",
      "explanation": "Physiological density is total population divided by arable land. It helps examine population pressure on land available for crop production.",
      "tags": [
        "physiological density",
        "arable land"
      ],
      "math": false,
      "family": "contrast-16-18"
    },
    {
      "id": 17,
      "topic": "distribution",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 32
      },
      "prompt": "Which measure compares the number of farmers with the amount of arable land?",
      "choices": [
        "Agricultural density",
        "Arithmetic density",
        "Physiological density",
        "Population momentum"
      ],
      "answer": 0,
      "hint": "Pay attention to whether the numerator is farmers or all people.",
      "explanation": "Agricultural density uses farmers as its numerator. Physiological density instead uses the total population with the same arable-land denominator.",
      "tags": [
        "agricultural density",
        "arable land"
      ],
      "math": false,
      "family": "contrast-17-22"
    },
    {
      "id": 18,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 32
      },
      "prompt": "A researcher replaces total land area with arable land while keeping total population as the numerator. Which measure results?",
      "choices": [
        "Physiological density",
        "Arithmetic density",
        "Agricultural density",
        "Natural increase"
      ],
      "answer": 0,
      "hint": "The denominator changes, but the numerator still includes all residents.",
      "explanation": "Total population divided by arable land gives physiological density. Agricultural density would require changing the numerator to the number of farmers.",
      "tags": [
        "physiological density",
        "density comparison"
      ],
      "math": false,
      "family": "contrast-16-18"
    },
    {
      "id": 19,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 32
      },
      "prompt": "A few farmers use machinery to cultivate extensive farmland. Which density pattern is most consistent with this situation?",
      "choices": [
        "Low agricultural density",
        "High agricultural density",
        "Low physiological density",
        "High arithmetic density"
      ],
      "answer": 0,
      "hint": "The question tells you about farmers per unit of farmland.",
      "explanation": "Relatively few farmers working extensive land means low agricultural density. This does not, by itself, determine the population’s physiological density.",
      "tags": [
        "agricultural density",
        "technology"
      ],
      "math": false
    },
    {
      "id": 20,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 32
      },
      "prompt": "Two countries have equal populations and total areas, but A has less arable land. Which measure is higher in A?",
      "choices": [
        "Physiological density",
        "Arithmetic density",
        "Agricultural density",
        "Crude birth rate"
      ],
      "answer": 0,
      "hint": "The same population is divided by a smaller amount of farmland.",
      "explanation": "A has higher physiological density because it has less arable land supporting the same population. Arithmetic density remains equal because total population and total area are equal.",
      "tags": [
        "physiological density",
        "arithmetic density"
      ],
      "math": false
    },
    {
      "id": 21,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 38
      },
      "prompt": "Why can a country with extensive desert land have a high physiological density?",
      "choices": [
        "Its arable area may be limited",
        "Its total area must be small",
        "Its farmers must live in cities",
        "Its birth rate must be negative"
      ],
      "answer": 0,
      "hint": "Physiological density excludes land that cannot grow crops.",
      "explanation": "A large total area can include very little arable land. Dividing the population by that small arable area produces a high physiological density.",
      "tags": [
        "physiological density",
        "arable land"
      ],
      "math": false
    },
    {
      "id": 22,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 32
      },
      "prompt": "Which additional information is needed to calculate agricultural density if arable area is already known?",
      "choices": [
        "Number of farmers",
        "Total residents",
        "Annual live births",
        "Elderly residents"
      ],
      "answer": 0,
      "hint": "The numerator differs from that of physiological density.",
      "explanation": "Agricultural density requires the number of farmers. Total population would instead be used for physiological density.",
      "tags": [
        "agricultural density"
      ],
      "math": false,
      "family": "contrast-17-22"
    },
    {
      "id": 23,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 32
      },
      "prompt": "Two places have the same physiological density. Can their agricultural densities still differ?",
      "choices": [
        "Yes, their farmer populations can differ",
        "No, both measures count all residents",
        "No, arable area determines both totals",
        "Only if both populations are growing"
      ],
      "answer": 0,
      "hint": "Compare the numerators of the two measures.",
      "explanation": "Physiological density counts all people, while agricultural density counts farmers. Equal people-per-arable-area ratios do not require equal farmer-per-arable-area ratios.",
      "tags": [
        "density comparison",
        "agricultural density"
      ],
      "math": false
    },
    {
      "id": 24,
      "topic": "distribution",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 119
      },
      "prompt": "Why is high arithmetic density alone insufficient to establish that a country is overpopulated?",
      "choices": [
        "Resource capacity also matters",
        "Density alone proves resource scarcity",
        "Total area equals food-supply capacity",
        "Every dense place has abundant food"
      ],
      "answer": 0,
      "hint": "Overpopulation concerns people relative to available resources.",
      "explanation": "Density measures people per area, while overpopulation concerns whether resources can sustain the population. The same arithmetic density can occur under different resource conditions.",
      "tags": [
        "overpopulation",
        "arithmetic density"
      ],
      "math": false
    },
    {
      "id": 25,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 35
      },
      "prompt": "A growing population uses resources faster than the local environment can sustain. Which concept is most relevant?",
      "choices": [
        "Carrying capacity",
        "Natural increase",
        "Infant mortality",
        "Total fertility"
      ],
      "answer": 0,
      "hint": "Focus on the relationship between population and sustainable support.",
      "explanation": "Carrying capacity concerns the population that an environment’s resources can support. The lecture connects concentrated populations with potential resource depletion and pollution.",
      "tags": [
        "carrying capacity",
        "resource pressure"
      ],
      "math": false
    },
    {
      "id": 26,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 35
      },
      "prompt": "Which consequence of population concentration is illustrated by the Shanghai environmental example?",
      "choices": [
        "Pollution and resource pressure",
        "Falling fertility in all districts",
        "Uniform growth across all regions",
        "Declining demand for food production"
      ],
      "answer": 0,
      "hint": "The slide links density with environmental demands.",
      "explanation": "Concentrated populations can place substantial demands on resources and contribute to pollution. Density alone does not establish a particular birth-rate or migration outcome.",
      "tags": [
        "population concentration",
        "environment"
      ],
      "math": false
    },
    {
      "id": 27,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 21
      },
      "prompt": "To investigate a dense coastal corridor hidden by a national average, which scale of analysis is most useful?",
      "choices": [
        "Regional or local",
        "Worldwide only",
        "Continental only",
        "National only"
      ],
      "answer": 0,
      "hint": "Choose a scale that shows variation within the country.",
      "explanation": "Regional or local analysis can reveal the coastal corridor. A broad average blends that cluster with the country’s sparsely settled regions.",
      "tags": [
        "scale of analysis",
        "regional variation"
      ],
      "math": false
    },
    {
      "id": 28,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 32
      },
      "prompt": "Country A has more residents than B but also much more land. Which conclusion is justified without further data?",
      "choices": [
        "A need not be more densely populated",
        "A must have higher arithmetic density",
        "B must have greater farmer density",
        "Both must have matching density ratios"
      ],
      "answer": 0,
      "hint": "Density depends on both population and area.",
      "explanation": "A larger population does not automatically mean higher density. A also has more land, so the population-to-area ratios must be compared.",
      "tags": [
        "population size",
        "arithmetic density"
      ],
      "math": false
    },
    {
      "id": 29,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 32
      },
      "prompt": "Which country in the table has the greatest arithmetic density?",
      "choices": [
        "Country B",
        "Country A",
        "Country C",
        "Country D"
      ],
      "answer": 0,
      "hint": "Use the density column, not the total population column.",
      "explanation": "B has the highest listed number of people per square kilometer. Country size or total population alone is not the same measurement as density.",
      "tags": [
        "arithmetic density",
        "population size"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Hypothetical country comparisons",
        "headers": [
          "Country",
          "Population",
          "Arithmetic density"
        ],
        "rows": [
          [
            "A",
            "8 million",
            "80/km²"
          ],
          [
            "B",
            "4 million",
            "400/km²"
          ],
          [
            "C",
            "12 million",
            "120/km²"
          ],
          [
            "D",
            "2 million",
            "200/km²"
          ]
        ]
      }
    },
    {
      "id": 30,
      "topic": "distribution",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 32
      },
      "prompt": "If population stays constant while usable arable land declines, how does physiological density change?",
      "choices": [
        "It increases",
        "It falls",
        "It stays unchanged",
        "It becomes zero"
      ],
      "answer": 0,
      "hint": "A smaller denominator makes this ratio larger.",
      "explanation": "The same population is divided by less arable land. Physiological density therefore increases, indicating greater population pressure per unit of farmland.",
      "tags": [
        "physiological density",
        "arable land"
      ],
      "math": false
    },
    {
      "id": 31,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 11
      },
      "prompt": "Which pairing correctly separates a site characteristic from a situation advantage?",
      "choices": [
        "Fertile soil; access to an ocean port",
        "Ocean access; connections to nearby cities",
        "A trade route; fertile soil at the site",
        "A nearby market; a regional river route"
      ],
      "answer": 0,
      "hint": "The first item must describe the place itself, and the second its connection.",
      "explanation": "Fertile soil describes the site itself. Access to an ocean port describes the location’s relationship with transportation and other places.",
      "tags": [
        "site",
        "situation"
      ],
      "math": false
    },
    {
      "id": 32,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 38
      },
      "prompt": "Which country’s farmland supports more residents per unit of arable area in this table?",
      "choices": [
        "Country A",
        "Country B",
        "Both support equal numbers",
        "The table gives no relevant measure"
      ],
      "answer": 0,
      "hint": "Physiological density directly measures people per unit of arable land.",
      "explanation": "A has the higher physiological density. Each unit of arable land is associated with more residents than in B; the table does not by itself establish how food is obtained.",
      "tags": [
        "physiological density",
        "resource pressure"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Hypothetical pressure on arable land",
        "headers": [
          "Country",
          "Physiological density"
        ],
        "rows": [
          [
            "A",
            "900 people/km² of arable land"
          ],
          [
            "B",
            "150 people/km² of arable land"
          ]
        ]
      }
    },
    {
      "id": 33,
      "topic": "distribution",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 33
      },
      "prompt": "Why is arithmetic density convenient for comparing countries?",
      "choices": [
        "Population and area are readily available",
        "It shows every local concentration",
        "It measures food imports directly",
        "It requires only the number of farmers"
      ],
      "answer": 0,
      "hint": "The lecture emphasizes access to the two pieces of data.",
      "explanation": "Total population and total land area are commonly available statistics. Arithmetic density is useful for broad comparisons, although it can conceal local variation.",
      "tags": [
        "arithmetic density",
        "population data"
      ],
      "math": false
    },
    {
      "id": 34,
      "topic": "distribution",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 32
      },
      "prompt": "What is the safest interpretation of the two density measures for Country X?",
      "choices": [
        "Few farmers coexist with high land pressure",
        "Few farmers mean few residents overall",
        "High land pressure means many farmers",
        "Both measures use the same population"
      ],
      "answer": 0,
      "hint": "One measure counts farmers; the other counts all residents.",
      "explanation": "Low agricultural density means few farmers per arable area, while high physiological density means many residents per arable area. These patterns can occur together because the measures use different numerators.",
      "tags": [
        "density comparison",
        "agricultural density"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Hypothetical Country X",
        "headers": [
          "Measure",
          "Pattern"
        ],
        "rows": [
          [
            "Agricultural density",
            "Low"
          ],
          [
            "Physiological density",
            "High"
          ]
        ]
      }
    },
    {
      "id": 35,
      "topic": "distribution",
      "skill": "Calculate",
      "source": {
        "deck": "population",
        "slide": 32
      },
      "prompt": "A region has 600,000 people and 3,000 km² of total land. What is its arithmetic density?",
      "choices": [
        "200 people/km²",
        "2,000 people/km²",
        "20 people/km²",
        "500 people/km²"
      ],
      "answer": 0,
      "hint": "Divide population by total land area.",
      "explanation": "600,000 ÷ 3,000 = 200 people per square kilometer. This is arithmetic density because the denominator includes total land.",
      "tags": [
        "arithmetic density"
      ],
      "math": true
    },
    {
      "id": 36,
      "topic": "rates",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 43
      },
      "prompt": "Which unit belongs with the crude birth rate (CBR)?",
      "choices": [
        "Annual births per 1,000 people",
        "Lifetime children per woman",
        "Annual deaths per 1,000 people",
        "Annual growth per 100 residents"
      ],
      "answer": 0,
      "hint": "A crude rate uses the total population as its denominator.",
      "explanation": "CBR counts annual live births per 1,000 residents. It differs from TFR, which uses children per woman, and NIR, which is a percentage.",
      "tags": [
        "CBR",
        "crude birth rate"
      ],
      "math": false
    },
    {
      "id": 37,
      "topic": "rates",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 43
      },
      "prompt": "The crude death rate (CDR) measures deaths in a year relative to which population?",
      "choices": [
        "All residents",
        "Newborns only",
        "Adult women only",
        "Older adults only"
      ],
      "answer": 0,
      "hint": "Crude rates use the whole population.",
      "explanation": "CDR measures annual deaths per 1,000 people in the total population. It is not restricted to infants or older people.",
      "tags": [
        "CDR",
        "crude death rate"
      ],
      "math": false
    },
    {
      "id": 38,
      "topic": "rates",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 43
      },
      "prompt": "A country has more births than deaths. Ignoring migration, which outcome follows?",
      "choices": [
        "Positive natural increase",
        "Negative natural increase",
        "Zero natural population change",
        "A necessarily falling birth rate"
      ],
      "answer": 0,
      "hint": "Natural increase compares additions from births with losses from deaths.",
      "explanation": "Births exceeding deaths produce positive natural increase. Migration is a separate component of total population change.",
      "tags": [
        "NIR",
        "natural increase"
      ],
      "math": false
    },
    {
      "id": 39,
      "topic": "rates",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 43
      },
      "prompt": "What does a negative NIR indicate?",
      "choices": [
        "Deaths exceed births",
        "Births exceed deaths",
        "Migrants exceed births",
        "Births balance deaths"
      ],
      "answer": 0,
      "hint": "A negative birth-minus-death difference indicates natural decrease.",
      "explanation": "Negative NIR means deaths exceed births. It does not by itself reveal migration or whether the total population changes after migration is included.",
      "tags": [
        "NIR",
        "natural decrease"
      ],
      "math": false
    },
    {
      "id": 40,
      "topic": "rates",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 43
      },
      "prompt": "If births and deaths balance, what can be concluded about natural increase?",
      "choices": [
        "It is zero",
        "It is positive",
        "It is negative",
        "It equals fertility"
      ],
      "answer": 0,
      "hint": "Subtract equal birth and death rates.",
      "explanation": "Equal birth and death rates yield zero natural increase. Net migration can still alter the total population.",
      "tags": [
        "NIR",
        "zero natural increase"
      ],
      "math": false
    },
    {
      "id": 41,
      "topic": "rates",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 43
      },
      "prompt": "Which measure directly describes the birth–death component of population change?",
      "choices": [
        "Natural increase rate",
        "Total fertility rate",
        "Net migration",
        "Crude death rate"
      ],
      "answer": 0,
      "hint": "Choose the measure that deliberately leaves migration out.",
      "explanation": "NIR measures the birth–death component of population change. Immigration and emigration are measured through net migration instead.",
      "tags": [
        "NIR",
        "net migration"
      ],
      "math": false
    },
    {
      "id": 42,
      "topic": "rates",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 43
      },
      "prompt": "The graph shows births above deaths. What does that relationship indicate?",
      "choices": [
        "Natural population growth",
        "Natural population decline",
        "Zero natural change",
        "Net international migration"
      ],
      "answer": 0,
      "hint": "Read which bar is higher rather than calculating a percentage.",
      "explanation": "Births above deaths indicate natural growth. The graph does not show migration, so it cannot establish the country’s complete population change.",
      "tags": [
        "CBR",
        "CDR",
        "NIR"
      ],
      "math": false,
      "visual": {
        "type": "bars",
        "caption": "Hypothetical annual crude rates",
        "labels": [
          "CBR",
          "CDR"
        ],
        "values": [
          28,
          9
        ],
        "unit": "per 1,000 people",
        "colors": [
          "#b5a0ff",
          "#6ee7db"
        ]
      }
    },
    {
      "id": 43,
      "topic": "rates",
      "skill": "Calculate",
      "source": {
        "deck": "population",
        "slide": 43
      },
      "prompt": "CBR is 27 and CDR is 7, both per 1,000 people. What is NIR as a percentage?",
      "choices": [
        "2%",
        "20%",
        "0.2%",
        "3.4%"
      ],
      "answer": 0,
      "hint": "Subtract the rates, then divide by 10 to convert per 1,000 into percent.",
      "explanation": "27 − 7 = 20 per 1,000 people. That is 2 per 100, so NIR is 2%.",
      "tags": [
        "NIR",
        "CBR",
        "CDR"
      ],
      "math": true
    },
    {
      "id": 44,
      "topic": "rates",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 43
      },
      "prompt": "Two countries have equal CBRs but different total populations. Must they have the same number of annual births?",
      "choices": [
        "No, the population bases differ",
        "Yes, a crude rate is a birth total",
        "Yes, population bases are identical",
        "Only when land areas are different"
      ],
      "answer": 0,
      "hint": "A rate is a ratio, not the total count of events.",
      "explanation": "The same births-per-1,000 rate can produce different birth totals in different-sized populations. A larger population base produces more births at the same CBR.",
      "tags": [
        "CBR",
        "rates versus counts"
      ],
      "math": false
    },
    {
      "id": 45,
      "topic": "rates",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 45
      },
      "prompt": "A large population grows at a lower positive NIR than a small population. Could it still add more people naturally?",
      "choices": [
        "Yes, growth depends on the population base",
        "No, the highest rate always adds the most",
        "No, population size is excluded from totals",
        "Only if its rate includes immigration"
      ],
      "answer": 0,
      "hint": "A small percentage of a large population can be a large number.",
      "explanation": "Annual additions depend on both the growth rate and the population to which it applies. A lower rate does not necessarily mean fewer people are added.",
      "tags": [
        "NIR",
        "rates versus counts"
      ],
      "math": false
    },
    {
      "id": 46,
      "topic": "rates",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 54
      },
      "prompt": "Which measure is expressed as average children per woman?",
      "choices": [
        "Total fertility rate",
        "Crude birth rate",
        "Crude death rate",
        "Infant mortality rate"
      ],
      "answer": 0,
      "hint": "This measure describes lifetime childbearing under prevailing rates.",
      "explanation": "TFR estimates children per woman across her childbearing years at current fertility rates. CBR instead compares annual births with the entire population.",
      "tags": [
        "TFR",
        "total fertility rate"
      ],
      "math": false
    },
    {
      "id": 47,
      "topic": "rates",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 54
      },
      "prompt": "Which comparison correctly distinguishes TFR from CBR?",
      "choices": [
        "Children per woman versus annual births per 1,000",
        "Births per resident versus births per infant",
        "Annual growth versus annual net migration",
        "Farmers per arable area versus residents per area"
      ],
      "answer": 0,
      "hint": "Identify the measurement unit for each fertility measure.",
      "explanation": "TFR uses children per woman; CBR uses annual births per 1,000 people. Both concern fertility, but they measure it in different ways.",
      "tags": [
        "TFR",
        "CBR"
      ],
      "math": false
    },
    {
      "id": 48,
      "topic": "rates",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 56
      },
      "prompt": "What is the denominator of the infant mortality rate (IMR)?",
      "choices": [
        "Live births",
        "Total residents",
        "Adult women",
        "Older adults"
      ],
      "answer": 0,
      "hint": "IMR compares infant deaths with the babies who were born alive.",
      "explanation": "IMR counts deaths before age one per 1,000 live births. CDR uses the total population instead, so the two rates have different denominators.",
      "tags": [
        "IMR",
        "infant mortality rate"
      ],
      "math": false,
      "family": "contrast-48-65"
    },
    {
      "id": 49,
      "topic": "rates",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 56
      },
      "prompt": "A researcher counts deaths before the first birthday per 1,000 live births. Which measure is being calculated?",
      "choices": [
        "Infant mortality rate",
        "Crude death rate",
        "Total fertility rate",
        "Natural increase"
      ],
      "answer": 0,
      "hint": "The age limit and live-birth denominator identify the measure.",
      "explanation": "This is IMR. It focuses specifically on infant survival rather than all deaths in a population.",
      "tags": [
        "IMR",
        "mortality"
      ],
      "math": false
    },
    {
      "id": 50,
      "topic": "rates",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 69
      },
      "prompt": "Which combination matches the broad developed-country pattern summarized in the lecture?",
      "choices": [
        "Lower TFR and lower IMR",
        "Higher TFR and higher IMR",
        "Lower TFR and higher IMR",
        "Higher TFR and lower IMR"
      ],
      "answer": 0,
      "hint": "The summary discusses broad tendencies, not rules for every individual country.",
      "explanation": "The lecture summarizes developed countries as generally having lower fertility and infant mortality. These broad patterns do not eliminate variation within and between countries.",
      "tags": [
        "TFR",
        "IMR",
        "development patterns"
      ],
      "math": false
    },
    {
      "id": 51,
      "topic": "rates",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 106
      },
      "prompt": "Why can a country with good medical care still have a relatively high CDR?",
      "choices": [
        "It may have an older population",
        "Treatment always increases mortality",
        "CDR counts only preventable deaths",
        "Crude-rate units vary by country"
      ],
      "answer": 0,
      "hint": "Crude rates are affected by the age mix of residents.",
      "explanation": "An older population can have more deaths per 1,000 residents even with good health care. CDR alone is therefore an incomplete measure of health-care quality.",
      "tags": [
        "CDR",
        "age structure"
      ],
      "math": false
    },
    {
      "id": 52,
      "topic": "rates",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 43
      },
      "prompt": "Birth rates stay unchanged while death rates fall. What happens to natural increase?",
      "choices": [
        "It rises",
        "It falls",
        "It stays constant",
        "It becomes migration"
      ],
      "answer": 0,
      "hint": "Think about the difference between the two rates.",
      "explanation": "A lower CDR with unchanged CBR widens the gap between the rates. NIR therefore rises.",
      "tags": [
        "NIR",
        "CDR"
      ],
      "math": false
    },
    {
      "id": 53,
      "topic": "rates",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 67
      },
      "prompt": "A country’s NIR declines but remains positive. Which interpretation is correct?",
      "choices": [
        "Population still grows naturally",
        "Natural population growth has stopped",
        "Deaths must now exceed annual births",
        "No live births occur in the population"
      ],
      "answer": 0,
      "hint": "A slowing positive rate is still positive.",
      "explanation": "A positive NIR still adds population through births exceeding deaths. The natural growth rate is slower, which is different from natural decrease.",
      "tags": [
        "NIR",
        "growth versus decline"
      ],
      "math": false
    },
    {
      "id": 54,
      "topic": "rates",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 61
      },
      "prompt": "Fertility falls, but a large young generation enters its childbearing years. Which concept explains continued growth?",
      "choices": [
        "Population momentum",
        "Negative NIR",
        "Net migration",
        "Fertility decline"
      ],
      "answer": 0,
      "hint": "The existing age structure can continue influencing births.",
      "explanation": "Population momentum describes continued growth associated with a large young age structure. Many future parents can produce many births even when average family size falls.",
      "tags": [
        "population momentum",
        "TFR"
      ],
      "math": false,
      "family": "contrast-54-56"
    },
    {
      "id": 55,
      "topic": "rates",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 61
      },
      "prompt": "The lecture’s replacement-level value of about 2.1 refers to which measure?",
      "choices": [
        "Children per woman",
        "Percent annual growth",
        "Deaths per 1,000",
        "Births per 1,000"
      ],
      "answer": 0,
      "hint": "Replacement level is a fertility concept, not an annual growth percentage.",
      "explanation": "About 2.1 children per woman is a common replacement-level TFR in low-mortality settings. It does not mean a 2.1% NIR or guarantee immediate population stability.",
      "tags": [
        "replacement-level fertility",
        "TFR"
      ],
      "math": false
    },
    {
      "id": 56,
      "topic": "rates",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 61
      },
      "prompt": "Why does reaching replacement-level fertility not necessarily stop population growth immediately?",
      "choices": [
        "Existing younger cohorts still matter",
        "Replacement level includes incoming migrants",
        "All death rates instantly become zero",
        "Replacement level requires very large families"
      ],
      "answer": 0,
      "hint": "Consider people who are already alive and will become parents.",
      "explanation": "The age structure can create population momentum. A large young generation may continue producing many births after fertility falls toward replacement level.",
      "tags": [
        "replacement-level fertility",
        "population momentum"
      ],
      "math": false,
      "family": "contrast-54-56"
    },
    {
      "id": 57,
      "topic": "rates",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 47
      },
      "prompt": "What does doubling time describe?",
      "choices": [
        "Time for population to become twice as large",
        "Time for every household to double its income",
        "Time for each woman to have two children",
        "Time until deaths exactly equal annual births"
      ],
      "answer": 0,
      "hint": "The measure concerns total population under an assumed growth rate.",
      "explanation": "Doubling time estimates the years needed for a population to double if its positive growth rate remains constant. It is an approximation rather than a fixed forecast.",
      "tags": [
        "doubling time"
      ],
      "math": false
    },
    {
      "id": 58,
      "topic": "rates",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 52
      },
      "prompt": "Which country would have the shortest doubling time if all three positive NIRs stayed constant?",
      "choices": [
        "Country C",
        "Country A",
        "Country B",
        "All would take equal time"
      ],
      "answer": 0,
      "hint": "Higher positive growth rates generally mean shorter doubling times.",
      "explanation": "C has the highest positive NIR. Under a constant-growth assumption, its population would double sooner than the other populations.",
      "tags": [
        "doubling time",
        "NIR"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Hypothetical constant growth rates",
        "headers": [
          "Country",
          "NIR"
        ],
        "rows": [
          [
            "A",
            "0.5%"
          ],
          [
            "B",
            "1.0%"
          ],
          [
            "C",
            "2.0%"
          ]
        ]
      }
    },
    {
      "id": 59,
      "topic": "rates",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 52
      },
      "prompt": "Why should the rule of 70 not be used to predict a doubling date for a population with negative NIR?",
      "choices": [
        "The population is not growing naturally",
        "The rule requires agricultural data",
        "The rule estimates net immigration",
        "The rule assumes no deaths occur"
      ],
      "answer": 0,
      "hint": "The doubling approximation assumes a constant positive growth rate.",
      "explanation": "A negative NIR describes natural decrease, not exponential natural growth. The rule of 70 is intended as an approximation for positive, constant growth rates.",
      "tags": [
        "doubling time",
        "natural decrease"
      ],
      "math": false
    },
    {
      "id": 60,
      "topic": "rates",
      "skill": "Calculate",
      "source": {
        "deck": "population",
        "slide": 52
      },
      "prompt": "At a constant NIR of 2%, approximately how many years would a population take to double?",
      "choices": [
        "35 years",
        "140 years",
        "70 years",
        "3.5 years"
      ],
      "answer": 0,
      "hint": "Use 70 divided by the NIR written as a percentage number.",
      "explanation": "70 ÷ 2 = about 35 years. This assumes the growth rate stays constant and gives an approximation.",
      "tags": [
        "doubling time",
        "rule of 70"
      ],
      "math": true
    },
    {
      "id": 61,
      "topic": "rates",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 43
      },
      "prompt": "Which country has natural decrease, based on the rates shown?",
      "choices": [
        "Country B",
        "Country A",
        "Country C",
        "None of these countries"
      ],
      "answer": 0,
      "hint": "Find the country where the death rate is above the birth rate.",
      "explanation": "B has more deaths than births per 1,000 residents, so its NIR is negative. The other two countries have positive or zero natural increase.",
      "tags": [
        "CBR",
        "CDR",
        "natural decrease"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Hypothetical crude rates per 1,000 people",
        "headers": [
          "Country",
          "CBR",
          "CDR"
        ],
        "rows": [
          [
            "A",
            "24",
            "8"
          ],
          [
            "B",
            "8",
            "12"
          ],
          [
            "C",
            "10",
            "10"
          ]
        ]
      }
    },
    {
      "id": 62,
      "topic": "rates",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 43
      },
      "prompt": "Which entry in this table is a natural increase rate rather than a crude rate?",
      "choices": [
        "Annual growth of 1.4%",
        "Births of 23 per 1,000 people",
        "Deaths of 9 per 1,000 people",
        "Infant deaths of 12 per 1,000 births"
      ],
      "answer": 0,
      "hint": "Look for the percentage rather than a per-1,000 rate.",
      "explanation": "NIR is expressed as an annual percentage. CBR and CDR are expressed per 1,000 total residents, while IMR uses live births.",
      "tags": [
        "NIR",
        "demographic units"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Hypothetical demographic summary",
        "headers": [
          "Measure",
          "Reported value"
        ],
        "rows": [
          [
            "CBR",
            "23 per 1,000 people"
          ],
          [
            "CDR",
            "9 per 1,000 people"
          ],
          [
            "NIR",
            "1.4%"
          ],
          [
            "IMR",
            "12 per 1,000 live births"
          ]
        ]
      }
    },
    {
      "id": 63,
      "topic": "rates",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 48
      },
      "prompt": "A disaster increases deaths while births remain similar. Which immediate effect on NIR is most likely?",
      "choices": [
        "A smaller birth–death gap",
        "A larger birth–death gap",
        "An unchanged birth–death gap",
        "A shift to immigration as the numerator"
      ],
      "answer": 0,
      "hint": "More deaths reduce births minus deaths.",
      "explanation": "A rise in deaths narrows the birth–death gap and reduces NIR, holding births constant. The size of the change determines whether NIR remains positive or becomes negative.",
      "tags": [
        "NIR",
        "environmental factors"
      ],
      "math": false
    },
    {
      "id": 64,
      "topic": "rates",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 60
      },
      "prompt": "How can education and wider reproductive choices influence fertility?",
      "choices": [
        "They can contribute to smaller families",
        "They always produce equal family sizes",
        "They determine mortality independently",
        "They remove all cultural differences"
      ],
      "answer": 0,
      "hint": "The relationship concerns choices and opportunities, not an automatic outcome.",
      "explanation": "Education, opportunities, and access to family planning can influence the timing and number of births. A country-level fertility rate does not describe every person’s choices or prove their level of equality.",
      "tags": [
        "TFR",
        "education",
        "role of women"
      ],
      "math": false
    },
    {
      "id": 65,
      "topic": "rates",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 56
      },
      "prompt": "Why is an IMR of 25 not interpreted as 25 deaths per 1,000 total residents?",
      "choices": [
        "Its denominator is live births",
        "It uses childbearing-age women",
        "It includes deaths at every age",
        "It is always a growth percentage"
      ],
      "answer": 0,
      "hint": "Different mortality measures use different populations for comparison.",
      "explanation": "IMR uses live births as the denominator and deaths before age one as the numerator. CDR uses the entire resident population and deaths at all ages.",
      "tags": [
        "IMR",
        "CDR",
        "demographic units"
      ],
      "math": false,
      "family": "contrast-48-65"
    },
    {
      "id": 66,
      "topic": "health",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 119
      },
      "prompt": "Which relationship was central to Malthus’s concern about overpopulation?",
      "choices": [
        "Population could outgrow food production",
        "Food output must always double annually",
        "Migration determines every food shortage",
        "Food demand is unrelated to population"
      ],
      "answer": 0,
      "hint": "Malthus compared the growth of people with the growth of food.",
      "explanation": "Malthus feared that population growth could outrun food supply. The lecture contrasts geometric population growth with arithmetic growth of food production.",
      "tags": [
        "Malthus",
        "overpopulation"
      ],
      "math": false
    },
    {
      "id": 67,
      "topic": "health",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 119
      },
      "prompt": "In Malthus’s original argument, how were population and food expected to grow?",
      "choices": [
        "Geometrically; arithmetically",
        "Arithmetically; geometrically",
        "At identical geometric growth rates",
        "At identical fixed annual additions"
      ],
      "answer": 0,
      "hint": "Population was the faster-growing quantity in his prediction.",
      "explanation": "Malthus predicted geometric population growth and arithmetic food-supply growth. This difference was the basis of his concern that resources would fail to keep up.",
      "tags": [
        "Malthus",
        "geometric growth"
      ],
      "math": false
    },
    {
      "id": 68,
      "topic": "health",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 119
      },
      "prompt": "Which trend in the table most closely illustrates Malthus’s concern?",
      "choices": [
        "Population rises faster than food",
        "Food rises faster than population",
        "Both quantities remain unchanged",
        "Both quantities grow by equal additions"
      ],
      "answer": 0,
      "hint": "Compare the sequences rather than calculating an exact growth rate.",
      "explanation": "The population sequence multiplies while the food sequence adds a fixed amount. The widening difference illustrates Malthus’s concern, rather than a forecast for a particular country.",
      "tags": [
        "Malthus",
        "food supply"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Illustrative model, not current world data",
        "headers": [
          "Time",
          "Population index",
          "Food index"
        ],
        "rows": [
          [
            "1",
            "4",
            "4"
          ],
          [
            "2",
            "8",
            "6"
          ],
          [
            "3",
            "16",
            "8"
          ]
        ]
      }
    },
    {
      "id": 69,
      "topic": "health",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 119
      },
      "prompt": "A community has too few resources to sustain its residents. Which concept does this most directly illustrate?",
      "choices": [
        "Overpopulation",
        "Population growth",
        "High arithmetic density",
        "Natural increase"
      ],
      "answer": 0,
      "hint": "The concept concerns population relative to available support.",
      "explanation": "Overpopulation concerns a lack of resources sufficient to sustain a population. It is not defined by a particular population total or density alone.",
      "tags": [
        "overpopulation",
        "resources"
      ],
      "math": false
    },
    {
      "id": 70,
      "topic": "health",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 120
      },
      "prompt": "Which development most directly challenges a pessimistic prediction that food supply cannot keep pace?",
      "choices": [
        "Food output increases through innovation",
        "Population pressure increases food demand",
        "More people need the same limited food",
        "The birth rate stays above the death rate"
      ],
      "answer": 0,
      "hint": "Look for a change in production capacity rather than demand alone.",
      "explanation": "Improved production can expand food supply beyond an earlier prediction. The lecture uses increases in food production as part of the criticism of Malthus.",
      "tags": [
        "Malthusian critics",
        "food production"
      ],
      "math": false
    },
    {
      "id": 71,
      "topic": "health",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 120
      },
      "prompt": "Which idea is associated with the cornucopian perspective in the slides?",
      "choices": [
        "Human ingenuity expands resources",
        "Resources are fixed",
        "Food output must decline",
        "Population prevents innovation"
      ],
      "answer": 0,
      "hint": "This perspective is more optimistic about human innovation.",
      "explanation": "Cornucopian arguments emphasize human ingenuity and the ability to expand resources and production. The slides associate this perspective with Julian Simon.",
      "tags": [
        "cornucopians",
        "Julian Simon"
      ],
      "math": false
    },
    {
      "id": 72,
      "topic": "health",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 121
      },
      "prompt": "Farmers adopt more intensive methods because population pressure increases. Which explanation best fits Boserup’s thesis?",
      "choices": [
        "Necessity stimulates agricultural change",
        "Scarcity prevents farming improvements",
        "Population growth ends food production",
        "Only population decline changes farming"
      ],
      "answer": 0,
      "hint": "Boserup treats population pressure as a possible stimulus.",
      "explanation": "Boserup linked population pressure with agricultural improvement and intensification. This offers a different response to pressure than simply expecting food production to fall behind.",
      "tags": [
        "Boserup",
        "agricultural intensification"
      ],
      "math": false
    },
    {
      "id": 73,
      "topic": "health",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 121
      },
      "prompt": "Which statement most clearly distinguishes Boserup’s thesis from Malthus’s original concern?",
      "choices": [
        "Pressure can encourage farming innovation",
        "Population growth increases demand for food",
        "Human populations require sufficient resources",
        "Food supply matters to human populations"
      ],
      "answer": 0,
      "hint": "Several statements are broadly true; choose the distinctive response to pressure.",
      "explanation": "Boserup emphasizes innovation in response to pressure. Malthus’s original concern emphasizes population outpacing the growth of food supply.",
      "tags": [
        "Boserup",
        "Malthus"
      ],
      "math": false
    },
    {
      "id": 74,
      "topic": "health",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 121
      },
      "prompt": "How do neo-Malthusian concerns extend beyond Malthus’s focus on food?",
      "choices": [
        "They include other resource limits",
        "They focus on food alone",
        "They reject resource scarcity",
        "They exclude environmental pressures"
      ],
      "answer": 0,
      "hint": "The newer concern broadens the range of resources under pressure.",
      "explanation": "Neo-Malthusians consider unsustainable use and scarcity of resources beyond food. The lecture connects these concerns with possible poverty and conflict.",
      "tags": [
        "neo-Malthusians",
        "resource scarcity"
      ],
      "math": false
    },
    {
      "id": 75,
      "topic": "health",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 121
      },
      "prompt": "An argument warns that population pressure on water, energy, and food may contribute to conflict. Which perspective fits best?",
      "choices": [
        "Neo-Malthusian",
        "Cornucopian",
        "Boserupian",
        "Malthusian food-only"
      ],
      "answer": 0,
      "hint": "The concern involves several resources, not only food production.",
      "explanation": "This broad resource-scarcity concern fits neo-Malthusian thinking. It describes a possible consequence, not an inevitable outcome for every growing population.",
      "tags": [
        "neo-Malthusians",
        "resource scarcity"
      ],
      "math": false
    },
    {
      "id": 76,
      "topic": "health",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 119
      },
      "prompt": "Which conclusion is least justified by a large population total alone?",
      "choices": [
        "The population is overpopulated",
        "Many people need food and water",
        "The total includes many individuals",
        "Resource demand deserves investigation"
      ],
      "answer": 0,
      "hint": "Assessing overpopulation requires a comparison with resources.",
      "explanation": "Population size alone does not establish whether available resources can sustain people. The relationship between the population and support capacity must also be examined.",
      "tags": [
        "overpopulation",
        "population size"
      ],
      "math": false
    },
    {
      "id": 77,
      "topic": "health",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 125
      },
      "prompt": "The epidemiologic transition primarily describes changes in what?",
      "choices": [
        "Major health threats",
        "Migration distances",
        "Arable land areas",
        "Population densities"
      ],
      "answer": 0,
      "hint": "Epidemiology concerns disease patterns in populations.",
      "explanation": "The epidemiologic transition describes changes in dominant health threats. The demographic transition instead emphasizes population patterns involving birth and death rates.",
      "tags": [
        "epidemiologic transition"
      ],
      "math": false
    },
    {
      "id": 78,
      "topic": "health",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 125
      },
      "prompt": "Which threats characterize epidemiologic stage 1 in the lecture?",
      "choices": [
        "Infectious disease and famine",
        "Delayed chronic-disease deaths",
        "Chronic disorders of aging",
        "Drug-resistant reemerging infections"
      ],
      "answer": 0,
      "hint": "The stage is called pestilence and famine.",
      "explanation": "Stage 1 is associated with high mortality from infectious and parasitic diseases and famine. The lecture uses the bubonic plague as an example.",
      "tags": [
        "epidemiologic stage 1",
        "pestilence and famine"
      ],
      "math": false
    },
    {
      "id": 79,
      "topic": "health",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 125
      },
      "prompt": "Why is the bubonic plague an appropriate example for the lecture’s first epidemiologic stage?",
      "choices": [
        "It illustrates an infectious health threat",
        "It represents delayed degenerative disease",
        "It measures the number of live births",
        "It demonstrates an agricultural-density formula"
      ],
      "answer": 0,
      "hint": "Connect the example to the type of illness emphasized in stage 1.",
      "explanation": "The plague is an infectious disease example. Stage 1 emphasizes infectious and parasitic threats rather than treatment delaying chronic-disease deaths.",
      "tags": [
        "epidemiologic stage 1",
        "bubonic plague"
      ],
      "math": false
    },
    {
      "id": 80,
      "topic": "health",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 126
      },
      "prompt": "Sanitation, nutrition, and medicine reduce infectious-disease deaths. Which epidemiologic stage is most directly illustrated?",
      "choices": [
        "Stage 2",
        "Stage 1",
        "Stage 3",
        "Possible stage 5"
      ],
      "answer": 0,
      "hint": "The lecture describes this stage as receding pandemics.",
      "explanation": "Stage 2 involves declining mortality as infectious threats recede. Sanitation, nutrition, and medicine help explain that decline.",
      "tags": [
        "epidemiologic stage 2",
        "receding pandemics"
      ],
      "math": false
    },
    {
      "id": 81,
      "topic": "health",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 126
      },
      "prompt": "Which improvement most directly supports a decline in deaths from contaminated water?",
      "choices": [
        "Better sanitation",
        "Higher fertility",
        "Denser settlement",
        "More immigration"
      ],
      "answer": 0,
      "hint": "Choose the change that addresses the route of exposure.",
      "explanation": "Improved sanitation helps reduce exposure to contaminated water. It is one of the factors the lecture gives for receding infectious-disease mortality.",
      "tags": [
        "sanitation",
        "epidemiologic stage 2"
      ],
      "math": false
    },
    {
      "id": 82,
      "topic": "health",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 126
      },
      "prompt": "Which description best fits the lecture’s definition of a pandemic?",
      "choices": [
        "Disease affecting a wide area",
        "Illness within one household",
        "A single localized cluster",
        "Any rise in mortality"
      ],
      "answer": 0,
      "hint": "The definition emphasizes geographic extent and many affected people.",
      "explanation": "A pandemic spreads over a wide geographic area and affects many people. A localized cluster is not automatically a pandemic.",
      "tags": [
        "pandemic"
      ],
      "math": false
    },
    {
      "id": 83,
      "topic": "health",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 129
      },
      "prompt": "Deaths from infectious disease become less prominent while cancer and cardiovascular disease become more prominent. Which stage fits best?",
      "choices": [
        "Epidemiologic stage 3",
        "Epidemiologic stage 1",
        "Epidemiologic stage 2",
        "Possible epidemiologic stage 5"
      ],
      "answer": 0,
      "hint": "The lecture calls this the degenerative-disease stage.",
      "explanation": "Stage 3 emphasizes chronic and degenerative disorders associated with aging. This change concerns the dominant causes of death, not the disappearance of every infection.",
      "tags": [
        "epidemiologic stage 3",
        "degenerative disease"
      ],
      "math": false
    },
    {
      "id": 84,
      "topic": "health",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 129
      },
      "prompt": "Which pair of conditions is used to illustrate degenerative diseases in the slides?",
      "choices": [
        "Cardiovascular disease and cancer",
        "Famine and severe food shortages",
        "Cholera and a contaminated pump",
        "Parasitic infection and plague"
      ],
      "answer": 0,
      "hint": "Look for chronic rather than infectious examples.",
      "explanation": "The lecture uses cardiovascular disease and cancer as degenerative-disease examples. Infectious disease and famine are associated with different parts of the model.",
      "tags": [
        "degenerative disease",
        "epidemiologic stage 3"
      ],
      "math": false
    },
    {
      "id": 85,
      "topic": "health",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 129
      },
      "prompt": "New treatments allow people with cardiovascular disease to survive longer. Which epidemiologic change does this illustrate?",
      "choices": [
        "Delayed degenerative-disease deaths",
        "Famine-dominated mortality",
        "Elimination of chronic disease",
        "Reemerging infectious-disease mortality"
      ],
      "answer": 0,
      "hint": "The illness may remain, but death occurs later.",
      "explanation": "Stage 4 emphasizes treatments that delay deaths from degenerative diseases. It does not mean that these diseases have disappeared.",
      "tags": [
        "epidemiologic stage 4",
        "delayed degenerative disease"
      ],
      "math": false
    },
    {
      "id": 86,
      "topic": "health",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 129
      },
      "prompt": "Which comparison correctly distinguishes epidemiologic stages 3 and 4?",
      "choices": [
        "Chronic disease dominates; treatment delays deaths",
        "Famine declines; infectious disease first recedes",
        "Infections dominate; food shortages increase",
        "Resistance rises; infections spread more widely"
      ],
      "answer": 0,
      "hint": "Both stages can involve chronic diseases, but the timing of death changes.",
      "explanation": "Stage 3 emphasizes degenerative diseases as major causes of death. Stage 4 emphasizes improved treatment that delays those deaths to older ages.",
      "tags": [
        "epidemiologic stage 3",
        "epidemiologic stage 4"
      ],
      "math": false
    },
    {
      "id": 87,
      "topic": "health",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 133
      },
      "prompt": "A disease becomes harder to control because the responsible microbes develop drug resistance. Which proposed stage-5 explanation fits?",
      "choices": [
        "Evolution",
        "Poverty",
        "Connections",
        "Chronic-disease treatment"
      ],
      "answer": 0,
      "hint": "The organisms are changing in ways that reduce treatment effectiveness.",
      "explanation": "The lecture identifies evolution and resistance as reasons infectious threats can reemerge. This is one rationale for a possible fifth epidemiologic stage.",
      "tags": [
        "epidemiologic stage 5",
        "drug resistance"
      ],
      "math": false
    },
    {
      "id": 88,
      "topic": "health",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 133
      },
      "prompt": "A community lacks sanitation and cannot afford needed medicines. Which explanation for continued infectious-disease vulnerability is most direct?",
      "choices": [
        "Poverty",
        "Evolution",
        "Connections",
        "Delayed degeneration"
      ],
      "answer": 0,
      "hint": "The community lacks resources for prevention and treatment.",
      "explanation": "Poverty can limit sanitation and access to medicines. The lecture identifies these resource constraints as factors in infectious-disease vulnerability.",
      "tags": [
        "poverty",
        "infectious disease"
      ],
      "math": false
    },
    {
      "id": 89,
      "topic": "health",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 133
      },
      "prompt": "An infected traveler reaches another country before symptoms appear. Which explanation for disease spread does this illustrate?",
      "choices": [
        "Increased connections",
        "Growing drug resistance",
        "Limited local resources",
        "Delayed degenerative deaths"
      ],
      "answer": 0,
      "hint": "Transportation allows people to connect distant places quickly.",
      "explanation": "Greater travel connections can move infections between places rapidly. The lecture specifically identifies transportation and air travel as important connections.",
      "tags": [
        "increased connections",
        "infectious disease"
      ],
      "math": false
    },
    {
      "id": 90,
      "topic": "health",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 133
      },
      "prompt": "Which set contains all three proposed reasons for a fifth epidemiologic stage listed in the lecture?",
      "choices": [
        "Evolution, poverty, increased connections",
        "Evolution, high TFR, agricultural density",
        "Poverty, fertile soil, replacement fertility",
        "Connections, cartograms, arithmetic density"
      ],
      "answer": 0,
      "hint": "The explanations concern changing microbes, unequal resources, and mobility.",
      "explanation": "The slides list evolution, poverty, and increased connections. These mechanisms can support the reemergence or wider spread of infectious threats.",
      "tags": [
        "epidemiologic stage 5",
        "reemerging infections"
      ],
      "math": false
    },
    {
      "id": 91,
      "topic": "health",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 133
      },
      "prompt": "Why does the lecture call epidemiologic stage 5 a possible stage?",
      "choices": [
        "It is a proposed extension",
        "All countries already occupy it",
        "It replaces all earlier threats",
        "It measures natural increase"
      ],
      "answer": 0,
      "hint": "The slides describe an argument about reemerging infectious threats.",
      "explanation": "Some analysts propose an additional stage to describe reemerging infectious disease. The model is a framework for interpreting health patterns, not proof that every country follows one fixed path.",
      "tags": [
        "epidemiologic stage 5",
        "models"
      ],
      "math": false
    },
    {
      "id": 92,
      "topic": "health",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 128
      },
      "prompt": "John Snow mapped cholera deaths clustered around a particular water pump. Which explanation did this pattern support investigating?",
      "choices": [
        "Contamination of the water source",
        "A high crude birth rate",
        "A shortage of arable land",
        "A rising share of older residents"
      ],
      "answer": 0,
      "hint": "Connect the locations of illness with the shared local exposure.",
      "explanation": "The pattern pointed to the pump’s water as a likely source of infection. The lecture uses the case to show the value of mapping disease and possible sources together.",
      "tags": [
        "John Snow",
        "cholera",
        "spatial analysis"
      ],
      "math": false
    },
    {
      "id": 93,
      "topic": "health",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 128
      },
      "prompt": "What makes Snow’s cholera example geographic rather than merely a count of deaths?",
      "choices": [
        "It relates cases to locations",
        "It records only a national total",
        "It removes local differences",
        "It assumes equal exposure everywhere"
      ],
      "answer": 0,
      "hint": "The investigation uses where cases occur and what is nearby.",
      "explanation": "Snow connected the distribution of cases with pump locations. Spatial relationships helped identify a possible environmental source that a total count alone would not reveal.",
      "tags": [
        "John Snow",
        "spatial analysis"
      ],
      "math": false
    },
    {
      "id": 94,
      "topic": "health",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 128
      },
      "prompt": "Which pump would deserve the closest investigation using the pattern in this hypothetical table?",
      "choices": [
        "Pump B",
        "Pump A",
        "Pump C",
        "All have identical case clusters"
      ],
      "answer": 0,
      "hint": "Look for the strongest concentration of nearby cases.",
      "explanation": "B has the largest nearby cluster in the table, so it deserves particular investigation. A spatial cluster is evidence to investigate a source, not a substitute for checking how exposure occurred.",
      "tags": [
        "John Snow",
        "disease clustering"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Hypothetical cholera investigation",
        "headers": [
          "Pump",
          "Nearby cases"
        ],
        "rows": [
          [
            "A",
            "4"
          ],
          [
            "B",
            "31"
          ],
          [
            "C",
            "3"
          ]
        ]
      }
    },
    {
      "id": 95,
      "topic": "health",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 143
      },
      "prompt": "According to the lecture, a major reason health conditions vary among regions is variation in what?",
      "choices": [
        "Resources for medical care",
        "Population size alone",
        "Fertility rates alone",
        "Equal disease risks everywhere"
      ],
      "answer": 0,
      "hint": "Consider the capacity to prevent and treat illness.",
      "explanation": "Regions differ in resources available to care for people who are ill. These differences can affect access to prevention, treatment, and medical facilities.",
      "tags": [
        "health-care resources",
        "regional variation"
      ],
      "math": false
    },
    {
      "id": 96,
      "topic": "health",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 143
      },
      "prompt": "Two regions have similar populations, but one has much less funding for clinics and treatment. Which concern follows most directly?",
      "choices": [
        "More limited access to care",
        "A necessary increase in NIR",
        "A guaranteed fall in fertility",
        "Unchanged treatment capacity"
      ],
      "answer": 0,
      "hint": "The question provides evidence about medical resources, not fertility.",
      "explanation": "Lower funding can constrain available facilities, medicines, and treatment. The lecture links health differences with resources available for care.",
      "tags": [
        "health-care resources",
        "access to care"
      ],
      "math": false
    },
    {
      "id": 97,
      "topic": "health",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 143
      },
      "prompt": "Which region has more physicians available relative to its population in the hypothetical chart?",
      "choices": [
        "Region A",
        "Region B",
        "Both regions are equal",
        "The chart measures total births"
      ],
      "answer": 0,
      "hint": "Both bars use physicians per 10,000 people.",
      "explanation": "A has the higher physician-to-population ratio. This is one indicator of medical resources, not a complete measure of every aspect of health care.",
      "tags": [
        "health-care resources",
        "physicians"
      ],
      "math": false,
      "visual": {
        "type": "bars",
        "caption": "Hypothetical medical-resource comparison",
        "labels": [
          "Region A",
          "Region B"
        ],
        "values": [
          30,
          6
        ],
        "unit": "physicians per 10,000 people",
        "colors": [
          "#b5a0ff",
          "#6ee7db"
        ]
      }
    },
    {
      "id": 98,
      "topic": "health",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 143
      },
      "prompt": "Which conclusion can be supported by a higher hospital-bed rate in the table?",
      "choices": [
        "A has more beds per resident",
        "A has eliminated infections",
        "B has no physicians at all",
        "B must have a higher birth rate"
      ],
      "answer": 0,
      "hint": "Limit the conclusion to the measure actually provided.",
      "explanation": "A has more beds relative to its population. The table does not establish all health outcomes, all other resources, or a particular fertility pattern.",
      "tags": [
        "health-care resources",
        "data interpretation"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Hypothetical hospital capacity",
        "headers": [
          "Region",
          "Hospital beds per 10,000 people"
        ],
        "rows": [
          [
            "A",
            "55"
          ],
          [
            "B",
            "12"
          ]
        ]
      }
    },
    {
      "id": 99,
      "topic": "health",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 144
      },
      "prompt": "Why does the lecture’s U.S. example caution against assuming all developed countries finance health care in the same way?",
      "choices": [
        "Private and public roles can differ",
        "Development fixes financing",
        "All developed care is public",
        "All developed care is private"
      ],
      "answer": 0,
      "hint": "The slides describe the United States as an exception to a broad generalization.",
      "explanation": "The lecture contrasts the relative roles of public and private payment systems. A development category does not guarantee one identical health-care financing arrangement.",
      "tags": [
        "health-care systems",
        "regional variation"
      ],
      "math": false
    },
    {
      "id": 100,
      "topic": "health",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 159
      },
      "prompt": "Why is the epidemiologic transition useful alongside other population measures?",
      "choices": [
        "It explains changing health threats",
        "It replaces all fertility measures",
        "It predicts an unchanging disease sequence",
        "It eliminates regional health differences"
      ],
      "answer": 0,
      "hint": "Birth and death totals do not by themselves identify dominant illnesses.",
      "explanation": "The epidemiologic model helps interpret changes in the major threats affecting populations. It complements demographic measures while leaving room for variation and overlapping health problems.",
      "tags": [
        "epidemiologic transition",
        "population analysis"
      ],
      "math": false
    },
    {
      "id": 101,
      "topic": "dtm",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 94
      },
      "prompt": "What does the demographic transition model mainly describe?",
      "choices": [
        "Changes in births, deaths, and the natural growth that results",
        "Changes in population density across different land areas",
        "Changes in migration distance between major urban centers",
        "Changes in sex ratios within individual age cohorts"
      ],
      "answer": 0,
      "hint": "Think about which two rates are drawn in the model.",
      "explanation": "The DTM describes changes in birth and death rates and the resulting natural increase. It is a model of demographic change, not a complete explanation of every population process.",
      "tags": [
        "DTM",
        "natural increase"
      ],
      "math": false
    },
    {
      "id": 102,
      "topic": "dtm",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 96
      },
      "prompt": "Which pattern identifies the historical first stage of the DTM?",
      "choices": [
        "High birth and death rates with little long-term growth",
        "High births and rapidly falling deaths",
        "Low births and slightly rising deaths",
        "Falling births and already low deaths"
      ],
      "answer": 0,
      "hint": "Low growth can result from two high rates balancing.",
      "explanation": "Stage 1 has high birth and death rates. Because the two rates are close, long-term natural increase is small.",
      "tags": [
        "DTM stage 1",
        "CBR",
        "CDR"
      ],
      "math": false
    },
    {
      "id": 103,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 96
      },
      "prompt": "Which DTM stage is highlighted by high births and a steeply falling death rate?",
      "choices": [
        "Stage 2",
        "Stage 1",
        "Stage 3",
        "Stage 4"
      ],
      "answer": 0,
      "hint": "Identify which curve falls before the other.",
      "explanation": "The highlighted stage is stage 2. Mortality falls before fertility falls, creating a large birth–death gap.",
      "tags": [
        "DTM stage 2",
        "medical revolution"
      ],
      "math": false,
      "visual": {
        "type": "dtm",
        "caption": "Schematic demographic transition model",
        "highlight": 2,
        "hideStage": true
      }
    },
    {
      "id": 104,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 96
      },
      "prompt": "A society has frequent epidemics and high fertility, but little sustained natural growth. Which stage best fits?",
      "choices": [
        "Stage 1",
        "Stage 2",
        "Stage 4",
        "Possible stage 5"
      ],
      "answer": 0,
      "hint": "Look at the mortality conditions as well as growth.",
      "explanation": "High births combined with high mortality fit stage 1. Small natural increase does not by itself identify a late stage.",
      "tags": [
        "DTM stage 1",
        "mortality"
      ],
      "math": false
    },
    {
      "id": 105,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 96
      },
      "prompt": "Clean water and better medicine reduce deaths while family size remains large. What is the likely immediate result?",
      "choices": [
        "The population’s rate of natural increase rises",
        "Slower growth from falling births",
        "Natural decrease from rising deaths",
        "Stable population from equal low rates"
      ],
      "answer": 0,
      "hint": "The two rates are moving farther apart.",
      "explanation": "If deaths fall while births remain high, natural increase rises. This is the main change associated with entry into stage 2.",
      "tags": [
        "DTM stage 2",
        "sanitation",
        "natural increase"
      ],
      "math": false
    },
    {
      "id": 106,
      "topic": "dtm",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 96
      },
      "prompt": "Why do the slides describe stage 2 as a period of high growth?",
      "choices": [
        "The birth rate remains high after the death rate falls",
        "Birth and death rates remain equally high",
        "Birth rates fall below the death rates",
        "Immigration replaces all natural increase"
      ],
      "answer": 0,
      "hint": "Growth depends on the gap, not simply a high rate.",
      "explanation": "Stage 2 combines high fertility with falling mortality. Births greatly exceed deaths, producing high natural increase.",
      "tags": [
        "DTM stage 2",
        "birth–death gap"
      ],
      "math": false
    },
    {
      "id": 107,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 96
      },
      "prompt": "Which change would most directly move a population away from the stage 1 pattern?",
      "choices": [
        "Death rates decline before birth rates have fallen",
        "A sustained rise in both crude rates",
        "A change in total land area alone",
        "A shift in the map projection used"
      ],
      "answer": 0,
      "hint": "Consider the first major rate change in the model.",
      "explanation": "The transition to stage 2 begins with falling death rates. Better survival allows population to grow even before family size changes.",
      "tags": [
        "DTM transition",
        "mortality"
      ],
      "math": false
    },
    {
      "id": 108,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 96
      },
      "prompt": "In the slides, the medical revolution helps explain which demographic change?",
      "choices": [
        "Declining deaths in stage 2",
        "Declining births in stage 1",
        "Rising fertility in stage 4",
        "Rising deaths in possible stage 5"
      ],
      "answer": 0,
      "hint": "Medical care mainly changes the chance of survival.",
      "explanation": "The slides connect the medical revolution with reduced mortality in many developing countries. With births still high, this contributes to rapid natural increase.",
      "tags": [
        "medical revolution",
        "DTM stage 2"
      ],
      "math": false
    },
    {
      "id": 109,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 99
      },
      "prompt": "The shaded phase shows falling births after deaths have already fallen. Which stage fits?",
      "choices": [
        "Stage 3",
        "Stage 1",
        "Stage 2",
        "Possible stage 5"
      ],
      "answer": 0,
      "hint": "Look for the narrowing gap after the mortality decline.",
      "explanation": "Stage 3 is characterized by declining birth rates. Births remain above deaths, but the gap becomes smaller.",
      "tags": [
        "DTM stage 3",
        "fertility"
      ],
      "math": false,
      "visual": {
        "type": "dtm",
        "caption": "Schematic demographic transition model",
        "highlight": 3,
        "hideStage": true
      }
    },
    {
      "id": 110,
      "topic": "dtm",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 99
      },
      "prompt": "What most clearly distinguishes stage 3 from stage 2?",
      "choices": [
        "Birth rates fall after the earlier death-rate decline",
        "Death rates return to equally high levels",
        "Birth rates become higher than in stage 1",
        "Net migration becomes part of the NIR"
      ],
      "answer": 0,
      "hint": "The important difference concerns fertility.",
      "explanation": "In stage 2, deaths fall while births stay high. In stage 3, births fall too, slowing natural increase.",
      "tags": [
        "DTM stage 2",
        "DTM stage 3"
      ],
      "math": false
    },
    {
      "id": 111,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 99
      },
      "prompt": "A country has smaller families than a generation ago, but still has more births than deaths. Which outcome fits?",
      "choices": [
        "Continued but slower natural growth",
        "Immediate natural population decrease",
        "Unchanged high fertility and mortality",
        "Zero births in all younger cohorts"
      ],
      "answer": 0,
      "hint": "Fewer births per person does not necessarily mean fewer births than deaths.",
      "explanation": "Population can continue increasing when CBR remains above CDR. The growth rate slows as their gap narrows in stage 3.",
      "tags": [
        "DTM stage 3",
        "natural increase"
      ],
      "math": false
    },
    {
      "id": 112,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 99
      },
      "prompt": "Which social change is consistent with a country entering stage 3?",
      "choices": [
        "More family planning and a preference for smaller families",
        "Widespread loss of access to medical care",
        "A return to high epidemic mortality",
        "A sharp increase in desired family size"
      ],
      "answer": 0,
      "hint": "The transition is associated with fewer births.",
      "explanation": "Family planning can contribute to smaller families and lower birth rates. The slides connect this change with stage 3.",
      "tags": [
        "DTM stage 3",
        "family planning"
      ],
      "math": false
    },
    {
      "id": 113,
      "topic": "dtm",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 99
      },
      "prompt": "CBR falls for several years, but the population keeps growing naturally. Which explanation is strongest?",
      "choices": [
        "CBR still exceeds CDR",
        "The population must have net immigration",
        "CDR must exceed the falling CBR",
        "Natural increase includes family reunification"
      ],
      "answer": 0,
      "hint": "Compare the level of each rate, not just its trend.",
      "explanation": "A falling CBR can still remain above CDR. In that situation births exceed deaths, so natural increase stays positive.",
      "tags": [
        "CBR",
        "CDR",
        "DTM stage 3"
      ],
      "math": false
    },
    {
      "id": 114,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 99
      },
      "prompt": "What would a shrinking birth–death gap most directly suggest during stage 3?",
      "choices": [
        "Natural increase slows as births and deaths grow closer",
        "A rising rate of natural increase",
        "A rising rate of international migration",
        "An immediate return to historical stage 1"
      ],
      "answer": 0,
      "hint": "The gap measures the excess of births over deaths.",
      "explanation": "A smaller positive gap means fewer people are being added naturally relative to population size. It does not mean the population must already be declining.",
      "tags": [
        "birth–death gap",
        "DTM stage 3"
      ],
      "math": false
    },
    {
      "id": 115,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 101
      },
      "prompt": "Which DTM stage is represented by the shaded low-rate, small-gap region?",
      "choices": [
        "Stage 4",
        "Stage 1",
        "Stage 2",
        "Stage 3"
      ],
      "answer": 0,
      "hint": "Both curves are low and close together.",
      "explanation": "Stage 4 has low birth and death rates and little natural increase. Total population change can still be affected by migration.",
      "tags": [
        "DTM stage 4",
        "zero population growth"
      ],
      "math": false,
      "visual": {
        "type": "dtm",
        "caption": "Schematic demographic transition model",
        "highlight": 4,
        "hideStage": true
      }
    },
    {
      "id": 116,
      "topic": "dtm",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 101
      },
      "prompt": "Which pair of conditions is typical of DTM stage 4?",
      "choices": [
        "Low fertility and mortality produce a small birth–death gap",
        "High fertility and high mortality",
        "High fertility and declining mortality",
        "Rising fertility and declining mortality"
      ],
      "answer": 0,
      "hint": "Distinguish low growth caused by low rates from low growth caused by high rates.",
      "explanation": "Stage 4 generally has low births and deaths. This differs from stage 1, where low growth results from high rates balancing.",
      "tags": [
        "DTM stage 4",
        "fertility",
        "mortality"
      ],
      "math": false
    },
    {
      "id": 117,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 101
      },
      "prompt": "A country has nearly equal low CBR and CDR, yet its population rises. Which additional factor could explain this?",
      "choices": [
        "Positive net migration",
        "A strongly negative natural increase",
        "High infant deaths replacing low mortality",
        "An absence of all international movement"
      ],
      "answer": 0,
      "hint": "The model’s birth–death balance leaves one population component unmeasured.",
      "explanation": "Immigration exceeding emigration can increase total population despite little natural increase. The DTM does not make migration part of NIR.",
      "tags": [
        "DTM stage 4",
        "net migration"
      ],
      "math": false
    },
    {
      "id": 118,
      "topic": "dtm",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 101
      },
      "prompt": "When births and deaths balance, which population component is zero?",
      "choices": [
        "Natural increase, the excess of births over deaths",
        "Total fertility rate",
        "International immigration",
        "Total population size"
      ],
      "answer": 0,
      "hint": "Identify what is obtained by comparing births and deaths.",
      "explanation": "Equal numbers of births and deaths produce zero natural increase. Population size and total population change are different concepts.",
      "tags": [
        "zero population growth",
        "natural increase"
      ],
      "math": false
    },
    {
      "id": 119,
      "topic": "dtm",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 101
      },
      "prompt": "Why is a low NIR alone insufficient to distinguish stage 1 from stage 4?",
      "choices": [
        "Both can have small birth–death gaps",
        "Both must have identical birth and death rates",
        "Both must receive equally large immigration flows",
        "Both are defined only by total population size"
      ],
      "answer": 0,
      "hint": "Rates may be close together at either high or low levels.",
      "explanation": "Stage 1 and stage 4 can both have little natural increase. The levels of CBR and CDR distinguish their very different mortality and fertility conditions.",
      "tags": [
        "DTM limitations",
        "DTM stage 1",
        "DTM stage 4"
      ],
      "math": false
    },
    {
      "id": 120,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 105
      },
      "prompt": "In the shaded late-stage region, deaths exceed births. Which description fits the proposed fifth stage?",
      "choices": [
        "Natural decrease with an aging population",
        "Rapid natural growth with high youth dependency",
        "Balanced high mortality and high fertility",
        "Rising fertility with rapidly falling mortality"
      ],
      "answer": 0,
      "hint": "Keep natural increase separate from any migration effect.",
      "explanation": "The possible fifth stage has CBR below CDR, giving negative natural increase. It is also associated with population aging.",
      "tags": [
        "possible DTM stage 5",
        "aging"
      ],
      "math": false,
      "visual": {
        "type": "dtm",
        "caption": "Schematic demographic transition model",
        "highlight": 5,
        "hideStage": true
      }
    },
    {
      "id": 121,
      "topic": "dtm",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 105
      },
      "prompt": "How should the fifth stage be presented when using this class’s DTM?",
      "choices": [
        "As a possible stage that is not universally agreed",
        "As an agreed replacement for stage 1",
        "As a period with no births or deaths",
        "As a stage defined only by emigration"
      ],
      "answer": 0,
      "hint": "The slides explicitly note disagreement among geographers.",
      "explanation": "The lecture treats stage 5 as possible rather than universally agreed. Its proposed pattern involves natural decrease and aging.",
      "tags": [
        "possible DTM stage 5",
        "model limitations"
      ],
      "math": false
    },
    {
      "id": 122,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 106
      },
      "prompt": "A country has persistently very low fertility and a rising elderly share. Which future concern fits the slides?",
      "choices": [
        "Fewer young workers supporting more older people",
        "More young dependents supporting fewer retirees",
        "Higher births automatically balancing every death",
        "A larger workforce guaranteed by lower fertility"
      ],
      "answer": 0,
      "hint": "Think about which cohorts will enter working ages.",
      "explanation": "Small younger cohorts can mean fewer future workers relative to older residents. The slides connect this pattern with possible stage 5 and pressure on support systems.",
      "tags": [
        "possible DTM stage 5",
        "elderly dependency"
      ],
      "math": false
    },
    {
      "id": 123,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 105
      },
      "prompt": "Which relationship most directly indicates natural decrease?",
      "choices": [
        "CBR is lower than CDR",
        "CBR is higher than CDR",
        "CBR is declining but above CDR",
        "CBR and CDR are equally high"
      ],
      "answer": 0,
      "hint": "Compare births with deaths rather than whether either rate is changing.",
      "explanation": "Natural decrease occurs when deaths exceed births. A declining birth rate alone is not enough to establish this.",
      "tags": [
        "natural decrease",
        "CBR",
        "CDR"
      ],
      "math": false
    },
    {
      "id": 124,
      "topic": "dtm",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 106
      },
      "prompt": "A country has negative NIR but gains population overall. Is this inconsistent with the DTM?",
      "choices": [
        "No; sufficiently positive net migration offsets the natural loss",
        "Yes; negative NIR always guarantees total decline",
        "Yes; the DTM includes immigration in birth rates",
        "No; negative NIR means that deaths are falling"
      ],
      "answer": 0,
      "hint": "Use the distinction between natural and total population change.",
      "explanation": "Negative NIR describes births minus deaths only. Sufficient net immigration can offset that natural loss.",
      "tags": [
        "possible DTM stage 5",
        "net migration"
      ],
      "math": false
    },
    {
      "id": 125,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 96
      },
      "prompt": "On the model, which feature represents the fastest natural population growth?",
      "choices": [
        "The largest positive gap between the curves",
        "The highest death-rate point before mortality falls",
        "The point where both rates become equally low",
        "The region where deaths rise above the birth rate"
      ],
      "answer": 0,
      "hint": "Look for the greatest excess of births over deaths.",
      "explanation": "Natural increase is greatest where the birth-rate curve lies farthest above the death-rate curve. In the usual schematic, that occurs in stage 2.",
      "tags": [
        "birth–death gap",
        "DTM stage 2"
      ],
      "math": false,
      "visual": {
        "type": "dtm",
        "caption": "Schematic demographic transition model"
      }
    },
    {
      "id": 126,
      "topic": "dtm",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 94
      },
      "prompt": "Which limitation of the DTM is identified in the slides?",
      "choices": [
        "Its Western European historical basis",
        "Its lack of any relationship to mortality",
        "Its exclusive focus on immigration policies",
        "Its measurement of density instead of growth"
      ],
      "answer": 0,
      "hint": "Consider the places whose experience shaped the model.",
      "explanation": "The lecture identifies Western European bias as a limitation. Other countries may experience different sequences, timing, and circumstances.",
      "tags": [
        "DTM limitations",
        "Western European bias"
      ],
      "math": false
    },
    {
      "id": 127,
      "topic": "dtm",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 94
      },
      "prompt": "What is the best response to a claim that a later DTM stage makes a country better in every way?",
      "choices": [
        "Stage numbers summarize demography, not overall quality of life",
        "Later stages guarantee equal outcomes for all citizens",
        "Earlier stages always have stronger long-term prospects",
        "A later stage proves that no health threats remain"
      ],
      "answer": 0,
      "hint": "The model simplifies population change, rather than grading entire societies.",
      "explanation": "The slides warn that a higher stage does not mean a country is simply better. DTM rates cannot establish every social condition or long-term outcome.",
      "tags": [
        "DTM limitations",
        "development"
      ],
      "math": false
    },
    {
      "id": 128,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 94
      },
      "prompt": "Two countries enter stage 3 decades apart. What would a careful geographer conclude?",
      "choices": [
        "Medical and social changes can produce different transition speeds",
        "The later country cannot use the same model",
        "Both countries must have identical birth rates",
        "The earlier country must remain in stage 3 forever"
      ],
      "answer": 0,
      "hint": "Think about the model’s simplifying assumptions.",
      "explanation": "Countries experience social, economic, and medical changes at different times and speeds. The DTM is not a calendar with equal stage durations.",
      "tags": [
        "DTM limitations",
        "transition timing"
      ],
      "math": false
    },
    {
      "id": 129,
      "topic": "dtm",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 96
      },
      "prompt": "According to the lecture, which statement about present-day stage 1 is correct?",
      "choices": [
        "No entire present-day country is classified in historical stage 1",
        "Most Western European countries remain there",
        "Every country with low NIR belongs there",
        "Every country with high CBR belongs there"
      ],
      "answer": 0,
      "hint": "The historical high-mortality pattern is important.",
      "explanation": "The slides state that no whole country is currently in stage 1. A low NIR or a high CBR alone would not identify that historical pattern.",
      "tags": [
        "DTM stage 1",
        "historical model"
      ],
      "math": false
    },
    {
      "id": 130,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 96
      },
      "prompt": "Why did reduced mortality initially increase growth rather than immediately reduce births?",
      "choices": [
        "Survival improved before fertility fell",
        "Improved survival is the same as lower fertility",
        "Mortality and fertility must always change together",
        "New medical treatments directly increased emigration"
      ],
      "answer": 0,
      "hint": "The two demographic changes do not have to occur simultaneously.",
      "explanation": "The model separates the early decline in deaths from the later decline in births. Their different timing creates stage 2’s large natural increase.",
      "tags": [
        "DTM stage 2",
        "fertility lag"
      ],
      "math": false
    },
    {
      "id": 131,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 99
      },
      "prompt": "Which country profile is most consistent with stage 3?",
      "choices": [
        "Birth rates fall while low death rates remain below them",
        "High births, high deaths, little growth",
        "Low births below deaths, negative growth",
        "High births, steeply falling deaths, rapid growth"
      ],
      "answer": 0,
      "hint": "Look for continued growth with a narrowing gap.",
      "explanation": "Stage 3 combines declining fertility with already reduced mortality. Births usually remain above deaths, so growth continues but slows.",
      "tags": [
        "DTM stage 3",
        "population profile"
      ],
      "math": false
    },
    {
      "id": 132,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 101
      },
      "prompt": "Which country in the table most closely resembles stage 4?",
      "choices": [
        "Country C",
        "Country A",
        "Country B",
        "Country D"
      ],
      "answer": 0,
      "hint": "Choose low rates with only a small difference.",
      "explanation": "Country C has low CBR and CDR that are close together. The other rows show a high-rate balance, a large positive gap, or births below deaths.",
      "tags": [
        "DTM stage 4",
        "data interpretation"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Hypothetical crude rates per 1,000 people",
        "headers": [
          "Country",
          "CBR",
          "CDR"
        ],
        "rows": [
          [
            "A",
            "40",
            "39"
          ],
          [
            "B",
            "36",
            "10"
          ],
          [
            "C",
            "11",
            "10"
          ],
          [
            "D",
            "8",
            "12"
          ]
        ]
      }
    },
    {
      "id": 133,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 96
      },
      "prompt": "Which process best connects improved sanitation with rapid natural increase?",
      "choices": [
        "Fewer deaths while births remain high",
        "Fewer births while deaths remain high",
        "More deaths while births remain low",
        "More births caused by a larger land area"
      ],
      "answer": 0,
      "hint": "Follow the effect of sanitation on mortality first.",
      "explanation": "Sanitation reduces exposure to some deadly conditions and can lower mortality. If fertility remains high, the excess of births over deaths grows.",
      "tags": [
        "sanitation",
        "DTM stage 2"
      ],
      "math": false
    },
    {
      "id": 134,
      "topic": "dtm",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 99
      },
      "prompt": "The number of births falls, but the number of deaths remains lower. Which claim should be rejected?",
      "choices": [
        "The population must already be declining naturally",
        "Natural increase may be slower than before",
        "Births still add more people than deaths remove",
        "The situation can be consistent with stage 3"
      ],
      "answer": 0,
      "hint": "The key issue is the sign of the birth–death gap.",
      "explanation": "Declining births do not prove natural decrease. As long as births exceed deaths, the population is still growing naturally.",
      "tags": [
        "DTM stage 3",
        "natural decrease misconception"
      ],
      "math": false
    },
    {
      "id": 135,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 101
      },
      "prompt": "A country has small families, low mortality, and nearly zero NIR. What stage is the best fit?",
      "choices": [
        "Stage 4",
        "Stage 1",
        "Stage 2",
        "Early stage 3"
      ],
      "answer": 0,
      "hint": "Use the levels of both rates and the size of their gap.",
      "explanation": "Low fertility and mortality with little natural increase fit stage 4. The high-rate balance of stage 1 would not fit the same profile.",
      "tags": [
        "DTM stage 4",
        "fertility"
      ],
      "math": false
    },
    {
      "id": 136,
      "topic": "dtm",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 99
      },
      "prompt": "Which curve usually begins its major decline later in the DTM?",
      "choices": [
        "The birth-rate curve",
        "The death-rate curve",
        "The arithmetic-density curve",
        "The net-migration curve"
      ],
      "answer": 0,
      "hint": "Deaths generally decline before family size changes substantially.",
      "explanation": "The birth-rate decline follows the major death-rate decline in the standard model. This later fertility change marks the transition toward stage 3.",
      "tags": [
        "DTM transition",
        "CBR"
      ],
      "math": false
    },
    {
      "id": 137,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 96
      },
      "prompt": "The slides link industrialization in Europe and North America with entry into which stage?",
      "choices": [
        "Stage 2",
        "Stage 1",
        "Stage 4",
        "Possible stage 5"
      ],
      "answer": 0,
      "hint": "Consider the stage following the historical high-death-rate period.",
      "explanation": "The lecture connects the industrial revolution with entry into stage 2. Improvements affecting survival helped lower death rates while births remained high.",
      "tags": [
        "industrial revolution",
        "DTM stage 2"
      ],
      "math": false
    },
    {
      "id": 138,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 105
      },
      "prompt": "Which pair best matches possible stage 5 rather than stage 2?",
      "choices": [
        "Negative NIR and an aging population",
        "Positive NIR and rapidly falling mortality",
        "High CBR and a large share of children",
        "High fertility and a widening positive gap"
      ],
      "answer": 0,
      "hint": "The two stages have different birth–death relationships.",
      "explanation": "Possible stage 5 has natural decrease and an older age structure. Stage 2 is associated with rapid positive natural increase.",
      "tags": [
        "possible DTM stage 5",
        "DTM stage 2"
      ],
      "math": false
    },
    {
      "id": 139,
      "topic": "dtm",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 103
      },
      "prompt": "Why can aging place pressure on tax-supported services?",
      "choices": [
        "Fewer workers may support more older residents",
        "More older residents always create more young workers",
        "Every older resident is necessarily unemployed",
        "Tax needs depend only on total land area"
      ],
      "answer": 0,
      "hint": "Compare the age groups supporting and using these services.",
      "explanation": "A larger elderly share relative to working-age adults can increase pressure on retirement and health services. The age-based comparison does not describe every individual’s employment status.",
      "tags": [
        "aging",
        "elderly dependency",
        "tax revenues"
      ],
      "math": false
    },
    {
      "id": 140,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 96
      },
      "prompt": "In the graph, which rate declines first as the high-growth phase begins?",
      "choices": [
        "The death rate",
        "The birth rate",
        "The natural increase rate",
        "The total fertility rate"
      ],
      "answer": 0,
      "hint": "Track the earlier steep downward curve.",
      "explanation": "The standard DTM shows deaths falling before births. The resulting gap produces a period of rapid natural increase.",
      "tags": [
        "DTM graph",
        "mortality"
      ],
      "math": false,
      "visual": {
        "type": "dtm",
        "caption": "Schematic demographic transition model"
      }
    },
    {
      "id": 141,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 101
      },
      "prompt": "Which conclusion follows when a stage 4 country has almost no natural increase?",
      "choices": [
        "Migration may drive much of its total change",
        "Its total population must remain exactly constant",
        "It has no births and no deaths each year",
        "Its population has returned to historical stage 1"
      ],
      "answer": 0,
      "hint": "Natural increase is only one part of population change.",
      "explanation": "Little natural increase means births and deaths are nearly balanced. Immigration and emigration can still change the population substantially.",
      "tags": [
        "DTM stage 4",
        "population change"
      ],
      "math": false
    },
    {
      "id": 142,
      "topic": "dtm",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 94
      },
      "prompt": "Which use of the DTM is most appropriate?",
      "choices": [
        "Compare patterns while considering local context",
        "Predict the exact year each country will change stages",
        "Rank all countries by an overall measure of quality",
        "Ignore cultural and political conditions everywhere"
      ],
      "answer": 0,
      "hint": "Use a model as a guide rather than a guaranteed script.",
      "explanation": "The DTM is useful for comparing broad demographic patterns. Its simplifying assumptions mean that geographers must also consider each place’s circumstances.",
      "tags": [
        "DTM limitations",
        "model interpretation"
      ],
      "math": false
    },
    {
      "id": 143,
      "topic": "dtm",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 99
      },
      "prompt": "Which table row is consistent with falling fertility and continuing natural increase?",
      "choices": [
        "Country B",
        "Country A",
        "Country C",
        "Country D"
      ],
      "answer": 0,
      "hint": "Look for births that are declining but still above deaths.",
      "explanation": "Country B’s CBR is falling and remains above its low CDR. This fits the slowing but positive growth of stage 3.",
      "tags": [
        "DTM stage 3",
        "data interpretation"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Hypothetical rate trends",
        "headers": [
          "Country",
          "CBR trend",
          "CDR pattern"
        ],
        "rows": [
          [
            "A",
            "High and steady",
            "High and steady"
          ],
          [
            "B",
            "Falling",
            "Low, below CBR"
          ],
          [
            "C",
            "Very low",
            "Above CBR"
          ],
          [
            "D",
            "High and steady",
            "Falling rapidly"
          ]
        ]
      }
    },
    {
      "id": 144,
      "topic": "dtm",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 91
      },
      "prompt": "The class lecture presents the DTM as how many established stages plus a possible extension?",
      "choices": [
        "Four stages, with a possible fifth",
        "Three stages, with a possible fourth",
        "Five stages, with an agreed sixth",
        "Two stages, with a possible third"
      ],
      "answer": 0,
      "hint": "The possible declining-population stage is the extension.",
      "explanation": "The lecture teaches four main DTM stages and discusses a possible fifth. It notes that not all human geographers agree on that additional stage.",
      "tags": [
        "DTM overview",
        "possible stage 5"
      ],
      "math": false
    },
    {
      "id": 145,
      "topic": "dtm",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 101
      },
      "prompt": "A model shows low natural growth twice. What additional evidence best separates the early and late low-growth phases?",
      "choices": [
        "Whether both crude rates are high or low",
        "Whether population is mapped at a national scale",
        "Whether the graph uses a dark or light background",
        "Whether the total population exceeds one million"
      ],
      "answer": 0,
      "hint": "The level of the rates matters as well as their difference.",
      "explanation": "The early low-growth phase has high births and deaths, while the late low-growth phase has low rates. A small gap alone does not distinguish those situations.",
      "tags": [
        "DTM stage 1",
        "DTM stage 4",
        "rate interpretation"
      ],
      "math": false,
      "visual": {
        "type": "dtm",
        "caption": "Schematic demographic transition model"
      }
    },
    {
      "id": 146,
      "topic": "pyramids",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 78
      },
      "prompt": "On the pyramid shown, what does the vertical axis represent?",
      "choices": [
        "Age cohorts",
        "Births per woman",
        "Migration distance",
        "Land area per person"
      ],
      "answer": 0,
      "hint": "Read the labels running from the bottom to the top.",
      "explanation": "The vertical axis displays age groups, with the youngest at the bottom. Each horizontal bar represents an age-sex cohort.",
      "tags": [
        "population pyramid",
        "age cohort"
      ],
      "math": false,
      "visual": {
        "type": "pyramid",
        "shape": "stable",
        "caption": "Hypothetical population: age and sex structure"
      }
    },
    {
      "id": 147,
      "topic": "pyramids",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 78
      },
      "prompt": "On a conventional population pyramid, the left and right sides usually separate which groups?",
      "choices": [
        "Males and females",
        "Children and working-age adults",
        "Immigrants and native-born residents",
        "Urban residents and rural residents"
      ],
      "answer": 0,
      "hint": "The two sides divide the population by sex.",
      "explanation": "The usual convention places males on the left and females on the right. The age axis is shared by both sides.",
      "tags": [
        "population pyramid",
        "sex composition"
      ],
      "math": false
    },
    {
      "id": 148,
      "topic": "pyramids",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 78
      },
      "prompt": "Which interpretation best fits the broad base of this pyramid?",
      "choices": [
        "High recent births and many children",
        "Low recent births and few younger residents",
        "A large elderly share and few working adults",
        "A recent loss of most childbearing-age adults"
      ],
      "answer": 0,
      "hint": "The youngest cohorts are at the bottom.",
      "explanation": "A broad base represents large younger age groups and is consistent with relatively high recent fertility. It often creates substantial youth dependency.",
      "tags": [
        "expanding pyramid",
        "youth dependency"
      ],
      "math": false,
      "visual": {
        "type": "pyramid",
        "shape": "expanding",
        "caption": "Hypothetical population: age and sex structure"
      }
    },
    {
      "id": 149,
      "topic": "pyramids",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 78
      },
      "prompt": "What does a wider bar for one age-sex group usually indicate on a percentage pyramid?",
      "choices": [
        "A larger population share",
        "A higher death rate that year",
        "A longer migration distance",
        "A greater amount of total land"
      ],
      "answer": 0,
      "hint": "The horizontal scale compares shares, not years lived.",
      "explanation": "A wider bar means that group makes up a larger percentage of the population. It does not directly measure that cohort’s death rate or migration distance.",
      "tags": [
        "population pyramid",
        "percentage"
      ],
      "math": false
    },
    {
      "id": 150,
      "topic": "pyramids",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 105
      },
      "prompt": "Which issue is most consistent with the narrow base and larger older cohorts shown?",
      "choices": [
        "High elderly dependency",
        "High youth dependency only",
        "Rapidly rising recent fertility",
        "A lack of older residents"
      ],
      "answer": 0,
      "hint": "Compare the younger groups with the middle and older groups.",
      "explanation": "The pattern suggests aging, with relatively small younger cohorts. A larger elderly share can increase support needs relative to the workforce.",
      "tags": [
        "aging pyramid",
        "elderly dependency"
      ],
      "math": false,
      "visual": {
        "type": "pyramid",
        "shape": "aging",
        "caption": "Hypothetical population: age and sex structure"
      }
    },
    {
      "id": 151,
      "topic": "pyramids",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 78
      },
      "prompt": "A more rectangular pyramid, like this one, most strongly suggests which pattern?",
      "choices": [
        "Similar-sized younger and middle cohorts",
        "Far more young children than working-age people",
        "A population composed almost entirely of retirees",
        "A sudden rise in births in the youngest cohort"
      ],
      "answer": 0,
      "hint": "Compare the base with the middle of the figure.",
      "explanation": "The younger and working-age cohorts are relatively similar in size. This is more consistent with a stable age structure than a strongly expansive triangle, though it does not prove exact growth rates.",
      "tags": [
        "stable pyramid",
        "age structure"
      ],
      "math": false,
      "visual": {
        "type": "pyramid",
        "shape": "stable",
        "caption": "Hypothetical population: age and sex structure"
      }
    },
    {
      "id": 152,
      "topic": "pyramids",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 81
      },
      "prompt": "Which ages are used as the working-age group in the conventional dependency ratio?",
      "choices": [
        "Ages 15–64",
        "Ages 0–14",
        "Ages 65 and older",
        "All ages above 14 without limit"
      ],
      "answer": 0,
      "hint": "The denominator lies between the two dependent age groups.",
      "explanation": "The conventional measure uses ages 15–64 as working age. This is an age-based approximation, not a claim that everyone in that group is employed.",
      "tags": [
        "dependency ratio",
        "working-age population"
      ],
      "math": false
    },
    {
      "id": 153,
      "topic": "pyramids",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 81
      },
      "prompt": "Which pair of age groups forms the dependent population in this quiz?",
      "choices": [
        "Ages 0–14 and 65+",
        "Ages 15–64 and 65+",
        "Ages 0–14 and 15–64",
        "Only residents who report no paid job"
      ],
      "answer": 0,
      "hint": "Include both the youngest and oldest conventional groups.",
      "explanation": "The standard age-based dependency measure adds ages 0–14 and 65+. It compares those groups with the working-age population.",
      "tags": [
        "dependency ratio",
        "dependents"
      ],
      "math": false
    },
    {
      "id": 154,
      "topic": "pyramids",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 81
      },
      "prompt": "Which population in the table has the lowest total dependency burden?",
      "choices": [
        "Population C",
        "Population A",
        "Population B",
        "Population D"
      ],
      "answer": 0,
      "hint": "All rows total 100%; compare the working-age share with the combined dependent share.",
      "explanation": "Population C has the largest working-age share and the smallest combined dependent share. It therefore has the lowest age-based dependency ratio among these examples.",
      "tags": [
        "dependency ratio",
        "age composition"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Hypothetical population shares",
        "headers": [
          "Population",
          "0–14",
          "15–64",
          "65+"
        ],
        "rows": [
          [
            "A",
            "30%",
            "60%",
            "10%"
          ],
          [
            "B",
            "35%",
            "50%",
            "15%"
          ],
          [
            "C",
            "10%",
            "80%",
            "10%"
          ],
          [
            "D",
            "20%",
            "55%",
            "25%"
          ]
        ]
      }
    },
    {
      "id": 155,
      "topic": "pyramids",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 81
      },
      "prompt": "A country has many children relative to its workforce. Which service is likely to face greater demand?",
      "choices": [
        "Primary education",
        "Retirement income only",
        "Elderly residential care only",
        "Services limited to retired adults"
      ],
      "answer": 0,
      "hint": "Identify the dependent group creating the demand.",
      "explanation": "Large younger cohorts can raise demand for schools and child-related services. This is a youth-dependency issue rather than solely an elderly-dependency issue.",
      "tags": [
        "youth dependency",
        "education"
      ],
      "math": false
    },
    {
      "id": 156,
      "topic": "pyramids",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 103
      },
      "prompt": "A rising elderly share is most likely to increase demand for which service?",
      "choices": [
        "Retirement and elder care",
        "Primary schools and nurseries only",
        "Services only for newborn infants",
        "Housing only for university students"
      ],
      "answer": 0,
      "hint": "Match the service with the growing age group.",
      "explanation": "An aging population tends to increase demand for retirement and elderly health services. The fiscal pressure depends partly on the number of working-age people available to support them.",
      "tags": [
        "elderly dependency",
        "aging"
      ],
      "math": false
    },
    {
      "id": 157,
      "topic": "pyramids",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 81
      },
      "prompt": "These countries have equal total dependency ratios. Why might their public-service priorities differ?",
      "choices": [
        "One has more children; the other has more elderly people",
        "Equal dependency ratios require identical school systems",
        "Only the older country has any dependent residents",
        "Neither country needs resources for its working-age group"
      ],
      "answer": 0,
      "hint": "The total ratio can conceal the ages of the dependents.",
      "explanation": "Country A’s dependency is mostly youthful, while B’s is mostly elderly. Equal overall ratios can therefore create different needs for schools, retirement, and health services.",
      "tags": [
        "youth dependency",
        "elderly dependency"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Hypothetical age shares; both have 50% working age",
        "headers": [
          "Country",
          "0–14",
          "15–64",
          "65+"
        ],
        "rows": [
          [
            "A",
            "40%",
            "50%",
            "10%"
          ],
          [
            "B",
            "10%",
            "50%",
            "40%"
          ]
        ]
      }
    },
    {
      "id": 158,
      "topic": "pyramids",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 103
      },
      "prompt": "Which change can increase elderly dependency even if the number of children stays similar?",
      "choices": [
        "More people surviving into old age",
        "More arable land becoming available for farming",
        "More use of short-distance daily commuting",
        "More equal-sized countries on a cartogram"
      ],
      "answer": 0,
      "hint": "Think about survival into the oldest age groups.",
      "explanation": "Longer life expectancy can increase the older population. If the older share grows relative to working-age adults, elderly dependency rises.",
      "tags": [
        "life expectancy",
        "elderly dependency"
      ],
      "math": false
    },
    {
      "id": 159,
      "topic": "pyramids",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 81
      },
      "prompt": "Why should a dependency ratio not be read as a direct unemployment rate?",
      "choices": [
        "The ratio classifies ages, not whether each individual has paid work",
        "It counts only people who applied for unemployment benefits",
        "It measures only the value of retirement payments",
        "It requires every working-age resident to have a job"
      ],
      "answer": 0,
      "hint": "The classification is based on age rather than employment records.",
      "explanation": "Some younger or older people work, and some working-age people do not. The demographic ratio is an age-structure indicator rather than an actual labor-force measure.",
      "tags": [
        "dependency ratio",
        "working-age population"
      ],
      "math": false
    },
    {
      "id": 160,
      "topic": "pyramids",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 78
      },
      "prompt": "What future effect is consistent with the large younger cohorts in this pyramid?",
      "choices": [
        "Large young cohorts may grow into childbearing-age cohorts",
        "The population must immediately stop having births",
        "The elderly share must already exceed the youth share",
        "The country must already have a negative NIR"
      ],
      "answer": 0,
      "hint": "Follow large cohorts upward as time passes.",
      "explanation": "Large young cohorts can later enter working and childbearing ages. This age structure can contribute to population momentum, rather than guaranteeing any exact future rate.",
      "tags": [
        "expanding pyramid",
        "population momentum"
      ],
      "math": false,
      "visual": {
        "type": "pyramid",
        "shape": "expanding",
        "caption": "Hypothetical population: age and sex structure"
      }
    },
    {
      "id": 161,
      "topic": "pyramids",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 84
      },
      "prompt": "A sex ratio is conventionally expressed as which comparison?",
      "choices": [
        "Males per 100 females",
        "Females per 1,000 live births",
        "Children per 100 working-age adults",
        "Deaths per 1,000 total residents"
      ],
      "answer": 0,
      "hint": "Identify the two groups in the numerator and denominator.",
      "explanation": "The sex ratio compares the number of males with every 100 females. It is not the percentage of the population that is male.",
      "tags": [
        "sex ratio"
      ],
      "math": false
    },
    {
      "id": 162,
      "topic": "pyramids",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 84
      },
      "prompt": "Why might female bars extend farther than male bars in the oldest cohorts?",
      "choices": [
        "Women often survive to older ages",
        "The female side counts all residents twice",
        "The male side shows births rather than population",
        "More young boys necessarily lower female life expectancy"
      ],
      "answer": 0,
      "hint": "Think about differences in longevity.",
      "explanation": "The slides connect a larger female share at old ages with longer female life expectancy. Sex ratios can differ from one age cohort to another.",
      "tags": [
        "sex ratio",
        "life expectancy"
      ],
      "math": false
    },
    {
      "id": 163,
      "topic": "pyramids",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 103
      },
      "prompt": "The small younger cohorts in this pyramid suggest which possible workforce concern?",
      "choices": [
        "Fewer entrants as current workers age",
        "An immediate surplus of newborn workers",
        "A guarantee of rising labor-force numbers",
        "No relationship between cohorts and future labor"
      ],
      "answer": 0,
      "hint": "Today’s younger groups become tomorrow’s working-age groups.",
      "explanation": "Small younger cohorts may produce fewer future workers as older cohorts retire. This can increase pressure on the population supporting older residents.",
      "tags": [
        "aging pyramid",
        "future workforce"
      ],
      "math": false,
      "visual": {
        "type": "pyramid",
        "shape": "aging",
        "caption": "Hypothetical population: age and sex structure"
      }
    },
    {
      "id": 164,
      "topic": "pyramids",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 78
      },
      "prompt": "Which feature best supports an inference of high recent fertility?",
      "choices": [
        "A broad youngest-age base",
        "A large elderly share alone",
        "A bulge among retired women",
        "A narrow youngest-age base"
      ],
      "answer": 0,
      "hint": "Births first appear in the bottom cohorts.",
      "explanation": "High recent births produce larger young cohorts and a broader base. Older cohorts mainly reflect earlier births, survival, and movement over time.",
      "tags": [
        "population pyramid",
        "fertility"
      ],
      "math": false
    },
    {
      "id": 165,
      "topic": "pyramids",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 78
      },
      "prompt": "Why are the youngest cohorts drawn at the bottom of a conventional pyramid?",
      "choices": [
        "Age increases upward on the vertical axis",
        "The bottom measures only people who have migrated",
        "The horizontal axis lists ages from low to high",
        "The oldest cohorts are shown by the longest bars"
      ],
      "answer": 0,
      "hint": "Use the axis convention taught in the slides.",
      "explanation": "Age cohorts are arranged vertically from youngest to oldest. Bar width shows the size or share of each age-sex group.",
      "tags": [
        "population pyramid",
        "age axis"
      ],
      "math": false
    },
    {
      "id": 166,
      "topic": "pyramids",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 103
      },
      "prompt": "A population’s base contracts while older cohorts become relatively larger. Which long-term change does this show?",
      "choices": [
        "Population aging",
        "A rise in infant mortality by definition",
        "A guaranteed increase in recent births",
        "An expansion of the youngest cohorts"
      ],
      "answer": 0,
      "hint": "The balance is shifting toward older age groups.",
      "explanation": "Smaller younger cohorts and larger older cohorts indicate an aging age structure. The lecture uses Japan’s changing pyramid to illustrate this concern.",
      "tags": [
        "population aging",
        "Japan"
      ],
      "math": false,
      "visual": {
        "type": "pyramid",
        "shape": "aging",
        "caption": "Hypothetical population: age and sex structure"
      }
    },
    {
      "id": 167,
      "topic": "pyramids",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 78
      },
      "prompt": "Two percentage pyramids have the same shape. What can be concluded about their total populations?",
      "choices": [
        "The shapes alone do not reveal their totals",
        "Both countries must have the same total population",
        "The broader country on a map must have more people",
        "The country with more females must have twice the total"
      ],
      "answer": 0,
      "hint": "Percentages describe composition, not absolute size.",
      "explanation": "Identical percentage distributions can describe populations with very different totals. A total population figure is needed to compare absolute cohort sizes.",
      "tags": [
        "percentage pyramid",
        "scale"
      ],
      "math": false
    },
    {
      "id": 168,
      "topic": "pyramids",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 81
      },
      "prompt": "Which statement best describes a high dependency ratio?",
      "choices": [
        "Many dependents relative to working-age people",
        "Many working-age people relative to dependents",
        "Many immigrants relative to departing emigrants",
        "Many farmers relative to the total arable land"
      ],
      "answer": 0,
      "hint": "Focus on the relationship between the numerator and denominator.",
      "explanation": "A high ratio means a large conventional dependent population compared with working ages. It can result from many children, many elderly people, or both.",
      "tags": [
        "dependency ratio"
      ],
      "math": false
    },
    {
      "id": 169,
      "topic": "pyramids",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 78
      },
      "prompt": "A university town has the age profile shown. What is the best explanation for its large 20–24 cohort?",
      "choices": [
        "Student in-migration",
        "A very high birth rate during the current year",
        "An unusually large elderly retirement population",
        "A sudden increase in agricultural employment only"
      ],
      "answer": 0,
      "hint": "Consider which local institution attracts this age group.",
      "explanation": "A university can attract young adults and create a cohort bulge. Current births would appear in the youngest group, not among people in their twenties.",
      "tags": [
        "age structure",
        "local variation",
        "migration"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Hypothetical town: share in selected cohorts",
        "headers": [
          "Age group",
          "Population share"
        ],
        "rows": [
          [
            "0–4",
            "4%"
          ],
          [
            "10–14",
            "4%"
          ],
          [
            "20–24",
            "22%"
          ],
          [
            "30–34",
            "5%"
          ],
          [
            "65–69",
            "3%"
          ]
        ]
      }
    },
    {
      "id": 170,
      "topic": "pyramids",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 79
      },
      "prompt": "Why might a pyramid contain an indentation in a particular cohort rather than a smooth triangle?",
      "choices": [
        "Past events affected that cohort’s size",
        "Every age group must have an equal birth rate",
        "A pyramid can display only random differences",
        "All indentations prove present-day high fertility"
      ],
      "answer": 0,
      "hint": "Age structure records the effects of events over time.",
      "explanation": "A cohort’s size can reflect historical births, deaths, or migration. The slides compare national pyramids to show that real age structures need not be perfectly smooth.",
      "tags": [
        "cohort",
        "population history"
      ],
      "math": false
    },
    {
      "id": 171,
      "topic": "pyramids",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 78
      },
      "prompt": "A town’s pyramid differs from its national pyramid. Which explanation is most reasonable?",
      "choices": [
        "Local age-selective migration can alter composition",
        "Every local population must copy the national average",
        "National pyramids include only residents of large cities",
        "Local pyramids measure land while national ones measure people"
      ],
      "answer": 0,
      "hint": "Think about colleges, retirement communities, and other local attractions.",
      "explanation": "Different places attract different groups, so local age structures can differ from a national average. This is an example of variation with scale.",
      "tags": [
        "population pyramid",
        "regional variation"
      ],
      "math": false
    },
    {
      "id": 172,
      "topic": "pyramids",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 84
      },
      "prompt": "Country A has a sex ratio of 120 and Country B has a sex ratio of 95. Which comparison is correct?",
      "choices": [
        "A has more males per 100 females than B",
        "B has more males per 100 females than A",
        "Both have equal numbers of males and females",
        "A necessarily has the larger total population"
      ],
      "answer": 0,
      "hint": "Both ratios use the same female reference group.",
      "explanation": "A ratio of 120 means 120 males per 100 females, compared with B’s 95. These ratios describe composition, not the countries’ total sizes.",
      "tags": [
        "sex ratio",
        "comparison"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Hypothetical sex ratios",
        "headers": [
          "Country",
          "Males per 100 females"
        ],
        "rows": [
          [
            "A",
            "120"
          ],
          [
            "B",
            "95"
          ]
        ]
      }
    },
    {
      "id": 173,
      "topic": "pyramids",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 85
      },
      "prompt": "The slides discuss a strong preference for sons in some societies. Which demographic measure could reflect an imbalance associated with that preference?",
      "choices": [
        "The sex ratio",
        "The arithmetic density",
        "The distance of migration",
        "The total land area"
      ],
      "answer": 0,
      "hint": "Look for the measure comparing male and female populations.",
      "explanation": "Sex ratios describe the balance between males and females. The slides connect gender preferences with demographic imbalances, without implying every family in a country has the same preference.",
      "tags": [
        "sex ratio",
        "gender preference"
      ],
      "math": false
    },
    {
      "id": 174,
      "topic": "pyramids",
      "skill": "Calculate",
      "source": {
        "deck": "population",
        "slide": 81
      },
      "prompt": "Using the town’s age groups, what is the total dependency ratio?",
      "choices": [
        "50 dependents per 100 working-age people",
        "33 dependents per 100 working-age people",
        "40 dependents per 100 working-age people",
        "80 dependents per 100 working-age people"
      ],
      "answer": 0,
      "hint": "Add the young and elderly groups, then divide by working age and multiply by 100.",
      "explanation": "The dependent population is 30 + 10 = 40. The ratio is 40 ÷ 80 × 100 = 50 dependents per 100 working-age people.",
      "tags": [
        "dependency ratio",
        "calculation"
      ],
      "math": true,
      "visual": {
        "type": "table",
        "caption": "Hypothetical town: residents by age",
        "headers": [
          "Age group",
          "Residents"
        ],
        "rows": [
          [
            "0–14",
            "30"
          ],
          [
            "15–64",
            "80"
          ],
          [
            "65+",
            "10"
          ]
        ]
      }
    },
    {
      "id": 175,
      "topic": "pyramids",
      "skill": "Calculate",
      "source": {
        "deck": "population",
        "slide": 84
      },
      "prompt": "A population has 1,200 males and 1,000 females. What is its sex ratio?",
      "choices": [
        "120 males per 100 females",
        "83 males per 100 females",
        "200 males per 100 females",
        "55 males per 100 females"
      ],
      "answer": 0,
      "hint": "Divide males by females and multiply by 100.",
      "explanation": "1,200 ÷ 1,000 × 100 = 120 males per 100 females. This is a ratio, not the percentage of the total population that is male.",
      "tags": [
        "sex ratio",
        "calculation"
      ],
      "math": true
    },
    {
      "id": 176,
      "topic": "pyramids",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 81
      },
      "prompt": "Which change would tend to lower an age-based dependency ratio, all else equal?",
      "choices": [
        "A larger working-age share",
        "A larger elderly share",
        "A larger dependent-child share",
        "A smaller working-age share"
      ],
      "answer": 0,
      "hint": "Consider how a larger denominator changes the relationship.",
      "explanation": "If working-age people become a larger share relative to dependents, the ratio falls. A lower ratio does not by itself guarantee employment or economic prosperity.",
      "tags": [
        "dependency ratio",
        "working-age share"
      ],
      "math": false
    },
    {
      "id": 177,
      "topic": "pyramids",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 81
      },
      "prompt": "Which country has the heavier age-based support burden in the table?",
      "choices": [
        "Country B",
        "Country A",
        "They have the same burden",
        "The figures cannot compare dependency"
      ],
      "answer": 0,
      "hint": "The ratios already use the same working-age reference group.",
      "explanation": "B has 90 conventional dependents per 100 working-age people, compared with A’s 45. It therefore has the larger dependency ratio.",
      "tags": [
        "dependency ratio",
        "support burden"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Hypothetical dependency ratios",
        "headers": [
          "Country",
          "Dependents per 100 working-age people"
        ],
        "rows": [
          [
            "A",
            "45"
          ],
          [
            "B",
            "90"
          ]
        ]
      }
    },
    {
      "id": 178,
      "topic": "pyramids",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 78
      },
      "prompt": "A percentage-based pyramid shows the share of children. What additional figure is needed to find their number?",
      "choices": [
        "The country’s total population",
        "Each country’s total land area",
        "Each country’s current net migration alone",
        "Each country’s average migration distance"
      ],
      "answer": 0,
      "hint": "A percentage must be applied to a total to find a count.",
      "explanation": "A percentage-based pyramid gives population shares, not absolute counts. The total population is needed to convert the child share into a number of children.",
      "tags": [
        "population pyramid",
        "absolute and relative measures"
      ],
      "math": false,
      "visual": {
        "type": "pyramid",
        "shape": "stable",
        "caption": "Hypothetical population: age and sex structure"
      }
    },
    {
      "id": 179,
      "topic": "pyramids",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 103
      },
      "prompt": "Why is age composition useful when planning services rather than using total population alone?",
      "choices": [
        "Different age groups need different services",
        "Every resident requires identical services at all ages",
        "Total population directly reveals every cohort’s size",
        "The age structure remains fixed as people grow older"
      ],
      "answer": 0,
      "hint": "Compare a young community with a retirement community of equal size.",
      "explanation": "Communities of equal total size can have very different age structures. Knowing the age mix helps anticipate school, employment, retirement, and health-service needs.",
      "tags": [
        "age composition",
        "service planning"
      ],
      "math": false
    },
    {
      "id": 180,
      "topic": "pyramids",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 78
      },
      "prompt": "What is an age cohort in a population pyramid?",
      "choices": [
        "The people within a defined age interval, such as ages 20–24",
        "Residents following a particular migration route",
        "All households living in a single city district",
        "Farmers using a particular unit of arable land"
      ],
      "answer": 0,
      "hint": "Each horizontal bar groups people by age and sex.",
      "explanation": "An age cohort is a group within a particular age interval. Population pyramids show separate male and female bars for each cohort.",
      "tags": [
        "age cohort",
        "population pyramid"
      ],
      "math": false
    },
    {
      "id": 181,
      "topic": "policies",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 108
      },
      "prompt": "A government offers cash benefits when families have additional children. What is the policy’s intended classification?",
      "choices": [
        "Pronatalist",
        "Antinatalist",
        "A net-migration measure",
        "A physiological-density measure"
      ],
      "answer": 0,
      "hint": "Classify the policy by the direction in which it aims to change births.",
      "explanation": "Pronatalist policies encourage people to have more children. Benefits and tax incentives are examples in the lecture.",
      "tags": [
        "pronatalist policy",
        "birth incentives"
      ],
      "math": false
    },
    {
      "id": 182,
      "topic": "policies",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 108
      },
      "prompt": "A government expands contraception with the goal of lowering fertility. Which classification fits its intended effect?",
      "choices": [
        "Antinatalist",
        "Pronatalist",
        "An immigration quota",
        "A sex-ratio measure"
      ],
      "answer": 0,
      "hint": "Focus on the stated goal rather than the service’s name alone.",
      "explanation": "An antinatalist approach aims to reduce fertility or population growth. The lecture identifies contraception and education as ways to reduce birth rates.",
      "tags": [
        "antinatalist policy",
        "contraception"
      ],
      "math": false
    },
    {
      "id": 183,
      "topic": "policies",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 61
      },
      "prompt": "Why might a country with persistently low fertility adopt a pronatalist policy?",
      "choices": [
        "To increase future younger cohorts",
        "To reduce the number of future workers",
        "To raise the existing crude death rate",
        "To eliminate all international migration"
      ],
      "answer": 0,
      "hint": "Connect low fertility with the size of future generations.",
      "explanation": "Low fertility can leave smaller younger cohorts and a smaller future workforce. Pronatalist incentives attempt to encourage births, although their success is not guaranteed.",
      "tags": [
        "pronatalist policy",
        "low fertility",
        "future workforce"
      ],
      "math": false
    },
    {
      "id": 184,
      "topic": "policies",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 108
      },
      "prompt": "Which pair of approaches to lowering birth rates is emphasized in the lecture?",
      "choices": [
        "Improved education and health care, plus access to contraception",
        "Population cartograms; arithmetic density",
        "Retirement benefits; additional birth bonuses",
        "Internal migration; larger family subsidies"
      ],
      "answer": 0,
      "hint": "One approach changes opportunities and conditions; the other expands control over pregnancy.",
      "explanation": "The slides emphasize improving education and health care and providing contraception. These approaches can work through different mechanisms and on different time scales.",
      "tags": [
        "family planning",
        "education",
        "health care"
      ],
      "math": false
    },
    {
      "id": 185,
      "topic": "policies",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 108
      },
      "prompt": "Why can expanding contraception have a more immediate effect on fertility than broad economic development?",
      "choices": [
        "It directly increases control over pregnancy",
        "It immediately changes every cultural belief",
        "It directly increases the number of elderly people",
        "It removes the need for all education programs"
      ],
      "answer": 0,
      "hint": "Consider how closely the policy acts on childbearing decisions.",
      "explanation": "Contraception directly affects the ability to prevent or time pregnancies. Education and economic changes can also affect fertility, but their wider effects may take longer.",
      "tags": [
        "contraception",
        "fertility policy"
      ],
      "math": false
    },
    {
      "id": 186,
      "topic": "policies",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 108
      },
      "prompt": "Why might the same family-planning program be received differently in two regions?",
      "choices": [
        "Cultural and religious attitudes differ",
        "All families in each region think identically",
        "Regional variation affects only arithmetic density",
        "Program access guarantees an identical fertility change"
      ],
      "answer": 0,
      "hint": "The slides discuss social context as well as policy design.",
      "explanation": "Family-size preferences and beliefs can influence acceptance of family planning. Responses also vary within regions, so a policy should not be treated as having a uniform effect on everyone.",
      "tags": [
        "family planning",
        "cultural variation"
      ],
      "math": false
    },
    {
      "id": 187,
      "topic": "policies",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 101
      },
      "prompt": "Which demographic trend is consistent with expanded education and employment opportunities for women?",
      "choices": [
        "Later childbearing and smaller families",
        "A guaranteed increase in every family’s births",
        "An automatic rise in deaths above births",
        "An immediate disappearance of all gender inequality"
      ],
      "answer": 0,
      "hint": "Think about how opportunities can influence choices rather than dictate them.",
      "explanation": "Education, work opportunities, and family planning can contribute to later childbearing and fewer children. These are relationships, not guarantees about every individual.",
      "tags": [
        "role of women",
        "fertility",
        "education"
      ],
      "math": false
    },
    {
      "id": 188,
      "topic": "policies",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 108
      },
      "prompt": "What is the main distinction between pronatalist and antinatalist policies?",
      "choices": [
        "Whether their goal is to increase or to reduce the number of births",
        "Their method of calculating migration distance",
        "Their requirement to change the sex ratio",
        "Their use of total rather than arable land"
      ],
      "answer": 0,
      "hint": "Compare the direction of the population goal.",
      "explanation": "Pronatalist policies encourage births, while antinatalist policies seek to reduce them. Different governments can use different methods to pursue those goals.",
      "tags": [
        "pronatalist policy",
        "antinatalist policy"
      ],
      "math": false
    },
    {
      "id": 189,
      "topic": "policies",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 103
      },
      "prompt": "Why would a birth incentive not immediately solve a shortage of working-age adults?",
      "choices": [
        "Newborns take years to reach working ages",
        "Newborns are already part of the working-age group",
        "More births instantly reduce elderly health needs",
        "A birth incentive immediately changes past cohort sizes"
      ],
      "answer": 0,
      "hint": "Consider the time needed for a new cohort to age.",
      "explanation": "A larger birth cohort can affect the future workforce but does not supply adult workers immediately. Age-structure policies often involve long time horizons.",
      "tags": [
        "pronatalist policy",
        "age structure",
        "policy time lag"
      ],
      "math": false
    },
    {
      "id": 190,
      "topic": "policies",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 108
      },
      "prompt": "Country A seeks fewer births; Country B seeks more births. Which pairing correctly matches their stated goals?",
      "choices": [
        "A: antinatalist; B: pronatalist",
        "A: pronatalist; B: antinatalist",
        "A: immigration quota; B: net migration",
        "A: physiological density; B: arithmetic density"
      ],
      "answer": 0,
      "hint": "Use the prefixes to connect each policy with its goal.",
      "explanation": "Antinatalist approaches seek to reduce births, while pronatalist approaches encourage them. The classification concerns intent rather than whether the policy ultimately succeeds.",
      "tags": [
        "population policy",
        "policy goals"
      ],
      "math": false
    },
    {
      "id": 191,
      "topic": "policies",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 107
      },
      "prompt": "Which unintended consequence is connected with China’s one-child policy example in the slides?",
      "choices": [
        "A smaller future workforce relative to the elderly",
        "A permanently larger young population than before",
        "An immediate end to population aging everywhere",
        "A guarantee that every older adult remains employed"
      ],
      "answer": 0,
      "hint": "Follow smaller birth cohorts forward through the age structure.",
      "explanation": "The lecture connects the policy with a projected shortage of working-age people supporting an older population. A policy can meet one goal while creating later demographic challenges.",
      "tags": [
        "one-child policy",
        "aging",
        "unintended consequences"
      ],
      "math": false
    },
    {
      "id": 192,
      "topic": "policies",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 107
      },
      "prompt": "A policy reduces births for many years. Why should planners examine its later effects as well as the initial reduction?",
      "choices": [
        "Smaller cohorts will age into the workforce",
        "The policy’s initial goal proves all outcomes are beneficial",
        "A lower birth rate guarantees identical age groups",
        "Later age structure is unrelated to earlier births"
      ],
      "answer": 0,
      "hint": "Today’s births help determine tomorrow’s age composition.",
      "explanation": "Smaller birth cohorts eventually become smaller groups of working-age adults. The later balance between workers and elderly residents can matter even if lowering births was the original goal.",
      "tags": [
        "antinatalist policy",
        "age composition"
      ],
      "math": false
    },
    {
      "id": 193,
      "topic": "policies",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 61
      },
      "prompt": "Replacement-level fertility of about 2.1 in low-mortality settings is a value of which measure?",
      "choices": [
        "Total fertility rate",
        "Natural increase rate",
        "Crude death rate",
        "Elderly dependency ratio"
      ],
      "answer": 0,
      "hint": "The unit is children per woman, not annual population percent.",
      "explanation": "Replacement-level fertility concerns TFR, measured in children per woman. It should not be confused with a 2.1% NIR, despite inconsistent wording in the slides.",
      "tags": [
        "replacement-level fertility",
        "TFR"
      ],
      "math": false
    },
    {
      "id": 194,
      "topic": "policies",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 108
      },
      "prompt": "Which action is most clearly designed to encourage births rather than discourage them?",
      "choices": [
        "Tax concessions for additional children",
        "Expanded access to pregnancy prevention",
        "A campaign encouraging smaller family size",
        "Incentives specifically intended to reduce births"
      ],
      "answer": 0,
      "hint": "Look for a benefit linked to having more children.",
      "explanation": "The lecture describes financial incentives as pronatalist tools. A policy’s stated goal and design help identify its intended effect on births.",
      "tags": [
        "pronatalist policy",
        "tax incentives"
      ],
      "math": false
    },
    {
      "id": 195,
      "topic": "policies",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 103
      },
      "prompt": "A country responds to aging only by expanding primary schools. Which demographic need has it most directly overlooked?",
      "choices": [
        "Support for a growing elderly share",
        "The need to measure every child’s migration distance",
        "The requirement that all retirees return to work",
        "A guaranteed increase in the number of newborns"
      ],
      "answer": 0,
      "hint": "Match the service with the age group that is expanding.",
      "explanation": "Aging tends to raise demand for retirement and elderly health support. Planning should consider the age mix, not just services aimed at young cohorts.",
      "tags": [
        "population aging",
        "service planning"
      ],
      "math": false
    },
    {
      "id": 196,
      "topic": "policies",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 111
      },
      "prompt": "Which country is used in the lecture as an example of combining contraception and education in an antinatalist approach?",
      "choices": [
        "Rwanda",
        "Singapore",
        "Tanzania",
        "Denmark"
      ],
      "answer": 0,
      "hint": "Choose the example the slide pairs with reducing fertility.",
      "explanation": "The slide uses Rwanda as its example of an antinatalist approach combining contraception and education. This question identifies the class example rather than a current ranking of policy success.",
      "tags": [
        "Rwanda",
        "antinatalist policy",
        "education"
      ],
      "math": false
    },
    {
      "id": 197,
      "topic": "policies",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 111
      },
      "prompt": "The lecture’s Tanzania example includes paternity leave and free education as pronatalist measures. What is the intended demographic goal?",
      "choices": [
        "Encourage births by reducing some costs or burdens of parenthood",
        "Discourage additional births",
        "Reduce survival into old age",
        "Restrict movement across regions"
      ],
      "answer": 0,
      "hint": "The question concerns the stated policy category in the lecture.",
      "explanation": "The slide presents these benefits as pronatalist measures intended to encourage births. Providing support to parents is a different goal from discouraging family growth.",
      "tags": [
        "Tanzania",
        "pronatalist policy",
        "parental support"
      ],
      "math": false
    },
    {
      "id": 198,
      "topic": "policies",
      "skill": "Apply",
      "source": {
        "deck": "population",
        "slide": 111
      },
      "prompt": "Why would the slide’s low-fertility Singapore example be associated with pronatalist measures?",
      "choices": [
        "The government seeks more births",
        "The country must have high youth dependency",
        "The government seeks fewer childbearing-age residents",
        "The country’s fertility rate is a measure of migration"
      ],
      "answer": 0,
      "hint": "Low fertility and birth incentives can be connected policy concerns.",
      "explanation": "The lecture links low fertility with measures intended to encourage births. The policy goal is to affect future cohorts, not to redefine fertility as migration.",
      "tags": [
        "Singapore",
        "pronatalist policy",
        "low fertility"
      ],
      "math": false
    },
    {
      "id": 199,
      "topic": "policies",
      "skill": "Analyze",
      "source": {
        "deck": "population",
        "slide": 101
      },
      "prompt": "Which conclusion about women’s opportunities and fertility is most defensible?",
      "choices": [
        "Greater opportunities can contribute to lower fertility",
        "Employment determines every woman’s exact family size",
        "Low fertility proves all gender inequalities have ended",
        "A single NIR reveals all social conditions in a country"
      ],
      "answer": 0,
      "hint": "Distinguish a general relationship from an absolute claim.",
      "explanation": "The slides connect changing roles and opportunities with fertility decline. A demographic rate alone cannot establish every person’s choices or a society’s complete level of equality.",
      "tags": [
        "role of women",
        "fertility",
        "demographic interpretation"
      ],
      "math": false
    },
    {
      "id": 200,
      "topic": "policies",
      "skill": "Recall",
      "source": {
        "deck": "population",
        "slide": 108
      },
      "prompt": "Why should a policy be called pronatalist or antinatalist based on its purpose rather than its guaranteed result?",
      "choices": [
        "Demographic policies can have results that differ from their goals",
        "Every pronatalist measure succeeds equally everywhere",
        "Policy labels are determined only by the country’s area",
        "Antinatalist measures always eliminate population growth"
      ],
      "answer": 0,
      "hint": "The category describes the direction a government tries to encourage.",
      "explanation": "The labels describe whether a policy aims to encourage or reduce births. Outcomes depend on context, and a policy can have unintended consequences.",
      "tags": [
        "population policy",
        "policy intent",
        "policy outcomes"
      ],
      "math": false
    },
    {
      "id": 201,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 9
      },
      "prompt": "Which feature distinguishes migration from a short visit?",
      "choices": [
        "A permanent change of residence",
        "A journey across a national border",
        "A trip covering a long distance",
        "A movement prompted by employment"
      ],
      "answer": 0,
      "hint": "Focus on how residence changes, rather than the distance traveled.",
      "explanation": "Migration involves a lasting change in residence. A long journey or a border crossing can still be only a visit.",
      "tags": [
        "migration",
        "mobility"
      ],
      "math": false
    },
    {
      "id": 202,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 8
      },
      "prompt": "A student takes the same bus to school each morning and returns home. Which term best describes this movement?",
      "choices": [
        "Circulation",
        "Internal migration",
        "Interregional migration",
        "International migration"
      ],
      "answer": 0,
      "hint": "The trip repeats without changing the student’s home.",
      "explanation": "Circulation is short-term or repetitive mobility. Commuting does not permanently relocate the student.",
      "tags": [
        "circulation",
        "mobility"
      ],
      "math": false
    },
    {
      "id": 203,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 9
      },
      "prompt": "A nurse leaves Peru and settles in Canada. From Peru’s perspective, the nurse is what?",
      "choices": [
        "An emigrant",
        "An immigrant",
        "An internal migrant",
        "An asylum seeker"
      ],
      "answer": 0,
      "hint": "Take the perspective of the place being left.",
      "explanation": "An emigrant moves out of a place. The same nurse is an immigrant from Canada’s perspective.",
      "tags": [
        "emigration",
        "immigration"
      ],
      "math": false
    },
    {
      "id": 204,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 9
      },
      "prompt": "A family moves permanently from Morocco to Spain. Which term describes its arrival from Spain’s perspective?",
      "choices": [
        "Immigration",
        "Emigration",
        "Circulation",
        "Counterurbanization"
      ],
      "answer": 0,
      "hint": "Think of movement into a destination.",
      "explanation": "Immigration means migration into a place. Emigration describes departure from the origin.",
      "tags": [
        "immigration",
        "emigration"
      ],
      "math": false
    },
    {
      "id": 205,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 8
      },
      "prompt": "Which term includes commuting, shopping trips, and permanent relocation?",
      "choices": [
        "Mobility",
        "Circulation",
        "Immigration",
        "Chain migration"
      ],
      "answer": 0,
      "hint": "Choose the broad category rather than one specific type of movement.",
      "explanation": "Mobility covers all forms of movement. Circulation and migration are more specific categories within it.",
      "tags": [
        "mobility",
        "circulation"
      ],
      "math": false
    },
    {
      "id": 206,
      "topic": "migration",
      "skill": "Analyze",
      "source": {
        "deck": "migration",
        "slide": 9
      },
      "prompt": "A town has residents moving in and other residents moving out. What can a geographer conclude?",
      "choices": [
        "Migration flows can run both ways",
        "The town must have zero net migration",
        "The town necessarily has a high CBR",
        "Internal migration has stopped there"
      ],
      "answer": 0,
      "hint": "A place can be an origin and a destination during the same period.",
      "explanation": "Migration commonly involves arrivals and departures. Their difference determines net migration; two-way movement does not require a zero balance.",
      "tags": [
        "net migration",
        "migration flows"
      ],
      "math": false
    },
    {
      "id": 207,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 9
      },
      "prompt": "Which relationship defines net migration?",
      "choices": [
        "Immigrants minus emigrants",
        "Births minus deaths in one year",
        "Emigrants plus all returning visitors",
        "Birth rate minus immigration rate"
      ],
      "answer": 0,
      "hint": "Compare people entering with people leaving.",
      "explanation": "Net migration subtracts departures from arrivals. Births and deaths belong to natural increase, a separate component of population change.",
      "tags": [
        "net migration",
        "immigration",
        "emigration"
      ],
      "math": false
    },
    {
      "id": 208,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 9
      },
      "prompt": "A migrant follows the route in the diagram. Which pair correctly describes the same move?",
      "choices": [
        "Emigration from A; immigration to B",
        "Immigration to A; emigration from B",
        "Emigration from both A and B",
        "Immigration into both A and B"
      ],
      "answer": 0,
      "hint": "The labels change with the viewpoint, not with the traveler.",
      "explanation": "The person exits A and enters B. That creates emigration for the origin and immigration for the destination.",
      "tags": [
        "immigration",
        "emigration"
      ],
      "math": false,
      "visual": {
        "type": "steps",
        "caption": "Hypothetical permanent move",
        "nodes": [
          "Country A",
          "Country B"
        ]
      }
    },
    {
      "id": 209,
      "topic": "migration",
      "skill": "Analyze",
      "source": {
        "deck": "migration",
        "slide": 9
      },
      "prompt": "A country has positive net migration but negative natural increase. Which statement is supported?",
      "choices": [
        "Arrivals exceed departures",
        "Its total population must be falling",
        "Its CBR must exceed its CDR",
        "Every arrival is a forced migrant"
      ],
      "answer": 0,
      "hint": "Keep the migration balance separate from the birth–death balance.",
      "explanation": "Positive net migration means more people enter than leave. The sizes of migration and natural decrease would be needed to determine total change.",
      "tags": [
        "net migration",
        "natural increase"
      ],
      "math": false
    },
    {
      "id": 210,
      "topic": "migration",
      "skill": "Calculate",
      "source": {
        "deck": "migration",
        "slide": 9
      },
      "prompt": "Using the practice table, what is the country’s net migration?",
      "choices": [
        "+15,000 people",
        "−15,000 people",
        "+65,000 people",
        "−65,000 people"
      ],
      "answer": 0,
      "hint": "Subtract departures from arrivals.",
      "explanation": "40,000 immigrants − 25,000 emigrants = +15,000. The positive sign indicates net in-migration.",
      "tags": [
        "net migration",
        "calculation"
      ],
      "math": true,
      "visual": {
        "type": "table",
        "caption": "Hypothetical annual migration",
        "headers": [
          "Movement",
          "People"
        ],
        "rows": [
          [
            "Immigrants entering",
            "40,000"
          ],
          [
            "Emigrants leaving",
            "25,000"
          ]
        ]
      }
    },
    {
      "id": 211,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 9
      },
      "prompt": "Which place in the table has net in-migration?",
      "choices": [
        "Place B",
        "Place A",
        "Place C",
        "Place D"
      ],
      "answer": 0,
      "hint": "Look for an arrivals column larger than the departures column.",
      "explanation": "Place B receives more people than it loses. The other places have equal flows or more departures than arrivals.",
      "tags": [
        "net migration",
        "net in-migration"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Hypothetical migration flows",
        "headers": [
          "Place",
          "Arrivals",
          "Departures"
        ],
        "rows": [
          [
            "A",
            "Low",
            "High"
          ],
          [
            "B",
            "High",
            "Low"
          ],
          [
            "C",
            "Equal",
            "Equal"
          ],
          [
            "D",
            "Low",
            "High"
          ]
        ]
      }
    },
    {
      "id": 212,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 11
      },
      "prompt": "What makes a permanent move international migration?",
      "choices": [
        "Crossing a national border",
        "Crossing any county boundary",
        "Moving between rural settlements",
        "Moving toward a larger urban area"
      ],
      "answer": 0,
      "hint": "The relevant boundary is the country boundary.",
      "explanation": "International migration changes the migrant’s country of residence. Internal migration stays within one country.",
      "tags": [
        "international migration",
        "internal migration"
      ],
      "math": false
    },
    {
      "id": 213,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 11
      },
      "prompt": "A worker permanently moves from northern Brazil to southern Brazil. Which category necessarily applies?",
      "choices": [
        "Internal migration",
        "International migration",
        "Daily circulation",
        "Seasonal circulation"
      ],
      "answer": 0,
      "hint": "Both the origin and destination are in the same country.",
      "explanation": "The move is internal because it remains within Brazil. Its distance does not make it international.",
      "tags": [
        "internal migration",
        "international migration"
      ],
      "math": false
    },
    {
      "id": 214,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 11
      },
      "prompt": "Which phrase best defines interregional migration?",
      "choices": [
        "Moving between regions of one country",
        "Moving within the same metropolitan region",
        "Traveling repeatedly without changing residence",
        "Crossing a country’s international boundary"
      ],
      "answer": 0,
      "hint": "Inter means between rather than within.",
      "explanation": "Interregional migration occurs between regions inside a country. Intraregional migration occurs within a region.",
      "tags": [
        "interregional migration",
        "intraregional migration"
      ],
      "math": false
    },
    {
      "id": 215,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 11
      },
      "prompt": "A family relocates from an apartment downtown to a nearby suburb in the same metropolitan area. This is primarily what?",
      "choices": [
        "Intraregional migration",
        "Interregional migration",
        "International migration",
        "Daily circulation"
      ],
      "answer": 0,
      "hint": "The household changes residence but remains in the same region.",
      "explanation": "A city-to-nearby-suburb move is intraregional. It is a permanent relocation rather than a repeated commute.",
      "tags": [
        "intraregional migration",
        "suburbanization"
      ],
      "math": false
    },
    {
      "id": 216,
      "topic": "migration",
      "skill": "Analyze",
      "source": {
        "deck": "migration",
        "slide": 11
      },
      "prompt": "Why can a very long move still count as internal migration?",
      "choices": [
        "It can stay within one country",
        "Long moves always become international",
        "Internal migration covers only rural areas",
        "Internal moves never cross regional boundaries"
      ],
      "answer": 0,
      "hint": "Distance and national borders describe different aspects of movement.",
      "explanation": "Internal migration depends on staying inside a country. A large country can contain very long internal routes.",
      "tags": [
        "internal migration",
        "distance"
      ],
      "math": false
    },
    {
      "id": 217,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 11
      },
      "prompt": "Which move is most clearly voluntary international migration?",
      "choices": [
        "Accepting a desired job abroad",
        "Being expelled across a border",
        "Fleeing persecution to another country",
        "Being forcibly relocated by a government"
      ],
      "answer": 0,
      "hint": "The worker chooses a destination because of a perceived benefit.",
      "explanation": "Taking a desired overseas job is a voluntary international move. The other examples involve coercion or threats.",
      "tags": [
        "voluntary migration",
        "international migration"
      ],
      "math": false
    },
    {
      "id": 218,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 11
      },
      "prompt": "Which two broad categories divide international migration in the slides?",
      "choices": [
        "Voluntary and forced",
        "Rural and agricultural",
        "Arithmetic and physiological",
        "Interregional and intraregional"
      ],
      "answer": 0,
      "hint": "One distinction concerns whether people choose or are compelled to move.",
      "explanation": "International migration can be voluntary or forced. Interregional and intraregional are categories of internal migration.",
      "tags": [
        "forced migration",
        "voluntary migration"
      ],
      "math": false
    },
    {
      "id": 219,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 10
      },
      "prompt": "Which tendency is associated with Ravenstein’s migration laws?",
      "choices": [
        "Most migrants move short distances",
        "Most migrants cross oceans first",
        "Most migrants avoid nearby destinations",
        "Most migrants move without economic motives"
      ],
      "answer": 0,
      "hint": "These are general tendencies, not guarantees for each person.",
      "explanation": "Ravenstein’s distance generalization emphasizes short-distance moves. Some people move much farther, particularly toward economic centers.",
      "tags": [
        "Ravenstein",
        "distance"
      ],
      "math": false
    },
    {
      "id": 220,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 10
      },
      "prompt": "Which destination would the gravity model generally favor in the practice table?",
      "choices": [
        "City B",
        "City A",
        "City C",
        "City D"
      ],
      "answer": 0,
      "hint": "Population attracts interaction; distance tends to reduce it.",
      "explanation": "B combines the largest population with the shorter distance. The gravity model describes a general interaction pattern, not a certain outcome for each migrant.",
      "tags": [
        "gravity model",
        "distance"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Hypothetical destinations from one origin",
        "headers": [
          "City",
          "Population",
          "Distance"
        ],
        "rows": [
          [
            "A",
            "Small",
            "Near"
          ],
          [
            "B",
            "Large",
            "Near"
          ],
          [
            "C",
            "Small",
            "Far"
          ],
          [
            "D",
            "Large",
            "Far"
          ]
        ]
      }
    },
    {
      "id": 221,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 10
      },
      "prompt": "In the gravity model, increasing distance usually has what effect, other things equal?",
      "choices": [
        "Less migration interaction",
        "More migration interaction",
        "No change in travel difficulty",
        "A larger receiving population"
      ],
      "answer": 0,
      "hint": "Consider the effort required to reach a farther destination.",
      "explanation": "Distance tends to reduce interaction when other conditions are held equal. This complements the attraction of larger population centers.",
      "tags": [
        "gravity model",
        "friction of distance"
      ],
      "math": false
    },
    {
      "id": 222,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 10
      },
      "prompt": "Two cities are equally distant from an origin, but one has a much larger population. What does the gravity model suggest?",
      "choices": [
        "More interaction with the larger city",
        "More interaction with the smaller city",
        "Identical interaction regardless of size",
        "No migration unless distances differ"
      ],
      "answer": 0,
      "hint": "Hold distance constant and compare destination size.",
      "explanation": "Larger population centers generally attract more interaction at the same distance. Real migration also reflects factors such as jobs, networks, and obstacles.",
      "tags": [
        "gravity model",
        "population size"
      ],
      "math": false
    },
    {
      "id": 223,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 18
      },
      "prompt": "Which migration-stage pairing matches the Zelinsky diagram in the slides?",
      "choices": [
        "Stage 2: high emigration and rural-to-urban moves",
        "Stage 1: high immigration and suburban relocation",
        "Stage 3: only seasonal food-search movements",
        "Stage 4: an end to all international movement"
      ],
      "answer": 0,
      "hint": "Link rapid demographic growth with movement away from rural origins.",
      "explanation": "The diagram associates stage 2 with international emigration and rural-to-urban interregional migration. Later stages include more immigration and city-to-suburb movement.",
      "tags": [
        "Zelinsky",
        "migration transition",
        "DTM"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Migration transition: identify the fitting pattern",
        "headers": [
          "Demographic setting",
          "Main movement clue"
        ],
        "rows": [
          [
            "Early high-growth stage",
            "Rapidly growing rural population"
          ],
          [
            "Later low-growth stages",
            "Large urban populations"
          ]
        ]
      }
    },
    {
      "id": 224,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 18
      },
      "prompt": "Zelinsky’s migration transition is connected to which model?",
      "choices": [
        "Demographic transition model",
        "Agricultural density model",
        "Population cartogram method",
        "Infant mortality calculation"
      ],
      "answer": 0,
      "hint": "It relates migration patterns to population-development stages.",
      "explanation": "Zelinsky connects changing migration patterns with the demographic transition. The models describe related aspects of population change.",
      "tags": [
        "Zelinsky",
        "DTM",
        "migration transition"
      ],
      "math": false
    },
    {
      "id": 225,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 18
      },
      "prompt": "In the slide’s migration-transition diagram, later stages are associated with which intraregional pattern?",
      "choices": [
        "City-to-suburb movement",
        "Only seasonal searches for food",
        "Only rural-to-urban interregional movement",
        "No movement within metropolitan areas"
      ],
      "answer": 0,
      "hint": "Consider migration within already urbanized societies.",
      "explanation": "The later stages include intraregional city-to-suburb movement. This differs from the major rural-to-urban movement associated with an earlier transition.",
      "tags": [
        "Zelinsky",
        "suburbanization"
      ],
      "math": false
    },
    {
      "id": 226,
      "topic": "migration",
      "skill": "Analyze",
      "source": {
        "deck": "migration",
        "slide": 10
      },
      "prompt": "How should Ravenstein’s migration laws be used?",
      "choices": [
        "As general tendencies",
        "As exact rules for every migrant",
        "As a substitute for all local evidence",
        "As proof that forced migration is impossible"
      ],
      "answer": 0,
      "hint": "A useful generalization can still have exceptions.",
      "explanation": "Ravenstein’s laws help describe common patterns. They do not explain every migrant’s decision or remove the need for place-specific evidence.",
      "tags": [
        "Ravenstein",
        "models"
      ],
      "math": false
    },
    {
      "id": 227,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 42
      },
      "prompt": "What does friction of distance describe?",
      "choices": [
        "Travel’s increasing effort and cost",
        "The difference between births and deaths",
        "The attraction of close family members",
        "The balance of immigration and emigration"
      ],
      "answer": 0,
      "hint": "Think about the difficulty of a longer journey.",
      "explanation": "Longer journeys usually demand more time, effort, and money. That can discourage movement or change a migrant’s route.",
      "tags": [
        "friction of distance",
        "distance"
      ],
      "math": false
    },
    {
      "id": 228,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 10
      },
      "prompt": "A migrant makes a long-distance international move to a major employment center. Which pattern does this support?",
      "choices": [
        "Ravenstein’s economic-center tendency",
        "A complete absence of distance effects",
        "A rule that all migrants move rurally",
        "A rule that international moves are forced"
      ],
      "answer": 0,
      "hint": "Look at the destination’s economic role.",
      "explanation": "The slides associate many long-distance moves with major economic centers. This does not mean every long-distance migrant has the same motive.",
      "tags": [
        "Ravenstein",
        "economic migration"
      ],
      "math": false
    },
    {
      "id": 229,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 20
      },
      "prompt": "A push factor does which of the following?",
      "choices": [
        "Encourages departure from an origin",
        "Attracts arrivals to a destination",
        "Measures satisfaction after settlement",
        "Counts money sent to relatives abroad"
      ],
      "answer": 0,
      "hint": "Pushes operate on the place being left.",
      "explanation": "A push makes an origin less attractive or less safe. A pull attracts migrants toward a destination.",
      "tags": [
        "push factors",
        "pull factors"
      ],
      "math": false
    },
    {
      "id": 230,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 20
      },
      "prompt": "A drought damages farms at the origin, while a coastal city offers employment. Which pairing fits?",
      "choices": [
        "Environmental push; economic pull",
        "Economic push; environmental pull",
        "Political push; economic push",
        "Environmental pull; political pull"
      ],
      "answer": 0,
      "hint": "Classify the origin problem and destination attraction separately.",
      "explanation": "Drought is an environmental push. Available employment is an economic pull toward the destination.",
      "tags": [
        "environmental push",
        "economic pull"
      ],
      "math": false
    },
    {
      "id": 231,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 27
      },
      "prompt": "A retiree chooses a seaside community for its warm climate. Which factor best fits?",
      "choices": [
        "Environmental pull",
        "Environmental push",
        "Political push",
        "Economic displacement"
      ],
      "answer": 0,
      "hint": "The natural setting attracts the person to the destination.",
      "explanation": "An appealing climate and seaside location can act as environmental pulls. The same environmental category can also create pushes when conditions are hazardous.",
      "tags": [
        "environmental pull",
        "climate"
      ],
      "math": false
    },
    {
      "id": 232,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 21
      },
      "prompt": "A journalist flees a government threatening imprisonment for political reporting. Which factor is central?",
      "choices": [
        "Political push",
        "Economic pull",
        "Environmental pull",
        "Family-based circulation"
      ],
      "answer": 0,
      "hint": "The threat comes from political authority at the origin.",
      "explanation": "Persecution is a political push factor. It can compel people to move rather than simply make a destination more attractive.",
      "tags": [
        "political push",
        "persecution"
      ],
      "math": false
    },
    {
      "id": 233,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 27
      },
      "prompt": "Which pair consists of environmental push factors?",
      "choices": [
        "Flooding and drought",
        "Job openings and higher wages",
        "Family ties and kinship networks",
        "Religious freedom and political safety"
      ],
      "answer": 0,
      "hint": "Both events make the origin’s physical environment harder to inhabit.",
      "explanation": "Flooding and drought are environmental pushes identified in the lecture. Warm climates and seaside amenities can instead attract migrants.",
      "tags": [
        "environmental push",
        "drought",
        "flooding"
      ],
      "math": false
    },
    {
      "id": 234,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 28
      },
      "prompt": "What does place utility measure?",
      "choices": [
        "Satisfaction with a location",
        "Population per unit of farmland",
        "The number of migrants in a year",
        "The share of dependent residents"
      ],
      "answer": 0,
      "hint": "Think about perceived rewards and quality of life in a place.",
      "explanation": "Place utility refers to a person’s satisfaction with a location. It can reflect both past experiences and expected future benefits.",
      "tags": [
        "place utility"
      ],
      "math": false
    },
    {
      "id": 235,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 28
      },
      "prompt": "A family stays in a modest town because relatives and familiar surroundings make life rewarding. Which idea best explains its preference?",
      "choices": [
        "Place utility",
        "Net out-migration",
        "Friction of distance alone",
        "Agricultural density"
      ],
      "answer": 0,
      "hint": "Satisfaction is not determined only by the size or wealth of a place.",
      "explanation": "Place utility captures the family’s perceived satisfaction. Different people can value the same location differently.",
      "tags": [
        "place utility",
        "family networks"
      ],
      "math": false
    },
    {
      "id": 236,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 22
      },
      "prompt": "Conflict forces a family from its home, but it relocates inside the same country. Which category fits?",
      "choices": [
        "Internally displaced persons",
        "International refugees",
        "International immigrants",
        "Seasonal guest workers"
      ],
      "answer": 0,
      "hint": "Check whether a national boundary was crossed.",
      "explanation": "IDPs are displaced while remaining within their country. A refugee, in the distinction used in the slides, has crossed an international border.",
      "tags": [
        "IDP",
        "forced migration"
      ],
      "math": false
    },
    {
      "id": 237,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 22
      },
      "prompt": "Which household in the table is internally displaced?",
      "choices": [
        "Household A",
        "Household B",
        "Household C",
        "Household D"
      ],
      "answer": 0,
      "hint": "Find forced displacement without an international border crossing.",
      "explanation": "Household A flees conflict but remains in its own country. Household B crosses a border, while C and D describe voluntary or repeated movement.",
      "tags": [
        "IDP",
        "refugees"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Hypothetical household movements",
        "headers": [
          "Household",
          "Reason and route"
        ],
        "rows": [
          [
            "A",
            "Flees conflict to a safer province at home"
          ],
          [
            "B",
            "Flees persecution into another country"
          ],
          [
            "C",
            "Chooses an overseas job"
          ],
          [
            "D",
            "Commutes to the same office daily"
          ]
        ]
      }
    },
    {
      "id": 238,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 21
      },
      "prompt": "Which condition best fits the refugee definition used in the slides?",
      "choices": [
        "Flight across a border due to persecution",
        "Any move to a higher-paying job abroad",
        "Any change of address within a country",
        "Every visit made across a national border"
      ],
      "answer": 0,
      "hint": "The concept involves a serious threat rather than a preferred job alone.",
      "explanation": "The slide describes refugees as forced across a national border and unable to return safely because of persecution. IDPs are displaced inside their own country.",
      "tags": [
        "refugees",
        "persecution"
      ],
      "math": false
    },
    {
      "id": 239,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 22
      },
      "prompt": "A person enters another country and asks to be recognized as a refugee. What is that person called while seeking protection?",
      "choices": [
        "An asylum seeker",
        "A daily commuter",
        "An internal migrant",
        "A returning tourist"
      ],
      "answer": 0,
      "hint": "A request for protection does not mean the claim has already been granted.",
      "explanation": "An asylum seeker requests recognition and protection. The term does not itself guarantee refugee status or citizenship.",
      "tags": [
        "asylum seeker",
        "refugees"
      ],
      "math": false
    },
    {
      "id": 240,
      "topic": "migration",
      "skill": "Analyze",
      "source": {
        "deck": "migration",
        "slide": 22
      },
      "prompt": "Which fact most clearly separates an IDP from an international refugee in these slides?",
      "choices": [
        "Whether a national border was crossed",
        "Whether the person has experienced danger",
        "Whether the person plans to work later",
        "Whether the destination has urban housing"
      ],
      "answer": 0,
      "hint": "Both people can be fleeing serious threats.",
      "explanation": "The key distinction is remaining inside the country versus crossing its international border. Both may have been forced to leave their homes.",
      "tags": [
        "IDP",
        "refugees"
      ],
      "math": false
    },
    {
      "id": 241,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 27
      },
      "prompt": "A flood forces a family into another province, and the family has not left its country. Which description is best supported?",
      "choices": [
        "Environmental displacement within the country",
        "International immigration for employment",
        "Voluntary circulation between two homes",
        "Political emigration across a national border"
      ],
      "answer": 0,
      "hint": "Classify the cause and the route separately.",
      "explanation": "The flood is an environmental cause, and the move remains internal. A disaster does not by itself show that the family crossed an international border.",
      "tags": [
        "environmental push",
        "internal displacement"
      ],
      "math": false
    },
    {
      "id": 242,
      "topic": "migration",
      "skill": "Analyze",
      "source": {
        "deck": "migration",
        "slide": 11
      },
      "prompt": "Why is “forced” different from “international” when classifying migration?",
      "choices": [
        "One describes pressure; one describes a border",
        "Both terms describe exactly the same movement",
        "Forced migration must remain within a country",
        "International migration must be voluntary"
      ],
      "answer": 0,
      "hint": "A movement can be classified along more than one dimension.",
      "explanation": "Forced refers to coercion or threats. International refers to crossing a national border, so a move can be both.",
      "tags": [
        "forced migration",
        "international migration"
      ],
      "math": false
    },
    {
      "id": 243,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 44
      },
      "prompt": "What is step migration?",
      "choices": [
        "A series of intermediate relocations",
        "A repeated commute without relocation",
        "A move driven only by relatives abroad",
        "A permanent return to the original homeland"
      ],
      "answer": 0,
      "hint": "Focus on the sequence of residence changes.",
      "explanation": "Step migration occurs through intermediate places rather than a single direct move. It can occur within one country or across countries.",
      "tags": [
        "step migration"
      ],
      "math": false
    },
    {
      "id": 244,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 44
      },
      "prompt": "Which concept is most directly illustrated by the sequence?",
      "choices": [
        "Step migration",
        "Chain migration",
        "Counterurbanization",
        "Daily circulation"
      ],
      "answer": 0,
      "hint": "Look at the stages through which residence changes.",
      "explanation": "The route passes through intermediate settlements on the way to a larger city. That sequence illustrates step migration.",
      "tags": [
        "step migration",
        "urbanization"
      ],
      "math": false,
      "visual": {
        "type": "steps",
        "caption": "Hypothetical sequence of permanent moves",
        "nodes": [
          "Farm",
          "Small town",
          "Regional city",
          "Large city"
        ]
      }
    },
    {
      "id": 245,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 44
      },
      "prompt": "What migration process best explains the arrivals shown in the table?",
      "choices": [
        "Chain migration",
        "Step migration",
        "Counterurbanization",
        "Daily circulation"
      ],
      "answer": 0,
      "hint": "Earlier migrants help relatives follow to the same destination.",
      "explanation": "Chain migration follows kinship or social networks. The example concerns who helps later migrants rather than a sequence of different destinations.",
      "tags": [
        "chain migration",
        "family networks"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Hypothetical arrivals in one destination",
        "headers": [
          "Arrival",
          "Connection"
        ],
        "rows": [
          [
            "First household",
            "Settles and finds housing"
          ],
          [
            "Later household",
            "Joins relatives already settled"
          ],
          [
            "Next household",
            "Receives help from those relatives"
          ]
        ]
      }
    },
    {
      "id": 246,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 44
      },
      "prompt": "Which feature is central to chain migration?",
      "choices": [
        "Earlier migrants’ social networks",
        "Several intermediate destinations",
        "A return to the original homeland",
        "A daily journey without relocation"
      ],
      "answer": 0,
      "hint": "The “chain” links people rather than successive locations.",
      "explanation": "Chain migration is supported by kinship and other connections. Step migration instead emphasizes intermediate moves along a route.",
      "tags": [
        "chain migration",
        "step migration"
      ],
      "math": false
    },
    {
      "id": 247,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 8
      },
      "prompt": "A worker headed for a distant city accepts a suitable job halfway there. The new job is what?",
      "choices": [
        "An intervening opportunity",
        "An intervening obstacle",
        "A political expulsion",
        "A remittance payment"
      ],
      "answer": 0,
      "hint": "The alternative offers a reason to stop before reaching the original destination.",
      "explanation": "An intervening opportunity can divert migration toward an alternative destination. It attracts the migrant rather than blocking movement.",
      "tags": [
        "intervening opportunity"
      ],
      "math": false
    },
    {
      "id": 248,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 73
      },
      "prompt": "A steep mountain range makes a migration route more difficult. Which category fits?",
      "choices": [
        "Environmental intervening obstacle",
        "Political intervening obstacle",
        "Economic destination pull",
        "Kinship-based opportunity"
      ],
      "answer": 0,
      "hint": "The barrier is a physical feature along the route.",
      "explanation": "A mountain range can hinder movement as an environmental obstacle. Documentation rules are an example of political obstacles.",
      "tags": [
        "intervening obstacle",
        "environmental obstacle"
      ],
      "math": false
    },
    {
      "id": 249,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 73
      },
      "prompt": "A visa requirement prevents a migrant from entering the intended destination. Which category fits?",
      "choices": [
        "Political intervening obstacle",
        "Environmental intervening obstacle",
        "Environmental destination pull",
        "Family-based intervening opportunity"
      ],
      "answer": 0,
      "hint": "The barrier comes from a rule governing entry.",
      "explanation": "Entry-document requirements are political obstacles. They differ from physical obstacles such as mountains or oceans.",
      "tags": [
        "intervening obstacle",
        "political obstacle"
      ],
      "math": false
    },
    {
      "id": 250,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 42
      },
      "prompt": "Counter migration refers to which movement in the slides?",
      "choices": [
        "Returning to the homeland",
        "Moving from cities to suburbs",
        "Following relatives to a new country",
        "Sending earnings to the origin country"
      ],
      "answer": 0,
      "hint": "Do not confuse a return move with a money transfer.",
      "explanation": "Counter migration is a return to the migrant’s homeland. Remittances are money sent back rather than the return of the person.",
      "tags": [
        "counter migration",
        "return migration"
      ],
      "math": false
    },
    {
      "id": 251,
      "topic": "migration",
      "skill": "Analyze",
      "source": {
        "deck": "migration",
        "slide": 45
      },
      "prompt": "A person moves from one country through two others before settling. Why can the route be both international and step migration?",
      "choices": [
        "The labels describe different features",
        "Intermediate moves remove border crossings",
        "Step migration excludes all international moves",
        "International migrants never change destinations"
      ],
      "answer": 0,
      "hint": "One label concerns borders; the other concerns the route sequence.",
      "explanation": "Crossing countries makes the migration international. Moving through intermediate places makes it step migration as well.",
      "tags": [
        "step migration",
        "international migration"
      ],
      "math": false
    },
    {
      "id": 252,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 58
      },
      "prompt": "Which term describes a move from a central city to its surrounding suburbs?",
      "choices": [
        "Suburbanization",
        "Counterurbanization",
        "Rural-to-urban migration",
        "International migration"
      ],
      "answer": 0,
      "hint": "The destination remains in the metropolitan area.",
      "explanation": "Suburbanization shifts residence outward within an urban region. Counterurbanization instead moves from urban to rural areas.",
      "tags": [
        "suburbanization",
        "intraregional migration"
      ],
      "math": false
    },
    {
      "id": 253,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 58
      },
      "prompt": "Which route in the table best represents suburbanization?",
      "choices": [
        "Route C",
        "Route A",
        "Route B",
        "Route D"
      ],
      "answer": 0,
      "hint": "Find the move outward from a central city to its nearby suburbs.",
      "explanation": "Route C stays inside the metropolitan region while shifting residence outward. Route B instead represents urban-to-rural counterurbanization.",
      "tags": [
        "suburbanization",
        "intraregional migration"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Hypothetical relocation routes",
        "headers": [
          "Route",
          "Origin → destination"
        ],
        "rows": [
          [
            "A",
            "Farm village → large city"
          ],
          [
            "B",
            "Large city → rural mountain town"
          ],
          [
            "C",
            "Central city → nearby suburb"
          ],
          [
            "D",
            "Country A → Country B"
          ]
        ]
      }
    },
    {
      "id": 254,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 62
      },
      "prompt": "What is counterurbanization?",
      "choices": [
        "Urban-to-rural migration",
        "Rural-to-urban migration",
        "City-to-nearby-suburb migration",
        "Repeated city-to-office commuting"
      ],
      "answer": 0,
      "hint": "The direction moves away from urban settlement toward rural settlement.",
      "explanation": "Counterurbanization is net movement from urban to rural areas. The slides connect it with attractive natural amenities in some developed regions.",
      "tags": [
        "counterurbanization"
      ],
      "math": false
    },
    {
      "id": 255,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 62
      },
      "prompt": "A household leaves a large city for a rural area in Colorado because it values scenery. Which pattern fits best?",
      "choices": [
        "Counterurbanization",
        "Suburbanization",
        "Rural-to-urban migration",
        "International immigration"
      ],
      "answer": 0,
      "hint": "The destination is rural rather than a nearby suburb.",
      "explanation": "The move illustrates counterurbanization. Natural amenities are a pull factor emphasized for the western United States.",
      "tags": [
        "counterurbanization",
        "environmental pull"
      ],
      "math": false
    },
    {
      "id": 256,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 49
      },
      "prompt": "The population center is best understood as what?",
      "choices": [
        "The average location of residents",
        "The location of the largest city",
        "The region with the highest birth rate",
        "The country’s most crowded neighborhood"
      ],
      "answer": 0,
      "hint": "It summarizes everyone’s location rather than identifying one city.",
      "explanation": "The population center represents the average location of the population. It can shift as population growth and migration are distributed unevenly.",
      "tags": [
        "population center",
        "internal migration"
      ],
      "math": false
    },
    {
      "id": 257,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 48
      },
      "prompt": "Which historical movement helped shift the U.S. population center westward?",
      "choices": [
        "Settlement toward the frontier",
        "A return toward the Atlantic ports",
        "Movement only within eastern suburbs",
        "A decline in all international arrivals"
      ],
      "answer": 0,
      "hint": "Consider where new settlement was expanding.",
      "explanation": "Westward migration toward available frontier land shifted the population distribution. Later growth in southern and western regions also affected the center.",
      "tags": [
        "population center",
        "westward migration"
      ],
      "math": false
    },
    {
      "id": 258,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 51
      },
      "prompt": "In the Russia example, factories and incentives were placed away from older western population concentrations. What was the intended result?",
      "choices": [
        "More eastward and northward migration",
        "More movement toward western Europe only",
        "An end to all internal relocation",
        "A shift exclusively from cities to suburbs"
      ],
      "answer": 0,
      "hint": "A government can influence movement by placing opportunities in a destination.",
      "explanation": "The slides describe government policies encouraging migration eastward and northward. Jobs and incentives acted as pulls toward those areas.",
      "tags": [
        "interregional migration",
        "Russia",
        "economic pull"
      ],
      "math": false
    },
    {
      "id": 259,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 53
      },
      "prompt": "Which interregional direction in Canada is emphasized in the lecture?",
      "choices": [
        "Toward western provinces",
        "Toward the far eastern islands only",
        "From every region into the Arctic",
        "From cities solely toward nearby suburbs"
      ],
      "answer": 0,
      "hint": "The lecture compares the direction with a historical U.S. pattern.",
      "explanation": "The slides describe movement toward Canada’s western provinces. This is interregional movement within the country.",
      "tags": [
        "Canada",
        "interregional migration"
      ],
      "math": false
    },
    {
      "id": 260,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 53
      },
      "prompt": "Which pattern describes the China example in the slides?",
      "choices": [
        "Rural interior to coastal industrial cities",
        "Coastal cities to the rural interior only",
        "Only city-to-suburb movement in the west",
        "International emigration to Brazil’s interior"
      ],
      "answer": 0,
      "hint": "The destinations are associated with manufacturing employment.",
      "explanation": "The lecture describes movement from China’s rural interior toward large coastal cities. Employment is a major economic pull in this pattern.",
      "tags": [
        "China",
        "interregional migration",
        "economic pull"
      ],
      "math": false
    },
    {
      "id": 261,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 53
      },
      "prompt": "Why did moving Brazil’s capital inland encourage interregional migration?",
      "choices": [
        "It created an inland destination",
        "It moved the international border",
        "It converted all coastal cities to farms",
        "It eliminated employment in the interior"
      ],
      "answer": 0,
      "hint": "A capital can attract people, jobs, and investment to a new region.",
      "explanation": "The lecture uses Brasília as an effort to encourage movement from the coast toward the interior. This is an internal regional redistribution.",
      "tags": [
        "Brazil",
        "Brasília",
        "interregional migration"
      ],
      "math": false
    },
    {
      "id": 262,
      "topic": "migration",
      "skill": "Analyze",
      "source": {
        "deck": "migration",
        "slide": 53
      },
      "prompt": "What common idea links the Russia, China, and Brazil examples?",
      "choices": [
        "Opportunities can redistribute settlement",
        "All internal migration has the same cause",
        "Governments can stop all population movement",
        "A capital city always has the highest CBR"
      ],
      "answer": 0,
      "hint": "Compare the placement of jobs, institutions, and destinations.",
      "explanation": "New or concentrated opportunities can pull migrants toward particular regions. The examples differ in policy and geography, so they do not imply one identical cause everywhere.",
      "tags": [
        "interregional migration",
        "economic pull"
      ],
      "math": false
    },
    {
      "id": 263,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 46
      },
      "prompt": "Remote work lets a household relocate to a different U.S. region without changing employers. Which lesson best follows?",
      "choices": [
        "Social and economic changes can affect migration",
        "Every job change requires an international move",
        "Internal migration is determined by climate alone",
        "Regional migration cannot change over time"
      ],
      "answer": 0,
      "hint": "The lecture asks how remote work affects internal migration.",
      "explanation": "Changes in how work is organized can change where people are able to live. Migration patterns respond to changing social and economic conditions.",
      "tags": [
        "remote work",
        "interregional migration"
      ],
      "math": false
    },
    {
      "id": 264,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 36
      },
      "prompt": "Which sequence matches the three broad U.S. immigration eras in the slides?",
      "choices": [
        "Colonial; mass European; Asian and Latin American",
        "Asian and Latin American; colonial; mass European",
        "Mass European; Asian and Latin American; colonial",
        "Colonial; Asian and Latin American; mass European"
      ],
      "answer": 0,
      "hint": "Place colonial settlement first and the late-twentieth-century pattern last.",
      "explanation": "The lecture organizes immigration into colonial settlement, mass European immigration, and a later era dominated by Asian and Latin American origins. These are broad historical patterns rather than identical experiences for all migrants.",
      "tags": [
        "U.S. immigration eras"
      ],
      "math": false
    },
    {
      "id": 265,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 37
      },
      "prompt": "Which pair supplied major early arrivals to the American colonies in the lecture?",
      "choices": [
        "The United Kingdom and Africa",
        "China and the Philippines",
        "Mexico and Brazil",
        "Italy and Russia"
      ],
      "answer": 0,
      "hint": "The colonial era included both voluntary settlers and enslaved Africans.",
      "explanation": "The slides identify the United Kingdom and Africa as major early sources. Arrivals from Africa included forced migration through enslavement.",
      "tags": [
        "colonial immigration",
        "forced migration"
      ],
      "math": false
    },
    {
      "id": 266,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 37
      },
      "prompt": "Why should the arrival of enslaved Africans be distinguished from voluntary colonial settlement?",
      "choices": [
        "It involved coercion",
        "It occurred only inside one city",
        "It involved no change of residence",
        "It was driven by family reunification alone"
      ],
      "answer": 0,
      "hint": "The difference concerns freedom to choose the move.",
      "explanation": "Enslavement involved forced migration. Sharing a destination does not make all colonial-era arrivals voluntary.",
      "tags": [
        "forced migration",
        "colonial immigration"
      ],
      "math": false
    },
    {
      "id": 267,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 38
      },
      "prompt": "Which origins are associated with the early-twentieth-century European immigration wave in the slides?",
      "choices": [
        "Southern and Eastern Europe",
        "Only Northern and Western Europe",
        "Mostly East and Southeast Asia",
        "Mainly Latin America and Oceania"
      ],
      "answer": 0,
      "hint": "The lecture distinguishes this wave from earlier northern and western European arrivals.",
      "explanation": "The slides associate the 1900–1910s wave with origins such as Italy and Russia. Origins changed over the course of the broader European immigration era.",
      "tags": [
        "European immigration",
        "historical patterns"
      ],
      "math": false
    },
    {
      "id": 268,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 39
      },
      "prompt": "Which two regions became dominant U.S. immigrant sources in the later era described by the slides?",
      "choices": [
        "Latin America and Asia",
        "Northern Europe and Oceania",
        "Africa and Western Europe only",
        "Eastern Europe and Antarctica"
      ],
      "answer": 0,
      "hint": "Compare the recent era with the earlier European-dominated one.",
      "explanation": "The lecture emphasizes Latin America and Asia as later major source regions. This contrasts with the strong European share during the nineteenth century.",
      "tags": [
        "U.S. immigration eras",
        "source regions"
      ],
      "math": false
    },
    {
      "id": 269,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 23
      },
      "prompt": "A family leaves Syria because of civil war and seeks safety abroad. Which combination best describes the move?",
      "choices": [
        "Forced international migration",
        "Voluntary intraregional migration",
        "Daily circulation for employment",
        "Rural-to-suburban internal migration"
      ],
      "answer": 0,
      "hint": "Classify both the pressure to move and the border crossing.",
      "explanation": "War is a political push that can force movement. Seeking safety across a country boundary makes the route international.",
      "tags": [
        "Syria",
        "forced migration",
        "political push"
      ],
      "math": false
    },
    {
      "id": 270,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 24
      },
      "prompt": "The Rohingya case in the slides describes flight from Myanmar toward camps in which country?",
      "choices": [
        "Bangladesh",
        "Germany",
        "Canada",
        "Mexico"
      ],
      "answer": 0,
      "hint": "The case concerns a nearby destination in South Asia.",
      "explanation": "The lecture identifies Bangladesh as the location of camps receiving Rohingya fleeing Myanmar. It connects the movement with persecution of a minority group.",
      "tags": [
        "Rohingya",
        "refugees",
        "Bangladesh"
      ],
      "math": false
    },
    {
      "id": 271,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 76
      },
      "prompt": "Why can later arrivals join an established Somali community in Minneapolis even after the first refugees arrive?",
      "choices": [
        "Networks support chain migration",
        "Every arrival follows step migration only",
        "Refugee movement prevents family contacts",
        "Climate alone determines the destination"
      ],
      "answer": 0,
      "hint": "Earlier arrivals can help later migrants find housing, information, and support.",
      "explanation": "Established communities can attract later relatives or connected migrants. The slide uses this example to connect political pushes, economic pulls, and chain migration.",
      "tags": [
        "Somali migration",
        "chain migration"
      ],
      "math": false
    },
    {
      "id": 272,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 80
      },
      "prompt": "Residents displaced by Hurricane Katrina move to other U.S. states. Which combination fits?",
      "choices": [
        "Environmental push and internal movement",
        "Political pull and international movement",
        "Economic pull and daily circulation",
        "Family pull and natural population increase"
      ],
      "answer": 0,
      "hint": "The trigger is a disaster; the destination remains in the same country.",
      "explanation": "Katrina illustrates environmental displacement. Moving to another U.S. state is internal movement even when the distance is large.",
      "tags": [
        "Katrina",
        "environmental push",
        "internal migration"
      ],
      "math": false
    },
    {
      "id": 273,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 83
      },
      "prompt": "Rising sea levels reduce usable farmland and make a coastal settlement less secure. What migration influence is illustrated?",
      "choices": [
        "An environmental push",
        "A political entry obstacle",
        "A family-reunification pull",
        "A remittance from the destination"
      ],
      "answer": 0,
      "hint": "Consider how worsening physical conditions affect the origin.",
      "explanation": "The slides identify sea-level rise and diminishing agricultural land as environmental pressures. Such conditions can push people to seek safer or more viable locations.",
      "tags": [
        "climate migration",
        "environmental push"
      ],
      "math": false
    },
    {
      "id": 274,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 8
      },
      "prompt": "What is a guest worker in the lecture’s migration examples?",
      "choices": [
        "A worker admitted for temporary employment abroad",
        "A tourist visiting a former workplace",
        "A resident who commutes within one city",
        "A person counted only in the birth rate"
      ],
      "answer": 0,
      "hint": "The examples concern temporary labor movement across countries.",
      "explanation": "Guest workers move to fill labor needs in another country, often temporarily. The slides cite Turkish workers in Germany and the Bracero Program.",
      "tags": [
        "guest workers",
        "labor migration"
      ],
      "math": false
    },
    {
      "id": 275,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 29
      },
      "prompt": "Oil-producing states recruit workers from abroad because local labor supply is too small. Which factor attracts the workers?",
      "choices": [
        "Employment opportunities",
        "A shortage of destination jobs",
        "Persecution in the receiving country",
        "An environmental barrier along the route"
      ],
      "answer": 0,
      "hint": "Focus on the opportunity at the receiving location.",
      "explanation": "Demand for labor creates an economic pull. The lecture uses Southwest Asian oil-producing states as destinations for workers from other Asian countries.",
      "tags": [
        "guest workers",
        "Southwest Asia",
        "economic pull"
      ],
      "math": false
    },
    {
      "id": 276,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 88
      },
      "prompt": "Which region is emphasized as a destination for migrant workers in wealthy oil-producing states?",
      "choices": [
        "Southwest Asia",
        "Central America",
        "Northern Europe only",
        "Southern South America"
      ],
      "answer": 0,
      "hint": "The lecture connects the destinations with oil and gas employment.",
      "explanation": "Wealthy oil-producing countries of Southwest Asia attract workers from poorer countries in Asia. The pattern illustrates international labor migration.",
      "tags": [
        "Southwest Asia",
        "labor migration"
      ],
      "math": false
    },
    {
      "id": 277,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 100
      },
      "prompt": "Brain drain refers to what?",
      "choices": [
        "Emigration of skilled workers",
        "Immigration of retired residents",
        "Money transfers from workers abroad",
        "Repeated commuting without relocation"
      ],
      "answer": 0,
      "hint": "Focus on people’s skills leaving the sending country.",
      "explanation": "Brain drain is the disproportionate departure of highly trained people. It can create staffing and development challenges at the origin.",
      "tags": [
        "brain drain",
        "skilled migration"
      ],
      "math": false
    },
    {
      "id": 278,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 90
      },
      "prompt": "A remittance is which of the following?",
      "choices": [
        "Money sent to the origin country",
        "A return move to the homeland",
        "A sequence of intermediate relocations",
        "A restriction on overseas workers"
      ],
      "answer": 0,
      "hint": "Distinguish transferring money from moving people.",
      "explanation": "Remittances are transfers by migrants to people in the origin country. They can support households that remain there.",
      "tags": [
        "remittances"
      ],
      "math": false
    },
    {
      "id": 279,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 90
      },
      "prompt": "Which transfer in the table is a remittance?",
      "choices": [
        "Transfer A",
        "Transfer B",
        "Transfer C",
        "Transfer D"
      ],
      "answer": 0,
      "hint": "Look for a migrant sending money to people in the origin country.",
      "explanation": "A is a migrant’s earnings sent home to family. The other rows describe movement or travel costs, not the same type of transfer.",
      "tags": [
        "remittances",
        "labor migration"
      ],
      "math": false,
      "visual": {
        "type": "table",
        "caption": "Hypothetical cross-place connections",
        "headers": [
          "Transfer",
          "Description"
        ],
        "rows": [
          [
            "A",
            "Worker abroad sends earnings to family at home"
          ],
          [
            "B",
            "Worker returns permanently to the homeland"
          ],
          [
            "C",
            "Relative travels to join an earlier migrant"
          ],
          [
            "D",
            "Traveler pays for a ticket to a destination"
          ]
        ]
      }
    },
    {
      "id": 280,
      "topic": "migration",
      "skill": "Analyze",
      "source": {
        "deck": "migration",
        "slide": 90
      },
      "prompt": "How can remittances partly offset a sending country’s losses from brain drain?",
      "choices": [
        "They bring income back",
        "They replace every departed skill",
        "They eliminate all labor shortages",
        "They stop international migration entirely"
      ],
      "answer": 0,
      "hint": "Financial support and professional skills are different resources.",
      "explanation": "Remittances can support households and local spending. They do not directly replace the expertise of professionals who emigrated.",
      "tags": [
        "remittances",
        "brain drain"
      ],
      "math": false
    },
    {
      "id": 281,
      "topic": "migration",
      "skill": "Analyze",
      "source": {
        "deck": "migration",
        "slide": 111
      },
      "prompt": "Why might an aging destination with a small future workforce recruit migrant workers?",
      "choices": [
        "To help meet labor demand",
        "To reduce its supply of workers",
        "To raise elderly dependency immediately",
        "To eliminate all cultural differences"
      ],
      "answer": 0,
      "hint": "Connect the age structure of the receiving society with employment needs.",
      "explanation": "Immigration can add people to working-age groups and help meet labor shortages. The slides connect migration with the dependency challenges of later DTM stages.",
      "tags": [
        "labor migration",
        "aging",
        "dependency"
      ],
      "math": false
    },
    {
      "id": 282,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 98
      },
      "prompt": "Which two immigration-selection priorities are emphasized in the lecture?",
      "choices": [
        "Family ties and job skills",
        "Land area and arable density",
        "Weather conditions and birth rates",
        "Tourism experience and commuting distance"
      ],
      "answer": 0,
      "hint": "One priority connects relatives; the other connects employment needs.",
      "explanation": "The lecture highlights family reunification and skilled workers. These relate to chain migration and to the brain-drain concern at the origin.",
      "tags": [
        "immigration policy",
        "family reunification",
        "skilled workers"
      ],
      "math": false
    },
    {
      "id": 283,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 100
      },
      "prompt": "An immigrant is admitted to join close relatives already settled in the destination. Which policy priority fits?",
      "choices": [
        "Family reunification",
        "National-origins preference",
        "Temporary tourism",
        "Environmental relocation"
      ],
      "answer": 0,
      "hint": "The admission is based on family connections.",
      "explanation": "Family reunification helps relatives join people who migrated earlier. It can support the network process described as chain migration.",
      "tags": [
        "family reunification",
        "chain migration"
      ],
      "math": false
    },
    {
      "id": 284,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 98
      },
      "prompt": "Which origins were disadvantaged by the 1920s U.S. restrictions discussed in the slides?",
      "choices": [
        "Southern and Eastern Europe",
        "Only Northern and Western Europe",
        "Only Canada and Australia",
        "All origins in equal proportions"
      ],
      "answer": 0,
      "hint": "The lecture contrasts older European preferences with later immigration changes.",
      "explanation": "The slides describe restrictions that disadvantaged Southern and Eastern European origins. These historical policies selected among origins rather than treating them equally.",
      "tags": [
        "1920s quotas",
        "immigration policy"
      ],
      "math": false
    },
    {
      "id": 285,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 98
      },
      "prompt": "The U.S. Immigration Act of 1965 ended which earlier system?",
      "choices": [
        "National-origins quotas",
        "All numerical immigration limits",
        "All family-reunification admission",
        "All international refugee protection"
      ],
      "answer": 0,
      "hint": "Be precise: ending one quota system does not remove every admission limit.",
      "explanation": "The 1965 change ended the national-origins quota system. It did not abolish all numerical restrictions on immigration.",
      "tags": [
        "1965 Immigration Act",
        "national-origins quotas"
      ],
      "math": false
    },
    {
      "id": 286,
      "topic": "migration",
      "skill": "Analyze",
      "source": {
        "deck": "migration",
        "slide": 101
      },
      "prompt": "Why did ending national-origins preferences help broaden immigrant origins?",
      "choices": [
        "Admission depended less on earlier origin preferences",
        "The policy banned every European immigrant",
        "It removed the need for any entry documents",
        "It made all international moves intraregional"
      ],
      "answer": 0,
      "hint": "Think about the earlier system’s unequal treatment of origins.",
      "explanation": "Removing national-origins preferences reduced one barrier affecting previously disadvantaged origins. The slides connect the change with greater diversity in U.S. immigration.",
      "tags": [
        "1965 Immigration Act",
        "immigrant origins"
      ],
      "math": false
    },
    {
      "id": 287,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 100
      },
      "prompt": "A destination favors applicants with needed medical training. Which sending-country concern can follow?",
      "choices": [
        "Brain drain",
        "Counterurbanization",
        "Seasonal circulation",
        "A lower physiological density by definition"
      ],
      "answer": 0,
      "hint": "A selection rule can affect both the destination and the origin.",
      "explanation": "Selecting skilled workers may benefit the destination’s labor supply. It can also remove trained professionals from sending countries.",
      "tags": [
        "skilled migration",
        "brain drain",
        "immigration policy"
      ],
      "math": false
    },
    {
      "id": 288,
      "topic": "migration",
      "skill": "Analyze",
      "source": {
        "deck": "migration",
        "slide": 73
      },
      "prompt": "Why can political obstacles remain important even when transportation improves?",
      "choices": [
        "Governments still control entry",
        "Air travel removes all visa requirements",
        "Shorter journeys remove national borders",
        "Physical barriers become the only obstacles"
      ],
      "answer": 0,
      "hint": "Easier travel does not automatically mean permission to enter.",
      "explanation": "Better transportation can reduce the practical difficulty of travel. Documentation and admission policies can still restrict movement across borders.",
      "tags": [
        "political obstacles",
        "transportation"
      ],
      "math": false
    },
    {
      "id": 289,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 102
      },
      "prompt": "Which description matches unauthorized immigration in the slides?",
      "choices": [
        "Entry without required documents",
        "Any migration across an ocean",
        "Every request for refugee protection",
        "Any permanent move within a country"
      ],
      "answer": 0,
      "hint": "A legal-entry category is different from distance or purpose.",
      "explanation": "The lecture uses unauthorized immigration for entry without proper documents. The classification is separate from whether a person seeks work or protection.",
      "tags": [
        "unauthorized immigration",
        "entry documents"
      ],
      "math": false
    },
    {
      "id": 290,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 118
      },
      "prompt": "A city supports additional protections for unauthorized immigrants. Which lecture term is most relevant?",
      "choices": [
        "Sanctuary city",
        "Population center",
        "Guest-worker camp",
        "Migration transition"
      ],
      "answer": 0,
      "hint": "The term describes a local policy position toward immigrants.",
      "explanation": "The slides discuss sanctuary cities as localities supporting additional rights or protections. The term does not mean that all national immigration rules disappear.",
      "tags": [
        "sanctuary city",
        "immigration policy"
      ],
      "math": false
    },
    {
      "id": 291,
      "topic": "migration",
      "skill": "Analyze",
      "source": {
        "deck": "migration",
        "slide": 117
      },
      "prompt": "A person supports stronger border control but opposes the cost of expanding it. What does this illustrate in the lecture?",
      "choices": [
        "Ambivalent attitudes",
        "A uniform policy preference",
        "A purely environmental motive",
        "The absence of political obstacles"
      ],
      "answer": 0,
      "hint": "The views pull in different directions.",
      "explanation": "The lecture describes mixed or ambivalent views about immigration policy. People may favor a goal while disagreeing about its costs or methods.",
      "tags": [
        "immigration attitudes",
        "ambivalence"
      ],
      "math": false
    },
    {
      "id": 292,
      "topic": "migration",
      "skill": "Analyze",
      "source": {
        "deck": "migration",
        "slide": 118
      },
      "prompt": "What concern accompanies expanded identity checks in the civil-rights discussion?",
      "choices": [
        "Racial and spatial profiling",
        "An automatic increase in remittances",
        "A disappearance of all border controls",
        "A change in the definition of circulation"
      ],
      "answer": 0,
      "hint": "Consider whether some people or neighborhoods could be targeted unfairly.",
      "explanation": "The lecture pairs enforcement preferences with concerns about profiling and civil rights. A policy can raise both enforcement and fairness questions.",
      "tags": [
        "civil rights",
        "profiling",
        "immigration policy"
      ],
      "math": false
    },
    {
      "id": 293,
      "topic": "migration",
      "skill": "Recall",
      "source": {
        "deck": "migration",
        "slide": 130
      },
      "prompt": "Which concern about immigration is described in the Europe-attitudes slides?",
      "choices": [
        "Fear of cultural change",
        "Fear of all population decline ending",
        "Fear that no workers will enter",
        "Fear that every arrival shares one language"
      ],
      "answer": 0,
      "hint": "The slide discusses perceived effects on the host country’s traditions.",
      "explanation": "The lecture describes fears about changes in religion, language, and cultural practices. These are reported attitudes, not proof that immigrants cause the problems attributed to them.",
      "tags": [
        "Europe",
        "immigration attitudes",
        "culture"
      ],
      "math": false
    },
    {
      "id": 294,
      "topic": "migration",
      "skill": "Analyze",
      "source": {
        "deck": "migration",
        "slide": 133
      },
      "prompt": "Why does the lecture describe some European hostility toward immigrants as historically ironic?",
      "choices": [
        "Europe once sent many emigrants",
        "Europe has never experienced emigration",
        "All European countries have identical policies",
        "Europe has always had zero migration flows"
      ],
      "answer": 0,
      "hint": "Compare the region’s earlier role with its later role.",
      "explanation": "Europe was a major source of nineteenth-century emigration. Its later role as an immigrant destination creates the historical contrast emphasized in the slides.",
      "tags": [
        "Europe",
        "emigration",
        "immigration attitudes"
      ],
      "math": false
    },
    {
      "id": 295,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 44
      },
      "prompt": "A worker joins relatives abroad, then later moves to a nearby suburb. Which pair describes these two features?",
      "choices": [
        "Chain migration and intraregional movement",
        "Step migration and international circulation only",
        "Counterurbanization and forced displacement",
        "Remittance transfer and interregional migration"
      ],
      "answer": 0,
      "hint": "The first feature concerns a network; the second concerns movement within a region.",
      "explanation": "Joining earlier relatives reflects chain migration. Moving from a city to its nearby suburb is an intraregional relocation.",
      "tags": [
        "chain migration",
        "intraregional migration"
      ],
      "math": false
    },
    {
      "id": 296,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 84
      },
      "prompt": "Ireland’s migration balance changed as its economy expanded and later contracted in the slide’s historical example. What does this show?",
      "choices": [
        "Economic conditions can reverse migration balances",
        "A source region must remain a source forever",
        "Net migration is unrelated to employment",
        "International migration always ignores destination conditions"
      ],
      "answer": 0,
      "hint": "The same place can attract or lose migrants at different times.",
      "explanation": "The Ireland example shows net out-migration, a period of net in-migration, and a later return toward out-migration. Changing economic conditions can alter a place’s relative appeal.",
      "tags": [
        "Ireland",
        "net migration",
        "economic conditions"
      ],
      "math": false
    },
    {
      "id": 297,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 76
      },
      "prompt": "Hmong refugees first flee to Thailand and later resettle in the United States. Which route feature illustrates step migration?",
      "choices": [
        "The intermediate destination",
        "The final destination’s population size",
        "The absence of an international border",
        "The lack of any political push"
      ],
      "answer": 0,
      "hint": "Look at the sequence rather than treating the whole journey as one direct move.",
      "explanation": "Thailand serves as an intermediate location before later resettlement. The route can be step migration and forced international movement at the same time.",
      "tags": [
        "Hmong",
        "step migration",
        "refugees"
      ],
      "math": false
    },
    {
      "id": 298,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 29
      },
      "prompt": "A destination’s oil industry expands and recruits foreign workers. If recruitment declines during a downturn, which relationship is illustrated?",
      "choices": [
        "Migration responds to labor demand",
        "Migration is fixed by country size alone",
        "Guest workers cannot respond to economic change",
        "All labor migration becomes forced migration"
      ],
      "answer": 0,
      "hint": "Compare the availability of jobs across economic conditions.",
      "explanation": "Employment opportunities can attract migrants, while a contraction can reduce the pull. The slides connect migration flows with changing economic conditions.",
      "tags": [
        "labor demand",
        "guest workers",
        "economic pull"
      ],
      "math": false
    },
    {
      "id": 299,
      "topic": "migration",
      "skill": "Apply",
      "source": {
        "deck": "migration",
        "slide": 42
      },
      "prompt": "A migrant returns to the homeland because living costs are lower and family life is more satisfying. Which pair best fits?",
      "choices": [
        "Counter migration and place utility",
        "Suburbanization and infant mortality",
        "Chain migration and physiological density",
        "Natural increase and immigration quotas"
      ],
      "answer": 0,
      "hint": "One idea names the return; the other describes satisfaction with a place.",
      "explanation": "The person’s return is counter migration. The preference for life at home reflects place utility.",
      "tags": [
        "counter migration",
        "place utility"
      ],
      "math": false
    },
    {
      "id": 300,
      "topic": "migration",
      "skill": "Analyze",
      "source": {
        "deck": "migration",
        "slide": 139
      },
      "prompt": "Which approach best explains a migration flow using the unit’s concepts?",
      "choices": [
        "Connect origin pushes, destination pulls, and obstacles",
        "Classify every migrant by one motive only",
        "Assume all arrivals follow identical routes",
        "Use only the destination’s birth rate"
      ],
      "answer": 0,
      "hint": "A complete explanation considers both places and the journey between them.",
      "explanation": "Migration reflects interacting origin conditions, destination attractions, and intervening factors. A single rate or motive usually provides an incomplete account.",
      "tags": [
        "push factors",
        "pull factors",
        "intervening obstacles"
      ],
      "math": false
    }
  ]
};

/*
 * DC Link daily puzzle data
 *
 * Add each new puzzle using its Washington, DC publication date.
 * The game changes puzzles at 6:00 AM Eastern Time and falls back to the
 * most recent available puzzle if today's date has not yet been added.
 */

const DC_LINK_PUZZLES = {

  '2026-09-08': {
    number: 1,
    groups: [
      {
        id: 'green',
        label: 'Places beginning with “Union”',
        color: 'blue',
        items: [
          'STATION',
          'MARKET',
          'STAGE',
          'PUB'
        ]
      },
      {
        id: 'yellow',
        label: 'DC traffic circles',
        color: 'yellow',
        items: [
          'DUPONT',
          'LOGAN',
          'THOMAS',
          'SCOTT'
        ]
      },
      {
        id: 'blue',
        label: 'DC music venues',
        color: 'green',
        items: [
          '9:30',
          'BLACK CAT',
          'ANTHEM',
          'HOWARD'
        ]
      },
      {
        id: 'purple',
        label: 'Green Line stations',
        color: 'purple',
        items: [
          'WATERFRONT',
          'U STREET',
          'SHAW',
          'NAVY YARD'
        ]
      }
    ]
  },

  '2026-09-09': {
    number: 2,
    groups: [
      {
        id: 'green',
        label: 'DC universities',
        color: 'green',
        items: [
          'HOWARD',
          'AMERICAN',
          'CATHOLIC',
          'GALLAUDET'
        ]
      },
      {
        id: 'yellow',
        label: 'Historic DC hotels',
        color: 'yellow',
        items: [
          'MAYFLOWER',
          'WILLARD',
          'JEFFERSON',
          'HAY-ADAMS'
        ]
      },
      {
        id: 'blue',
        label: 'Washington publications',
        color: 'blue',
        items: [
          'WASHINGTONIAN',
          'POLITICO',
          'HILL',
          'ROLL CALL'
        ]
      },
      {
        id: 'purple',
        label: '___ Park neighborhoods',
        color: 'purple',
        items: [
          'CLEVELAND',
          'WOODLEY',
          'GLOVER',
          'TAKOMA'
        ]
      }
    ]
  },

 '2026-09-10': {
  number: 3,
  groups: [
    {
      id: 'green',
      label: 'Single-letter DC streets',
      color: 'green',
      items: [
        'H',
        'K',
        'M',
        'U'
      ]
    },
    {
      id: 'yellow',
      label: 'First words of classic DC restaurants',
      color: 'yellow',
      items: [
        'OLD',
        "BEN'S",
        "MARTIN'S",
        "DUKE'S"
      ]
    },
    {
      id: 'blue',
      label: 'DC pro team names that don’t end in S',
      color: 'blue',
      items: [
        'UNITED',
        'SPIRIT',
        'POWER',
        'GLORY'
      ]
    },
    {
      id: 'purple',
      label: 'Washington ___',
      color: 'purple',
      items: [
        'POST',
        'BALLET',
        'MONUMENT',
        'NATIONALS'
      ]
    }
  ]
},

  '2026-09-11': {
    number: 4,
    groups: [
      {
        id: 'green',
        label: 'Metro lines',
        color: 'green',
        items: [
          'RED',
          'BLUE',
          'GREEN',
          'SILVER'
        ]
      },
      {
        id: 'yellow',
        label: 'DC universities',
        color: 'yellow',
        items: [
          'HOWARD',
          'AMERICAN',
          'CATHOLIC',
          'GALLAUDET'
        ]
      },
      {
        id: 'blue',
        label: '___ House',
        color: 'blue',
        items: [
          'WHITE',
          'BLAIR',
          'OCTAGON',
          'DUMBARTON'
        ]
      },
      {
        id: 'purple',
        label: 'Washington ___',
        color: 'purple',
        items: [
          'POST',
          'BALLET',
          'NATIONALS',
          'MONUMENT'
        ]
      }
    ]
  },

  '2026-09-05': {
    number: 5,
    groups: [
      {
        id: 'green',
        label: 'Smithsonian museums',
        color: 'green',
        items: [
          'HIRSHHORN',
          'RENWICK',
          'PORTRAIT',
          'ANACOSTIA'
        ]
      },
      {
        id: 'yellow',
        label: 'DC neighborhoods',
        color: 'yellow',
        items: [
          'BLOOMINGDALE',
          'TRUXTON',
          'ECKINGTON',
          'LEDROIT'
        ]
      },
      {
        id: 'blue',
        label: 'DC theaters',
        color: 'blue',
        items: [
          'FORD’S',
          'WOOLLY',
          'ARENA',
          'STUDIO'
        ]
      },
      {
        id: 'purple',
        label: 'Words that can precede “Stage”',
        color: 'purple',
        items: [
          'UNION',
          'CENTER',
          'MAIN',
          'SECOND'
        ]
      }
    ]
  },

  '2026-09-06': {
    number: 6,
    groups: [
      {
        id: 'green',
        label: 'DC restaurant names',
        color: 'green',
        items: [
          'ALBI',
          'MAYDĀN',
          'ROOSTER',
          'IMPERFECTO'
        ]
      },
      {
        id: 'yellow',
        label: 'Places on the National Mall',
        color: 'yellow',
        items: [
          'LINCOLN',
          'JEFFERSON',
          'HIRSHHORN',
          'CASTLE'
        ]
      },
      {
        id: 'blue',
        label: 'DC neighborhoods with “Heights”',
        color: 'blue',
        items: [
          'COLUMBIA',
          'CONGRESS',
          'WASHINGTON',
          'LINCOLN'
        ]
      },
      {
        id: 'purple',
        label: 'Presidential surnames',
        color: 'purple',
        items: [
          'ADAMS',
          'MONROE',
          'GARFIELD',
          'CLEVELAND'
        ]
      }
    ]
  },

'2026-09-04': {
  number: 4,
  groups: [
    {
      id: 'green',
      label: 'Metro lines',
      color: 'green',
      items: [
        'RED',
        'BLUE',
        'GREEN',
        'SILVER'
      ]
    },
    {
      id: 'yellow',
      label: 'DC universities',
      color: 'yellow',
      items: [
        'HOWARD',
        'AMERICAN',
        'CATHOLIC',
        'GALLAUDET'
      ]
    },
    {
      id: 'blue',
      label: '___ House',
      color: 'blue',
      items: [
        'WHITE',
        'BLAIR',
        'OCTAGON',
        'DUMBARTON'
      ]
    },
 {
  id: 'purple',
  label: 'DC squares',
  color: 'purple',
  items: [
    'FARRAGUT',
    'MCPHERSON',
    'MOUNT VERNON',
    'JUDICIARY'
      ]
    }
  ]
},
    '2026-09-14': {
  number: 5,
  groups: [
    {
      id: 'green',
      label: 'DC neighborhoods',
      color: 'green',
      items: [
        'PETWORTH',
        'KALORAMA',
        'BURLEITH',
        'CRESTWOOD'
      ]
    },
    {
      id: 'yellow',
      label: 'DC museums not part of the Smithsonian',
      color: 'yellow',
      items: [
        'PHILLIPS',
        'RUBELL',
        'SPY',
        'BIBLE'
      ]
    },
    {
      id: 'blue',
      label: 'DC bookstores',
      color: 'blue',
      items: [
        'LOYALTY',
        'SOLID STATE',
        'LOST CITY',
        'SECOND STORY'
      ]
    },
    {
      id: 'purple',
      label: 'Words that can precede “Museum”',
      color: 'purple',
      items: [
        'ART',
        'HISTORY',
        'SCIENCE',
        'WAX'
      ]
    }
  ]
},

'2026-09-15': {
  number: 6,
  groups: [
    {
      id: 'green',
      label: 'DC bridges',
      color: 'green',
      items: [
        'KEY',
        'CHAIN',
        'TAFT',
        'FREDERICK DOUGLASS'
      ]
    },
    {
      id: 'yellow',
      label: 'DC hotels',
      color: 'yellow',
      items: [
        'RIGGS',
        'CONRAD',
        'WATERGATE',
        'LINE'
      ]
    },
    {
      id: 'blue',
      label: 'DC cocktail bars',
      color: 'blue',
      items: [
        'ALLEGORY',
        'OKPB',
        'LEFT DOOR',
        'MIRROR'
      ]
    },
    {
      id: 'purple',
      label: 'Things that can have a “Key”',
      color: 'purple',
      items: [
        'MAP',
        'PIANO',
        'LOCK',
        'KEYBOARD'
      ]
    }
  ]
},

'2026-09-16': {
  number: 7,
  groups: [
    {
      id: 'green',
      label: 'DC parks',
      color: 'green',
      items: [
        'FORT RENO',
        'KENILWORTH',
        'THE YARDS',
        'KINGMAN'
      ]
    },
    {
      id: 'yellow',
      label: 'DC theaters',
      color: 'yellow',
      items: [
        'ARENA',
        'WOOLLY MAMMOTH',
        'KEEGAN',
        'MOSAIC'
      ]
    },
    {
      id: 'blue',
      label: 'First words of DC restaurants',
      color: 'blue',
      items: [
        'MOON',
        "ROSE'S",
        'PINEAPPLE',
        'PASTIS'
      ]
    },
    {
      id: 'purple',
      label: 'Things associated with navigation',
      color: 'purple',
      items: [
        'NORTH',
        'BEARING',
        'HEADING',
        'CHART'
      ]
    }
  ]
},

'2026-09-17': {
  number: 8,
  groups: [
    {
      id: 'green',
      label: 'DC-area airports',
      color: 'green',
      items: [
        'DULLES',
        'REAGAN',
        'BALTIMORE WASHINGTON INTERNATIONAL',
        'MANASSAS'
      ]
    },
    {
      id: 'yellow',
      label: 'DC monuments or memorials',
      color: 'yellow',
      items: [
        'EINSTEIN',
        'MLK',
        'FDR',
        'KOREAN WAR'
      ]
    },
    {
      id: 'blue',
      label: 'DC restaurant names',
      color: 'blue',
      items: [
        'LUTÈCE',
        'JÔNT',
        'MAYDĀN',
        'IMPERFECTO'
      ]
    },
    {
      id: 'purple',
      label: 'Initialisms commonly heard around Washington',
      color: 'purple',
      items: [
        'DCA',
        'WMATA',
        'OMB',
        'NPR'
      ]
    }
  ]
},

'2026-09-18': {
  number: 9,
  groups: [
    {
      id: 'green',
      label: 'DC neighborhood names with two words',
      color: 'green',
      items: [
        'MOUNT PLEASANT',
        'IVY CITY',
        'FORT LINCOLN',
        'SPRING VALLEY'
      ]
    },
    {
      id: 'yellow',
      label: 'DC markets',
      color: 'yellow',
      items: [
        'EASTERN',
        'FISH',
        'MT. PLEASANT',
        'CAPITAL HARVEST'
      ]
    },
    {
      id: 'blue',
      label: 'DC restaurant names involving animals',
      color: 'blue',
      items: [
        'MOON RABBIT',
        'RED HEN',
        'ROOSTER & OWL',
        'DUCK & PEACH'
      ]
    },
    {
      id: 'purple',
      label: 'Animals in the Chinese zodiac',
      color: 'purple',
      items: [
        'TIGER',
        'HORSE',
        'SNAKE',
        'MONKEY'
      ]
    }
  ]
},
  '2026-09-21': {
  number: 10,
  groups: [
    {
      id: 'green',
      label: 'DC public high schools',
      color: 'green',
      items: [
        'JACKSON-REED',
        'DUNBAR',
        'CARDOZO',
        'BALLOU'
      ]
    },
    {
      id: 'yellow',
      label: 'State-named avenues in DC',
      color: 'yellow',
      items: [
        'CONNECTICUT',
        'WISCONSIN',
        'MASSACHUSETTS',
        'PENNSYLVANIA'
      ]
    },
    {
      id: 'blue',
      label: 'DC Public Library branches',
      color: 'blue',
      items: [
        'TENLEY-FRIENDSHIP',
        'WOODRIDGE',
        'SOUTHWEST',
        'WEST END'
      ]
    },
    {
      id: 'purple',
      label: '___ card',
      color: 'purple',
      items: [
        'LIBRARY',
        'CREDIT',
        'REPORT',
        'WILD'
      ]
    }
  ]
},
  '2026-09-22': {
  number: 11,
  groups: [
    {
      id: 'green',
      label: 'DC waterways',
      color: 'green',
      items: [
        'POTOMAC',
        'ANACOSTIA',
        'ROCK CREEK',
        'C&O CANAL'
      ]
    },
    {
      id: 'yellow',
      label: 'DC college team names',
      color: 'yellow',
      items: [
        'HOYAS',
        'REVOLUTIONARIES',
        'EAGLES',
        'BISON'
      ]
    },
    {
      id: 'blue',
      label: 'Rock ___',
      color: 'blue',
      items: [
        'MUSIC',
        'SALT',
        'BOTTOM',
        'CLIMBING'
      ]
    },
{
  id: 'purple',
  label: 'DC radio stations',
  color: 'purple',
  items: [
    'WAMU',
    'WTOP',
    'WHUR',
    'WPGC'
  ]
    }
  ]
},
'2026-09-23': {
  number: 12,
  groups: [
    {
      id: 'green',
      label: 'TV series centered on Washington',
      color: 'green',
      items: [
        'VEEP',
        'SCANDAL',
        'HOMELAND',
        'THE WEST WING'
      ]
    },
    {
      id: 'yellow',
      label: 'DC go-go bands',
      color: 'yellow',
      items: [
        'RARE ESSENCE',
        'TROUBLE FUNK',
        'EXPERIENCE UNLIMITED',
        'BACKYARD BAND'
      ]
    },
    {
      id: 'blue',
      label: 'Federal agencies headquartered in DC',
      color: 'blue',
      items: [
        'EPA',
        'HUD',
        'NASA',
        'SEC'
      ]
    },
    {
      id: 'purple',
      label: '___ Court',
      color: 'purple',
      items: [
        'SUPREME',
        'DISTRICT',
        'TENNIS',
        'FOOD'
      ]
    }
  ]
},
'2026-09-24': {
  number: 13,
  groups: [
    {
      id: 'green',
      label: 'National ___ in DC',
      color: 'green',
      items: [
        'CATHEDRAL',
        'ARBORETUM',
        'ZOO',
        'GALLERY'
      ]
    },
    {
      id: 'yellow',
      label: 'Countries with embassies on Massachusetts Avenue',
      color: 'yellow',
      items: [
        'JAPAN',
        'INDIA',
        'BRAZIL',
        'TURKEY'
      ]
    },
    {
      id: 'blue',
      label: 'Former Washington Wizards stars',
      color: 'blue',
      items: [
        'JORDAN',
        'WALL',
        'ARENAS',
        'BEAL'
      ]
    },
    {
      id: 'purple',
      label: '___ Wright',
      color: 'purple',
      items: [
        'FRANK LLOYD',
        'ORVILLE',
        'ROBIN',
        'RICHARD'
      ]
    }
  ]
},
  '2026-09-25': {
  number: 14,
  groups: [
    {
      id: 'green',
      label: 'DC food touchstones',
      color: 'green',
      items: [
        'HALF-SMOKE',
        'MUMBO SAUCE',
        'JUMBO SLICE',
        'PUPUSA'
      ]
    },
    {
      id: 'yellow',
      label: 'Annual DC festivals',
      color: 'yellow',
      items: [
        'CHERRY BLOSSOM',
        'FOLKLIFE',
        'DC JAZZ',
        'FIESTA DC'
      ]
    },
    {
      id: 'blue',
      label: 'Half ___',
      color: 'blue',
      items: [
        'NOTE',
        'PINT',
        'TRUTH',
        'LIFE'
      ]
    },
    {
      id: 'purple',
      label: 'Official DC symbols',
      color: 'purple',
      items: [
        'WOOD THRUSH',
        'SCARLET OAK',
        'CHERRY',
        'CAPITALSAURUS'
      ]
    }
  ]
},
  '2026-09-28': {
  number: 15,
  groups: [
    {
      id: 'green',
      label: 'Smithsonian museums on the National Mall',
      color: 'green',
      items: [
        'AIR & SPACE',
        'NATURAL HISTORY',
        'AMERICAN INDIAN',
        'ASIAN ART'
      ]
    },
    {
      id: 'yellow',
      label: 'Capitol Hill parks',
      color: 'yellow',
      items: [
        'FOLGER',
        'MARION',
        'STANTON',
        'SEWARD'
      ]
    },
    {
      id: 'blue',
      label: '___ art',
      color: 'blue',
      items: [
        'POP',
        'FINE',
        'MARTIAL',
        'CLIP'
      ]
    },
    {
      id: 'purple',
      label: 'Hispanic liberators with statues in DC',
      color: 'purple',
      items: [
        'ARTIGAS',
        'BOLÍVAR',
        'SAN MARTÍN',
        'GÁLVEZ'
      ]
    }
  ]
},

'2026-09-29': {
  number: 16,
  groups: [
    {
      id: 'green',
      label: 'DC sports venues',
      color: 'green',
      items: [
        'AUDI FIELD',
        'NATIONALS PARK',
        'CAPITAL ONE ARENA',
        'CAREFIRST ARENA'
      ]
    },
    {
      id: 'yellow',
      label: 'Northern Virginia jurisdictions',
      color: 'yellow',
      items: [
        'ARLINGTON',
        'ALEXANDRIA',
        'FAIRFAX',
        'LOUDOUN'
      ]
    },
    {
      id: 'blue',
      label: '___ field',
      color: 'blue',
      items: [
        'MAGNETIC',
        'OIL',
        'PLAYING',
        'CORN'
      ]
    },
    {
      id: 'purple',
      label: 'DC neighborhoods east of the Anacostia',
      color: 'purple',
      items: [
        'DEANWOOD',
        'HILLCREST',
        'PENN BRANCH',
        'FAIRFAX VILLAGE'
      ]
    }
  ]
},

'2026-09-30': {
  number: 17,
  groups: [
    {
      id: 'green',
      label: 'DC movie theaters',
      color: 'green',
      items: [
        'AVALON',
        'SUNS',
        'ALAMO',
        'E STREET'
      ]
    },
{
  id: 'yellow',
  label: 'DC food halls',
  color: 'yellow',
  items: [
    'THE ROOST',
    'LA COSECHA',
    'WESTERN MARKET',
    'THE SQUARE'
  ]
},
    {
      id: 'blue',
      label: '___ place',
      color: 'blue',
      items: [
        'BIRTH',
        'HIDING',
        'FIRST',
        'RESTING'
      ]
    },
    {
      id: 'purple',
      label: 'Historic DC homes you can tour',
      color: 'purple',
      items: [
        'TUDOR PLACE',
        'HILLWOOD',
        'HEURICH HOUSE',
        'ANDERSON HOUSE'
      ]
    }
  ]
},

'2026-10-01': {
  number: 18,
  groups: [
    {
      id: 'green',
      label: 'DC waterfront destinations',
      color: 'green',
      items: [
        'THE WHARF',
        'WASHINGTON HARBOUR',
        'BUZZARD POINT',
        'CAPITOL RIVERFRONT'
      ]
    },
    {
      id: 'yellow',
      label: 'One-star Michelin restaurants in DC',
      color: 'yellow',
      items: [
        'BRESCA',
        'CAUSA',
        'OYSTER OYSTER',
        'XIQET'
      ]
    },
    {
      id: 'blue',
      label: '___ Alley',
      color: 'blue',
      items: [
        'BOWLING',
        'TIN PAN',
        'BLIND',
        'BACK'
      ]
    },
    {
      id: 'purple',
      label: 'DC alleys and courts',
      color: 'purple',
      items: [
        'BLAGDEN ALLEY',
        'NAYLOR COURT',
        "CADY'S ALLEY",
        'BLUES ALLEY'
      ]
    }
  ]
},

'2026-10-02': {
  number: 19,
  groups: [
    {
      id: 'green',
      label: 'Japanese carmakers',
      color: 'green',
      items: [
        'TOYOTA',
        'HONDA',
        'NISSAN',
        'SUBARU'
      ]
    },
    {
      id: 'yellow',
      label: 'House office buildings in DC',
      color: 'yellow',
      items: [
        'CANNON',
        'LONGWORTH',
        'RAYBURN',
        'FORD'
      ]
    },
    {
      id: 'blue',
      label: '___ Jackson',
      color: 'blue',
      items: [
        'MICHAEL',
        'JANET',
        'BO',
        'PETER'
      ]
    },
    {
      id: 'purple',
      label: 'Actors born in DC',
      color: 'purple',
      items: [
        'SAMUEL L. JACKSON',
        'JON BERNTHAL',
        'KATHERINE HEIGL',
        'ALYSON HANNIGAN'
      ]
    }
  ]
},
  '2026-10-05': {
  number: 20,
  groups: [
    {
      id: 'green',
      label: 'DC breweries',
      color: 'green',
      items: [
        'ATLAS',
        'DC BRAU',
        'BLUEJACKET',
        'RIGHT PROPER'
      ]
    },
    {
      id: 'yellow',
      label: 'DC bagel shops',
      color: 'yellow',
      items: [
        'CALL YOUR MOTHER',
        'BULLFROG',
        "PEARL'S",
        'BAGELS ETC.'
      ]
    },
    {
      id: 'blue',
      label: 'Original Greek Titans',
      color: 'blue',
      items: [
        'CRONUS',
        'RHEA',
        'OCEANUS',
        'HYPERION'
      ]
    },
    {
      id: 'purple',
      label: 'Amphibians that aren’t frogs',
      color: 'purple',
      items: [
        'NEWT',
        'SALAMANDER',
        'CAECILIAN',
        'AXOLOTL'
      ]
    }
  ]
},
  '2026-10-06': {
  number: 21,
  groups: [
    {
      id: 'green',
      label: 'Mario franchise characters',
      color: 'green',
      items: [
        'BOWSER',
        'MARIO',
        'LUIGI',
        'YOSHI'
      ]
    },
    {
      id: 'yellow',
      label: 'Former DC mayors',
      color: 'yellow',
      items: [
        'BARRY',
        'WILLIAMS',
        'FENTY',
        'GRAY'
      ]
    },
    {
      id: 'blue',
      label: 'DC TV stations affiliated with the Big Four networks',
      color: 'blue',
      items: [
        'WRC',
        'WJLA',
        'WUSA',
        'WTTG'
      ]
    },
    {
      id: 'purple',
      label: 'PBS member stations',
      color: 'purple',
      items: [
        'WETA',
        'WNET',
        'WHYY',
        'KQED'
      ]
    }
  ]
},

'2026-10-07': {
  number: 22,
  groups: [
    {
      id: 'green',
      label: 'DC pro teams that play home games indoors',
      color: 'green',
      items: [
        'WIZARDS',
        'CAPITALS',
        'MYSTICS',
        'GO-GO'
      ]
    },
    {
      id: 'yellow',
      label: 'NFL team names ending in “-ers”',
      color: 'yellow',
      items: [
        'COMMANDERS',
        'PACKERS',
        'STEELERS',
        'RAIDERS'
      ]
    },
    {
      id: 'blue',
      label: 'DC ramen shops',
      color: 'blue',
      items: [
        'DAIKAYA',
        'MENYA HOSAKI',
        'SAKURAMEN',
        'BANTAM KING'
      ]
    },
    {
      id: 'purple',
      label: 'Types of Japanese noodles',
      color: 'purple',
      items: [
        'UDON',
        'SOBA',
        'SOMEN',
        'SHIRATAKI'
      ]
    }
  ]
},

'2026-10-08': {
  number: 23,
  groups: [
    {
      id: 'green',
      label: 'Military ranks',
      color: 'green',
      items: [
        'MAJOR',
        'CAPTAIN',
        'COLONEL',
        'GENERAL'
      ]
    },
    {
      id: 'yellow',
      label: 'Things found in a museum',
      color: 'yellow',
      items: [
        'DOCENT',
        'ARTIFACT',
        'EXHIBIT',
        'CURATOR'
      ]
    },
    {
      id: 'blue',
      label: 'Metro transfer stations',
      color: 'blue',
      items: [
        'METRO CENTER',
        'GALLERY PLACE',
        "L'ENFANT PLAZA",
        'FORT TOTTEN'
      ]
    },
    {
      id: 'purple',
      label: 'DC sports mascots',
      color: 'purple',
      items: [
        'SCREECH',
        'SLAPSHOT',
        'MAJOR TUDDY',
        'TALON'
      ]
    }
  ]
},

'2026-10-09': {
  number: 24,
  groups: [
    {
      id: 'green',
      label: 'Flowers',
      color: 'green',
      items: [
        'TULIP',
        'DAISY',
        'LILY',
        'IRIS'
      ]
    },
    {
      id: 'yellow',
      label: 'Tree species commonly used as wood',
      color: 'yellow',
      items: [
        'OAK',
        'MAPLE',
        'WALNUT',
        'MAHOGANY'
      ]
    },
    {
      id: 'blue',
      label: 'DC pizza spots',
      color: 'blue',
      items: [
        '2 AMYS',
        "ANDY'S",
        'MENOMALE',
        'TIMBER'
      ]
    },
    {
      id: 'purple',
      label: 'DC bakeries',
      color: 'purple',
      items: [
        'BREAD FURST',
        'BAKED & WIRED',
        'SEYLOU',
        'ROSE AVE'
      ]
    }
  ]
},

'2026-10-12': {
  number: 25,
  groups: [
    {
      id: 'green',
      label: 'Fish anatomy',
      color: 'green',
      items: [
        'GILL',
        'FIN',
        'SCALE',
        'TAIL'
      ]
    },
    {
      id: 'yellow',
      label: 'Things commonly kept in a vault',
      color: 'yellow',
      items: [
        'CASH',
        'GOLD',
        'JEWELS',
        'DOCUMENTS'
      ]
    },
    {
      id: 'blue',
      label: 'Cabinet departments headquartered in DC',
      color: 'blue',
      items: [
        'STATE',
        'JUSTICE',
        'TREASURY',
        'COMMERCE'
      ]
    },
    {
      id: 'purple',
      label: 'Musicians born in DC',
      color: 'purple',
      items: [
        'DUKE ELLINGTON',
        'MARVIN GAYE',
        'JOHNNY GILL',
        'GINUWINE'
      ]
    }
  ]
},
  '2026-10-13': {
  number: 26,
  groups: [
    {
      id: 'green',
      label: 'Foreign Revolutionary War figures with statues in Lafayette Square',
      color: 'green',
      items: [
        'LAFAYETTE',
        'ROCHAMBEAU',
        'KOSCIUSZKO',
        'VON STEUBEN'
      ]
    },
    {
      id: 'yellow',
      label: 'Coffee companies founded in DC',
      color: 'yellow',
      items: [
        'COMPASS',
        "SWING'S",
        'PEREGRINE',
        'VIGILANTE'
      ]
    },
    {
      id: 'blue',
      label: 'U.S. state capitals',
      color: 'blue',
      items: [
        'JACKSON',
        'AUSTIN',
        'DENVER',
        'PHOENIX'
      ]
    },
    {
      id: 'purple',
      label: 'Companies founded in Seattle',
      color: 'purple',
      items: [
        'STARBUCKS',
        'BOEING',
        'NORDSTROM',
        'COSTCO'
      ]
    }
  ]
},
  '2026-10-14': {
  number: 27,
  groups: [
    {
      id: 'green',
      label: 'Outdoor pools in Northwest DC',
      color: 'green',
      items: [
        'BANNEKER',
        'FRANCIS',
        'HEARST',
        'UPSHUR'
      ]
    },
    {
      id: 'yellow',
      label: 'Ethiopian restaurants in Northwest DC',
      color: 'yellow',
      items: [
        'DUKEM',
        'CHERCHER',
        'TSEHAY',
        'ELFEGNE'
      ]
    },
    {
      id: 'blue',
      label: '20th-century U.S. presidents',
      color: 'blue',
      items: [
        'WILSON',
        'TRUMAN',
        'HOOVER',
        'CARTER'
      ]
    },
    {
      id: 'purple',
      label: 'Writing scripts',
      color: 'purple',
      items: [
        'ETHIOPIC',
        'CYRILLIC',
        'LATIN',
        'GREEK'
      ]
    }
  ]
},
  '2026-10-15': {
  number: 28,
  groups: [
    {
      id: 'green',
      label: 'Fast-casual brands that started in DC',
      color: 'green',
      items: [
        'SWEETGREEN',
        '&PIZZA',
        'RASA',
        'LITTLE SESAME'
      ]
    },
    {
      id: 'yellow',
      label: 'Washington QBs drafted in the first round',
      color: 'yellow',
      items: [
        'SHULER',
        'RAMSEY',
        'CAMPBELL',
        'GRIFFIN'
      ]
    },
    {
      id: 'blue',
      label: 'Sparkling wines',
      color: 'blue',
      items: [
        'CAVA',
        'PROSECCO',
        'CHAMPAGNE',
        'SEKT'
      ]
    },
    {
      id: 'purple',
      label: 'Family relationships',
      color: 'purple',
      items: [
        'COUSINS',
        'SIBLINGS',
        'PARENTS',
        'IN-LAWS'
      ]
    }
  ]
},
  '2026-10-16': {
  number: 29,
  groups: [
    {
      id: 'green',
      label: 'Civil War forts in DC',
      color: 'green',
      items: [
        'STEVENS',
        'DERUSSY',
        'MAHAN',
        'CHAPLIN'
      ]
    },
{
  id: 'yellow',
  label: 'Prince George’s County Metro stations',
  color: 'yellow',
  items: [
    'HYATTSVILLE CROSSING',
    'GREENBELT',
    'DOWNTOWN LARGO',
    'SUITLAND'
  ]
},
    {
      id: 'blue',
      label: 'Plants',
      color: 'blue',
      items: [
        'LAUREL',
        'IVY',
        'HOLLY',
        'FERN'
      ]
    },
    {
      id: 'purple',
      label: 'Types of jackets',
      color: 'purple',
      items: [
        'BOMBER',
        'DENIM',
        'VARSITY',
        'PUFFER'
      ]
    }
  ]
},
'2026-10-19': {
  number: 30,
  groups: [
    {
      id: 'green',
      label: 'DC neighborhoods beginning with B',
      color: 'green',
      items: [
        'BRIGHTWOOD',
        'BROOKLAND',
        'BRENTWOOD',
        'BELLEVUE'
      ]
    },
    {
      id: 'yellow',
      label: 'Maryland county seats',
      color: 'yellow',
      items: [
        'ROCKVILLE',
        'UPPER MARLBORO',
        'FREDERICK',
        'ANNAPOLIS'
      ]
    },
    {
      id: 'blue',
      label: 'College towns',
      color: 'blue',
      items: [
        'COLLEGE PARK',
        'ANN ARBOR',
        'BERKELEY',
        'ATHENS'
      ]
    },
    {
      id: 'purple',
      label: 'Video game companies',
      color: 'purple',
      items: [
        'BETHESDA',
        'NINTENDO',
        'SEGA',
        'CAPCOM'
      ]
    }
  ]
},
  '2026-10-20': {
  number: 31,
  groups: [
    {
      id: 'green',
      label: 'Independent DC sandwich shops',
      color: 'green',
      items: [
        "BUB AND POP'S",
        "STACHOWSKI'S",
        "MANGIALARDO'S",
        'A. LITTERI'
      ]
    },
    {
      id: 'yellow',
      label: 'Current DC Public Library branches named for people',
      color: 'yellow',
      items: [
        'DOROTHY I. HEIGHT',
        'FRANCIS A. GREGORY',
        'JUANITA E. THORNTON',
        'WATHA T. DANIEL'
      ]
    },
    {
      id: 'blue',
      label: 'Terms for urban rail',
      color: 'blue',
      items: [
        'SUBWAY',
        'METRO',
        'TUBE',
        'EL'
      ]
    },
    {
      id: 'purple',
      label: 'Gilded Age tycoons',
      color: 'purple',
      items: [
        'CARNEGIE',
        'ROCKEFELLER',
        'VANDERBILT',
        'ASTOR'
      ]
    }
  ]
}, 
  '2026-10-21': {
  number: 32,
  groups: [
    {
      id: 'green',
      label: 'DC avenues named for states west of the Mississippi',
      color: 'green',
      items: [
        'ALASKA',
        'COLORADO',
        'KANSAS',
        'OREGON'
      ]
    },
    {
      id: 'yellow',
      label: 'Local DC record stores',
      color: 'yellow',
      items: [
        'JOINT CUSTODY',
        'SMASH',
        'SOM',
        'BYRDLAND'
      ]
    },
    {
      id: 'blue',
      label: 'Former Soviet republics',
      color: 'blue',
      items: [
        'GEORGIA',
        'ARMENIA',
        'ESTONIA',
        'LATVIA'
      ]
    },
    {
      id: 'purple',
      label: 'Castle features',
      color: 'purple',
      items: [
        'TOWER',
        'TURRET',
        'MOAT',
        'DRAWBRIDGE'
      ]
    }
  ]
},
  '2026-10-22': {
  number: 33,
  groups: [
    {
      id: 'green',
      label: 'Mexican DC restaurants with a Michelin Bib Gourmand',
      color: 'green',
      items: [
        'OYAMEL',
        'AMPARO FONDITA',
        'TAQUERIA HABANERO',
        'LA TEJANA'
      ]
    },
    {
      id: 'yellow',
      label: 'DC Metro stations named for federal places',
      color: 'yellow',
      items: [
        'ARCHIVES',
        'SMITHSONIAN',
        'FEDERAL TRIANGLE',
        'CAPITOL SOUTH'
      ]
    },
    {
      id: 'blue',
      label: 'Colors',
      color: 'blue',
      items: [
        'YELLOW',
        'PURPLE',
        'ORANGE',
        'BLACK'
      ]
    },
    {
      id: 'purple',
      label: 'Polygons',
      color: 'purple',
      items: [
        'PENTAGON',
        'HEXAGON',
        'RHOMBUS',
        'TRAPEZOID'
      ]
    }
  ]
},
  '2026-10-23': {
  number: 34,
  groups: [
    {
      id: 'green',
      label: 'Virginia towns along the W&OD Trail',
      color: 'green',
      items: [
        'VIENNA',
        'HERNDON',
        'LEESBURG',
        'PURCELLVILLE'
      ]
    },
    {
      id: 'yellow',
      label: 'Virginia independent cities',
      color: 'yellow',
      items: [
        'FALLS CHURCH',
        'MANASSAS PARK',
        'BRISTOL',
        'GALAX'
      ]
    },
    {
      id: 'blue',
      label: 'Chess pieces',
      color: 'blue',
      items: [
        'KING',
        'QUEEN',
        'ROOK',
        'BISHOP'
      ]
    },
    {
      id: 'purple',
      label: 'Pasta shapes',
      color: 'purple',
      items: [
        'PENNE',
        'ORZO',
        'FUSILLI',
        'RIGATONI'
      ]
    }
  ]
},
  '2026-10-26': {
  number: 35,
  groups: [
    {
      id: 'green',
      label: 'DC neighborhoods that appear in Metro station names',
      color: 'green',
      items: [
        'FOGGY BOTTOM',
        'VAN NESS',
        'NOMA',
        'FRIENDSHIP HEIGHTS'
      ]
    },
    {
      id: 'yellow',
      label: 'Movies set primarily in Washington',
      color: 'yellow',
      items: [
        'THE EXORCIST',
        "ALL THE PRESIDENT'S MEN",
        "ST. ELMO'S FIRE",
        'STATE OF PLAY'
      ]
    },
    {
      id: 'blue',
      label: 'Landforms',
      color: 'blue',
      items: [
        'PALISADES',
        'BUTTE',
        'MESA',
        'DELTA'
      ]
    },
    {
      id: 'purple',
      label: 'Netflix series',
      color: 'purple',
      items: [
        'HOUSE OF CARDS',
        'STRANGER THINGS',
        'THE CROWN',
        'BRIDGERTON'
      ]
    }
  ]
},
  '2026-10-27': {
  number: 36,
  groups: [
    {
      id: 'green',
      label: 'Ward 1 neighborhoods',
      color: 'green',
      items: [
        'ADAMS MORGAN',
        'PARK VIEW',
        'PLEASANT PLAINS',
        'LANIER HEIGHTS'
      ]
    },
    {
      id: 'yellow',
      label: 'Ice cream brands founded in DC',
      color: 'yellow',
      items: [
        'DOLCEZZA',
        'ICE CREAM JUBILEE',
        'HAPPY ICE CREAM',
        "HERE'S THE SCOOP"
      ]
    },
    {
      id: 'blue',
      label: 'Jesuit universities',
      color: 'blue',
      items: [
        'GEORGETOWN',
        'FORDHAM',
        'GONZAGA',
        'XAVIER'
      ]
    },
{
  id: 'purple',
  label: 'Brands named with two first names',
  color: 'purple',
  items: [
    "BEN & JERRY'S",
    'HARRY & DAVID',
    'ALICE + OLIVIA',
    'CHARLES & KEITH'
  ]
}
  ]
},
  '2026-10-28': {
  number: 37,
  groups: [
    {
      id: 'green',
      label: 'Camera terms',
      color: 'green',
      items: [
        'FLASH',
        'ZOOM',
        'SHUTTER',
        'APERTURE'
      ]
    },
{
  id: 'yellow',
  label: 'DC comedy clubs',
  color: 'yellow',
  items: [
    'DC IMPROV',
    'ROOM 808',
    'HOTBED',
    'CAPITAL LAUGH'
  ]
},
    {
      id: 'blue',
      label: 'Electronic music venues in Northeast DC',
      color: 'blue',
      items: [
        'ECHOSTAGE',
        'CULTURE',
        'BERHTA',
        'A.I.'
      ]
    },
    {
      id: 'purple',
      label: 'London districts',
      color: 'purple',
      items: [
        'WESTMINSTER',
        'CHELSEA',
        'SOHO',
        'CAMDEN'
      ]
    }
  ]
},
'2026-10-29': {
  number: 38,
  groups: [
    {
      id: 'green',
      label: 'Brands with numbers in their names',
      color: 'green',
      items: [
        'FIVE GUYS',
        '7-ELEVEN',
        'FOREVER 21',
        'SIX FLAGS'
      ]
    },
    {
      id: 'yellow',
      label: 'Burger brands that started in DC',
      color: 'yellow',
      items: [
        'LUCKY BUNS',
        'SWIZZLER',
        'GOOD STUFF EATERY',
        'Z-BURGER'
      ]
    },
    {
      id: 'blue',
      label: 'Summer Olympics host cities',
      color: 'blue',
      items: [
        'BARCELONA',
        'SEOUL',
        'SYDNEY',
        'LONDON'
      ]
    },
    {
      id: 'purple',
      label: 'Wine bars that began in DC',
      color: 'purple',
      items: [
        'CORK',
        'MAXWELL PARK',
        'PRIMROSE',
        "LULU'S"
      ]
    }
  ]
},

'2026-10-30': {
  number: 39,
  groups: [
    {
      id: 'green',
      label: 'Arctic animals',
      color: 'green',
      items: [
        'POLAR BEAR',
        'NARWHAL',
        'WALRUS',
        'ARCTIC FOX'
      ]
    },
    {
      id: 'yellow',
      label: 'Animals currently at the National Zoo',
      color: 'yellow',
      items: [
        'GIANT PANDA',
        'ASIAN ELEPHANT',
        'KOMODO DRAGON',
        'NAKED MOLE-RAT'
      ]
    },
    {
      id: 'blue',
      label: 'Brands founded in California',
      color: 'blue',
      items: [
        'TACO BELL',
        'APPLE',
        'DISNEY',
        "LEVI'S"
      ]
    },
    {
      id: 'purple',
      label: 'DC taco spots that aren’t chains',
      color: 'purple',
      items: [
        'TAQUERIA XOCHI',
        'MEZCALERO',
        'CHICATANA',
        'TAQUERIA AL LADO'
      ]
    }
  ]
},

'2026-11-02': {
  number: 40,
  groups: [
    {
      id: 'green',
      label: 'Companies acquired by Amazon',
      color: 'green',
      items: [
        'WHOLE FOODS',
        'TWITCH',
        'AUDIBLE',
        'RING'
      ]
    },
    {
      id: 'yellow',
      label: 'Local DC plant shops',
      color: 'yellow',
      items: [
        'REWILD',
        'GINKGO GARDENS',
        'PLNTR',
        'JUNGLE & LOOM'
      ]
    },
    {
      id: 'blue',
      label: 'Brands born in metro Atlanta',
      color: 'blue',
      items: [
        'HOME DEPOT',
        'COCA-COLA',
        'CNN',
        'WAFFLE HOUSE'
      ]
    },
    {
      id: 'purple',
      label: 'Locally owned DC grocery markets',
      color: 'purple',
      items: [
        'STREETS MARKET',
        'EACH PEACH',
        'ODD PROVISIONS',
        'YES! ORGANIC'
      ]
    }
  ]
},

'2026-11-03': {
  number: 41,
  groups: [
    {
      id: 'green',
      label: 'Astronomical terms',
      color: 'green',
      items: [
        'EQUINOX',
        'SOLSTICE',
        'ECLIPSE',
        'AURORA'
      ]
    },
    {
      id: 'yellow',
      label: 'Independent DC bookstores',
      color: 'yellow',
      items: [
        'EAST CITY',
        'CAPITOL HILL BOOKS',
        'SANKOFA',
        'LITTLE DISTRICT'
      ]
    },
    {
      id: 'blue',
      label: 'Brands with an ampersand',
      color: 'blue',
      items: [
        'BARNES & NOBLE',
        'PROCTER & GAMBLE',
        'DOLCE & GABBANA',
        'JOHNSON & JOHNSON'
      ]
    },
    {
      id: 'purple',
      label: 'Locally founded DC fitness businesses',
      color: 'purple',
      items: [
        'VIDA',
        'BALANCE GYM',
        'FUSE PILATES',
        'JADE FITNESS'
      ]
    }
  ]
},
  '2026-11-03': {
  number: 41,
  groups: [
    {
      id: 'green',
      label: 'Kinds of trees',
      color: 'green',
      items: [
        'PINE',
        'BIRCH',
        'WILLOW',
        'ASPEN'
      ]
    },
    {
      id: 'yellow',
      label: 'DC hospitals',
      color: 'yellow',
      items: [
        'SIBLEY',
        'CEDAR HILL',
        "CHILDREN'S NATIONAL",
        'WASHINGTON HOSPITAL CENTER'
      ]
    },
    {
      id: 'blue',
      label: 'Dog vocalizations',
      color: 'blue',
      items: [
        'BARK',
        'GROWL',
        'WHINE',
        'YIP'
      ]
    },
    {
      id: 'purple',
      label: 'Things you can crack',
      color: 'purple',
      items: [
        'EGG',
        'JOKE',
        'CODE',
        'SAFE'
      ]
    }
  ]
},
  '2026-11-04': {
  number: 42,
  groups: [
    {
      id: 'green',
      label: 'DC doughnut shops',
      color: 'green',
      items: [
        'ASTRO',
        'DONUT RUN',
        'GOOD COMPANY',
        'THE SALTY'
      ]
    },
    {
      id: 'yellow',
      label: 'New emotions introduced in Inside Out 2',
      color: 'yellow',
      items: [
        'ANXIETY',
        'ENVY',
        'ENNUI',
        'EMBARRASSMENT'
      ]
    },
    {
      id: 'blue',
      label: '___stick',
      color: 'blue',
      items: [
        'JOY',
        'DRUM',
        'YARD',
        'LIP'
      ]
    },
    {
      id: 'purple',
      label: 'Things you can pop',
      color: 'purple',
      items: [
        'BALLOON',
        'QUESTION',
        'COLLAR',
        'WHEELIE'
      ]
    }
  ]
},
'2026-11-05': {
  number: 43,
  groups: [
    {
      id: 'green',
      label: 'DC secondhand and vintage shops',
      color: 'green',
      items: [
        'GARLIC GIRL',
        'VINTAGE VINTAGE VINTAGE',
        'GOLDEN HOUR COLLECTIVE',
        'SECONDI'
      ]
    },
    {
      id: 'yellow',
      label: 'Fictional rodents',
      color: 'yellow',
      items: [
        'SPLINTER',
        'REMY',
        'JERRY',
        'STUART LITTLE'
      ]
    },
    {
      id: 'blue',
      label: 'Things with shells',
      color: 'blue',
      items: [
        'EGG',
        'TACO',
        'SNAIL',
        'PISTACHIO'
      ]
    },
    {
      id: 'purple',
      label: 'Teenage Mutant Ninja Turtles',
      color: 'purple',
      items: [
        'LEONARDO',
        'DONATELLO',
        'RAPHAEL',
        'MICHELANGELO'
      ]
    }
  ]
},
  '2026-11-06': {
  number: 44,
  groups: [
    {
      id: 'green',
      label: 'Continents',
      color: 'green',
      items: [
        'AFRICA',
        'EUROPE',
        'AUSTRALIA',
        'ANTARCTICA'
      ]
    },
    {
      id: 'yellow',
      label: '___ Trail',
      color: 'yellow',
      items: [
        'PAPER',
        'CAMPAIGN',
        'VAPOR',
        'APPALACHIAN'
      ]
    },
    {
      id: 'blue',
      label: 'Amazon rainforest animals',
      color: 'blue',
      items: [
        'JAGUAR',
        'PIRANHA',
        'ANACONDA',
        'TOUCAN'
      ]
    },
    {
      id: 'purple',
      label: 'National Zoo exhibits',
      color: 'purple',
      items: [
        'AMAZONIA',
        'AMERICAN TRAIL',
        'ASIA TRAIL',
        'ELEPHANT TRAILS'
      ]
    }
  ]
},

'2026-11-09': {
  number: 45,
  groups: [
    {
      id: 'green',
      label: 'Transformers characters',
      color: 'green',
      items: [
        'OPTIMUS',
        'BUMBLEBEE',
        'MEGATRON',
        'STARSCREAM'
      ]
    },
    {
      id: 'yellow',
      label: 'Things commonly operated by touchscreen',
      color: 'yellow',
      items: [
        'PHONE',
        'TABLET',
        'ATM',
        'SELF-CHECKOUT'
      ]
    },
    {
      id: 'blue',
      label: 'Characters in Hamilton',
      color: 'blue',
      items: [
        'BURR',
        'ELIZA',
        'LAURENS',
        'MULLIGAN'
      ]
    },
    {
      id: 'purple',
      label: 'DC art spaces',
      color: 'purple',
      items: [
        'TRANSFORMER',
        'TOUCHSTONE',
        'ZENITH',
        'HAMILTONIAN'
      ]
    }
  ]
},

'2026-11-10': {
  number: 46,
  groups: [
    {
      id: 'green',
      label: 'Sesame Street characters',
      color: 'green',
      items: [
        'ELMO',
        'GROVER',
        'OSCAR',
        'BERT'
      ]
    },
    {
      id: 'yellow',
      label: 'White ___',
      color: 'yellow',
      items: [
        'NOISE',
        'FLAG',
        'LIE',
        'WHALE'
      ]
    },
    {
      id: 'blue',
      label: 'US presidents',
      color: 'blue',
      items: [
        'POLK',
        'TYLER',
        'FILLMORE',
        'HARRISON'
      ]
    },
{
  id: 'purple',
  label: 'DC neighborhoods in Ward 3',
  color: 'purple',
  items: [
    'FOREST HILLS',
    'WESLEY HEIGHTS',
    'CATHEDRAL HEIGHTS',
    'MASSACHUSETTS AVENUE HEIGHTS'
  ]
}
  ]
},
'2026-11-11': {
  number: 47,
  groups: [
    {
      id: 'green',
      label: 'DC restaurants and bars with women’s names',
      color: 'green',
      items: [
        'ANNABELLE',
        'ELLĒ',
        'NINA MAY',
        'JANE JANE'
      ]
    },
    {
      id: 'yellow',
      label: 'Sex and the City main characters',
      color: 'yellow',
      items: [
        'CARRIE',
        'MIRANDA',
        'CHARLOTTE',
        'SAMANTHA'
      ]
    },
    {
      id: 'blue',
      label: 'Flightless birds',
      color: 'blue',
      items: [
        'OSTRICH',
        'EMU',
        'KIWI',
        'CASSOWARY'
      ]
    },
    {
      id: 'purple',
      label: 'Batman allies',
      color: 'purple',
      items: [
        'ROBIN',
        'BATGIRL',
        'NIGHTWING',
        'ALFRED'
      ]
    }
  ]
},
'2026-11-12': {
  number: 48,
  groups: [
    {
      id: 'green',
      label: 'Original Nationals Racing Presidents',
      color: 'green',
      items: [
        'GEORGE',
        'TOM',
        'ABE',
        'TEDDY'
      ]
    },
    {
      id: 'yellow',
      label: 'Things you might pay',
      color: 'yellow',
      items: [
        'BILL',
        'TAB',
        'TOLL',
        'RENT'
      ]
    },
    {
      id: 'blue',
      label: 'Homophones of letters',
      color: 'blue',
      items: [
        'SEA',
        'WHY',
        'YOU',
        'ARE'
      ]
    },
    {
      id: 'purple',
      label: 'Things with teeth',
      color: 'purple',
      items: [
        'COMB',
        'SAW',
        'ZIPPER',
        'SHARK'
      ]
    }
  ]
},
'2026-11-13': {
  number: 49,
  groups: [
    {
      id: 'green',
      label: 'DC coffee shops',
      color: 'green',
      items: [
        'DOUBLES',
        'SLIPSTREAM',
        'SIDAMO',
        'CAMEO'
      ]
    },
    {
      id: 'yellow',
      label: 'Tennis scoring terms',
      color: 'yellow',
      items: [
        'LOVE',
        'DEUCE',
        'ADVANTAGE',
        'GAME'
      ]
    },
    {
      id: 'blue',
      label: '___case',
      color: 'blue',
      items: [
        'BRIEF',
        'SUIT',
        'BOOK',
        'STAIR'
      ]
    },
    {
      id: 'purple',
      label: 'Words with a silent B',
      color: 'purple',
      items: [
        'LAMB',
        'THUMB',
        'DEBT',
        'SUBTLE'
      ]
    }
  ]
},
  '2026-11-16': {
  number: 50,
  groups: [
    {
      id: 'green',
      label: 'DC Italian restaurants',
      color: 'green',
      items: [
        'CENTROLINA',
        "L'ARDENTE",
        "CARUSO'S GROCERY",
        'OSTERIA MORINI'
      ]
    },
    {
      id: 'yellow',
      label: 'Batman villains',
      color: 'yellow',
      items: [
        'JOKER',
        'PENGUIN',
        'RIDDLER',
        'BANE'
      ]
    },
    {
      id: 'blue',
      label: 'Birds that can fly',
      color: 'blue',
      items: [
        'ROBIN',
        'RAVEN',
        'FALCON',
        'HERON'
      ]
    },
    {
      id: 'purple',
      label: 'Words that can precede “man”',
      color: 'purple',
      items: [
        'SUPER',
        'SPIDER',
        'IRON',
        'SAND'
      ]
    }
  ]
},
  '2026-11-17': {
  number: 51,
  groups: [
    {
      id: 'green',
      label: 'DC memorials honoring U.S. presidents',
      color: 'green',
      items: [
        'LINCOLN',
        'JEFFERSON',
        'FDR',
        'EISENHOWER'
      ]
    },
    {
      id: 'yellow',
      label: 'Playing card ranks',
      color: 'yellow',
      items: [
        'KING',
        'QUEEN',
        'JACK',
        'ACE'
      ]
    },
    {
      id: 'blue',
      label: '___berry',
      color: 'blue',
      items: [
        'BLUE',
        'BLACK',
        'STRAW',
        'RASP'
      ]
    },
    {
      id: 'purple',
      label: 'Fruits with pits',
      color: 'purple',
      items: [
        'PEACH',
        'CHERRY',
        'PLUM',
        'APRICOT'
      ]
    }
  ]
},
  '2026-11-18': {
  number: 52,
  groups: [
    {
      id: 'green',
      label: 'DC government agencies by abbreviation',
      color: 'green',
      items: [
        'DOC',
        'DMV',
        'DPR',
        'DOES'
      ]
    },
    {
      id: 'yellow',
      label: '___ Hour',
      color: 'yellow',
      items: [
        'HAPPY',
        'RUSH',
        'GOLDEN',
        'WITCHING'
      ]
    },
    {
      id: 'blue',
      label: '___ Cat',
      color: 'blue',
      items: [
        'GRUMPY',
        'CHESHIRE',
        'COOL',
        'SCAREDY'
      ]
    },
    {
      id: 'purple',
      label: 'Shy',
      color: 'purple',
      items: [
        'BASHFUL',
        'TIMID',
        'COY',
        'RETICENT'
      ]
    }
  ]
},

'2026-11-19': {
  number: 53,
  groups: [
    {
      id: 'green',
      label: 'DC quadrants',
      color: 'green',
      items: [
        'NW',
        'NE',
        'SW',
        'SE'
      ]
    },
    {
      id: 'yellow',
      label: 'Types of knots',
      color: 'yellow',
      items: [
        'BOWLINE',
        'CLOVE',
        'SHEET BEND',
        'FIGURE EIGHT'
      ]
    },
    {
      id: 'blue',
      label: 'A small amount',
      color: 'blue',
      items: [
        'BIT',
        'DAB',
        'TAD',
        'TRACE'
      ]
    },
    {
      id: 'purple',
      label: '___board',
      color: 'purple',
      items: [
        'DASH',
        'SCORE',
        'SURF',
        'STORY'
      ]
    }
  ]
},

'2026-11-20': {
  number: 54,
  groups: [
    {
      id: 'green',
      label: 'DCPS elementary schools',
      color: 'green',
      items: [
        'ROSS',
        'JANNEY',
        'MURCH',
        'MAURY'
      ]
    },
    {
      id: 'yellow',
      label: 'Young animals',
      color: 'yellow',
      items: [
        'JOEY',
        'CALF',
        'FOAL',
        'KIT'
      ]
    },
    {
      id: 'blue',
      label: 'Moons of Saturn',
      color: 'blue',
      items: [
        'PHOEBE',
        'TITAN',
        'MIMAS',
        'IAPETUS'
      ]
    },
    {
      id: 'purple',
      label: 'Arizona cities',
      color: 'purple',
      items: [
        'CHANDLER',
        'TEMPE',
        'TUCSON',
        'FLAGSTAFF'
      ]
    }
  ]
},
'2026-11-23': {
  number: 55,
  groups: [
    {
      id: 'green',
      label: 'DC music venues',
      color: 'green',
      items: [
        'SONGBYRD',
        'PIE SHOP',
        "MADAM'S ORGAN",
        'THE POCKET'
      ]
    },
    {
      id: 'yellow',
      label: 'Types of clouds',
      color: 'yellow',
      items: [
        'CIRRUS',
        'CUMULUS',
        'STRATUS',
        'NIMBUS'
      ]
    },
    {
      id: 'blue',
      label: 'Criticize',
      color: 'blue',
      items: [
        'KNOCK',
        'PAN',
        'SLAM',
        'ROAST'
      ]
    },
    {
      id: 'purple',
      label: '___ Horse',
      color: 'purple',
      items: [
        'CHARLEY',
        'TROJAN',
        'ROCKING',
        'DARK'
      ]
    }
  ]
},

'2026-11-24': {
  number: 56,
  groups: [
    {
      id: 'green',
      label: 'DC restaurants',
      color: 'green',
      items: [
        'DARU',
        'MITA',
        'PASCUAL',
        'MARCUS'
      ]
    },
    {
      id: 'yellow',
      label: 'Spices',
      color: 'yellow',
      items: [
        'CUMIN',
        'PAPRIKA',
        'TURMERIC',
        'FENNEL'
      ]
    },
    {
      id: 'blue',
      label: '___fish',
      color: 'blue',
      items: [
        'STAR',
        'JELLY',
        'SWORD',
        'CAT'
      ]
    },
    {
      id: 'purple',
      label: '___storm',
      color: 'purple',
      items: [
        'BRAIN',
        'FIRE',
        'THUNDER',
        'HAIL'
      ]
    }
  ]
},
  '2026-11-25': {
  number: 57,
  groups: [
    {
      id: 'green',
      label: 'DC neighborhoods',
      color: 'green',
      items: [
        'KENT',
        'CHINATOWN',
        'TRINIDAD',
        'EDGEWOOD'
      ]
    },
    {
      id: 'yellow',
      label: 'Slang for a home run',
      color: 'yellow',
      items: [
        'HOMER',
        'DINGER',
        'TATER',
        'BLAST'
      ]
    },
    {
      id: 'blue',
      label: 'US public transit systems by abbreviation',
      color: 'blue',
      items: [
        'BART',
        'MARTA',
        'SEPTA',
        'MBTA'
      ]
    },
    {
      id: 'purple',
      label: 'Members of the Three Stooges',
      color: 'purple',
      items: [
        'MOE',
        'LARRY',
        'CURLY',
        'SHEMP'
      ]
    }
  ]
},

'2026-11-26': {
  number: 58,
  groups: [
    {
      id: 'green',
      label: 'Supermarket chains in DC',
      color: 'green',
      items: [
        'GIANT',
        'SAFEWAY',
        'WEGMANS',
        'HARRIS TEETER'
      ]
    },
    {
      id: 'yellow',
      label: 'Thanksgiving sides',
      color: 'yellow',
      items: [
        'STUFFING',
        'YAMS',
        'GREEN BEANS',
        'MASHED POTATOES'
      ]
    },
    {
      id: 'blue',
      label: '___ Roll',
      color: 'blue',
      items: [
        'DINNER',
        'HONOR',
        'SUSHI',
        'PAY'
      ]
    },
    {
      id: 'purple',
      label: 'Football penalties',
      color: 'purple',
      items: [
        'HOLDING',
        'OFFSIDE',
        'TRIPPING',
        'FACEMASK'
      ]
    }
  ]
},

'2026-11-27': {
  number: 59,
  groups: [
    {
      id: 'green',
      label: 'First names of Washington pro sports MVPs',
      color: 'green',
      items: [
        'ALEX',
        'BRYCE',
        'ELENA',
        'WES'
      ]
    },
    {
      id: 'yellow',
      label: 'Things you can clip',
      color: 'yellow',
      items: [
        'COUPON',
        'NAILS',
        'WINGS',
        'HEDGE'
      ]
    },
    {
      id: 'blue',
      label: 'Types of haircuts',
      color: 'blue',
      items: [
        'BUZZ',
        'CREW',
        'PIXIE',
        'BOWL'
      ]
    },
    {
      id: 'purple',
      label: 'Price ___',
      color: 'purple',
      items: [
        'TAG',
        'POINT',
        'CHECK',
        'DROP'
      ]
    }
  ]
},

'2026-11-30': {
  number: 60,
  groups: [
    {
      id: 'green',
      label: 'Major companies headquartered in the DC area',
      color: 'green',
      items: [
        'MARS',
        'MARRIOTT',
        'HILTON',
        'CAPITAL ONE'
      ]
    },
    {
      id: 'yellow',
      label: 'Choir voice parts',
      color: 'yellow',
      items: [
        'SOPRANO',
        'ALTO',
        'TENOR',
        'BASS'
      ]
    },
    {
      id: 'blue',
      label: 'Types of hats',
      color: 'blue',
      items: [
        'FEDORA',
        'BERET',
        'BEANIE',
        'SOMBRERO'
      ]
    },
    {
      id: 'purple',
      label: '___cap',
      color: 'purple',
      items: [
        'NIGHT',
        'BOTTLE',
        'SALARY',
        'THINKING'
      ]
    }
  ]
},

'2026-12-01': {
  number: 61,
  groups: [
    {
      id: 'green',
      label: 'DC pizzerias',
      color: 'green',
      items: [
        'COMET',
        'MARTHA DEAR',
        'STELLINA',
        'PUPATELLA'
      ]
    },
    {
      id: 'yellow',
      label: 'Female animals',
      color: 'yellow',
      items: [
        'VIXEN',
        'DOE',
        'EWE',
        'MARE'
      ]
    },
    {
      id: 'blue',
      label: 'Things associated with a bow',
      color: 'blue',
      items: [
        'CUPID',
        'VIOLIN',
        'SHIP',
        'GIFT'
      ]
    },
    {
      id: 'purple',
      label: 'Olympic track and field gold medalists by surname',
      color: 'purple',
      items: [
        'RUDOLPH',
        'OWENS',
        'FELIX',
        'LEWIS'
      ]
    }
  ]
},
  '2026-12-02': {
  number: 62,
  groups: [
    {
      id: 'green',
      label: 'Parks in Northwest DC',
      color: 'green',
      items: [
        'FRANKLIN',
        'MONTROSE',
        'MERIDIAN HILL',
        'STEAD'
      ]
    },
    {
      id: 'yellow',
      label: 'Animal enclosures',
      color: 'yellow',
      items: [
        'PIGPEN',
        'COOP',
        'HUTCH',
        'AVIARY'
      ]
    },
    {
      id: 'blue',
      label: 'Music festivals',
      color: 'blue',
      items: [
        'WOODSTOCK',
        'COACHELLA',
        'BONNAROO',
        'LOLLAPALOOZA'
      ]
    },
    {
      id: 'purple',
      label: 'Chocolate-covered candies',
      color: 'purple',
      items: [
        'PEPPERMINT PATTY',
        'RAISINETS',
        'MILK DUDS',
        'JUNIOR MINTS'
      ]
    }
  ]
},

'2026-12-03': {
  number: 63,
  groups: [
    {
      id: 'green',
      label: 'DC restaurants by José Andrés',
      color: 'green',
      items: [
        'JALEO',
        'ZAYTINYA',
        'CHINA CHILCANO',
        'MINIBAR'
      ]
    },
    {
      id: 'yellow',
      label: 'Ballroom dances',
      color: 'yellow',
      items: [
        'TANGO',
        'WALTZ',
        'FOXTROT',
        'RUMBA'
      ]
    },
    {
      id: 'blue',
      label: '___ Bar',
      color: 'blue',
      items: [
        'SALAD',
        'DIVE',
        'CANDY',
        'TIKI'
      ]
    },
    {
      id: 'purple',
      label: 'A small piece of something',
      color: 'purple',
      items: [
        'MORSEL',
        'CRUMB',
        'SHRED',
        'SLIVER'
      ]
    }
  ]
},

'2026-12-04': {
  number: 64,
  groups: [
    {
      id: 'green',
      label: 'Former Washington pro sports team names',
      color: 'green',
      items: [
        'BULLETS',
        'SENATORS',
        'DIPLOMATS',
        'FREEDOM'
      ]
    },
    {
      id: 'yellow',
      label: '___light',
      color: 'yellow',
      items: [
        'GAS',
        'CANDLE',
        'DAY',
        'LIME'
      ]
    },
    {
      id: 'blue',
      label: 'Things you can cast',
      color: 'blue',
      items: [
        'SPELL',
        'VOTE',
        'SHADOW',
        'NET'
      ]
    },
    {
      id: 'purple',
      label: '___ Speech',
      color: 'purple',
      items: [
        'MAIDEN',
        'KEYNOTE',
        'STUMP',
        'ACCEPTANCE'
      ]
    }
  ]
},

'2026-12-07': {
  number: 65,
  groups: [
    {
      id: 'green',
      label: 'DC performing arts venues',
      color: 'green',
      items: [
        'GALA',
        'WARNER',
        'NATIONAL',
        'LISNER'
      ]
    },
    {
      id: 'yellow',
      label: 'Volcanoes',
      color: 'yellow',
      items: [
        'FUJI',
        'VESUVIUS',
        'KILIMANJARO',
        'KRAKATOA'
      ]
    },
    {
      id: 'blue',
      label: 'Classic cocktails',
      color: 'blue',
      items: [
        'PINK LADY',
        'GIMLET',
        'SIDECAR',
        'MANHATTAN'
      ]
    },
    {
      id: 'purple',
      label: 'US state nicknames before “State”',
      color: 'purple',
      items: [
        'EMPIRE',
        'GARDEN',
        'SUNSHINE',
        'LONE STAR'
      ]
    }
  ]
},

'2026-12-08': {
  number: 66,
  groups: [
    {
      id: 'green',
      label: 'DC-area shopping malls',
      color: 'green',
      items: [
        'MONTGOMERY',
        'SPRINGFIELD',
        'TYSONS CORNER',
        'FAIR OAKS'
      ]
    },
    {
      id: 'yellow',
      label: 'Parts of a car',
      color: 'yellow',
      items: [
        'BUMPER',
        'FENDER',
        'HOOD',
        'TRUNK'
      ]
    },
    {
      id: 'blue',
      label: '___ Sale',
      color: 'blue',
      items: [
        'GARAGE',
        'CLEARANCE',
        'ESTATE',
        'BAKE'
      ]
    },
    {
      id: 'purple',
      label: 'Window ___',
      color: 'purple',
      items: [
        'SHOPPING',
        'DRESSING',
        'SILL',
        'PANE'
      ]
    }
  ]
},
  '2026-12-09': {
  number: 67,
  groups: [
    {
      id: 'green',
      label: 'DC restaurants',
      color: 'green',
      items: [
        'OPAL',
        'MAKETTO',
        'RANIA',
        'CHIKO'
      ]
    },
    {
      id: 'yellow',
      label: 'Shades of green',
      color: 'yellow',
      items: [
        'JADE',
        'MINT',
        'OLIVE',
        'SAGE'
      ]
    },
    {
      id: 'blue',
      label: 'Programming languages',
      color: 'blue',
      items: [
        'RUBY',
        'PYTHON',
        'SWIFT',
        'RUST'
      ]
    },
    {
      id: 'purple',
      label: '___ Jam',
      color: 'purple',
      items: [
        'PEARL',
        'TRAFFIC',
        'SPACE',
        'NBA'
      ]
    }
  ]
},

'2026-12-10': {
  number: 68,
  groups: [
    {
      id: 'green',
      label: 'DC-area ice skating destinations',
      color: 'green',
      items: [
        'CABIN JOHN',
        'WHEATON',
        'CANAL PARK',
        'SCULPTURE GARDEN'
      ]
    },
    {
      id: 'yellow',
      label: 'Complain',
      color: 'yellow',
      items: [
        'GRUMBLE',
        'GRIPE',
        'MOAN',
        'KVETCH'
      ]
    },
    {
      id: 'blue',
      label: '___ Blade',
      color: 'blue',
      items: [
        'RAZOR',
        'ROTOR',
        'SHOULDER',
        'FAN'
      ]
    },
    {
      id: 'purple',
      label: 'Things with lids',
      color: 'purple',
      items: [
        'JAR',
        'CASKET',
        'COOLER',
        'LAPTOP'
      ]
    }
  ]
},

'2026-12-11': {
  number: 69,
  groups: [
    {
      id: 'green',
      label: 'DC-area theater companies',
      color: 'green',
      items: [
        'SIGNATURE',
        'ROUND HOUSE',
        'OLNEY',
        'WOOLY MAMMOTH'
      ]
    },
    {
      id: 'yellow',
      label: 'Move stealthily',
      color: 'yellow',
      items: [
        'SNEAK',
        'CREEP',
        'SLINK',
        'TIPTOE'
      ]
    },
    {
      id: 'blue',
      label: '___print',
      color: 'blue',
      items: [
        'FINGER',
        'FOOT',
        'PAW',
        'SCREEN'
      ]
    },
    {
      id: 'purple',
      label: '___ Act',
      color: 'purple',
      items: [
        'CLASS',
        'BALANCING',
        'VANISHING',
        'OPENING'
      ]
    }
  ]
},

'2026-12-14': {
  number: 70,
  groups: [
    {
      id: 'green',
      label: 'DC public high schools',
      color: 'green',
      items: [
        'ROOSEVELT',
        'WOODSON',
        'PHELPS',
        'BARD'
      ]
    },
    {
      id: 'yellow',
      label: 'Make a hole in',
      color: 'yellow',
      items: [
        'PIERCE',
        'PUNCTURE',
        'PERFORATE',
        'BORE'
      ]
    },
    {
      id: 'blue',
      label: 'Wisconsin cities',
      color: 'blue',
      items: [
        'MADISON',
        'MILWAUKEE',
        'GREEN BAY',
        'OSHKOSH'
      ]
    },
    {
      id: 'purple',
      label: '___ League',
      color: 'purple',
      items: [
        'BUSH',
        'LITTLE',
        'PREMIER',
        'FANTASY'
      ]
    }
  ]
},

'2026-12-15': {
  number: 71,
  groups: [
    {
      id: 'green',
      label: 'DC landmarks pictured on the backs of US bills',
      color: 'green',
      items: [
        'LINCOLN MEMORIAL',
        'TREASURY BUILDING',
        'WHITE HOUSE',
        'US CAPITOL'
      ]
    },
    {
      id: 'yellow',
      label: 'Terms of endearment',
      color: 'yellow',
      items: [
        'HONEY',
        'SWEETHEART',
        'DARLING',
        'BABE'
      ]
    },
    {
      id: 'blue',
      label: 'Things you can draw',
      color: 'blue',
      items: [
        'BATH',
        'CURTAINS',
        'LOTS',
        'BREATH'
      ]
    },
    {
      id: 'purple',
      label: '___ Money',
      color: 'purple',
      items: [
        'POCKET',
        'HUSH',
        'FUNNY',
        'MAD'
      ]
    }
  ]
},
  '2026-12-16': {
  number: 72,
  groups: [
    {
      id: 'green',
      label: 'DC cocktail bars',
      color: 'green',
      items: [
        'JACK ROSE',
        'QUILL',
        'SILVER LYAN',
        'DEATH & CO'
      ]
    },
    {
      id: 'yellow',
      label: 'Magazines',
      color: 'yellow',
      items: [
        'COSMOPOLITAN',
        'VOGUE',
        'TIME',
        'GLAMOUR'
      ]
    },
    {
      id: 'blue',
      label: 'Hand tools',
      color: 'blue',
      items: [
        'SCREWDRIVER',
        'WRENCH',
        'PLIERS',
        'MALLET'
      ]
    },
    {
      id: 'purple',
      label: 'Types of storms',
      color: 'purple',
      items: [
        'HURRICANE',
        'BLIZZARD',
        'TORNADO',
        'DUST STORM'
      ]
    }
  ]
},

'2026-12-17': {
  number: 73,
  groups: [
    {
      id: 'green',
      label: 'DC hotels',
      color: 'green',
      items: [
        'HIVE',
        'MOXY',
        'EATON',
        'VICEROY'
      ]
    },
    {
      id: 'yellow',
      label: 'Things you can check',
      color: 'yellow',
      items: [
        'LUGGAGE',
        'PULSE',
        'BOX',
        'BALANCE'
      ]
    },
    {
      id: 'blue',
      label: '___ Room',
      color: 'blue',
      items: [
        'ELBOW',
        'WIGGLE',
        'CHAT',
        'SHOW'
      ]
    },
    {
      id: 'purple',
      label: '___ Queen',
      color: 'purple',
      items: [
        'DRAG',
        'PROM',
        'DRAMA',
        'DAIRY'
      ]
    }
  ]
},

'2026-12-18': {
  number: 74,
  groups: [
    {
      id: 'green',
      label: '2019 Nationals World Series champions',
      color: 'green',
      items: [
        'SOTO',
        'SCHERZER',
        'STRASBURG',
        'RENDON'
      ]
    },
    {
      id: 'yellow',
      label: 'Ways to prepare eggs',
      color: 'yellow',
      items: [
        'SCRAMBLED',
        'POACHED',
        'FRIED',
        'DEVILED'
      ]
    },
    {
      id: 'blue',
      label: 'Things you can steal',
      color: 'blue',
      items: [
        'BASE',
        'IDENTITY',
        'KISS',
        'GLANCE'
      ]
    },
    {
      id: 'purple',
      label: '___ball',
      color: 'purple',
      items: [
        'CURVE',
        'SNOW',
        'MEAT',
        'DISCO'
      ]
    }
  ]
},

'2026-12-21': {
  number: 75,
  groups: [
    {
      id: 'green',
      label: 'DC-area places named “___ Circle”',
      color: 'green',
      items: [
        'COLUMBUS',
        'WARD',
        'WESTMORELAND',
        'CHEVY CHASE'
      ]
    },
    {
      id: 'yellow',
      label: 'Agreement',
      color: 'yellow',
      items: [
        'ACCORD',
        'CONCORD',
        'CONSENSUS',
        'UNANIMITY'
      ]
    },
    {
      id: 'blue',
      label: 'Famous paintings',
      color: 'blue',
      items: [
        'OLYMPIA',
        'GUERNICA',
        'NIGHTHAWKS',
        'AMERICAN GOTHIC'
      ]
    },
    {
      id: 'purple',
      label: 'Women in Shakespeare plays',
      color: 'purple',
      items: [
        'HELENA',
        'OPHELIA',
        'PORTIA',
        'VIOLA'
      ]
    }
  ]
},

'2026-12-22': {
  number: 76,
  groups: [
    {
      id: 'green',
      label: 'DC holiday attractions',
      color: 'green',
      items: [
        'ZOOLIGHTS',
        'NATIONAL CHRISTMAS TREE',
        'DOWNTOWN HOLIDAY MARKET',
        "SEASON'S GREENINGS"
      ]
    },
    {
      id: 'yellow',
      label: 'Clothing items that are also verbs',
      color: 'yellow',
      items: [
        'DRESS',
        'TIE',
        'COAT',
        'VEST'
      ]
    },
    {
      id: 'blue',
      label: 'Things you can wrap',
      color: 'blue',
      items: [
        'PRESENT',
        'BURRITO',
        'ANKLE',
        'FILM'
      ]
    },
    {
      id: 'purple',
      label: '___bell',
      color: 'purple',
      items: [
        'DOOR',
        'SLEIGH',
        'DUMB',
        'COW'
      ]
    }
  ]
},
  '2026-12-23': {
  number: 77,
  groups: [
    {
      id: 'green',
      label: 'Restaurants inside DC hotels',
      color: 'green',
      items: [
        'JUNIPER',
        'PEMBROKE',
        'BLUE DUCK TAVERN',
        'BOURBON STEAK'
      ]
    },
    {
      id: 'yellow',
      label: 'Remnants of a fire',
      color: 'yellow',
      items: [
        'ASH',
        'SOOT',
        'CINDER',
        'EMBER'
      ]
    },
    {
      id: 'blue',
      label: 'Parts of the hand',
      color: 'blue',
      items: [
        'PALM',
        'KNUCKLE',
        'PINKY',
        'CUTICLE'
      ]
    },
    {
      id: 'purple',
      label: '___ Up (improve appearance)',
      color: 'purple',
      items: [
        'SPRUCE',
        'FRESHEN',
        'SMARTEN',
        'GUSSY'
      ]
    }
  ]
},

'2026-12-24': {
  number: 78,
  groups: [
    {
      id: 'green',
      label: 'DC museums',
      color: 'green',
      items: [
        'PLANET WORD',
        'KREEGER',
        'BUILDING',
        'POSTAL'
      ]
    },
    {
      id: 'yellow',
      label: 'Things you can fold',
      color: 'yellow',
      items: [
        'CHAIR',
        'NAPKIN',
        'LAUNDRY',
        'POKER HAND'
      ]
    },
    {
      id: 'blue',
      label: '___proof',
      color: 'blue',
      items: [
        'WATER',
        'SOUND',
        'FOOL',
        'BULLET'
      ]
    },
    {
      id: 'purple',
      label: 'Ways to laugh',
      color: 'purple',
      items: [
        'CHUCKLE',
        'GIGGLE',
        'CACKLE',
        'SNICKER'
      ]
    }
  ]
},

'2026-12-25': {
  number: 79,
  groups: [
    {
      id: 'green',
      label: 'Christmas movies',
      color: 'green',
      items: [
        'ELF',
        'HOME ALONE',
        'THE HOLIDAY',
        'SCROOGED'
      ]
    },
    {
      id: 'yellow',
      label: 'Things you hang at Christmas',
      color: 'yellow',
      items: [
        'STOCKING',
        'WREATH',
        'ORNAMENT',
        'MISTLETOE'
      ]
    },
    {
      id: 'blue',
      label: 'DC bakeries',
      color: 'blue',
      items: [
        'PLUMA',
        "NINO'S",
        'UN JE NE SAIS QUOI',
        'FRESH BAGUETTE'
      ]
    },
    {
      id: 'purple',
      label: 'Parts of a fireplace',
      color: 'purple',
      items: [
        'HEARTH',
        'MANTEL',
        'FLUE',
        'GRATE'
      ]
    }
  ]
},

'2026-12-28': {
  number: 80,
  groups: [
    {
      id: 'green',
      label: 'Bars on H Street NE',
      color: 'green',
      items: [
        'PUG',
        'QUEEN VIC',
        "LITTLE MISS WHISKEY'S",
        'COPYCAT'
      ]
    },
    {
      id: 'yellow',
      label: 'A piece of advice',
      color: 'yellow',
      items: [
        'POINTER',
        'TIP',
        'HINT',
        'SUGGESTION'
      ]
    },
    {
      id: 'blue',
      label: 'Combat sport athletes',
      color: 'blue',
      items: [
        'BOXER',
        'WRESTLER',
        'FENCER',
        'JUDOKA'
      ]
    },
    {
      id: 'purple',
      label: 'Volleyball positions',
      color: 'purple',
      items: [
        'SETTER',
        'LIBERO',
        'OUTSIDE HITTER',
        'MIDDLE BLOCKER'
      ]
    }
  ]
},

'2026-12-29': {
  number: 81,
  groups: [
    {
      id: 'green',
      label: 'DC coffee shops',
      color: 'green',
      items: [
        'EMISSARY',
        'THE COUPE',
        'TATTE',
        'LOST SOCK'
      ]
    },
    {
      id: 'yellow',
      label: '___ Bean',
      color: 'yellow',
      items: [
        'VANILLA',
        'SOY',
        'MUNG',
        'KIDNEY'
      ]
    },
    {
      id: 'blue',
      label: '___ Press',
      color: 'blue',
      items: [
        'BENCH',
        'FRENCH',
        'PRINTING',
        'HYDRAULIC'
      ]
    },
    {
      id: 'purple',
      label: 'Give in',
      color: 'purple',
      items: [
        'YIELD',
        'SURRENDER',
        'CONCEDE',
        'CAPITULATE'
      ]
    }
  ]
},
  '2026-12-30': {
  number: 82,
  groups: [
    {
      id: 'green',
      label: 'Metro stations in Virginia',
      color: 'green',
      items: [
        'HUNTINGTON',
        'BALLSTON',
        'ROSSLYN',
        'DUNN LORING'
      ]
    },
    {
      id: 'yellow',
      label: 'Go after',
      color: 'yellow',
      items: [
        'CHASE',
        'PURSUE',
        'FOLLOW',
        'TRACK'
      ]
    },
    {
      id: 'blue',
      label: 'Geographical areas',
      color: 'blue',
      items: [
        'REGIONS',
        'DISTRICTS',
        'ZONES',
        'TERRITORIES'
      ]
    },
    {
      id: 'purple',
      label: 'A friend or supporter',
      color: 'purple',
      items: [
        'ALLY',
        'PARTNER',
        'CONFIDANT',
        'COMPANION'
      ]
    }
  ]
},

'2026-12-31': {
  number: 83,
  groups: [
    {
      id: 'green',
      label: 'Former Washington NFL quarterbacks',
      color: 'green',
      items: [
        'THEISMANN',
        'JURGENSEN',
        'RYPIEN',
        'KILMER'
      ]
    },
    {
      id: 'yellow',
      label: '___ Bowl',
      color: 'yellow',
      items: [
        'CEREAL',
        'DUST',
        'PUNCH',
        'MIXING'
      ]
    },
    {
      id: 'blue',
      label: 'Things you can inflate',
      color: 'blue',
      items: [
        'TIRE',
        'EGO',
        'PRICE',
        'AIR MATTRESS'
      ]
    },
    {
      id: 'purple',
      label: 'Things you can pitch',
      color: 'purple',
      items: [
        'TENT',
        'IDEA',
        'BASEBALL',
        'FIT'
      ]
    }
  ]
},

'2027-01-01': {
  number: 84,
  groups: [
    {
      id: 'green',
      label: "New Year's Eve staples",
      color: 'green',
      items: [
        'COUNTDOWN',
        'CONFETTI',
        'TOAST',
        'NOISEMAKER'
      ]
    },
    {
      id: 'yellow',
      label: 'DC brunch spots',
      color: 'yellow',
      items: [
        'FOUNDING FARMERS',
        "TED'S BULLETIN",
        'BUSBOYS AND POETS',
        'UNCONVENTIONAL DINER'
      ]
    },
    {
      id: 'blue',
      label: 'Periods of time longer than a year',
      color: 'blue',
      items: [
        'DECADE',
        'CENTURY',
        'MILLENNIUM',
        'EON'
      ]
    },
    {
      id: 'purple',
      label: '___ Year',
      color: 'purple',
      items: [
        'LEAP',
        'GAP',
        'FISCAL',
        'LIGHT'
      ]
    }
  ]
},

'2027-01-04': {
  number: 85,
  groups: [
    {
      id: 'green',
      label: 'Maryland counties',
      color: 'green',
      items: [
        'CHARLES',
        'CALVERT',
        'ANNE ARUNDEL',
        "PRINCE GEORGE'S"
      ]
    },
    {
      id: 'yellow',
      label: 'NBA MVPs by surname',
      color: 'yellow',
      items: [
        'JAMES',
        'DURANT',
        'CURRY',
        'HARDEN'
      ]
    },
    {
      id: 'blue',
      label: 'First names of actors who played the Hulk or Banner',
      color: 'blue',
      items: [
        'EDWARD',
        'ERIC',
        'MARK',
        'LOU'
      ]
    },
    {
      id: 'purple',
      label: 'Units used in electricity',
      color: 'purple',
      items: [
        'HENRY',
        'VOLT',
        'AMPERE',
        'OHM'
      ]
    }
  ]
},

'2027-01-05': {
  number: 86,
  groups: [
    {
      id: 'green',
      label: 'DC-area concert venues',
      color: 'green',
      items: [
        'STRATHMORE',
        "JAMMIN' JAVA",
        'WOLF TRAP',
        'BIRCHMERE'
      ]
    },
    {
      id: 'yellow',
      label: 'Woodwind instruments',
      color: 'yellow',
      items: [
        'OBOE',
        'BASSOON',
        'CLARINET',
        'FLUTE'
      ]
    },
    {
      id: 'blue',
      label: 'Things you can catch',
      color: 'blue',
      items: [
        'COLD',
        'BUS',
        'BALL',
        'THIEF'
      ]
    },
    {
      id: 'purple',
      label: '___ Trap',
      color: 'purple',
      items: [
        'BOOBY',
        'MOUSE',
        'TOURIST',
        'SPEED'
      ]
    }
  ]
},
};

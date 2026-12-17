/* PROJECT WORK
   To add a document:
   1. Put the PDF in /documents.
   2. Put one image per page in /pages (any name) and list them in "pages".
   3. Copy one block below, change its text and save. The site does the rest.

   group: "problem", "direction" or "business" (edit GROUPS to add another)
   cover: which page to show first, counting from 1                              */
window.GROUPS = {
  problem: 'The problem',
  direction: 'The direction',
  business: 'The business case'
};

window.WORK = [
  {
    id: 'problem-statement', group: 'problem', date: '2024-12-08',
    title: 'Problem statement', file: 'documents/1_Problem_Statement.pdf', size: '623 KB',
    pages: ['problem-statement-1', 'problem-statement-2', 'problem-statement-3', 'problem-statement-4'], cover: 4,
    line: 'Why neighbourhoods on the edge of the city need better connections.',
    points: [
      'Poor connections make it harder to reach work, education and healthcare, which widens inequality.',
      'Torre Baró grew in the 1950s and 60s on steep land with difficult access. That origin still explains its transport problem.',
      'On-demand services tend to share two limits: the bus comes rarely, and booking is rigid.'
    ],
    result: 'Three “How might we” questions. The third one set the product: how to update a route live, knowing that a change also affects the people already on board.'
  },
  {
    id: 'three-horizons', group: 'direction', date: '2024-12-08',
    title: 'Three horizons', file: 'documents/2_Three_Horizons.pdf', size: '493 KB',
    pages: ['three-horizons-1', 'three-horizons-2', 'three-horizons-3'], cover: 2,
    line: 'First dependable, then flexible, then wider.',
    points: [
      'First horizon: a simple, accessible app for the on-demand bus, so the basics are dependable.',
      'Second horizon: flexible routes, so nobody has to plan hours ahead.',
      'Third horizon: the same approach for night buses and rural areas with low demand.'
    ],
    result: 'An order of work. Reliability comes before flexibility, and flexibility comes before growth.'
  },
  {
    id: 'empathy-map', group: 'problem', date: '2024-12-09',
    title: 'Empathy map and interviews', file: 'documents/3_Empathy_Map.pdf', size: '724 KB',
    pages: ['empathy-map-1', 'empathy-map-2', 'empathy-map-3', 'empathy-map-4', 'empathy-map-5', 'empathy-map-6', 'empathy-map-7'], cover: 5,
    line: 'What I assumed about residents, and what they told me.',
    points: [
      'Waits feel too long, so people walk or drive, even when they know the service.',
      'Booking is neither intuitive nor convenient for older people.',
      'People like the idea of an on-demand bus. Their experience of it does not match.'
    ],
    result: 'A second empathy map based on interviews instead of assumptions, plus the nine-question interview guide.'
  },
  {
    id: 'mission-vision-values', group: 'direction', date: '2024-12-09',
    title: 'Mission, vision and values', file: 'documents/4_Mission_Vision_Values.pdf', size: '367 KB',
    pages: ['mission-vision-values-1', 'mission-vision-values-2', 'mission-vision-values-3', 'mission-vision-values-4', 'mission-vision-values-5'], cover: 2,
    line: 'What the project is for, and who it would work with.',
    points: [
      'The service should adapt to people, not the other way round.',
      'Ask4Bus would be a social enterprise that needs public institutions to reach the street.',
      'Success means time saved, satisfied riders and a growing number of people who trust the service.'
    ],
    result: 'Eight values, led by universal access: public transport as a right, not a privilege.'
  },
  {
    id: 'pestel', group: 'problem', date: '2024-12-09',
    title: 'PESTEL analysis', file: 'documents/5_PESTEL.pdf', size: '479 KB',
    pages: ['pestel-1', 'pestel-2', 'pestel-3'], cover: 2,
    line: 'The setting the idea would have to live in.',
    points: [
      'In favour: city mobility policy and metropolitan support for outlying neighbourhoods.',
      'Against: tight public budgets, uneven mobile coverage and incomes at 57% of the city average.',
      'Required: data protection law, Spain’s digital accessibility rules and public procurement.'
    ],
    result: 'A list of limits the design has to respect, including working with the existing TMB App.'
  },
  {
    id: 'brainstorming', group: 'direction', date: '2024-12-09',
    title: 'Brainstorming and 2×2 matrix', file: 'documents/6_Brainstorming_Matrix.pdf', size: '228 KB',
    pages: ['brainstorming-1', 'brainstorming-2', 'brainstorming-3', 'brainstorming-4', 'brainstorming-5'], cover: 4,
    line: 'Many ideas, cut down to the three that matter most.',
    points: [
      'Let people board without a booking.',
      'Make the service work for older people and people with specific needs.',
      'Adapt routes with AI, based on the requests that come in.'
    ],
    result: 'The three priorities with the best mix of benefit and novelty. More stops and more signs ranked lower.'
  },
  {
    id: 'business-model', group: 'business', date: '2024-12-10',
    title: 'Business model canvas', file: 'documents/7_Business_Model_Canvas.pdf', size: '466 KB',
    pages: ['business-model-1', 'business-model-2', 'business-model-3', 'business-model-4', 'business-model-5'], cover: 2,
    line: 'Who would pay, and which assumptions hold the model up.',
    points: [
      'Three customer groups: riders, transport operators and local governments.',
      'Income comes from software licences, technical maintenance, sponsorship and sustainability grants.',
      'Each block of the canvas rests on a hypothesis, sorted by importance and by the evidence behind it.'
    ],
    result: 'A map of the important assumptions that still have no evidence. Those went on to the test cards.'
  },
  {
    id: 'test-cards', group: 'business', date: '2024-12-10',
    title: 'Test cards', file: 'documents/8_Test_Cards.pdf', size: '217 KB',
    pages: ['test-cards-1', 'test-cards-2', 'test-cards-3', 'test-cards-4'], cover: 3,
    line: 'Three experiments, designed but not yet run.',
    points: [
      'Desirability: interview 15 to 20 residents about the new service.',
      'Feasibility: time the waits at every stop, at different times of day.',
      'Viability: track profit and loss through the first years.'
    ],
    result: 'Success criteria set before anyone knows the answer.'
  }
];

// site.config.mjs: THE ONLY FILE YOU CUSTOMIZE.
// Francis Family Homes. Every fact, quote and review below is sourced from francisfamilyhomes.com,
// their Google Business Profile or their Instagram (@francisfamilyhomes). Nothing is invented.

export default {
  slug: 'ffh',
  template: 'ffh',                // custom long-form sales template (templates/ffh.mjs) on the shared engine
  style: 'F',                     // F push-through: the hero walks you into a real FFH home
  wm: 'Francis Family Homes',
  concept: 'Custom Home Builder in Morden & the Pembina Valley, Manitoba',
  url: 'https://www.francisfamilyhomes.com/',

  // ---- design (OKLCH; never #000/#fff; one committed accent = the FFH logo red, #EC1B23) ----
  // Scene: a prairie winter evening, cedar and black steel, the kitchen glowing through big windows.
  font: 'Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..700&family=Jost:wght@300;400;500;600',
  disp: "'Bodoni Moda',serif", sans: "'Jost',sans-serif",
  bg: 'oklch(0.165 0.007 45)', bg2: 'oklch(0.205 0.009 45)',
  ink: 'oklch(0.955 0.012 80)', muted: 'oklch(0.74 0.014 70)',
  paper: 'oklch(0.955 0.013 82)', paperInk: 'oklch(0.23 0.012 45)', paperMuted: 'oklch(0.46 0.014 50)',
  accent: 'oklch(0.601 0.234 27)', accentHi: 'oklch(0.69 0.19 27)',

  contact: {
    address: '126 Maple St., Morden, MB R6M 1H4',
    james: { phone: '204-823-0929', tel: '+12048230929', email: 'james.ffh@gmail.com' },
    heather: { phone: '204-823-0725', tel: '+12048230725', email: 'heather.ffh@gmail.com' },
    questionnaire: 'https://form.jotform.com/202657487539267',
    ebook: 'https://www.francisfamilyhomes.com/_files/ugd/2b9a7a_8c416bb9679e4eb7b4e944b376402933.pdf',
    instagram: 'https://www.instagram.com/francisfamilyhomes/',
    facebook: 'https://www.facebook.com/francisfamilyhomes',
  },

  // ---- hero (push-through: three real photos of the Rachul House, outside to in) ----
  hero: {
    eye: 'Custom homes · Pembina Valley, Manitoba',
    h1: 'A home nobody else has.<br>A price that <em>never moves.</em>',
    sub: 'James and Heather Francis design and build one-of-a-kind homes across southern Manitoba. Fixed-price contracts. The owners on every build. A warranty that brings us back to your door.',
    cta: 'Book my free consult', cta2: 'See the homes',
    frames: [
      { src: 'h1', fx: 0.46, fy: 0.56, alt: 'The Rachul House, a cedar and black steel Scandinavian modern home built by Francis Family Homes' },
      { src: 'h2', fx: 0.42, fy: 0.55, alt: 'Rachul House kitchen with a long butcher-block island' },
      { src: 'h3', fx: 0.55, fy: 0.55, alt: 'Rachul House living room with a wood stove and a wall of windows' },
    ],
    cap1: { k: 'Rachul House · Scandinavian modern', h: 'Designed from a<br><em>blank page.</em>' },
    cap2: { k: 'Efficiency Manitoba Preferred Builder', h: 'Warm by design.<br><em>Tight by test.</em>' },
  },

  strip: ['Fixed-price contracts', 'The owners on every build', 'New Home Warranty Program of Manitoba', 'Efficiency Manitoba Preferred Builder', 'Over a decade in the Pembina Valley'],

  problem: {
    k: 'Read this before you sign with any builder',
    h: 'Most custom-home horror stories start the <em>same way.</em>',
    items: [
      'A quote that looked great on paper.',
      '“Allowances” that couldn’t buy the kitchen you actually wanted.',
      'A builder who was everywhere before the deposit, and nowhere after.',
      'A floor plan from a book, with your name typed on it.',
    ],
    close: 'James and Heather started Francis Family Homes to be the builder they would want to hire. Every promise below is in writing, and every answer comes with proof from the families who’ve lived it.',
  },

  // ---- the objections (the heart of the page). Max 2 real reviews each. ----
  answers: {
    k: 'Straight answers',
    h: 'Your biggest worries about hiring a contractor. <em>Answered by people who had them.</em>',
    sub: 'Nine questions every family asks before they sign with a builder. Here are our straight answers, backed by the homeowners who asked them first.',
    items: [
      {
        tag: 'Modular vs. real', img: 'o1', alt: 'Fresh lumber framing walls going up on an FFH build site',
        cap: 'Stick by stick, on the client’s own lot.',
        q: 'Isn’t a modular home just a glorified trailer?',
        lead: 'We don’t build modular. We build the real thing, on your land.',
        body: [
          'No factory. No flatbed. No “close enough.” Every Francis Family Home is designed from a blank page and framed stick by stick on a full foundation, right on your lot, by local trades we’ve trusted for years.',
          'The municipal inspector checks it to code. Then we check it again against our own intensive quality checklists. We hold ourselves to a tougher test than the rulebook: on our Altona build, the blower-door test needed to come in under 1.5 air changes per hour. We hit <b>0.7</b>.',
        ],
        proof: ['Site-built on a full foundation', 'Inspected to code, then to our own checklists', 'Efficiency Manitoba Preferred Builder, one of only 12 in the province', 'Enrolled in the New Home Warranty Program of Manitoba'],
        reviews: ['derrick'],
      },
      {
        tag: 'The final price', img: 'o2', alt: 'House plans on a table next to a glass of red wine',
        cap: 'Weeks of pricing happen here, before you sign.',
        q: 'The quote looks great on paper. What am I actually going to pay by the end?',
        lead: 'The number you sign is the number you pay. In writing.',
        body: [
          'Before you sign, we spend several weeks pricing every stud, fixture and finish, so nothing is left “to be determined.” You get a <b>fixed-price contract</b>. The only way the price moves is if you change something, and even then we show you the cost first and wait for your yes.',
          'Allowances are set from what you actually told us you want, so they buy the real kitchen, not a fantasy one.',
        ],
        example: { k: 'How an allowance really works', p: 'Say your kitchen and vanity allowance is $20,000. Fall in love with one at $16,000? You save $4,000. Want the $25,000 one? It’s yours for $5,000 more. Your call, every time.' },
        pull: { q: 'The price is the price!', who: 'The FFH Guarantee of Excellence' },
        reviews: ['shelleyDetail'],
      },
      {
        tag: 'Move-in date', img: 'o3', alt: 'A family breaking ground on their lot beside the Francis Family Homes sign',
        cap: 'Day one. A real date is already on the calendar.',
        q: 'How long until we’re actually living in it?',
        lead: 'You get a real date, and a timeline that’s updated every single week.',
        body: [
          'Before construction starts, we build you a custom Project Timeline, share it with you and update it weekly. You always know what’s happening this week and what’s next. And we guarantee your home will be ready by the deadline we promise.',
          'Most of the waiting happens on paper, where changes are free: 3 to 4 design meetings, a few weeks of detailed pricing, then 5 to 6 selection meetings. By the time the excavator shows up, the hard decisions are already made.',
        ],
        pull: { q: 'I’ve “seen” this house in my head for the last 4 months... In about 5 months you get to see it too!', who: 'James Francis, on breaking ground in Altona' },
        reviews: ['kristin'],
      },
      {
        tag: 'Builder-grade finishes', img: 'o4', alt: 'Vaulted great room with a stone fireplace and a wall of gable windows',
        cap: 'Nobody else on the block has this room.',
        q: 'Will I get stuck with builder-grade finishes and a cookie-cutter floor plan?',
        lead: 'Not a chance. Nobody else on earth will have your floor plan.',
        body: [
          'James trained in architecture at the University of Manitoba, and his biggest gripe with spec builders is simple: every house looks the same. So yours starts as a blank page across 3 to 4 design meetings, shaped around how your family actually lives.',
          'Then Heather, a mom of four who can spot a missing broom closet from a mile away, walks you through 5 to 6 selection meetings with <b>free interior design help</b>, as much or as little as you want. It’s how old church doors became sliding closet doors in our Loft House, and a turn-of-the-century desk became a bathroom vanity.',
        ],
        reviews: ['rileyCustom', 'josiUnique'],
      },
      {
        tag: 'After the deposit', img: 'o5', alt: 'James Francis on the phone at a framing site',
        cap: 'James, on site, picking up.',
        q: 'Once they’ve got my deposit, will I still be able to get anyone on the phone?',
        lead: 'You’ll have the owners’ direct numbers. And a portal that never sleeps.',
        body: [
          'You won’t get handed off to a sales rep or a call centre. James and Heather run every build themselves, from your first coffee to the day you get your keys.',
          'And because “just checking in” shouldn’t need a phone call, Heather builds you a <b>private online portal</b> with your plans, selections, meeting minutes and an up-to-date budget. Log in at 2 a.m. if you want. It’s all there.',
        ],
        pull: { q: 'Throughout your build, we guarantee that you will be able to ask us questions and receive answers.', who: 'The FFH Guarantee of Excellence' },
        reviews: ['josiResponsive', 'rileyHelp'],
      },
      {
        tag: 'Lake, rural, remote', img: 'o6', alt: 'A custom FFH country home among snowy trees',
        cap: 'In the trees, out of town. No problem.',
        q: 'We’re on a lake, out of town or up north. Can you even get a house to us?',
        lead: 'We don’t truck a house to you. We bring the crew.',
        body: [
          'Because we build on site, there’s no oversized load to squeeze down a gravel road. We’ve built on town lots, beside the golf course, in the trees south of Morden, in Altona, and on a family farm with a big country view.',
          'Heather spent eight years on Morden City Council, so bylaws, permits and building policies don’t scare us. Southern Manitoba is home turf. If your land is further afield, call James anyway. He’ll tell you straight whether we’re the right fit.',
        ],
        proof: ['Country House: nestled in the trees, R.M. of Stanley', 'Farmhouse Chic: Altona', 'Fairway House: on one of Manitoba’s best golf courses', 'A single-level home on a family farm, with the country view to match'],
        reviews: [],
      },
      {
        tag: 'After move-in', img: 'o7', alt: 'A young family standing at the front door of their new FFH home',
        cap: 'Keys day is the start, not the end.',
        q: 'What happens if something goes wrong after we move in?',
        lead: 'We come back. It’s in the contract.',
        body: [
          'Handing you the keys isn’t goodbye. You get a <b>comprehensive 1-year warranty</b> on every component of your home, and on your first anniversary we come back to touch up anything that’s shifted as the house settles: caulking, drywall, the little things.',
          'On top of that: a <b>5-year structural warranty</b> and enrollment in the New Home Warranty Program of Manitoba. And before you ever move in, we run an extensive final checklist and have the whole house professionally cleaned, top to bottom.',
        ],
        reviews: ['rileyRecommend', 'derrickAdore'],
      },
      {
        tag: 'Bank and resale', img: 'o8', alt: '162 Falcon Drive, an FFH showhome in Morden',
        cap: '162 Falcon. Sold before it was finished.',
        q: 'Will the bank, the appraiser and the next buyer treat it like a real house?',
        lead: 'Yes. Because it is one.',
        body: [
          'There’s nothing to explain away. Your home is site-built on a permanent foundation, inspected to code, enrolled in the New Home Warranty Program of Manitoba and built to Efficiency Manitoba standards.',
          'We line up with your lender from the start: we ask for their approval letter before you sign, so financing is settled before a shovel hits dirt. And buyers notice. Our showhome at 162 Falcon Drive sold before construction was even finished, and Phase 1 of our townhomes at The Grove sold out.',
        ],
        proof: ['Permanent foundation, built on site', 'New Home Warranty Program of Manitoba', 'Efficiency Manitoba certified build', 'Lender approval confirmed before you sign'],
        reviews: [],
      },
      {
        tag: 'Why not a GC', img: 'o9', alt: 'James Francis at a timber-frame porch build',
        cap: 'The designer is the builder. Literally.',
        q: 'Why wouldn’t I just hire a local general contractor?',
        lead: 'Because you’d still need an architect, an estimator and a designer. We’re all three.',
        body: [
          'We are local: based in Morden, building across the Pembina Valley for over a decade. But a general contractor builds someone else’s drawings. With us, the person who designs your home is the person who prices it and the person who builds it.',
          'James holds a degree in Environmental Design (Architecture), spent eight years estimating and running a design-build department, and has designed and built some of the biggest projects in the area, from Winkler Home Furniture to the GVE John Deere dealership. Heather runs the details: your schedule, your budget, your selections. <b>One team. One contract. Nobody to pass the blame to.</b>',
        ],
        reviews: ['shelleyVision', 'henry'],
      },
    ],
  },

  homes: {
    k: 'The work',
    h: 'Homes that look like nobody else’s. <em>Because they aren’t.</em>',
    end: { h: 'Your home <em>goes here.</em>', p: 'Nobody else will ever have the plan we draw for you.', cta: 'Start the conversation' },
    items: [
      { img: 'p1', name: 'Rachul House', line: 'Scandinavian modern in cedar and black steel.', meta: 'Finished 2018', alt: 'Rear elevation of the Rachul House in winter' },
      { img: 'p2', name: 'Loft House', line: 'A New York loft in Morden. Polished concrete, walls of windows.', meta: 'Morden', alt: 'Modern cedar and metal-clad Loft House exterior' },
      { img: 'p3', name: 'Florence Bay', line: '13-foot vaults and a 13-foot stone fireplace.', meta: 'Morden · 2019', alt: 'Stone and white bungalow exterior at Florence Bay' },
      { img: 'p4', name: 'Country House', line: 'A blue farmhouse kitchen, nestled in the trees.', meta: 'R.M. of Stanley · 2016', alt: 'Navy farmhouse kitchen with open shelving' },
      { img: 'p5', name: 'Farmhouse Chic', line: 'Board and batten outside. Blue island and brass inside.', meta: 'Altona', alt: 'Kitchen island in blue with brass hardware and a farmhouse sink' },
      { img: 'p6', name: 'Mid-Century Mod', line: 'A bright yellow door, white and walnut within.', meta: 'Morden · 2018', alt: 'Bright yellow front door on a mid-century modern home' },
      { img: 'p7', name: 'Brookside House', line: 'See-through living: two-storey walls of glass.', meta: 'Custom two-storey', alt: 'Dramatic wood and metal staircase in front of tall windows' },
      { img: 'p8', name: '162 Falcon', line: 'Our showhome. Sold before it was finished.', meta: 'Morden · 2022', alt: 'Vaulted living room with a walnut island and a wood stove' },
      { img: 'p9', name: '215 Stephen', line: 'Downtown Morden: 14 apartments above three local businesses.', meta: 'Morden · 2016', alt: 'Three-storey mixed-use building at 215 Stephen Street, Morden' },
    ],
  },

  process: {
    k: 'How it works',
    h: 'From bare dirt to your front door. <em>Seven steps. Zero guesswork.</em>',
    steps: [
      { n: '01', h: 'Design & dream', p: '3 to 4 meetings in our office. We sketch, you react, we refine until it feels like yours.', img: 's1' },
      { n: '02', h: 'Budget & fixed price', p: 'A comprehensive fixed-price quote, built over several weeks so nothing is left to guess.', img: 's1' },
      { n: '03', h: 'Sign with confidence', p: 'Review every line with James and Heather. Your lender’s approval letter is in hand before you commit.', img: 's2' },
      { n: '04', h: 'Selections', p: '5 to 6 one-hour sessions with Heather to choose every finish. Your private portal tracks it all.', img: 's2' },
      { n: '05', h: 'Construction', p: 'We run the trades, order the materials and meet you on site. Any change is priced and approved by you first.', img: 's3' },
      { n: '06', h: 'Keys', p: 'An extensive final checklist and a professional top-to-bottom clean. You just move in.', img: 's4' },
      { n: '07', h: 'Warranty', p: '1-year comprehensive, a first-anniversary visit, 5-year structural, and the New Home Warranty Program of Manitoba.', img: 's4' },
    ],
    alts: { s1: 'James Francis designing and pricing a home at his desk', s2: 'Heather Francis checking a kitchen against the plans', s3: 'An FFH home under construction in a Manitoba winter', s4: 'A finished white board-and-batten farmhouse in the snow' },
  },

  owners: {
    k: 'Who you’re actually hiring',
    h: 'Not a sales team. Not a call centre. <em>Us.</em>',
    alt: 'Heather and James Francis, co-owners of Francis Family Homes',
    people: [
      { name: 'James Francis', role: 'Co-owner · Designer & builder', p: 'Environmental Design (Architecture), University of Manitoba. Eight years estimating and running a design-build department before founding FFH. He designs every house we build.' },
      { name: 'Heather Francis', role: 'Co-owner · Interior design & project control', p: 'Graduated with the highest academic record in Manitoba and served eight years on Morden City Council. Runs your schedule, your budget and your selections. Calls herself meticulous. Her clients agree.' },
    ],
    quote: 'If you feel your family or business is looking for that special design you just can’t find in a plan book or from a lumber yard, then you need to contact us. I guarantee you will be happy you did.',
    quoteWho: 'James Francis',
    family: 'Four kids, one dog, and a family business building the Pembina Valley for over a decade.',
  },

  // ---- reviews: every word is real. source: google | site (francisfamilyhomes.com testimonials) | instagram ----
  reviewsHead: { k: 'In their words', h: 'The families who’ve already <em>moved in.</em>', note: 'Every word is real, and every card says where it came from: our Google review, our clients’ written testimonials, or comments homeowners left on our Instagram. Drag to read more.' },
  reviewSnips: {
    derrick: { who: 'Derrick & Bonnah', src: 'site', text: 'From start to finish, the care and professionalism they put into every aspect of the designing and building, resulted in an incredible home that we absolutely adore.' },
    derrickAdore: { who: 'Derrick & Bonnah', src: 'site', text: 'Turns out that we adore them too, and I think that says a lot!' },
    shelleyDetail: { who: 'Shelley & Jamie', src: 'site', text: 'No detail was overlooked and we are grateful for that.' },
    shelleyVision: { who: 'Shelley & Jamie', src: 'site', text: 'We are impressed by your ability to turn what sometimes was difficult to articulate, into exactly what we had in mind.' },
    kristin: { who: 'Kristin & Busiisi', src: 'site', text: 'I’m sure you guys made it less stressful for us as we had no idea what we were doing! Thanks again for making this a fun process!' },
    rileyCustom: { who: 'Riley & Sara', src: 'site', text: 'Lots of freedom to do what we wanted... so it’s 100% custom which we love.' },
    rileyHelp: { who: 'Riley & Sara', src: 'site', text: 'Lots of help and assistance from them whenever we needed it.' },
    rileyRecommend: { who: 'Riley & Sara', src: 'site', text: 'Would you recommend Francis Family Homes to someone else? “Absolutely. Already have!”' },
    josiUnique: { who: 'Josi Johns', src: 'google', text: 'Unique plans, modern and stylish.' },
    josiResponsive: { who: 'Josi Johns', src: 'google', text: 'Friendly and responsive at all times.' },
    henry: { who: 'Henry & Anna', src: 'site', text: 'I was slightly terrified at the idea of building a house, but with James & Heather the process was actually fun!' },
  },
  reviews: [
    { who: 'Josi Johns', meta: 'Google review', src: 'google', stars: 5, text: 'Great family run company. Unique plans, modern and stylish. Friendly and responsive at all times. I would 100% recommend this to anyone looking to build their dream home.' },
    { who: 'Derrick & Bonnah', meta: 'Homeowners', src: 'site', text: 'Building our house with Francis Family Homes was an amazing experience. They caught our ‘out-of-the-box’ vision immediately. From start to finish, the care and professionalism they put into every aspect of the designing and building, resulted in an incredible home that we absolutely adore. Turns out that we adore them too, and I think that says a lot!' },
    { who: 'Riley & Sara', meta: 'Homeowners', src: 'site', text: 'We love everything... (the experience of building a home) was easier than I thought, less stressful than we thought, thanks to James and Heather for making it easy. Lots of help and assistance from them whenever we needed it.' },
    { who: 'Shelley & Jamie', meta: 'Homeowners · Mid-Century Mod', src: 'site', text: 'I was speechless during our walkthrough, it was hard to take everything in... No detail was overlooked and we are grateful for that. We are thankful for your patience, vision and skill.' },
    { who: 'Henry & Anna', meta: 'Homeowners · the first FFH build', src: 'site', text: 'I was slightly terrified at the idea of building a house, but with James & Heather the process was actually fun! We love our home.' },
    { who: 'Kristin & Busiisi', meta: 'Homeowners', src: 'site', text: 'Busiisi and I wanted to say thanks for making our dream home a reality! We love everything about our new home and we enjoyed the experience of building!' },
    { who: 'Shelley & Jamie', meta: 'Homeowners · on move-in', src: 'site', text: 'Your talent in truly representing us in our home is remarkable, right down to the beautiful vase of flowers. Thank-you doesn’t seem to represent the depth of our gratitude, but we hope it’s a start.' },
    // Instagram comments left by FFH homeowners and neighbours on @francisfamilyhomes posts (verbatim, emoji removed; handles withheld)
    { who: 'Josi Johns', meta: 'Homeowner · family of six', src: 'instagram', text: 'So grateful for the house you designed for us! With 6 people at home, it’s laid out perfectly so that when we’re all in one space it’s comfortable, but we can all have our own spaces throughout the day too when we need time apart!' },
    { who: 'Josi Johns', meta: 'Homeowner', src: 'instagram', text: 'We love the house you designed with us!! I say “with us” because you made us feel very much a part of the process and listened to our wants and needs and also picked up on things we were liking but hadn’t realized we wanted!' },
    { who: 'FFH homeowner', meta: 'On their new home', src: 'instagram', text: 'Thanks for making our dreams a reality! So grateful to call this home!' },
    { who: 'FFH homeowners', meta: 'The farmhouse', src: 'instagram', text: 'We are so thrilled! Thank you for everything, you guys are amazing!' },
    { who: 'FFH homeowner', meta: 'Efficiency Manitoba build', src: 'instagram', text: 'We love our energy efficient home by FFH!' },
    { who: 'FFH homeowners', meta: 'On moving in', src: 'instagram', text: 'Thanks for everything! We absolutely love it!' },
    { who: 'FFH homeowners', meta: 'Moving week', src: 'instagram', text: 'We almost feel bad moving in! Thanks again!' },
    { who: 'FFH homeowner', meta: 'Years later', src: 'instagram', text: 'And it’s still OUR favourite custom house!!' },
    { who: 'Instagram follower', meta: 'Public comment', src: 'instagram', text: 'Love what your buildings do for the town.' },
    { who: 'Instagram follower', meta: 'Public comment', src: 'instagram', text: 'This is the best developer in Morden.' },
  ],

  promise: {
    k: 'The FFH Guarantee of Excellence',
    h: 'Nine promises. <em>All of them in writing.</em>',
    items: [
      { h: 'Free “Dreams to Reality” sessions', p: 'Sit down with James and Heather, share the dream, leave with a realistic, buildable plan.' },
      { h: 'Communication', p: 'Clear answers, a private online portal, and regular meetings in our office and on site.' },
      { h: 'Quality', p: 'Inspectors check the code. Our own intensive checklists check everything else. Only proven subcontractors.' },
      { h: 'Timeliness', p: 'A custom Project Timeline, updated weekly. Ready by the promised deadline.' },
      { h: 'Fixed price', p: 'No hidden costs. The only way the price changes is if you change something. The price is the price.' },
      { h: 'Family-based values', p: 'Your home is a huge investment of time and money. It’s a huge commitment for us too.' },
      { h: 'Free interior design', p: 'Heather guides every selection, as much or as little as you like.' },
      { h: 'Full clean at completion', p: 'Professionally cleaned, top to bottom. All you do is move in.' },
      { h: 'Warranty', p: '1-year comprehensive, a first-anniversary visit, 5-year structural, and the New Home Warranty Program of Manitoba.' },
    ],
  },

  start: {
    k: 'Now planning spring builds',
    h: 'Your dream home is still a Pinterest board. <em>Let’s change that.</em>',
    p: 'Book a free, no-obligation Dreams to Reality session with James and Heather. Bring your ideas, your budget and your questions. Leave with straight answers and a clear next step, even if you never build with us.',
    cta: 'Start my free questionnaire',
    risk: 'No pressure. No obligation. No sales script.',
    ebook: { k: 'Not ready to talk yet?', h: 'Top 9 Mistakes to Avoid When Building Your Custom Home', p: 'Heather’s free guide. Read it before you talk to any builder, including us.', cta: 'Get the free guide' },
    ps: 'Every month you wait is another month of rent, or another winter in a house that doesn’t fit. The first session costs nothing, and you’ll walk out knowing exactly what your home would take.',
  },

  visit: {
    k: 'Visit the office',
    h: 'Find us in <em>Morden.</em>',
    p: 'Plans, samples and straight answers, a short drive from anywhere in the Pembina Valley. Call ahead and we’ll have the coffee on.',
    place: 'Francis Family Homes, 126 Maple St, Morden, MB R6M 1H4',
  },

  footer: {
    line: 'Designing and building one-of-a-kind homes across the Pembina Valley.',
    sign: 'Welcome <em>home.</em>',
    area: 'Morden · Winkler · Altona · Carman · southern Manitoba',
  },
};

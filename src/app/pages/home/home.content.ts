// All facts below come from dralokaseyecare.com (Home, About, Services,
// Surgeries, FAQ). Keep them in sync with the clinic; never embellish.

export const CLINIC = {
  name: "Dr. Aloka's Eye Care",
  doctor: 'Dr. Aloka Hedau',
  phoneDisplay: '+91 74164 27503',
  phoneHref: 'tel:+917416427503',
  whatsappHref:
    'https://wa.me/917416427503?text=' +
    encodeURIComponent("Hello Dr. Aloka's Eye Care, I'd like to book an appointment for my child."),
  email: 'dralokaseyecare@gmail.com',
  bookingHref: 'https://appointmentpluginprod.azurewebsites.net/Appointment/0ZGZEJP2/1',
  address: [
    'Third Floor, Plot no 6, Survey No 1009',
    '9th Phase Road, near Forum Srujana Mall',
    'KPHB Phase 6, Kukatpally',
    'Hyderabad 500085',
  ],
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=Dr+Aloka%27s+Eye+Care+KPHB+Phase+6+Kukatpally+Hyderabad',
  mapsEmbed:
    'https://www.google.com/maps?q=Dr+Aloka%27s+Eye+Care,+KPHB+Phase+6,+Kukatpally,+Hyderabad+500085&output=embed',
  legacySite: 'https://dralokaseyecare.com',
  /** Elfsight "Google Reviews" widget for this clinic (source: the clinic's Google Place ID), shown in an iframe
   *  from public/embed/google-reviews.html. The ID is the one in the widget's dashboard address.
   *  Empty = not set up; the section then shows links to Google. */
  elfsightReviewsApp: '2d46555a-8298-43ea-b907-9451ccce37f7',
  /** Elfsight "Instagram Feed" and "YouTube Gallery" widgets for the videos section (same embed page).
   *  Paste each widget's ID here; empty = the section shows buttons to the profiles instead. */
  elfsightInstagramApp: 'dd987398-ca9f-4c93-98a6-8e8e0fb721ac',
  elfsightYoutubeApp: '2f58e6b6-dd31-4796-b968-0ff65c07a98c',
} as const;

/** Mon–Sat 10:00–17:00, Sunday closed. Index matches Date#getDay(). */
export const HOURS = [
  { day: 'Sun', open: false },
  { day: 'Mon', open: true },
  { day: 'Tue', open: true },
  { day: 'Wed', open: true },
  { day: 'Thu', open: true },
  { day: 'Fri', open: true },
  { day: 'Sat', open: true },
] as const;

export const SIGNS = [
  { title: 'One eye wanders', body: 'In photographs, or when your child is tired, one eye turns in, out, up or down.' },
  { title: 'Squeezing and watering', body: 'Frequent eye squeezing or watering can point to a refractive error.' },
  { title: 'A tilted head', body: 'Tilting or turning the head to read or watch is the body working around the eyes.' },
  { title: 'Double vision in adults', body: 'Seeing two of everything, headaches and strain while reading.' },
] as const;

export const TIMELINE = [
  { year: '2000–05', text: 'MBBS, Bharati Vidyapeeth Medical College, Pune' },
  { year: '2007–10', text: 'DNB Ophthalmology, Aravind Eye Hospital, Madurai' },
  { year: '2010–12', text: 'Fellowship in Paediatric Ophthalmology and Strabismus, Aravind' },
  { year: '2014', text: 'Observership in nystagmus management under Dr. Richard Hertle' },
  { year: '2025', text: 'Best Paper Award, AIOS 2025, for research on HALT lenses in myopia control' },
  { year: '2026', text: 'Observership at Great Ormond Street Children’s Hospital, London, under Dr. Richard Bowman' },
] as const;

export const THERAPY = [
  {
    title: 'Vision therapy',
    body: 'Fusion work with ocular flippers and fusion cards, plus Bynocs binocular software. Sessions take 30–45 minutes; 10–15 are usually enough.',
  },
  {
    title: 'Orthoptic & binocularity assessment',
    body: 'Titmus Fly, Worth 4 Dot, convergence and motility testing for headaches, strain and reading trouble.',
  },
  { title: 'Paediatric eye evaluation', body: 'Children from six months are tested with the Optokinetic Drum and Lea picture charts.' },
  { title: 'Retinopathy of prematurity', body: 'Screening for babies born before 34 weeks or under 1750 g, by four weeks of age.' },
  { title: 'Myopia clinic', body: 'Refraction and axial-length tracking, lifestyle advice and medication where it helps.' },
  { title: 'Low vision & CVI', body: 'Magnifiers, CCTV, telescopes and vision-stimulation work for cortical visual impairment.' },
] as const;

export const SURGERY = [
  { title: 'Squint surgery for children', body: 'Ideally before age 8, while binocular vision is still developing. Safe anaesthesia, pain-free.' },
  { title: 'Squint surgery for adults', body: 'Sutureless, micro-incision and adjustable-suture techniques, including paralytic squint, Duane’s and Brown’s syndrome.' },
  { title: 'Paediatric cataract', body: 'Phacoemulsification with intraocular lens, done promptly to protect developing vision.' },
  { title: 'Nystagmus surgery', body: 'Eases the head posture children adopt to see, reducing strain and neck discomfort.' },
  { title: 'Also', body: 'Botox for paralytic squint · ptosis correction · probing & syringing · chalazion · pterygium.' },
] as const;

export const ANSWERS = [
  { q: 'Will it hurt?', a: 'Surgery is done under local or general anaesthesia and is not painful at all.' },
  { q: 'Will there be scars?', a: 'Minimal-incision, fornix-based absorbable sutures leave no external scarring.' },
  { q: 'Isn’t it only cosmetic?', a: 'No. It restores binocularity, depth perception and visual acuity, and helps reverse lazy eye.' },
  { q: 'I’m 40. Is it too late?', a: 'Age is no bar. Before 8 is ideal for vision; at any age alignment can be corrected.' },
] as const;

export const FIGURES = [
  { value: '350K+', label: 'happy patients' },
  { value: '20K+', label: 'paediatric & adult squint surgeries' },
  { value: '10,000+', label: 'paediatric cataract surgeries' },
  { value: '20K+', label: 'vision therapies' },
] as const;

export const VOICES = [
  { quote: 'My entire family consults Dr. Aloka, which includes my kids, mother and mother-in-law.', name: 'Priyanka Malhotra' },
  { quote: 'Dr. Aloka Ma’am is very kind and helpful. She listens to the parents with all the empathy.', name: 'Pratiksha Tripathi' },
  { quote: 'Dr. Aloka is very approachable and patient with the kids.', name: 'Prashant Saddi' },
] as const;

/** Telugu lines. Wording to be confirmed by the clinic before launch. */
export const TELUGU = {
  welcome: 'మీ పిల్లల చూపు, మా బాధ్యత',
  welcomeEn: "Your child's sight is our responsibility",
  squint: 'మెల్ల కన్ను',
  myth: 'మెల్ల కన్ను అదృష్టం కాదు, చికిత్స చేయాలి',
  mythEn: 'A squint is not luck. It needs treatment.',
} as const;

export const SPECIALITIES = {
  children: [
    'Paediatric eye check-ups from six months of age',
    'Squint (crossed eyes): therapy and surgery',
    'Lazy eye and vision therapy (Bynocs)',
    'Retinopathy of prematurity screening',
    'Paediatric cataract surgery',
    'Myopia control',
    'Cortical visual impairment and low vision',
    'Droopy eyelid (ptosis) and blocked tear ducts',
  ],
  adults: [
    'Adult squint correction, cosmetic and paralytic',
    'Nystagmus surgery',
    'Double vision, eye strain and reading trouble',
    'Botox for paralytic squint',
    'Chalazion and pterygium surgery',
  ],
} as const;

/**
 * Machines and tests at the clinic. Items with `image` show as photo cards; the rest as a compact list.
 * To add a machine: put its photo in public/images/equipment/ and add an entry with `image`.
 */
export interface Equipment {
  name: string;
  use: string;
  body: string;
  image?: { src: string; srcset: string; w: number; h: number; alt: string };
}

export const EQUIPMENT: Equipment[] = [
  {
    name: 'Pristine OBM 12',
    use: 'Myopia tracking',
    body: 'Measures the length of the eye (axial length), the curve of the front of the eye and the glasses power, so any increase in myopia is caught early.',
    image: {
      src: 'images/myopia/pristine-obm-12-900.webp',
      srcset: 'images/myopia/pristine-obm-12-520.webp 520w, images/myopia/pristine-obm-12-900.webp 900w',
      w: 900,
      h: 875,
      alt: 'The Pristine OBM 12 myopia machine at the clinic, with an eye scan on its screen',
    },
  },
  {
    name: 'Sirius+ corneal topography',
    use: 'Cornea mapping',
    body: 'Maps the shape of the cornea, the clear front window of the eye, point by point, for a detailed picture of the eye’s front surface.',
    image: {
      src: 'images/myopia/sirius-plus-topographer-1200.webp',
      srcset: 'images/myopia/sirius-plus-topographer-640.webp 640w, images/myopia/sirius-plus-topographer-1200.webp 1200w',
      w: 1200,
      h: 817,
      alt: 'The Sirius+ corneal topography machine at the clinic',
    },
  },
  {
    name: 'Bynocs vision therapy',
    use: 'Lazy eye & binocular vision',
    body: 'Play-based binocular software for lazy eye and eye-teaming problems. Sessions take 30–45 minutes.',
  },
  {
    name: 'Titmus Fly & Worth 4 Dot',
    use: 'Depth & binocular tests',
    body: 'Check whether both eyes work together and how well your child sees depth.',
  },
  {
    name: 'Optokinetic drum & Lea charts',
    use: 'Testing babies and toddlers',
    body: 'Picture-based vision tests that let children be checked from six months of age.',
  },
];

/** Written for how Hyderabad families decide: together, by trust, by word of mouth. */
export const TRUST = [
  {
    title: 'Trained at Aravind, Madurai',
    body: 'DNB and fellowship at Aravind Eye Hospital, Madurai; observerships with Dr. Richard Hertle and at Great Ormond Street, London.',
  },
  {
    title: 'Names you already trust',
    body: 'Affiliated with Rainbow Hospitals, Apollo Cradle, Little Star Children’s Hospital and Win Vision Eye Hospitals.',
  },
  {
    title: 'Therapy first, surgery only when it’s right',
    body: 'Non-surgical care for squint comes first where it can work: vision therapy and orthoptic exercises. Surgery is advised when it is needed.',
  },
  {
    title: 'No pain, no visible scar',
    body: 'Squint surgery is done under anaesthesia with absorbable sutures that leave no external scarring.',
  },
  {
    title: 'Bring the whole family',
    body: 'Grandparents’ questions are welcome. As one parent wrote: “My entire family consults Dr. Aloka, which includes my kids, mother and mother-in-law.”',
  },
  {
    title: 'Open six days, easy to find',
    body: 'Monday to Saturday, 10 am to 5 pm, in KPHB Phase 6 near Forum Srujana Mall. Call or WhatsApp before you come.',
  },
] as const;

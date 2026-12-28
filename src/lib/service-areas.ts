export type ServiceArea = {
  slug: string;
  name: string;
  regionNote: string;
  title: string;
  description: string;
  hero: string;
  intro: string[];
  localHeading: string;
  localBody: string[];
  neighborhoods: string[];
  faqs: { q: string; a: string }[];
};

export const SERVICE_AREAS: ServiceArea[] = [
  {
    slug: "virginia-beach",
    name: "Virginia Beach",
    regionNote: "Hampton Roads, Virginia",
    title: "Virginia Beach Personal Care | Better Days Home Health",
    description:
      "Non-skilled personal care in Virginia Beach, VA. PCA, CNA, and HHA help at home. Private pay, Medicaid, and Sentara accepted. Call (757) 715-7829.",
    hero: "Certified personal care aides who come to your home in Virginia Beach — so daily routines stay familiar, dignified, and close to the people you love.",
    intro: [
      "Virginia Beach families often want a loved one to remain at home, whether that home is near the oceanfront, in a quiet inland neighborhood, or farther south toward the countryside. Better Days Home Health provides non-skilled personal care in Virginia Beach so bathing, dressing, meals, and companionship can happen in the rooms and routines that already feel safe.",
      "Our aides are Personal Care Aides, Certified Nursing Assistants, and Home Health Aides. They help with daily living. They do not provide skilled nursing, wound care, IV therapy, or physical therapy. If your family needs that kind of clinical treatment, we will say so clearly and help you understand what personal care can still cover.",
    ],
    localHeading: "Personal care that fits Virginia Beach homes",
    localBody: [
      "Virginia Beach is a large city with very different daily rhythms — busy household mornings, quieter afternoons, and evenings when a family caregiver needs a reliable break. We build a care plan around the hours that actually help: a morning visit for bathing and dressing, midday meal preparation, or a few hours of companionship so a spouse can rest.",
      "Because we come to you, care is not tied to a storefront visit. Share the Virginia Beach address where care should happen, and our intake team will talk through schedule, payment, and the aide match before the first visit.",
    ],
    neighborhoods: [
      "Oceanfront and resort-area homes",
      "Kempsville and Great Neck households",
      "Princess Anne and southern Virginia Beach",
      "Townhomes, apartments, and single-family homes",
    ],
    faqs: [
      {
        q: "Do you provide personal care throughout Virginia Beach?",
        a: "Yes. Better Days Home Health serves clients in Virginia Beach with non-skilled personal care at home. Call (757) 715-7829 so we can confirm scheduling for your neighborhood.",
      },
      {
        q: "Can we start with private pay in Virginia Beach?",
        a: "Yes. Private pay is welcome, including when a family wants care to begin quickly or when a specific schedule is not covered by insurance. We also accept Medicaid (CCC Plus), Sentara, and most commercial insurance.",
      },
    ],
  },
  {
    slug: "norfolk",
    name: "Norfolk",
    regionNote: "Hampton Roads, Virginia",
    title: "Norfolk Personal Care at Home | Better Days Home Health",
    description:
      "In-home personal care in Norfolk, VA from a VDH-licensed agency. Private pay, Medicaid, and Sentara accepted. Call (757) 715-7829 to get started.",
    hero: "Personal care aides for Norfolk households that want steady help with daily living — in apartments, historic homes, and neighborhood houses across the city.",
    intro: [
      "Norfolk living is often close-in and practical: shorter trips, tighter schedules, and homes where a little daily help makes it possible to stay put. Better Days Home Health sends certified aides to Norfolk homes for non-skilled personal care, including bathing, grooming, meal preparation, light housekeeping, and companionship.",
      "Military families, longtime residents, and adult children coordinating care from across the water all use the same starting point: a phone call. We listen, explain payment options, and match an aide who can work respectfully in the home.",
    ],
    localHeading: "Daily support for Norfolk routines",
    localBody: [
      "In Norfolk, many clients need help that is consistent rather than dramatic — a reliable morning routine, a prepared lunch, a reminder to take medication, or someone to walk with them to a waiting car for an appointment. Our PCAs, CNAs, and HHAs focus on those daily tasks.",
      "We do not operate a clinic in Norfolk and we do not invent a street address for the agency. Care happens in the client’s home. For referrals from discharge planners, call (757) 715-7829 or fax (757) 538-7187.",
    ],
    neighborhoods: [
      "Downtown and Ghent-area residences",
      "Ocean View and East Beach homes",
      "Wards Corner area homes",
      "Apartments, condos, and single-family houses",
    ],
    faqs: [
      {
        q: "Is personal care in Norfolk only for seniors?",
        a: "No. Personal care is for anyone in Norfolk who needs help with daily living activities at home. Age is not the deciding factor — the need for bathing, meals, mobility support, or companionship is.",
      },
      {
        q: "How do Norfolk families pay for care?",
        a: "Private pay is available and often the most flexible option. We also accept Virginia Medicaid (CCC Plus), Sentara Health Plans, and most commercial insurance. We verify benefits at no cost before care begins.",
      },
    ],
  },
  {
    slug: "chesapeake",
    name: "Chesapeake",
    regionNote: "Hampton Roads, Virginia",
    title: "Chesapeake Personal Care | Better Days Home Health",
    description:
      "Personal care aides serving Chesapeake, VA homes. Meal prep, companionship, PCA, CNA, and HHA support. Private pay welcome. Call (757) 715-7829.",
    hero: "Chesapeake families can keep personal care at home — with certified aides who help with daily living across the city’s neighborhoods and quieter residential areas.",
    intro: [
      "Chesapeake homes are often spread out, with driveways, longer hallways, and family caregivers who cannot be in two places at once. Better Days Home Health provides non-skilled personal care in Chesapeake so a loved one can stay in a familiar house while getting help with bathing, dressing, meals, and household tasks that keep the home safe.",
      "Our work is personal care, not skilled home health treatment. Aides support daily living. They do not replace a nurse, therapist, or physician. Families who need both can still use personal care for the hours that make staying home realistic.",
    ],
    localHeading: "Care plans built around Chesapeake households",
    localBody: [
      "Some Chesapeake clients need a few hours of help after a hospital stay so meals and bathing are covered while strength returns. Others need ongoing companionship and respite so a family caregiver can work or sleep. We match the schedule to the household rather than forcing a one-size visit.",
      "Intake starts with a call to (757) 715-7829. We will ask which Chesapeake address care should take place in, what help is needed day to day, and whether you prefer private pay or want us to verify Medicaid, Sentara, or commercial coverage.",
    ],
    neighborhoods: [
      "Great Bridge area homes",
      "Greenbrier and central Chesapeake",
      "Deep Creek and western Chesapeake homes",
      "Southern Chesapeake households",
    ],
    faqs: [
      {
        q: "Do you travel to homes throughout Chesapeake?",
        a: "Yes. We serve Chesapeake as one of our named service communities. Call us with the home address so we can confirm aide availability and a start date.",
      },
      {
        q: "What personal care tasks can an aide help with in Chesapeake?",
        a: "Aides can help with bathing, grooming, dressing, toileting, meal preparation, light housekeeping, medication reminders, companionship, respite care, and appointment accompaniment. They do not provide skilled nursing or therapy.",
      },
    ],
  },
  {
    slug: "portsmouth",
    name: "Portsmouth",
    regionNote: "Hampton Roads, Virginia",
    title: "Portsmouth Personal Care | Better Days Home Health",
    description:
      "VDH-licensed personal care in Portsmouth, VA. Help with bathing, meals, and companionship at home. Private pay and Medicaid accepted. Call (757) 715-7829.",
    hero: "Respectful in-home personal care for Portsmouth residents who want help with daily living without leaving the neighborhood they know.",
    intro: [
      "Portsmouth has a strong sense of place — established streets, waterfront neighborhoods, and households where remaining at home is a point of pride. Better Days Home Health provides non-skilled personal care in Portsmouth so daily tasks can be done with help, privacy, and patience.",
      "Certified aides assist with personal care, meals, light housekeeping, and companionship. The goal is practical support that protects dignity. We do not claim skilled nursing or clinical treatment.",
    ],
    localHeading: "Staying at home in Portsmouth",
    localBody: [
      "Many Portsmouth families call when a parent can no longer manage bathing or meals alone, or when a caregiver needs a few reliable hours each week. We talk through those needs in plain language and build a schedule that fits the home.",
      "Private pay is available for families who want to arrange care directly. We also accept Medicaid (CCC Plus), Sentara, and most commercial insurance, and we verify benefits before care starts.",
    ],
    neighborhoods: [
      "Olde Towne and downtown residences",
      "Cradock and nearby neighborhoods",
      "Churchland-area homes",
      "Apartments and single-family houses citywide",
    ],
    faqs: [
      {
        q: "Can a Portsmouth family request a specific visit schedule?",
        a: "Yes. Tell us the days and times that would help most — mornings, evenings, or a few hours of respite. We will confirm what we can staff and how payment will work.",
      },
      {
        q: "Do you accept referrals for Portsmouth clients?",
        a: "Yes. Discharge planners and social workers can call (757) 715-7829 or fax a referral to (757) 538-7187. Please do not send sensitive medical details through the website contact form.",
      },
    ],
  },
  {
    slug: "hampton",
    name: "Hampton",
    regionNote: "Hampton Roads, Virginia",
    title: "Hampton VA Personal Care | Better Days Home Health",
    description:
      "Non-skilled personal care in Hampton, VA. PCA, CNA, HHA, meals, and respite at home. Private pay, Medicaid, and Sentara accepted. Call (757) 715-7829.",
    hero: "Peninsula families in Hampton can arrange certified personal care at home — daily living help from aides who come to the client, not the other way around.",
    intro: [
      "Hampton households often include older adults who want to remain on the Peninsula, close to neighbors, church, and familiar stores. Better Days Home Health provides non-skilled personal care in Hampton so those daily anchors can stay in place while bathing, meals, and housekeeping become easier.",
      "Our aides are trained for personal care and companionship. They can remind a client to take medication and accompany someone to an appointment. They do not provide skilled nursing, wound care, or therapy.",
    ],
    localHeading: "Personal care for Hampton homes",
    localBody: [
      "Hampton care plans often mix practical help with presence: morning personal care, a prepared meal, and conversation that reduces isolation. Family caregivers on the Peninsula also use respite visits so they can keep working or simply rest.",
      "We serve Hampton as a named community, along with Newport News and the Southside cities on our list. Call (757) 715-7829 to talk through a Hampton start of care.",
    ],
    neighborhoods: [
      "Phoebus and nearby neighborhoods",
      "Downtown Hampton residences",
      "Northampton and Fox Hill area homes",
      "Apartments, cottages, and family houses",
    ],
    faqs: [
      {
        q: "Do you serve Hampton separately from Newport News?",
        a: "Yes. Hampton is one of our nine named service communities. Aides provide personal care in Hampton homes; this page is specifically for Hampton families and referral partners.",
      },
      {
        q: "Is private pay available in Hampton?",
        a: "Yes. Private pay is welcome in Hampton and can be used on its own or when insurance does not cover the hours a family wants. Medicaid (CCC Plus), Sentara, and most commercial plans are also accepted.",
      },
    ],
  },
  {
    slug: "newport-news",
    name: "Newport News",
    regionNote: "Hampton Roads, Virginia",
    title: "Newport News Personal Care | Better Days Home Health",
    description:
      "Personal care at home in Newport News, VA. Certified aides for daily living support. Private pay welcome alongside Medicaid and Sentara. Call (757) 715-7829.",
    hero: "Certified personal care for Newport News residents who need help with daily living — delivered in the home, on a schedule the household can actually use.",
    intro: [
      "Newport News stretches along the Peninsula, with waterfront neighborhoods, midtown streets, and quieter residential areas farther north. Better Days Home Health provides non-skilled personal care in Newport News so clients can keep living at home with help for bathing, dressing, meals, and companionship.",
      "Shipyard families, retirees, and adult children coordinating care from a distance all start the same way: tell us what a typical day looks like, and we will explain how an aide can support it. Personal care is non-skilled. We do not provide clinical treatment.",
    ],
    localHeading: "Daily living support across Newport News",
    localBody: [
      "A Newport News care plan might cover a weekday morning routine, weekend companionship, or short-term help after a hospital discharge while the household finds its footing. We match a PCA, CNA, or HHA to the tasks and the personality of the home.",
      "Private pay is a clear option for families who want to set hours directly. We also work with Medicaid (CCC Plus), Sentara, and most commercial insurance, and we verify benefits at no charge.",
    ],
    neighborhoods: [
      "Hilton and downtown-area homes",
      "Midtown Newport News households",
      "Denbigh and northern Newport News",
      "Apartments, duplexes, and single-family homes",
    ],
    faqs: [
      {
        q: "Can care in Newport News include meal preparation and housekeeping?",
        a: "Yes. Meal preparation and light housekeeping are part of our non-skilled personal care services, along with bathing, grooming, companionship, respite care, and medication reminders.",
      },
      {
        q: "How do Newport News families get started?",
        a: "Call (757) 715-7829 or use the contact form. We will discuss needs, payment, and scheduling. Please keep website messages free of diagnoses and other sensitive health details.",
      },
    ],
  },
  {
    slug: "suffolk",
    name: "Suffolk",
    regionNote: "Hampton Roads, Virginia",
    title: "Suffolk Personal Care at Home | Better Days Home Health",
    description:
      "In-home personal care in Suffolk, VA from Better Days Home Health. Private pay, Medicaid, and Sentara accepted. Call (757) 715-7829 to schedule a conversation.",
    hero: "Personal care aides serving Suffolk homes — from in-town neighborhoods to residential communities where staying home depends on reliable daily help.",
    intro: [
      "Suffolk covers a wide area, and many households sit farther from family or from the denser Southside cities. Better Days Home Health provides non-skilled personal care in Suffolk so clients can remain in their own homes with help for bathing, meals, light housekeeping, and companionship.",
      "The agency is VDH-licensed and operates without a public storefront address. Care is delivered in the client’s Suffolk home. Jessica Curran is the owner and founder, and intake is handled by phone, fax for referrals, or the website contact form.",
    ],
    localHeading: "Personal care across Suffolk households",
    localBody: [
      "Suffolk clients may need a consistent weekday aide, a few hours of respite, or help getting through mornings when dressing and breakfast take longer than they used to. We plan around those real hours rather than a generic package.",
      "Because Suffolk distances can be longer, we confirm the home location during intake and schedule aides accordingly. Call (757) 715-7829 to start that conversation.",
    ],
    neighborhoods: [
      "Downtown and historic Suffolk homes",
      "Harbour View and northern Suffolk",
      "Driver-area households",
      "Rural-edge and suburban Suffolk households",
    ],
    faqs: [
      {
        q: "Do you serve Suffolk as well as Carrollton?",
        a: "Yes. Suffolk and Carrollton are both named service communities. This page is for Suffolk homes. Carrollton has its own page so families there can see care information written for that community.",
      },
      {
        q: "What payment options are available in Suffolk?",
        a: "Private pay is welcome. We also accept Virginia Medicaid (CCC Plus), Sentara Health Plans, and most commercial insurance. We verify benefits before care begins, at no cost.",
      },
    ],
  },
  {
    slug: "carrollton",
    name: "Carrollton",
    regionNote: "Carrollton, Virginia",
    title: "Carrollton Personal Care | Better Days Home Health",
    description:
      "Non-skilled personal care in Carrollton, VA. In-home PCA, CNA, and HHA help, meals, and companionship. Private pay welcome. Call (757) 715-7829.",
    hero: "Personal care for Carrollton households that want daily living help at home, in this named community.",
    intro: [
      "Carrollton is a distinct community, and families here often want care that respects a quieter residential setting. Better Days Home Health provides non-skilled personal care in Carrollton so clients can stay in their own homes with help for bathing, dressing, meals, light housekeeping, and companionship.",
      "Carrollton is one of our nine named service communities. If you live in Carrollton and need personal care at home, call us and we will talk through schedule, payment, and whether an aide can cover the hours you need.",
    ],
    localHeading: "In-home support written for Carrollton",
    localBody: [
      "Carrollton homes may sit on quieter roads, with family members commuting toward Suffolk, Newport News, or elsewhere in Hampton Roads. An aide visit can cover the morning routine, prepare meals, and provide companionship so a loved one is not alone for the whole day.",
      "Our services remain non-skilled personal care: PCA, CNA, and HHA support, meal preparation, companionship, respite care, and light housekeeping. We do not provide skilled nursing or therapy. Private pay is welcome, and we also accept Medicaid (CCC Plus), Sentara, and most commercial insurance.",
    ],
    neighborhoods: [
      "Carrollton residential neighborhoods",
      "Homes near the James River side of the community",
      "Households coordinating care with family in nearby Hampton Roads cities",
      "Single-family homes where aging in place is the goal",
    ],
    faqs: [
      {
        q: "Do you serve Carrollton, or only the larger Hampton Roads cities?",
        a: "We serve Carrollton. It is one of our nine named communities, along with Virginia Beach, Norfolk, Chesapeake, Portsmouth, Hampton, Newport News, Suffolk, and Williamsburg.",
      },
      {
        q: "How can a Carrollton family or referral partner reach you?",
        a: "Call (757) 715-7829, email admin@abetterdayforyou.com, or use the contact form. Referral partners may also fax (757) 538-7187. Please keep website messages free of sensitive health information.",
      },
    ],
  },
  {
    slug: "williamsburg",
    name: "Williamsburg",
    regionNote: "Historic Triangle, Virginia",
    title: "Williamsburg Personal Care | Better Days Home Health",
    description:
      "Non-skilled personal care in Williamsburg, VA. PCA, CNA, and HHA help at home. Private pay, Medicaid, and Sentara accepted. Call (757) 715-7829.",
    hero: "Certified personal care aides who come to Williamsburg homes — so daily routines can stay familiar in the Historic Triangle community you already know.",
    intro: [
      "Williamsburg families often want a loved one to remain at home, whether that home is near downtown, on a quieter residential street, or in a neighborhood where church, neighbors, and daily errands already feel familiar. Better Days Home Health provides non-skilled personal care in Williamsburg so bathing, dressing, meals, and companionship can happen in the rooms and routines that already feel safe.",
      "Our aides are Personal Care Aides, Certified Nursing Assistants, and Home Health Aides. They help with daily living. They do not provide skilled nursing, wound care, IV therapy, or physical therapy. If your family needs that kind of clinical treatment, we will say so clearly and help you understand what personal care can still cover.",
    ],
    localHeading: "Personal care that fits Williamsburg homes",
    localBody: [
      "Williamsburg households include longtime residents, retirees, and adult children coordinating care from nearby Hampton Roads cities. We build a care plan around the hours that actually help: a morning visit for bathing and dressing, midday meal preparation, or a few hours of companionship so a family caregiver can rest.",
      "Because we come to you, care is not tied to a storefront visit. Share the Williamsburg address where care should happen, and our intake team will talk through schedule, payment, and the aide match before the first visit.",
    ],
    neighborhoods: [
      "Downtown and historic-area homes",
      "Matoaka and nearby residential streets",
      "Quarterpath-area households",
      "Apartments, townhomes, and single-family homes",
    ],
    faqs: [
      {
        q: "Do you provide personal care in Williamsburg?",
        a: "Yes. Williamsburg is one of our nine named service communities. Better Days Home Health serves clients in Williamsburg with non-skilled personal care at home. Call (757) 715-7829 so we can confirm scheduling for your address.",
      },
      {
        q: "Can we start with private pay in Williamsburg?",
        a: "Yes. Private pay is welcome, including when a family wants care to begin quickly or when a specific schedule is not covered by insurance. We also accept Medicaid (CCC Plus), Sentara, and most commercial insurance.",
      },
    ],
  },
];

export function getServiceArea(slug: string) {
  return SERVICE_AREAS.find((area) => area.slug === slug);
}

export function serviceAreaPath(slug: string) {
  return `/service-areas/${slug}`;
}

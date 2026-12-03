/**
 * Services offered by Elite Guards. Statically generated at build time:
 * each entry becomes /services/[slug].
 *
 * `icon` is a name from lucide-react (see src/components/site/icons.tsx).
 */

import { site } from "./site";

export type ServiceIcon = "shield" | "shield-alert" | "car" | "user-check" | "flame" | "siren";

/** A titled block of copy on a service or industry page. Every field is optional except the title. */
export interface ContentSection {
  title: string;
  paragraphs?: string[];
  /** Line shown just before the bullet list. */
  listIntro?: string;
  items?: string[];
  /** Labelled points, e.g. "Prevention: identifying concerns early". */
  points?: { term: string; text: string }[];
  /** Paragraphs shown after the list. */
  after?: string[];
}

/** Closing call to action shown in the band at the foot of the page. */
export interface CallToAction {
  title: string;
  text: string;
  button: string;
}

export interface ServiceGroup {
  title: string;
  intro?: string;
  items: string[];
  note?: string;
}

export interface Service {
  slug: string;
  /** Photo URL used on cards and page headers. */
  image: string;
  /** CSS object-position for the banner crop; defaults to centre. */
  imagePosition?: string;
  /** Short name used in navigation, cards and forms. */
  title: string;
  /** Page heading (H1). */
  headline: string;
  /** Search result title (before \" | Elite Guards\") and meta description. */
  seo: { title: string; description: string };
  /** Three-beat strapline shown under the heading. */
  tagline: string;
  /** One-line summary for cards and meta descriptions. */
  summary: string;
  icon: ServiceIcon;
  overview: string[];
  groupsTitle: string;
  groups: ServiceGroup[];
  sections: ContentSection[];
  /** Highlighted limitation or legal note. */
  note?: string;
  cta: CallToAction;
}

const n = site.name;

export const services: Service[] = [
  {
    slug: "unarmed-security-guards",
    image: "/images/services/unarmed-security-guards.jpg",
    imagePosition: "center 12%",
    title: "Unarmed Security Guards",
    headline: "Professional Unarmed Security Guard Services in Houston, TX",
    seo: {
      title: "Unarmed Security Guards in Houston, TX",
      description:
        "Uniformed unarmed security guards in Houston, Richmond, Sugar Land and Katy for access control, patrols and visible deterrence. Request a free assessment.",
    },
    tagline: "A Visible Security Presence. A Safer Environment. Peace of Mind.",
    summary:
      "Uniformed officers who control access, deter unauthorized activity and keep properties safe and orderly.",
    icon: "shield",
    overview: [
      `At ${n}, we provide professional unarmed security guard services designed to protect people, property, businesses, and communities. Our security officers help prevent unauthorized access, deter criminal activity, monitor suspicious behavior, and maintain a safe and orderly environment.`,
      "We understand that effective security begins with visibility, vigilance, professionalism, and proactive prevention. Our unarmed security officers are trained to identify potential security concerns, respond appropriately to incidents, and provide dependable security coverage tailored to each client's unique requirements.",
    ],
    groupsTitle: "Our unarmed security services include",
    groups: [
      {
        title: "Access Control and Visitor Management",
        items: [
          "Monitor entrances, exits, and designated access points.",
          "Verify visitor authorization and maintain visitor logs.",
          "Monitor employee, contractor, and vendor access.",
          "Prevent unauthorized entry and report suspicious activity.",
          "Enforce established property access procedures.",
        ],
      },
      {
        title: "Property and Premises Security",
        items: [
          "Maintain a visible security presence throughout the property.",
          "Monitor buildings, parking areas, common areas, and restricted locations.",
          "Identify suspicious individuals and unusual activity.",
          "Deter theft, vandalism, trespassing, and property damage.",
          "Report maintenance, safety, and security concerns.",
        ],
      },
      {
        title: "Commercial and Business Security",
        items: [
          "Security coverage for office buildings and corporate facilities.",
          "Lobby and reception-area security.",
          "Employee and visitor monitoring.",
          "Retail loss-prevention support through observation and reporting.",
          "Security coverage for warehouses and distribution facilities.",
          "Opening and closing security procedures.",
        ],
      },
      {
        title: "Residential Community Security",
        items: [
          "Apartment complex and condominium security.",
          "Gated community access monitoring.",
          "Residential property patrols.",
          "Monitoring of parking lots and common areas.",
          "Reporting suspicious persons and unauthorized vehicles.",
          "Assistance with enforcing established community security procedures.",
        ],
      },
      {
        title: "Construction Site Security",
        items: [
          "Monitor construction site access points.",
          "Observe contractor and vendor activity.",
          "Deter equipment theft and unauthorized entry.",
          "Monitor materials, tools, and stored property.",
          "Conduct scheduled security checks.",
          "Document and report suspicious activity.",
        ],
      },
      {
        title: "Event and Crowd Security",
        items: [
          "Security presence at private functions and gatherings.",
          "Guest access monitoring.",
          "Parking and entrance monitoring.",
          "Observation and reporting of disruptive behavior.",
          "Assistance with maintaining orderly event operations.",
        ],
      },
    ],
    sections: [
      {
        title: "Our approach to unarmed security",
        paragraphs: [
          "We believe that an effective security officer does more than stand at an entrance. Professional security requires awareness, sound judgment, communication, and the ability to recognize developing situations before they become serious incidents.",
        ],
        points: [
          { term: "Prevention", text: "Identifying potential security concerns before they escalate." },
          { term: "Visibility", text: "Maintaining a professional and recognizable security presence." },
          { term: "Vigilance", text: "Observing and reporting suspicious activity." },
          {
            term: "Professionalism",
            text: "Treating clients, employees, residents, and visitors with courtesy and respect.",
          },
          { term: "Accountability", text: "Maintaining accurate activity reports and incident documentation." },
          {
            term: "Communication",
            text: "Coordinating with property management, clients, emergency services, and law enforcement when appropriate.",
          },
        ],
      },
      {
        title: "Customized security coverage",
        paragraphs: [
          "Every property has different security requirements. We work with clients to understand their concerns, identify potential vulnerabilities, and develop a security coverage plan that meets their operational needs.",
          "Services may be arranged for scheduled shifts, overnight coverage, weekends, holidays, temporary assignments, or ongoing security contracts.",
        ],
      },
    ],
    cta: {
      title: "Protect what matters most.",
      text: `Choose ${n} for professional unarmed security guard services in Texas. Contact us today to discuss your security requirements and request a customized security proposal.`,
      button: "Request a Security Quote",
    },
  },
  {
    slug: "armed-security-guards",
    image: "/images/services/armed-security-guards.jpg",
    imagePosition: "center 4%",
    title: "Armed Security Guards",
    headline: "Professional Armed Security Guard Services in Houston, TX",
    seo: {
      title: "Armed Security Guards in Houston, TX",
      description:
        "Trained armed security officers for Houston businesses, construction sites, warehouses and events. Disciplined, professional protection. Get a free quote.",
    },
    tagline: "Enhanced Security. Professional Presence. Prepared Protection.",
    summary:
      "Licensed armed officers for properties, operations and events that require an enhanced, disciplined security presence.",
    icon: "shield-alert",
    overview: [
      "When a property, business, or individual faces elevated security concerns, an enhanced security presence may be necessary.",
      `At ${n}, our armed security guard services are designed for clients who require an additional level of security and a visible deterrent against potential threats. We provide professional armed security coverage for qualifying commercial, industrial, residential, and private-sector environments.`,
      "Our approach emphasizes prevention, situational awareness, responsible decision-making, professional conduct, and compliance with applicable Texas laws and regulations. Our armed officers are intended to provide a reassuring, disciplined, and professional security presence while helping safeguard people, property, and business operations.",
    ],
    groupsTitle: "Our armed security services include",
    groups: [
      {
        title: "Commercial Armed Security",
        items: [
          "Armed security coverage for commercial properties.",
          "Security presence at designated entrances and access points.",
          "Monitoring of employees, visitors, and authorized contractors.",
          "Observation and reporting of suspicious activity.",
          "Protection of designated business premises.",
          "Incident documentation and communication with management.",
        ],
      },
      {
        title: "Industrial and Manufacturing Security",
        items: [
          "Armed security coverage for selected industrial facilities.",
          "Monitoring of restricted areas and facility entrances.",
          "Security coverage for high-value equipment and materials.",
          "Scheduled security patrols.",
          "Coordination with facility management.",
        ],
      },
      {
        title: "Warehouse and Distribution Center Security",
        items: [
          "Armed security presence at designated facility locations.",
          "Monitoring of loading docks and receiving areas.",
          "Observation of vehicle and delivery activity.",
          "Monitoring of restricted access areas.",
          "Protection of designated inventory and assets.",
        ],
      },
      {
        title: "Construction Site Armed Security",
        items: [
          "Security coverage for high-value construction projects.",
          "Monitoring of site entrances and restricted areas.",
          "Deterrence of unauthorized access and theft.",
          "Protection of designated equipment and materials.",
          "Security presence during overnight and weekend hours.",
        ],
      },
      {
        title: "Residential and Property Security",
        items: [
          "Armed security coverage for properties with elevated security concerns.",
          "Monitoring of designated access points.",
          "Security presence in parking areas and common spaces.",
          "Coordination with property management.",
        ],
      },
      {
        title: "Special Event Armed Security",
        items: [
          "Armed security coverage for qualifying private events.",
          "Security presence at designated event locations.",
          "Access-point monitoring.",
          "Observation and reporting of potential threats.",
          "Coordination with event organizers and emergency personnel.",
        ],
      },
    ],
    sections: [
      {
        title: "Professionalism and responsible security practices",
        paragraphs: [
          "Armed security requires a high level of responsibility, judgment, and professionalism. Our approach is built around the principle that the presence of a firearm does not replace sound security practices. Prevention, communication, awareness, and appropriate incident management remain central to our operations.",
        ],
        listIntro: "Our armed security program emphasizes:",
        items: [
          "Professional conduct and appearance.",
          "Situational awareness and threat recognition.",
          "Responsible firearm handling.",
          "Conflict de-escalation where appropriate.",
          "Adherence to applicable laws and regulations.",
          "Accurate incident reporting.",
          "Appropriate coordination with law enforcement and emergency services.",
        ],
      },
      {
        title: "Who benefits from armed security?",
        listIntro: "Armed security may be appropriate for:",
        items: [
          "Financial and commercial facilities.",
          "Industrial and manufacturing operations.",
          "Warehouses and distribution centers.",
          "High-value construction projects.",
          "Properties with elevated security risks.",
          "Certain residential communities.",
          "High-profile private events.",
          "Businesses requiring enhanced security coverage.",
        ],
      },
      {
        title: "Customized armed security solutions",
        paragraphs: [
          "Not every property requires the same level of protection. Our team works with clients to evaluate their security concerns and determine whether armed security is appropriate for their property or operation.",
          "We develop coverage plans based on property size, operating hours, identified risks, access requirements, and the desired level of security presence.",
        ],
      },
    ],
    note: "All armed security assignments are subject to applicable licensing, commissioning, training, firearm qualification, and legal requirements.",
    cta: {
      title: "When security matters most, choose professional protection.",
      text: `Partner with ${n} for professional armed security guard services in Texas. Contact us today to discuss your security needs and request a confidential security consultation.`,
      button: "Request an Armed Security Quote",
    },
  },
  {
    slug: "mobile-patrol",
    image: "/images/services/foot-and-vehicle-mobile-patrol.png",
    title: "Foot and Vehicle Mobile Patrol",
    headline: "Foot and Vehicle Mobile Security Patrol Services in Houston, TX",
    seo: {
      title: "Mobile Patrol Security in Houston, TX",
      description:
        "Scheduled and random foot and vehicle security patrols across Houston and Fort Bend County, with documented patrol reports. Request a free patrol quote.",
    },
    tagline: "Active Security Monitoring. Visible Deterrence. Reliable Property Protection.",
    summary:
      "Scheduled and randomized vehicle and on-foot patrols that give properties a flexible, documented security presence.",
    icon: "car",
    overview: [
      "Not every property requires a full-time stationary security officer. Some properties benefit from a flexible security solution that combines scheduled patrols, visible vehicle presence, and detailed property inspections.",
      `At ${n}, our foot and vehicle mobile patrol services provide an effective way to monitor properties, deter suspicious activity, identify potential security concerns, and help maintain safer environments. Our patrol officers conduct scheduled and assigned patrols throughout designated properties, buildings, parking areas, and surrounding premises.`,
    ],
    groupsTitle: "Our mobile patrol services include",
    groups: [
      {
        title: "Scheduled Vehicle Patrols",
        items: [
          "Scheduled security patrols of designated properties.",
          "Visible security vehicle presence.",
          "Monitoring of parking lots and driveways.",
          "Observation of suspicious persons and vehicles.",
          "Identification of potential security vulnerabilities.",
          "Documentation of patrol activity.",
        ],
      },
      {
        title: "Commercial Property Patrols",
        items: [
          "Office building exterior inspections.",
          "Shopping center and retail property patrols.",
          "Business park security monitoring.",
          "Warehouse and distribution facility patrols.",
          "Parking lot and perimeter monitoring.",
          "After-hours property security checks.",
        ],
      },
      {
        title: "Residential Community Patrols",
        items: [
          "Apartment complex patrols.",
          "Condominium and residential community patrols.",
          "Gated community security checks.",
          "Monitoring of common areas and parking facilities.",
          "Reporting of disturbances and property concerns.",
        ],
      },
      {
        title: "Construction Site Vehicle Patrols",
        items: [
          "Monitoring of construction site perimeters.",
          "Scheduled inspections of designated areas.",
          "Observation of stored equipment and materials.",
          "Identification of unauthorized access.",
          "Overnight and weekend patrol coverage.",
        ],
      },
      {
        title: "Lock-Up and Opening Patrols",
        items: [
          "Scheduled after-hours property checks.",
          "Verification of designated doors and gates.",
          "Observation of windows and access points.",
          "Identification and reporting of unsecured areas.",
          "Opening and closing security checks, when included in the service agreement.",
        ],
      },
      {
        title: "Foot Patrols",
        intro:
          "Vehicle patrols provide broad property coverage, while foot patrols let officers observe areas that are not easily accessible by vehicle.",
        items: [
          "Interior building patrols.",
          "Exterior building inspections.",
          "Parking garage inspections.",
          "Stairwell and hallway monitoring.",
          "Common-area security checks.",
          "Perimeter and fence-line inspections.",
          "Restricted-area monitoring.",
          "Reporting of maintenance and safety concerns.",
        ],
      },
    ],
    sections: [
      {
        title: "Random and scheduled patrol options",
        paragraphs: [
          "Predictable patrol patterns may reduce the effectiveness of a security program. Depending on the client's requirements, we develop patrol schedules that incorporate designated inspection intervals and varied patrol times.",
        ],
        listIntro: "Available options may include:",
        items: [
          "Scheduled patrol visits.",
          "Randomized patrol intervals.",
          "Multiple daily security checks.",
          "Overnight patrol coverage.",
          "Weekend and holiday patrols.",
          "Temporary patrol assignments.",
          "Recurring patrol contracts.",
        ],
        after: ["Specific patrol frequency and coverage will be established in the service agreement."],
      },
      {
        title: "Patrol reporting and documentation",
        paragraphs: [
          "Accountability is an important part of our mobile patrol program. Our patrol officers document relevant observations and security activities, giving clients greater visibility into the condition of their properties.",
        ],
        listIntro: "Reports may include:",
        items: [
          "Date and time of patrol.",
          "Property inspection details and areas inspected.",
          "Observations of suspicious activity.",
          "Identified safety or security concerns.",
          "Unsecured doors, gates, or access points.",
          "Incident reports and photographs when appropriate.",
          "Notifications made to property representatives.",
        ],
      },
      {
        title: "Properties we patrol",
        items: [
          "Shopping centers and retail plazas.",
          "Apartment complexes and residential communities.",
          "Office buildings and business parks.",
          "Industrial facilities and warehouses.",
          "Construction sites.",
          "Parking garages and parking lots.",
          "Vacant commercial properties.",
          "Hotels and hospitality facilities.",
        ],
      },
      {
        title: "Flexible security without full-time on-site staffing",
        paragraphs: [
          "Mobile patrol services can provide an economical alternative or supplement to dedicated on-site security coverage. Clients can select patrol frequency and inspection requirements based on property size, operational hours, security concerns, and budget.",
        ],
      },
    ],
    cta: {
      title: "Your property deserves attention, even after hours.",
      text: `Choose ${n} for dependable foot and vehicle mobile patrol services in Texas. Contact us today to develop a mobile patrol program for your property.`,
      button: "Request Mobile Patrol Services",
    },
  },
  {
    slug: "personal-protection",
    image: "/images/services/personal-protection-officers.png",
    title: "Personal Protection Officers",
    headline: "Professional Personal Protection Officer Services in Houston, TX",
    seo: {
      title: "Personal Protection Officers in Houston, TX",
      description:
        "Discreet personal and executive protection officers in Houston for business leaders, public figures and families. Request a confidential consultation.",
    },
    tagline: "Discreet Protection. Professional Conduct. Personal Security.",
    summary:
      "Dedicated, discreet protection for executives, public figures and individuals with elevated security concerns.",
    icon: "user-check",
    overview: [
      "Personal safety is a priority, particularly for individuals who face elevated security concerns because of their professional responsibilities, public visibility, personal circumstances, or business activities.",
      `At ${n}, we provide professional personal protection services for individuals seeking a dedicated security presence, designed around their security requirements, travel arrangements, schedules, public appearances, and identified safety concerns.`,
      "Personal protection involves more than simply assigning an officer. It requires professionalism, discretion, communication, situational awareness, and careful coordination. Our objective is to help clients conduct their daily activities with greater confidence while maintaining an appropriate security presence.",
    ],
    groupsTitle: "Our personal protection services include",
    groups: [
      {
        title: "Executive Protection",
        items: [
          "Personal security services for business executives and corporate leadership.",
          "Security coverage during business meetings and corporate functions.",
          "Assistance with arrival and departure arrangements.",
          "Coordination of security requirements with authorized representatives.",
        ],
      },
      {
        title: "Personal Security Detail",
        items: [
          "Dedicated personal protection coverage.",
          "Security support for individuals with elevated security concerns.",
          "Protection during scheduled activities and appointments.",
          "Coordination with clients and designated representatives.",
        ],
      },
      {
        title: "Travel and Transportation Security",
        items: [
          "Personal protection during business travel.",
          "Security accompaniment during scheduled transportation.",
          "Airport arrival and departure assistance.",
          "Security coverage during hotel stays.",
        ],
      },
      {
        title: "Event and Public Appearance Protection",
        items: [
          "Personal protection during public appearances.",
          "Protection during private, corporate, and social events.",
          "Security support during conferences and meetings.",
          "Coordination with event organizers.",
          "Monitoring of designated access and departure areas.",
        ],
      },
      {
        title: "Residential and Personal Security",
        items: [
          "Personal protection coverage at designated residences.",
          "Security accompaniment during daily activities.",
          "Protection arrangements for family-related activities.",
          "Coordination with household representatives where authorized.",
        ],
      },
      {
        title: "Temporary and Contract Protection",
        items: [
          "Short-term personal protection assignments.",
          "Temporary security details for special events or trips.",
          "Extended protection arrangements based on client requirements.",
        ],
      },
    ],
    sections: [
      {
        title: "A personalized approach to protection",
        paragraphs: [
          "Every personal protection assignment is different. We begin by understanding the client's specific concerns, schedule, environment, and desired level of security coverage.",
        ],
        listIntro: "Our service planning may consider:",
        items: [
          "The client's daily activities and schedule.",
          "The nature of identified security concerns.",
          "Locations and venues requiring protection.",
          "Travel and transportation requirements.",
          "Duration of the assignment.",
          "Desired level of discretion.",
          "Coordination with the client's representatives.",
        ],
        after: [
          "Whether you need protection for a single event, a specific business trip, or an ongoing assignment, we offer flexible arrangements, subject to availability and applicable licensing requirements.",
        ],
      },
      {
        title: "Professionalism, discretion, and confidentiality",
        paragraphs: [
          "Personal protection often involves access to sensitive personal and professional information. We respect our clients' privacy and maintain appropriate professional boundaries.",
        ],
        listIntro: "Our service standards emphasize:",
        items: [
          "Discretion and professional appearance.",
          "Respectful client interaction.",
          "Confidential handling of client information.",
          "Situational awareness and responsible decision-making.",
          "Professional communication.",
          "Compliance with applicable Texas laws and licensing requirements.",
        ],
      },
      {
        title: "Who can benefit from personal protection?",
        items: [
          "Corporate executives and business owners.",
          "High-profile professionals and public figures.",
          "Visiting executives and dignitaries.",
          "Individuals with elevated personal security concerns.",
          "Clients requiring event-related personal protection.",
          "Individuals seeking security during business or personal travel.",
        ],
      },
    ],
    cta: {
      title: "Your safety deserves professional attention.",
      text: `Choose ${n} for professional personal protection services in Texas. Contact us to discuss your security requirements and arrange a confidential consultation.`,
      button: "Request a Personal Protection Consultation",
    },
  },
  {
    slug: "fire-watch",
    image: "/images/services/fire-watch-security.png",
    title: "Fire Watch Security",
    headline: "Professional Fire Watch Security Services in Houston, TX",
    seo: {
      title: "Fire Watch Security Guards in Houston, TX",
      description:
        "Trained fire watch guards in Houston for fire alarm or sprinkler outages, hot work and construction sites, with documented rounds. Request fire watch.",
    },
    tagline: "Vigilant Monitoring. Early Detection. Responsible Reporting.",
    summary:
      "Trained fire watch personnel who monitor, document and report during fire protection system impairments and hot work.",
    icon: "flame",
    overview: [
      "Fire safety is a critical responsibility for every property owner, facility manager, contractor, and business operator. When fire alarm systems, detection equipment, sprinkler systems, or other required fire protection systems become impaired or unavailable, additional fire watch measures may be necessary to help protect occupants and property.",
      `${n} fire watch personnel monitor designated areas, observe potential fire hazards, identify signs of smoke or fire, and promptly communicate emergencies to the appropriate emergency response authorities. We work with property owners, facility managers, contractors, and other responsible parties to establish coverage based on applicable requirements and the conditions of each assignment.`,
    ],
    groupsTitle: "Our fire watch services include",
    groups: [
      {
        title: "Commercial Building Fire Watch",
        items: [
          "Fire watch coverage for office buildings and commercial properties.",
          "Observation of designated fire-risk areas.",
          "Identification and reporting of smoke or unusual conditions.",
          "Scheduled fire watch patrols.",
        ],
      },
      {
        title: "Fire Alarm System Impairment Watch",
        items: [
          "Coverage during designated fire alarm system outages.",
          "Monitoring of affected areas for signs of smoke, heat, or fire.",
          "Immediate reporting of suspected fire conditions.",
          "Coordination with facility management and responsible fire safety personnel.",
        ],
      },
      {
        title: "Sprinkler System Impairment Fire Watch",
        items: [
          "Monitoring during designated sprinkler system impairments.",
          "Patrols of affected property areas.",
          "Monitoring of designated high-risk locations.",
          "Communication with designated property representatives.",
        ],
      },
      {
        title: "Construction Site Fire Watch",
        items: [
          "Fire watch coverage at construction and renovation projects.",
          "Observation of potential ignition hazards in designated work areas.",
          "Fire watch during qualifying hot-work activities when required.",
          "Monitoring of designated material storage areas.",
        ],
      },
      {
        title: "Industrial and Warehouse Fire Watch",
        items: [
          "Fire watch coverage for industrial facilities, warehouses, and storage facilities.",
          "Observation of designated equipment and work areas.",
          "Inspection of designated fire-risk locations.",
          "Reporting of unsafe conditions.",
        ],
      },
      {
        title: "Residential and Multi-Unit Property Fire Watch",
        items: [
          "Fire watch coverage for apartment communities.",
          "Monitoring of common areas and designated building sections.",
          "Coverage during qualifying fire protection system impairments.",
          "Communication with property management.",
        ],
      },
    ],
    sections: [
      {
        title: "Fire watch patrol and monitoring procedures",
        paragraphs: [
          "An effective fire watch program requires consistent observation, timely communication, and accurate documentation.",
        ],
        listIntro: "Depending on the assignment and applicable fire code requirements, our services may include:",
        items: [
          "Continuous or prescribed patrol coverage.",
          "Observation for smoke, fire, unusual odors, and hazardous conditions.",
          "Verification of designated inspection locations.",
          "Maintenance of fire watch logs.",
          "Immediate notification of emergency services when fire or smoke is detected.",
          "Documentation of incidents and corrective actions reported.",
        ],
        after: [
          "The required patrol frequency, staffing, and coverage are established in accordance with applicable fire code requirements and directions from the authority having jurisdiction.",
        ],
      },
      {
        title: "Fire watch for temporary system outages",
        paragraphs: [
          "Unexpected equipment failures and scheduled maintenance can interrupt normal fire protection operations. When a required system becomes impaired, a property may need additional monitoring until the system is restored or other approved measures are implemented.",
        ],
        listIntro: "We coordinate fire watch coverage for situations involving:",
        items: [
          "Fire alarm system maintenance.",
          "Sprinkler system repairs.",
          "Fire detection system outages.",
          "Fire protection equipment maintenance.",
          "Construction and renovation projects.",
          "Other designated fire safety situations.",
        ],
      },
      {
        title: "Our commitment to fire safety",
        listIntro: "Our personnel support the property's fire safety arrangements with:",
        items: [
          "Alertness and consistent observation.",
          "Prompt emergency notification.",
          "Accurate fire watch documentation.",
          "Compliance with applicable fire safety requirements.",
          "Coordination with property management and emergency personnel.",
        ],
      },
    ],
    note: "Fire watch security personnel provide monitoring and notification services. They do not replace firefighters, fire protection technicians, fire alarm systems, sprinkler systems, or other required fire protection measures. Fire watch coverage must meet the requirements established by the applicable fire code and authority having jurisdiction.",
    cta: {
      title: "Don't leave fire safety to chance.",
      text: `Choose ${n} for dependable fire watch security services in Texas. Contact us today to discuss your fire watch requirements and arrange coverage.`,
      button: "Request Fire Watch Services",
    },
  },
  {
    slug: "emergency-response",
    image: "/images/services/emergency-response-security.png",
    title: "Emergency Response Security",
    headline: "Emergency Response Security Services in Houston, TX",
    seo: {
      title: "Emergency Security Response in Houston, TX",
      description:
        "Short-notice emergency security in Houston after break-ins, damage, alarm failures or other incidents. Call 24/7 to get officers on your property.",
    },
    tagline: "Rapid Coordination. Professional Security Support. Prepared Response.",
    summary:
      "Short-notice security coverage after break-ins, damage, system failures and other unexpected incidents.",
    icon: "siren",
    overview: [
      "Unexpected emergencies can disrupt business operations, threaten property, and place employees, residents, visitors, and customers at risk.",
      `${n} emergency response security services provide professional security support during unexpected incidents, urgent property concerns, and situations requiring additional coverage. Emergencies require prompt communication, sound judgment, coordination, and an organized response.`,
      "Our personnel help clients manage the security aspects of unexpected situations, coordinating with emergency services, property management, and other authorized personnel when necessary, to help maintain a safe and controlled environment while supporting the client's established emergency procedures.",
    ],
    groupsTitle: "Our emergency response services include",
    groups: [
      {
        title: "Emergency Security Dispatch and Deployment",
        items: [
          "Coordination of available security personnel for urgent assignments.",
          "Temporary security coverage for affected properties.",
          "Assistance with securing designated areas.",
          "Communication with client representatives.",
          "Coordination of additional security coverage when required.",
        ],
        note: "Emergency deployment times depend on location, staffing availability, assignment requirements, and prevailing conditions.",
      },
      {
        title: "Property Emergency Security",
        items: [
          "Temporary coverage following break-ins, attempted burglaries, and other property incidents.",
          "Monitoring of damaged or compromised access points.",
          "Protection of designated areas following property damage.",
          "Security coverage during emergency repairs.",
          "Prevention and reporting of unauthorized entry.",
        ],
      },
      {
        title: "Disturbance and Incident Response",
        items: [
          "Security response to reported disturbances.",
          "Observation and reporting of suspicious activity.",
          "Assistance with maintaining safe separation where appropriate.",
          "Notification of law enforcement when necessary.",
          "Incident documentation and reporting.",
        ],
      },
      {
        title: "Evacuation and Emergency Scene Support",
        items: [
          "Directing occupants toward designated evacuation routes.",
          "Monitoring of designated evacuation areas.",
          "Maintaining clear access for emergency personnel.",
          "Security monitoring of evacuated properties.",
          "Restricting access to designated hazardous areas.",
        ],
      },
      {
        title: "After-Hours Emergency Security",
        items: [
          "Emergency security coverage for commercial properties.",
          "Temporary overnight security assignments.",
          "Security support following break-ins or vandalism.",
          "Temporary coverage during equipment failures or operational disruptions.",
        ],
      },
      {
        title: "Business Continuity Security Support",
        intro:
          "Unexpected incidents may require businesses to continue operating under temporary or unusual conditions.",
        items: [
          "Temporary replacement security coverage.",
          "Additional security personnel for affected locations.",
          "Monitoring of restricted access areas.",
          "Temporary entrance and exit monitoring.",
          "Coordination with designated management personnel.",
        ],
      },
      {
        title: "Emergency Fire Watch Deployment",
        intro:
          "When a fire safety situation requires additional monitoring, we can coordinate available fire watch personnel to support the property's approved fire watch arrangements during fire alarm or sprinkler system impairments, subject to applicable fire code requirements and personnel availability.",
        items: [],
      },
    ],
    sections: [
      {
        title: "Situations that may require emergency security",
        items: [
          "Break-ins and attempted burglaries.",
          "Vandalism and property damage.",
          "Unauthorized access incidents.",
          "Security system failures.",
          "Fire alarm or sprinkler system impairments.",
          "Building damage following severe weather.",
          "Unexpected loss of on-site security personnel.",
          "Disturbances at commercial or residential properties.",
          "Temporary security vulnerabilities.",
        ],
      },
      {
        title: "Our emergency response approach",
        paragraphs: [
          "An effective emergency security response requires preparation, communication, and coordination.",
        ],
        points: [
          {
            term: "Assessment",
            text: "Understanding the reported situation and identifying the immediate security requirements.",
          },
          {
            term: "Coordination",
            text: "Communicating with the client, designated representatives, and appropriate emergency services.",
          },
          {
            term: "Deployment",
            text: "Assigning available qualified security personnel based on the nature and location of the assignment.",
          },
          {
            term: "Security coverage",
            text: "Monitoring designated areas, controlling authorized access, and supporting established emergency procedures.",
          },
          {
            term: "Documentation",
            text: "Recording relevant observations, actions taken, notifications, and incidents.",
          },
          {
            term: "Follow-up",
            text: "Communicating relevant developments to the client and designated representatives.",
          },
        ],
      },
      {
        title: "Flexible emergency security arrangements",
        paragraphs: ["Emergencies do not always occur during normal business hours. We can discuss arrangements for:"],
        items: [
          "Scheduled emergency security coverage.",
          "After-hours security support.",
          "Temporary security assignments.",
          "Short-notice security staffing, subject to availability.",
          "Additional security personnel for qualifying incidents.",
          "Ongoing emergency coverage arrangements.",
        ],
        after: [
          "For clients with recurring needs, we can also discuss advance emergency security plans and response coordination procedures.",
        ],
      },
    ],
    note: "Security personnel are not a replacement for police officers, firefighters, emergency medical technicians, or other public emergency services. When an incident involves an immediate threat to life, serious injury, fire, or a medical emergency, call 911 without delay. Our role is to provide security support within the scope of our training, authority, and contracted responsibilities.",
    cta: {
      title: "When the unexpected happens, be prepared.",
      text: `Choose ${n} for professional emergency response security support in Texas. Contact us to discuss your emergency security requirements and establish a security support arrangement.`,
      button: "Request Emergency Security Support",
    },
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

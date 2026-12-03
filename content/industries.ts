/**
 * Industries served. Each entry becomes /industries/[slug].
 * `services` lists related service slugs from content/services.ts.
 */

import { stock } from "./images";
import type { CallToAction, ContentSection } from "./services";
import { site } from "./site";

export type IndustryIcon =
  | "building"
  | "home"
  | "hard-hat"
  | "factory"
  | "fuel"
  | "flask"
  | "graduation-cap"
  | "shopping-bag"
  | "hospital"
  | "hotel"
  | "landmark"
  | "warehouse"
  | "church"
  | "ticket";

export interface Industry {
  slug: string;
  /** Photo URL used on cards and page headers. */
  image: string;
  /** Short name used in navigation and cards. */
  title: string;
  /** Page heading (H1). */
  headline: string;
  /** Search result title (before \" | Elite Guards\") and meta description. */
  seo: { title: string; description: string };
  tagline: string;
  icon: IndustryIcon;
  /** One-line summary for cards and meta descriptions. */
  summary: string;
  overview: string[];
  offeringsTitle: string;
  offerings: string[];
  facilitiesTitle: string;
  facilities: string[];
  sections: ContentSection[];
  cta: CallToAction;
  /** Related service slugs. */
  services: string[];
}

const n = site.name;

export const industries: Industry[] = [
  {
    slug: "commercial",
    image: stock("1497366216548-37526070297c"),
    title: "Commercial Properties",
    headline: "Commercial Security Guard Services in Houston, TX",
    seo: {
      title: "Commercial Security Guards in Houston, TX",
      description:
        "Security guards for Houston offices, business parks and multi-tenant buildings: lobby security, access control, patrols and after-hours cover. Get a quote.",
    },
    tagline: "Protecting Businesses, Employees, Customers, and Commercial Properties.",
    icon: "building",
    summary: "Security for offices, business parks, plazas and multi-tenant buildings.",
    overview: [
      "Your business is more than a building. It represents your employees, customers, investments, operations, and reputation.",
      `${n} provides professional commercial security guard services designed to help businesses maintain safer working environments, protect property, monitor access, and deter unauthorized activity.`,
      "Commercial properties have unique security requirements depending on their size, location, operating hours, and business activities. Our solutions can be customized for single-location businesses, corporate offices, commercial developments, business parks, and large multi-tenant properties.",
    ],
    offeringsTitle: "Our commercial security solutions",
    offerings: [
      "Unarmed and armed security guard services.",
      "Lobby and reception security.",
      "Employee and visitor access control.",
      "Contractor and vendor monitoring.",
      "Building and perimeter patrols.",
      "Parking lot security.",
      "Foot and vehicle mobile patrols.",
      "After-hours security coverage.",
      "Opening and closing procedures.",
      "Emergency security support.",
      "Fire watch services.",
    ],
    facilitiesTitle: "Commercial properties we serve",
    facilities: [
      "Corporate office buildings.",
      "Business parks.",
      "Professional office complexes.",
      "Commercial developments.",
      "Financial and business facilities.",
      "Multi-tenant buildings.",
      "Medical office buildings.",
      "Shopping and commercial plazas.",
      "Distribution and logistics facilities.",
    ],
    sections: [
      {
        title: "Why commercial businesses choose professional security",
        paragraphs: [
          "A professional security presence can help discourage unauthorized activity, improve visitor management, support established property procedures, and provide an additional layer of security for employees and visitors.",
        ],
      },
    ],
    cta: {
      title: "Let us help protect your business.",
      text: `Contact ${n} to request a commercial property security assessment.`,
      button: "Request Commercial Security Services",
    },
    services: ["unarmed-security-guards", "armed-security-guards", "mobile-patrol", "fire-watch", "emergency-response"],
  },
  {
    slug: "residential",
    image: stock("1545324418-cc1a3fa10c00"),
    title: "Residential Communities",
    headline: "Residential Security Guard Services in Houston, TX",
    seo: {
      title: "Apartment & HOA Security in Houston, TX",
      description:
        "Security for Houston-area apartments, gated communities, condos and HOAs: gate and access control, patrols and courteous officers. Request a free assessment.",
    },
    tagline: "Helping Create Safer Residential Communities.",
    icon: "home",
    summary: "Security for apartments, gated communities, condominiums and HOAs.",
    overview: [
      "Residents deserve to feel comfortable in the communities they call home.",
      `${n} provides professional residential security services for apartment complexes, condominiums, gated communities, townhome developments, and private residential properties.`,
      "Our services help property managers and homeowners' associations maintain an orderly environment, monitor access, discourage unauthorized activity, and address property security concerns.",
    ],
    offeringsTitle: "Our residential security services",
    offerings: [
      "Unarmed security officers.",
      "Armed security assignments when appropriate.",
      "Gated community access monitoring.",
      "Visitor and guest management.",
      "Vehicle and foot patrols.",
      "Parking lot security.",
      "Common-area monitoring.",
      "Amenity and pool-area security.",
      "After-hours patrols.",
      "Incident reporting.",
      "Emergency security coverage.",
    ],
    facilitiesTitle: "Residential properties we serve",
    facilities: [
      "Apartment complexes.",
      "Luxury apartment communities.",
      "Gated residential communities.",
      "Condominiums.",
      "Townhome developments.",
      "Homeowners' associations.",
      "Private residential estates.",
      "Senior living communities, subject to facility requirements.",
    ],
    sections: [
      {
        title: "Security for property managers and HOAs",
        paragraphs: [
          "We work with property managers and authorized community representatives to develop security coverage based on community size, access requirements, resident concerns, and operating schedules.",
        ],
      },
    ],
    cta: {
      title: "Your community. Our security commitment.",
      text: `Contact ${n} to develop a residential security program.`,
      button: "Request Residential Security Services",
    },
    services: ["unarmed-security-guards", "armed-security-guards", "mobile-patrol", "fire-watch", "emergency-response"],
  },
  {
    slug: "construction",
    image: stock("1541888946425-d81bb19240f5"),
    title: "Construction Sites",
    headline: "Construction Site Security Guard Services in Houston, TX",
    seo: {
      title: "Construction Site Security in Houston, TX",
      description:
        "Construction site security in Houston: access control, overnight and weekend guards, patrols and theft deterrence for equipment and materials. Get a quote.",
    },
    tagline: "Protecting Construction Projects, Equipment, Materials, and Property.",
    icon: "hard-hat",
    summary: "Access control, patrols and overnight coverage for active projects.",
    overview: [
      "Construction sites often contain valuable equipment, tools, materials, and machinery, with multiple contractors, vendors, subcontractors, and delivery vehicles entering and leaving throughout the day.",
      `${n} provides construction site security services designed to help contractors, developers, builders, and construction management companies protect their projects. Our officers provide access monitoring, perimeter observation, patrols, and reporting to help reduce unauthorized access, theft, vandalism, and property damage.`,
    ],
    offeringsTitle: "Our construction security services",
    offerings: [
      "Construction site access control.",
      "Contractor and subcontractor verification.",
      "Visitor and delivery monitoring.",
      "Equipment and material security.",
      "Perimeter and fence-line patrols.",
      "Overnight security guard coverage.",
      "Armed security assignments when appropriate.",
      "Foot and vehicle mobile patrols.",
      "Fire watch services.",
      "Emergency security coverage.",
      "Incident reporting and documentation.",
    ],
    facilitiesTitle: "Construction projects we serve",
    facilities: [
      "Commercial construction.",
      "Residential developments.",
      "Apartment construction.",
      "Industrial construction.",
      "Infrastructure projects.",
      "Road and utility construction.",
      "Renovation and remodeling projects.",
      "Large-scale development projects.",
      "Vacant and partially completed properties.",
    ],
    sections: [
      {
        title: "Day, night, weekend, and holiday coverage",
        paragraphs: [
          "Construction sites may face different security risks outside normal working hours. We offer flexible coverage arrangements based on project schedules, property conditions, and identified security requirements.",
        ],
      },
    ],
    cta: {
      title: "Protect your project from day one to completion.",
      text: `Contact ${n} for a construction site security proposal.`,
      button: "Request Construction Security Services",
    },
    services: ["unarmed-security-guards", "armed-security-guards", "mobile-patrol", "fire-watch", "emergency-response"],
  },
  {
    slug: "industrial",
    image: stock("1581091226825-a6a2a5aee158"),
    title: "Industrial Facilities",
    headline: "Industrial Security Guard Services in Houston, TX",
    seo: {
      title: "Industrial Security Guards in Houston, TX",
      description:
        "Security guards for Houston manufacturing plants, processing facilities and industrial parks: gate control, patrols and incident reporting. Free assessment.",
    },
    tagline: "Protecting Industrial Operations, Facilities, Personnel, and Assets.",
    icon: "factory",
    summary: "Security for manufacturing plants, processing sites and industrial parks.",
    overview: [
      "Industrial environments require security programs that understand the importance of facility access, operational continuity, restricted areas, equipment, and employee safety.",
      `${n} provides professional industrial security services for manufacturing plants, processing facilities, production sites, industrial parks, and other commercial industrial properties. Our solutions are designed to complement facility security procedures and help protect designated areas, personnel, and property.`,
    ],
    offeringsTitle: "Our industrial security services",
    offerings: [
      "Unarmed and armed security officers.",
      "Employee and contractor access control.",
      "Visitor and vendor verification.",
      "Vehicle and delivery monitoring.",
      "Restricted-area monitoring.",
      "Facility perimeter patrols.",
      "Foot and vehicle mobile patrols.",
      "Warehouse and equipment monitoring.",
      "After-hours security.",
      "Fire watch services.",
      "Emergency security support.",
      "Incident documentation.",
    ],
    facilitiesTitle: "Industrial facilities we serve",
    facilities: [
      "Manufacturing plants.",
      "Production facilities.",
      "Processing plants.",
      "Industrial warehouses.",
      "Fabrication facilities.",
      "Equipment and machinery facilities.",
      "Industrial parks.",
      "Distribution operations.",
      "Maintenance and service facilities.",
    ],
    sections: [
      {
        title: "Security that supports your operations",
        paragraphs: [
          "We work with authorized facility representatives to understand site-specific requirements, access procedures, operating schedules, and security expectations.",
          "Our personnel can be assigned to designated entrances, restricted areas, patrol routes, and other approved security locations.",
        ],
      },
    ],
    cta: {
      title: "Secure your industrial operations with professional security.",
      text: `Contact ${n} to discuss your industrial facility's security requirements.`,
      button: "Request Industrial Security Services",
    },
    services: ["unarmed-security-guards", "armed-security-guards", "mobile-patrol", "fire-watch", "emergency-response"],
  },
  {
    slug: "petrochemical",
    image: stock("1516937941344-00b4e0337589"),
    title: "Petrochemical Facilities",
    headline: "Petrochemical Security Guard Services in Houston, TX",
    seo: {
      title: "Petrochemical Security Guards in Houston, TX",
      description:
        "Site-specific security for Houston refineries, petrochemical plants and energy facilities: gate access, patrols, fire watch and reporting. Request a quote.",
    },
    tagline: "Professional Security for Critical Industrial and Energy Environments.",
    icon: "fuel",
    summary: "Site-specific security for refineries, plants and energy infrastructure.",
    overview: [
      "Texas is home to major petrochemical, refining, energy, and industrial operations. These facilities require careful security planning, controlled access, and personnel who understand the importance of following established site procedures.",
      `${n} offers professional security services for qualifying petrochemical, energy, refining, and industrial properties, supporting facility security requirements through access monitoring, patrols, observation, reporting, and coordination with authorized facility representatives.`,
    ],
    offeringsTitle: "Our petrochemical security services",
    offerings: [
      "Facility entrance security.",
      "Employee and contractor access monitoring.",
      "Visitor and vendor verification.",
      "Vehicle and delivery monitoring.",
      "Designated perimeter patrols.",
      "Security monitoring of approved restricted areas.",
      "Unarmed security guard services.",
      "Armed security assignments where authorized and appropriate.",
      "Mobile vehicle patrols.",
      "Fire watch monitoring.",
      "Emergency security support.",
      "Security incident reporting.",
    ],
    facilitiesTitle: "Facilities we serve",
    facilities: [
      "Petrochemical plants.",
      "Oil and gas facilities.",
      "Refineries.",
      "Chemical processing facilities.",
      "Energy infrastructure properties.",
      "Industrial storage facilities.",
      "Pipeline-related support facilities.",
      "Industrial terminals.",
      "Energy service and maintenance facilities.",
    ],
    sections: [
      {
        title: "Site-specific security planning",
        paragraphs: [
          "Petrochemical and energy facilities may have strict access requirements, safety procedures, contractor protocols, and operational restrictions. We coordinate security assignments around authorized facility procedures and client requirements.",
          "Personnel assigned to specialized facilities must satisfy applicable client screening, training, access authorization, and site-specific qualifications.",
          "Our security services complement facility safety and emergency management programs. They do not replace process safety, industrial firefighting, hazardous-material response, or specialized technical operations.",
        ],
      },
    ],
    cta: {
      title: "Security solutions for Texas energy and petrochemical operations.",
      text: `Contact ${n} to discuss your facility security requirements.`,
      button: "Request Petrochemical Security Services",
    },
    services: ["unarmed-security-guards", "armed-security-guards", "mobile-patrol", "fire-watch", "emergency-response"],
  },
  {
    slug: "pharmaceutical",
    image: stock("1532187863486-abf9dbad1b69"),
    title: "Pharmaceutical Facilities",
    headline: "Pharmaceutical Security Guard Services in Houston, TX",
    seo: {
      title: "Pharmaceutical Security Guards in Houston, TX",
      description:
        "Controlled-access security for Houston pharmaceutical, biotech and laboratory facilities: visitor screening, patrols and asset protection. Free assessment.",
    },
    tagline: "Protecting Sensitive Facilities, Personnel, and Valuable Assets.",
    icon: "flask",
    summary: "Controlled-access security for pharmaceutical, biotech and lab facilities.",
    overview: [
      "Pharmaceutical and biotechnology facilities require carefully managed security environments. They may contain valuable products, specialized equipment, confidential business information, controlled access areas, research operations, and sensitive materials.",
      `${n} provides professional security services that support the physical security requirements of pharmaceutical companies, laboratories, biotechnology operations, and medical product manufacturers. Our personnel help monitor facility access, observe designated areas, report suspicious activity, and support established security procedures.`,
    ],
    offeringsTitle: "Our pharmaceutical security services",
    offerings: [
      "Facility access control.",
      "Employee and contractor verification.",
      "Visitor registration and monitoring.",
      "Vendor and delivery access monitoring.",
      "Designated restricted-area security.",
      "Perimeter and parking lot patrols.",
      "Warehouse security.",
      "Loading dock monitoring.",
      "Armed or unarmed security coverage as appropriate.",
      "Mobile patrol services.",
      "Fire watch services.",
      "Emergency security support.",
      "Security incident documentation.",
    ],
    facilitiesTitle: "Facilities we serve",
    facilities: [
      "Pharmaceutical manufacturing plants.",
      "Biotechnology facilities.",
      "Research and development facilities.",
      "Medical product manufacturing facilities.",
      "Pharmaceutical warehouses.",
      "Laboratory buildings.",
      "Distribution and logistics facilities.",
      "Medical supply storage facilities.",
    ],
    sections: [
      {
        title: "Supporting controlled facility environments",
        paragraphs: [
          "We recognize the importance of confidentiality, access authorization, personnel accountability, and established facility procedures. Our security personnel can work within client-approved access control and visitor management processes.",
          "Specialized operational, laboratory, manufacturing, and regulatory responsibilities remain with appropriately qualified facility personnel.",
        ],
      },
    ],
    cta: {
      title: "Protect your facility and your valuable operations.",
      text: `Contact ${n} to discuss pharmaceutical and biotechnology security solutions.`,
      button: "Request Pharmaceutical Security Services",
    },
    services: ["unarmed-security-guards", "armed-security-guards", "mobile-patrol", "fire-watch", "emergency-response"],
  },
  {
    slug: "schools",
    image: stock("1562774053-701939374585"),
    title: "Schools and Educational Institutions",
    headline: "School Security Guard Services in Houston, TX",
    seo: {
      title: "School Security Guards in Houston, TX",
      description:
        "School security guards in Houston for campuses and colleges: visitor management, access control and event security for safer learning. Free assessment.",
    },
    tagline: "Supporting Safer Learning Environments for Students, Faculty, and Visitors.",
    icon: "graduation-cap",
    summary: "Campus access, visitor management and event security for schools and colleges.",
    overview: [
      "Schools and educational institutions have a responsibility to provide environments where students, teachers, administrators, staff, and visitors can focus on education and daily activities.",
      `${n} provides professional school and educational facility security services designed to support campus security procedures, access management, visitor monitoring, and general property protection.`,
      "School security requires professionalism, sound judgment, appropriate communication, and sensitivity to the educational environment. Our services complement school administration, established emergency procedures, and existing campus safety programs.",
    ],
    offeringsTitle: "Our school security services",
    offerings: [
      "Unarmed school security officers.",
      "Armed security assignments when authorized and appropriate.",
      "Main entrance monitoring.",
      "Visitor and contractor management.",
      "Campus access control.",
      "Parking lot security.",
      "Foot and vehicle patrols.",
      "After-hours campus security.",
      "Athletic, function, and event security.",
      "Emergency evacuation support.",
      "Incident reporting and documentation.",
    ],
    facilitiesTitle: "Educational facilities we serve",
    facilities: [
      "Public, private, and charter schools.",
      "Elementary, middle, and high schools.",
      "Colleges and universities.",
      "Technical and vocational schools.",
      "Educational administration buildings.",
      "Private learning institutions.",
      "Training centers.",
    ],
    sections: [
      {
        title: "School security with professional standards",
        paragraphs: [
          "Educational environments require additional care when selecting and assigning security personnel.",
        ],
        listIntro: "Depending on client requirements and applicable law, school assignments may involve:",
        items: [
          "Appropriate background screening.",
          "Required security licensing and qualifications.",
          "Campus-specific orientation.",
          "Visitor management procedures.",
          "Student privacy awareness.",
          "Emergency procedure familiarization.",
          "Coordination with school administrators.",
          "Compliance with applicable education and safety requirements.",
        ],
        after: [
          "We work with authorized school representatives to establish appropriate security coverage and communication procedures.",
        ],
      },
      {
        title: "Supporting school events and after-hours activities",
        items: [
          "Sporting events.",
          "Graduation ceremonies.",
          "School functions.",
          "Parent and community meetings.",
          "Evening programs.",
          "Campus activities.",
          "Summer programs.",
        ],
      },
    ],
    cta: {
      title: "Security that supports the learning environment.",
      text: `Contact ${n} to discuss security services for your school or educational institution.`,
      button: "Request School Security Services",
    },
    services: ["unarmed-security-guards", "armed-security-guards", "mobile-patrol", "emergency-response"],
  },
  {
    slug: "retail",
    image: stock("1441986300917-64674bd600d8"),
    title: "Retail and Shopping Centers",
    headline: "Retail Security Guard Services in Houston, TX",
    seo: {
      title: "Retail Security Guards in Houston, TX",
      description:
        "Retail security guards in Houston for stores, malls and shopping plazas: visible, customer-friendly officers who help deter theft. Request a free quote.",
    },
    tagline: "Protecting Retail Businesses, Customers, Employees, and Merchandise.",
    icon: "shopping-bag",
    summary: "Visible, customer-friendly security for stores, malls and retail plazas.",
    overview: [
      "Retail businesses operate in environments where customer service, employee safety, merchandise protection, and property security must work together.",
      `${n} provides professional retail security guard services designed to help discourage theft, monitor suspicious activity, manage access, and support a safe shopping environment. From individual stores to large shopping centers, our programs are customized to the property's size, business hours, customer traffic, and security requirements.`,
    ],
    offeringsTitle: "Our retail security services",
    offerings: [
      "Unarmed retail security officers.",
      "Armed security where appropriate.",
      "Shopping center security.",
      "Store entrance and exit monitoring.",
      "Parking lot patrols.",
      "Foot and vehicle mobile patrols.",
      "Employee and visitor monitoring.",
      "After-hours property security.",
      "Incident observation and reporting.",
      "Special sales and holiday security.",
      "Emergency security support.",
      "Temporary security coverage.",
    ],
    facilitiesTitle: "Retail locations we serve",
    facilities: [
      "Shopping malls and shopping centers.",
      "Retail plazas and strip malls.",
      "Grocery stores and supermarkets.",
      "Department stores.",
      "Convenience stores.",
      "Big-box retailers.",
      "Furniture and electronics stores.",
      "Outlet centers.",
      "Retail warehouses.",
    ],
    sections: [
      {
        title: "Professional retail security",
        paragraphs: [
          "Our officers emphasize visibility, customer courtesy, observation, and communication. Security personnel may assist with identifying suspicious activity, monitoring designated areas, reporting suspected theft, and coordinating with management and law enforcement when appropriate.",
          "Our security officers operate within their legal authority and client-approved procedures.",
        ],
      },
    ],
    cta: {
      title: "Give your customers and employees greater peace of mind.",
      text: `Contact ${n} for customized retail security coverage.`,
      button: "Request Retail Security Services",
    },
    services: ["unarmed-security-guards", "armed-security-guards", "mobile-patrol", "emergency-response"],
  },
  {
    slug: "healthcare",
    image: stock("1519494026892-80bbd2d6fd0d"),
    title: "Healthcare Facilities",
    headline: "Healthcare Security Guard Services in Houston, TX",
    seo: {
      title: "Hospital & Clinic Security in Houston, TX",
      description:
        "Healthcare security in Houston for hospitals, clinics and medical buildings: patient-aware officers for entrances, parking and visitors. Free assessment.",
    },
    tagline: "Supporting Safer Healthcare Environments.",
    icon: "hospital",
    summary: "Patient-aware security for hospitals, clinics and medical buildings.",
    overview: [
      "Healthcare facilities operate around the clock and serve patients, families, medical professionals, vendors, and visitors.",
      `${n} provides professional healthcare security services designed to support access management, property monitoring, visitor procedures, and general facility security. Healthcare security requires patience, professionalism, discretion, and sensitivity to individuals who may be experiencing stressful situations.`,
    ],
    offeringsTitle: "Our healthcare security services",
    offerings: [
      "Hospital entrance security.",
      "Visitor access monitoring.",
      "Reception and lobby security.",
      "Parking garage patrols.",
      "Emergency department security support.",
      "Medical office building security.",
      "Employee and contractor monitoring.",
      "Foot and vehicle patrols.",
      "After-hours security.",
      "Restricted-area monitoring.",
      "Incident reporting.",
      "Emergency security coordination.",
    ],
    facilitiesTitle: "Healthcare facilities we serve",
    facilities: [
      "Hospitals and medical centers.",
      "Emergency care facilities.",
      "Urgent care clinics.",
      "Medical office buildings.",
      "Outpatient facilities.",
      "Specialty medical clinics.",
      "Rehabilitation facilities.",
      "Medical laboratories.",
      "Healthcare administration facilities.",
    ],
    sections: [
      {
        title: "Security that respects the healthcare environment",
        paragraphs: [
          "We emphasize professional communication, confidentiality awareness, patient dignity, and compliance with applicable facility requirements.",
          "Our security personnel support facility security procedures but do not perform clinical, medical, or patient-care functions.",
        ],
      },
    ],
    cta: {
      title: "Support your facility with professional security.",
      text: `Contact ${n} to discuss healthcare security services.`,
      button: "Request Healthcare Security Services",
    },
    services: ["unarmed-security-guards", "mobile-patrol", "fire-watch", "emergency-response"],
  },
  {
    slug: "hospitality",
    image: stock("1566073771259-6a8506099945"),
    title: "Hospitality and Hotels",
    headline: "Hotel and Hospitality Security Services in Houston, TX",
    seo: {
      title: "Hotel Security Guards in Houston, TX",
      description:
        "Hotel security guards in Houston: discreet, guest-focused officers for lobbies, parking, events and overnight patrols at hotels and resorts. Get a quote.",
    },
    tagline: "Professional Security for Hotels, Guests, Employees, and Visitors.",
    icon: "hotel",
    summary: "Discreet, guest-focused security for hotels, resorts and venues.",
    overview: [
      "Hotels and hospitality properties must provide welcoming environments while maintaining appropriate security standards.",
      `${n} offers professional hotel and hospitality security services designed to help protect guests, employees, property, and business operations. Our personnel provide a visible presence while supporting hotel management, guest access procedures, property monitoring, and incident reporting.`,
    ],
    offeringsTitle: "Our hospitality security services",
    offerings: [
      "Hotel lobby security.",
      "Entrance and exit monitoring.",
      "Guest and visitor access monitoring.",
      "Parking lot security.",
      "Foot and vehicle patrols.",
      "Pool and amenity-area monitoring.",
      "Conference and meeting security.",
      "Restaurant and bar-area security support.",
      "Event security.",
      "Overnight hotel security.",
      "Emergency security support.",
      "Incident documentation.",
    ],
    facilitiesTitle: "Hospitality properties we serve",
    facilities: [
      "Hotels and motels.",
      "Resorts.",
      "Extended-stay properties.",
      "Conference hotels.",
      "Event venues.",
      "Private clubs.",
      "Hospitality developments.",
      "Vacation properties.",
      "Corporate lodging facilities.",
    ],
    sections: [
      {
        title: "Professional service and security",
        paragraphs: [
          "Hospitality security requires a balance between visibility and discretion. Our personnel emphasize professional appearance, courteous communication, guest privacy, and adherence to management-approved procedures.",
        ],
      },
    ],
    cta: {
      title: "Make security part of the guest experience.",
      text: `Contact ${n} for hotel and hospitality security solutions.`,
      button: "Request Hospitality Security Services",
    },
    services: ["unarmed-security-guards", "mobile-patrol", "personal-protection", "emergency-response"],
  },
  {
    slug: "government",
    image: stock("1555848962-6e79363ec58f"),
    title: "Government and Municipal Facilities",
    headline: "Government Security Guard Services in Houston, TX",
    seo: {
      title: "Government Security Guards in Houston, TX",
      description:
        "Private security support for Houston-area municipal and public-sector facilities: access control, visitor management and patrols. Request an assessment.",
    },
    tagline: "Professional Security Support for Public-Sector Facilities.",
    icon: "landmark",
    summary: "Private security support for qualifying municipal and public-sector properties.",
    overview: [
      "Government buildings and public-sector facilities serve employees, officials, contractors, visitors, and members of the community.",
      `${n} provides professional private security services for qualifying government and municipal properties, supporting authorized facility security procedures through access monitoring, visitor management, patrols, observation, and incident reporting.`,
    ],
    offeringsTitle: "Our government security services",
    offerings: [
      "Government building security.",
      "Lobby and reception security.",
      "Visitor and contractor access monitoring.",
      "Employee access control support.",
      "Parking facility security.",
      "Building perimeter patrols.",
      "Mobile vehicle patrols.",
      "After-hours security.",
      "Designated restricted-area monitoring.",
      "Emergency security support.",
      "Fire watch services.",
    ],
    facilitiesTitle: "Government facilities we serve",
    facilities: [
      "Municipal buildings.",
      "Administrative offices.",
      "Public service facilities.",
      "Government office complexes.",
      "Public works facilities.",
      "Public parking facilities.",
      "Government warehouses.",
      "Public meeting venues.",
      "Qualifying state and local government properties.",
      "Government contractors' facilities.",
    ],
    sections: [
      {
        title: "Supporting public-sector security requirements",
        listIntro: "Government security assignments may involve additional requirements regarding:",
        items: [
          "Background investigations.",
          "Facility access authorization.",
          "Contractual security standards.",
          "Personnel qualifications.",
          "Confidentiality.",
          "Site-specific training.",
          "Visitor management.",
          "Emergency procedures.",
        ],
        after: [
          "Assignments involving federal facilities, sensitive government operations, or classified environments require the appropriate authorizations, qualifications, and contractual approvals.",
        ],
      },
    ],
    cta: {
      title: "Professional security for public-sector environments.",
      text: `Contact ${n} to discuss government and municipal security opportunities.`,
      button: "Request Government Security Services",
    },
    services: ["unarmed-security-guards", "armed-security-guards", "mobile-patrol", "fire-watch", "emergency-response"],
  },
  {
    slug: "warehouses",
    image: stock("1553413077-190dd305871c"),
    title: "Warehouses and Distribution Centers",
    headline: "Warehouse Security Guard Services in Houston, TX",
    seo: {
      title: "Warehouse Security Guards in Houston, TX",
      description:
        "Warehouse security in Houston: dock and gate control, inventory protection, yard patrols and overnight guards for logistics operations. Request a free quote.",
    },
    tagline: "Protecting Inventory, Equipment, Employees, and Distribution Operations.",
    icon: "warehouse",
    summary: "Dock, gate and inventory security for logistics and fulfillment operations.",
    overview: [
      "Warehouses and distribution centers manage valuable inventory, equipment, vehicles, and continuous shipping and receiving activities.",
      `${n} provides warehouse and logistics security services designed to support facility access control, vehicle monitoring, perimeter security, and property protection.`,
    ],
    offeringsTitle: "Our warehouse security services",
    offerings: [
      "Employee entrance monitoring.",
      "Contractor and vendor verification.",
      "Truck and delivery monitoring.",
      "Loading dock security.",
      "Shipping and receiving access control.",
      "Inventory area monitoring.",
      "Perimeter patrols.",
      "Parking lot security.",
      "Foot and vehicle patrols.",
      "Overnight security.",
      "Armed security assignments when appropriate.",
      "Fire watch and emergency security support.",
    ],
    facilitiesTitle: "Facilities we serve",
    facilities: [
      "Distribution centers.",
      "Fulfillment centers.",
      "Logistics facilities.",
      "Cold storage warehouses.",
      "Manufacturing warehouses.",
      "Commercial storage facilities.",
      "Freight facilities.",
      "Transportation yards.",
      "Supply chain facilities.",
    ],
    sections: [
      {
        title: "Security for continuous operations",
        paragraphs: [
          "Warehouse and logistics facilities may operate on multiple shifts, overnight schedules, weekends, and holidays. We develop security coverage around facility operations, designated access points, delivery schedules, and client security procedures.",
        ],
      },
    ],
    cta: {
      title: "Protect your inventory and keep operations secure.",
      text: `Contact ${n} for warehouse and distribution center security services.`,
      button: "Request Warehouse Security Services",
    },
    services: ["unarmed-security-guards", "armed-security-guards", "mobile-patrol", "fire-watch", "emergency-response"],
  },
  {
    slug: "churches",
    image: stock("1438032005730-c779502df39b"),
    title: "Churches and Religious Institutions",
    headline: "Church and Religious Facility Security Services in Houston, TX",
    seo: {
      title: "Church Security Guards in Houston, TX",
      description:
        "Church security guards in Houston: respectful, trained officers for worship services, parking lots and special events at places of worship. Free assessment.",
    },
    tagline: "Helping Protect Congregations, Staff, Visitors, and Worship Facilities.",
    icon: "church",
    summary: "Respectful security for places of worship, services and special events.",
    overview: [
      "Places of worship serve as important gathering places for communities, welcoming members, families, visitors, and individuals attending services and special events.",
      `${n} provides professional security services for churches, religious institutions, and faith-based organizations, designed to support a welcoming environment while helping protect congregations, staff, facilities, and property.`,
    ],
    offeringsTitle: "Our religious facility security services",
    offerings: [
      "Unarmed security officers.",
      "Armed security assignments when appropriate.",
      "Entrance and exit monitoring.",
      "Visitor access management.",
      "Parking lot patrols.",
      "Foot and vehicle patrols.",
      "Worship service security.",
      "Children's ministry area access monitoring.",
      "Special event security.",
      "After-hours property security.",
      "Emergency security support.",
      "Incident reporting.",
    ],
    facilitiesTitle: "Facilities we serve",
    facilities: [
      "Churches.",
      "Religious centers.",
      "Temples.",
      "Mosques.",
      "Synagogues.",
      "Faith-based schools.",
      "Religious administration buildings.",
      "Community worship facilities.",
      "Religious event venues.",
    ],
    sections: [
      {
        title: "Security with respect and professionalism",
        paragraphs: [
          "We understand the importance of respecting religious practices, maintaining confidentiality, and interacting appropriately with congregations and visitors. Our services are tailored to each facility's schedule, size, activities, and security concerns.",
        ],
      },
    ],
    cta: {
      title: "Protect your place of worship and the people you serve.",
      text: `Contact ${n} to discuss religious facility security services.`,
      button: "Request Church Security Services",
    },
    services: ["unarmed-security-guards", "armed-security-guards", "mobile-patrol", "emergency-response"],
  },
  {
    slug: "special-events",
    image: stock("1492684223066-81342ee5ff30"),
    title: "Special Events",
    headline: "Event Security Guard Services in Houston, TX",
    seo: {
      title: "Event Security Guards in Houston, TX",
      description:
        "Event security guards in Houston for corporate events, concerts, festivals and private functions: crowd management and access control. Request a quote.",
    },
    tagline: "Professional Security for Events, Guests, Organizers, and Venues.",
    icon: "ticket",
    summary: "Planned security for corporate events, concerts, festivals and private functions.",
    overview: [
      "Successful events require careful planning, coordination, and an appropriate security presence.",
      `${n} provides professional event security services for private functions, corporate events, conferences, entertainment venues, community gatherings, and other qualifying events. Our personnel help monitor access points, observe crowd conditions, support event procedures, and report security concerns.`,
    ],
    offeringsTitle: "Our event security services",
    offerings: [
      "Event entrance security.",
      "Guest and attendee access monitoring.",
      "Parking and traffic-area monitoring.",
      "Crowd observation and reporting.",
      "VIP and executive security.",
      "Armed and unarmed security where appropriate.",
      "Foot and vehicle patrols.",
      "Venue perimeter monitoring.",
      "Backstage and restricted-area access monitoring.",
      "Event closing and departure monitoring.",
      "Incident reporting.",
      "Emergency security support.",
    ],
    facilitiesTitle: "Events we serve",
    facilities: [
      "Corporate events and conferences.",
      "Trade shows.",
      "Concerts and festivals.",
      "Sporting events.",
      "Community gatherings.",
      "Religious events.",
      "Weddings, private parties, and celebrations.",
      "Fundraising events.",
      "Grand openings.",
    ],
    sections: [
      {
        title: "Security planning for your event",
        paragraphs: [
          "We work with authorized event organizers to understand the event schedule, venue layout, expected attendance, access requirements, and security responsibilities. Staffing and services are planned according to the event's needs and applicable requirements.",
        ],
      },
    ],
    cta: {
      title: "Make professional security part of your event plan.",
      text: `Contact ${n} to discuss your event security requirements.`,
      button: "Request Event Security Services",
    },
    services: ["unarmed-security-guards", "armed-security-guards", "personal-protection", "emergency-response"],
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}

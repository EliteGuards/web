/**
 * Testimonials shown on the home page.
 * TODO: PLACEHOLDER — replace with real, approved client quotes before launch.
 */

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Placeholder testimonial. Replace this with a real quote from a client about the reliability and professionalism of your officers.",
    name: "Client Name",
    role: "Facilities Manager, Company Name",
  },
  {
    quote:
      "Placeholder testimonial. A residential client could describe how secure residents feel since your team took over the gatehouse.",
    name: "Client Name",
    role: "Chair, Residents' Association",
  },
  {
    quote:
      "Placeholder testimonial. An event organiser could mention how smoothly entry and crowd control ran on the day.",
    name: "Client Name",
    role: "Event Organiser",
  },
];

import {
  Building2,
  Car,
  Church,
  Factory,
  Flame,
  FlaskConical,
  Fuel,
  GraduationCap,
  HardHat,
  Hospital,
  Hotel,
  House,
  Landmark,
  type LucideIcon,
  Shield,
  ShieldAlert,
  ShoppingBag,
  Siren,
  Ticket,
  UserCheck,
  Warehouse,
} from "lucide-react";
import type { IndustryIcon } from "@content/industries";
import type { ServiceIcon } from "@content/services";

export const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  shield: Shield,
  "shield-alert": ShieldAlert,
  car: Car,
  "user-check": UserCheck,
  flame: Flame,
  siren: Siren,
};

export const industryIcons: Record<IndustryIcon, LucideIcon> = {
  building: Building2,
  home: House,
  "hard-hat": HardHat,
  factory: Factory,
  fuel: Fuel,
  flask: FlaskConical,
  "graduation-cap": GraduationCap,
  "shopping-bag": ShoppingBag,
  hospital: Hospital,
  hotel: Hotel,
  landmark: Landmark,
  warehouse: Warehouse,
  church: Church,
  ticket: Ticket,
};

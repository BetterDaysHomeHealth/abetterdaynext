import {
  Activity, Award, BadgeCheck, Bandage, Brain, CalendarCheck, CircleCheck, Clock, ClipboardList,
  Droplet, GraduationCap, HandHeart, Handshake, Heart, HeartHandshake, HeartPulse, Hospital, House,
  Lock, Mail, MapPin, MessageCircleHeart, Phone, Pill, Ribbon, ShieldCheck, Smile, Sparkles,
  Stethoscope, TrendingUp, User, Users, Utensils, Wallet, Wind, Zap,
  type LucideIcon,
} from "lucide-react";

const ICONS = {
  activity: Activity,
  award: Award,
  "badge-check": BadgeCheck,
  bandage: Bandage,
  brain: Brain,
  "calendar-check": CalendarCheck,
  "circle-check": CircleCheck,
  clock: Clock,
  clipboard: ClipboardList,
  droplet: Droplet,
  "graduation-cap": GraduationCap,
  "hand-heart": HandHeart,
  handshake: Handshake,
  heart: Heart,
  "heart-handshake": HeartHandshake,
  "heart-pulse": HeartPulse,
  hospital: Hospital,
  house: House,
  lock: Lock,
  mail: Mail,
  "map-pin": MapPin,
  "message-heart": MessageCircleHeart,
  phone: Phone,
  pill: Pill,
  ribbon: Ribbon,
  "shield-check": ShieldCheck,
  smile: Smile,
  sparkles: Sparkles,
  stethoscope: Stethoscope,
  "trending-up": TrendingUp,
  user: User,
  users: Users,
  utensils: Utensils,
  wallet: Wallet,
  wind: Wind,
  zap: Zap,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;

/** Line icon sized to the surrounding font-size (1em) and coloured by `currentColor`. */
export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Svg = ICONS[name];
  return <Svg size="1em" strokeWidth={1.8} className={`bd-icon${className ? ` ${className}` : ""}`} aria-hidden="true" />;
}

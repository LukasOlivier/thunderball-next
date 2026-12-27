import { AiFillTrophy } from "react-icons/ai";
import {
  BiAward,
  BiCalendarEvent,
  BiFootball,
  BiGroup,
  BiInfoCircle,
  BiMapPin,
  BiShield,
  BiStar,
  BiTimeFive,
} from "react-icons/bi";
import { IoBeerOutline } from "react-icons/io5";

export const featureIcons = {
  football: BiFootball,
  trophy: AiFillTrophy,
  beer: IoBeerOutline,
  calendar: BiCalendarEvent,
  team: BiGroup,
  time: BiTimeFive,
  location: BiMapPin,
  info: BiInfoCircle,
  award: BiAward,
  shield: BiShield,
  star: BiStar,
} as const;

type FeatureIcon = keyof typeof featureIcons;

export const featureIconOptions: { label: string; value: FeatureIcon }[] = [
  { label: "Voetbal", value: "football" },
  { label: "Trofee", value: "trophy" },
  { label: "Bier", value: "beer" },
  { label: "Kalender", value: "calendar" },
  { label: "Team", value: "team" },
  { label: "Tijd", value: "time" },
  { label: "Locatie", value: "location" },
  { label: "Informatie", value: "info" },
  { label: "Award", value: "award" },
  { label: "Schild", value: "shield" },
  { label: "Ster", value: "star" },
];

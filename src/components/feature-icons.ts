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

export type FeatureIconName = keyof typeof featureIcons;

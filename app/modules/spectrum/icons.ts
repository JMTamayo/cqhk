import {
  Building2,
  Clock,
  Compass,
  MapPin,
  Plane,
  Radar,
  Radio,
  RadioTower,
  Satellite,
  Ship,
  Smartphone,
  Truck,
  Tv,
  Wifi,
} from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { HandheldRadioIcon } from "~/components/ui/icons";
import type { UseId } from "./allocations";

type ServiceIcon = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;

export const serviceIcons: Record<UseId, ServiceIcon> = {
  shipsBelow: Ship,
  shipsFar: Ship,
  shipsNear: Ship,
  navigation: Compass,
  time: Clock,
  beacons: Plane,
  planesFar: Plane,
  planesNear: Plane,
  am: RadioTower,
  fm: RadioTower,
  shortwave: RadioTower,
  tv: Tv,
  satelliteTv: Tv,
  companies: Building2,
  phones: Smartphone,
  phones5g: Smartphone,
  gps: MapPin,
  satellites: Satellite,
  links: Building2,
  radars: Radar,
  radarsShort: Radar,
  amateurs: Radio,
  citizens: Truck,
  itinerant: HandheldRadioIcon,
  wifi: Wifi,
  wifiFast: Wifi,
  wifiShort: Wifi,
};

import { HiServer, HiDeviceMobile, HiCube, HiLightningBolt, HiChartBar, HiShoppingBag } from "react-icons/hi";
import type { ProjectIconKey } from "@/lib/projects";

export const PROJECT_ICONS: Record<ProjectIconKey, typeof HiServer> = {
  server: HiServer,
  mobile: HiDeviceMobile,
  cube: HiCube,
  bolt: HiLightningBolt,
  chart: HiChartBar,
  bag: HiShoppingBag,
};

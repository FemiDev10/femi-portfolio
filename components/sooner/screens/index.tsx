import type { ScreenDef } from "@/components/cs/types";

import { screens as welcome } from "./welcome";
import { screens as referral } from "./referral";
import { screens as availability } from "./availability";
import { screens as plan } from "./plan";
import { screens as home } from "./home";
import { screens as clinic } from "./clinic";
import { screens as before } from "./before";

export const allScreens: ScreenDef[] = [ ...welcome, ...referral, ...availability, ...plan, ...home, ...clinic, ...before, ];
export const byId = (id: string) => allScreens.find((s) => s.id === id);

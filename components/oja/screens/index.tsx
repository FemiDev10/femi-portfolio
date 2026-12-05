import type { ScreenDef } from "@/components/cs/types";

import { screens as welcome } from "./welcome";
import { screens as taste } from "./taste";
import { screens as kitchen } from "./kitchen";
import { screens as plan } from "./plan";
import { screens as home } from "./home";
import { screens as before } from "./before";

export const allScreens: ScreenDef[] = [ ...welcome, ...taste, ...kitchen, ...plan, ...home, ...before, ];
export const byId = (id: string) => allScreens.find((s) => s.id === id);

import type { ComponentType } from "react";

/** One screen in an app's registry. `tone` is the status bar colour. */
export type ScreenDef = {
  id: string;            // kebab-case, unique within the app, e.g. "taste-heat"
  title: string;         // human label, e.g. "04 How hot?"
  tone: "dark" | "light";
  bg: string;            // canvas colour behind the screen (match the Screen bg)
  Component: ComponentType;
  kind?: "phone" | "web"; // "web" renders in a 1280×800 browser frame (staff views)
};

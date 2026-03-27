import { z } from "zod";

export type NavMenuAction =
  | {
      type: "command";
      mode: "once";
      cmd: string;
      label?: string;
    }
  | {
      type: "command";
      mode: "sequential";
      steps: { label: string; cmd: string }[];
    }
  | {
      type: "command";
      mode: "foreground";
      cmd: string;
      label?: string;
    }
  | { type: "menu"; menuId: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | {
      type: "confirm";
      message: string;
      onYes: NavMenuAction;
      onNo?: NavMenuAction;
    };

const commandSchema = z.discriminatedUnion("mode", [
  z.object({
    type: z.literal("command"),
    mode: z.literal("once"),
    cmd: z.string(),
    label: z.string().optional(),
  }),
  z.object({
    type: z.literal("command"),
    mode: z.literal("sequential"),
    steps: z.array(
      z.object({
        label: z.string(),
        cmd: z.string(),
      }),
    ),
  }),
  z.object({
    type: z.literal("command"),
    mode: z.literal("foreground"),
    cmd: z.string(),
    label: z.string().optional(),
  }),
]);

const actionSchema: z.ZodType<NavMenuAction> = z.lazy(() =>
  z.union([
    commandSchema,
    z.object({
      type: z.literal("menu"),
      menuId: z.string(),
    }),
    z.object({
      type: z.literal("table"),
      headers: z.array(z.string()),
      rows: z.array(z.array(z.string())),
    }),
    z.object({
      type: z.literal("confirm"),
      message: z.string(),
      onYes: actionSchema,
      onNo: actionSchema.optional(),
    }),
  ]),
);

const menuItemSchema: z.ZodType<{
  label: string;
  description?: string;
  action: NavMenuAction;
}> = z.lazy(() =>
  z.object({
    label: z.string(),
    description: z.string().optional(),
    action: actionSchema,
  }),
);

const menuNodeSchema = z.object({
  label: z.string(),
  description: z.string().optional(),
  items: z.array(menuItemSchema),
});

export const navMenuConfigSchema = z.object({
  rootMenuId: z.string(),
  menus: z.record(z.string(), menuNodeSchema),
  title: z.string().optional(),
  banner: z
    .union([
      z.string(),
      z.object({
        type: z.literal("text"),
        text: z.string(),
      }),
      z.object({
        type: z.literal("file"),
        path: z.string(),
      }),
    ])
    .optional(),
  bannerColor: z.string().optional(),
  labels: z
    .object({
      back: z.string().optional(),
      top: z.string().optional(),
      exit: z.string().optional(),
    })
    .optional(),
});

export type NavMenuConfig = z.infer<typeof navMenuConfigSchema>;

export function parseNavMenuConfigUnknown(data: unknown): NavMenuConfig {
  return navMenuConfigSchema.parse(data);
}

export function parseNavMenuConfigJson(json: string): NavMenuConfig {
  const data: unknown = JSON.parse(json);
  return parseNavMenuConfigUnknown(data);
}

function walkAction(
  action: NavMenuAction,
  visit: (a: NavMenuAction) => void,
): void {
  visit(action);
  if (action.type === "confirm") {
    walkAction(action.onYes, visit);
    if (action.onNo) walkAction(action.onNo, visit);
  }
}

/** Ensures every `menuId` reference exists and `rootMenuId` is present. */
export function assertNavMenuRefs(config: NavMenuConfig): void {
  const ids = new Set(Object.keys(config.menus));
  if (!ids.has(config.rootMenuId)) {
    throw new Error(
      `navmenu: rootMenuId "${config.rootMenuId}" is not defined in menus`,
    );
  }

  const checkMenuId = (a: NavMenuAction): void => {
    if (a.type === "menu" && !ids.has(a.menuId)) {
      throw new Error(`navmenu: unknown menuId "${a.menuId}"`);
    }
  };

  for (const menu of Object.values(config.menus)) {
    for (const item of menu.items) {
      walkAction(item.action, checkMenuId);
    }
  }
}

import { createAgent, createTools, type AgentTool } from "@zag-js/agent";
import {
  AccordionModel,
  CarouselModel,
  ComboboxModel,
  DialogModel,
  EditableModel,
  ListboxModel,
  MenuModel,
  NumberInputModel,
  PaginationModel,
  PinInputModel,
  RadioGroupModel,
  SelectModel,
  SliderModel,
  SwitchModel,
  TabsModel,
  TagsInputModel,
  ToggleGroupModel,
  TooltipModel,
  TreeViewModel,
} from "@zag-js/testing";
import * as accordion from "@zag-js/accordion";
import * as carousel from "@zag-js/carousel";
import * as checkbox from "@zag-js/checkbox";
import * as combobox from "@zag-js/combobox";
import * as dialog from "@zag-js/dialog";
import * as editable from "@zag-js/editable";
import * as listbox from "@zag-js/listbox";
import * as menu from "@zag-js/menu";
import * as numberInput from "@zag-js/number-input";
import * as pagination from "@zag-js/pagination";
import * as pinInput from "@zag-js/pin-input";
import * as radioGroup from "@zag-js/radio-group";
import * as select from "@zag-js/select";
import * as slider from "@zag-js/slider";
import * as switchMachine from "@zag-js/switch";
import * as tabs from "@zag-js/tabs";
import * as tagsInput from "@zag-js/tags-input";
import * as toggleGroup from "@zag-js/toggle-group";
import * as tooltip from "@zag-js/tooltip";
import * as treeView from "@zag-js/tree-view";

/**
 * Runtime control of a Corex app for an AI agent.
 *
 * The MCP server in `mcp/` serves documentation. This module serves the
 * running page: an agent can list the components on it, read their state, and
 * drive them, with `data-agent-confirm` gating anything the app wants a human
 * to approve.
 *
 * Load it only in development. `mountAgent()` installs nothing until called.
 *
 *     import { mountAgent } from "corex/agent";
 *     if (import.meta.env.DEV) mountAgent();
 *
 * The descriptors below are the ones `@zag-js/agent` ships for the machines
 * Corex wraps. Components that run a Corex-owned machine (see
 * `Corex.CustomMachine`) are added with `defineAgentComponent`.
 */
const COMPONENTS = [
  accordion,
  carousel,
  checkbox,
  combobox,
  dialog,
  editable,
  listbox,
  menu,
  numberInput,
  pagination,
  pinInput,
  radioGroup,
  select,
  slider,
  switchMachine,
  tabs,
  tagsInput,
  toggleGroup,
  tooltip,
  treeView,
];

/** The model each descriptor corresponds to, used to name components in tools. */
export const MODELS = {
  accordion: AccordionModel,
  carousel: CarouselModel,
  combobox: ComboboxModel,
  dialog: DialogModel,
  editable: EditableModel,
  listbox: ListboxModel,
  menu: MenuModel,
  "number-input": NumberInputModel,
  pagination: PaginationModel,
  "pin-input": PinInputModel,
  "radio-group": RadioGroupModel,
  select: SelectModel,
  slider: SliderModel,
  switch: SwitchModel,
  tabs: TabsModel,
  "tags-input": TagsInputModel,
  "toggle-group": ToggleGroupModel,
  tooltip: TooltipModel,
  "tree-view": TreeViewModel,
};

export type AgentOptions = {
  /** The part of the page to read and drive. Defaults to the document. */
  root?: Element | (() => Element | null | undefined);
  /** Asked before every step, for approvals. */
  allow?: Parameters<typeof createAgent>[0]["allow"];
  /** Prefix for the tool names. Defaults to `corex_`. */
  prefix?: string;
};

export type MountedAgent = {
  tools: AgentTool[];
  destroy: () => void;
};

/**
 * Creates the agent and its tool definitions without registering them.
 *
 * Registration is the host's job: WebMCP in a browser
 * (`document.modelContext.registerTool`), or an MCP server that forwards the
 * calls. Keeping the two apart means the same tools work in both.
 */
export function mountAgent(options: AgentOptions = {}): MountedAgent {
  const descriptors = COMPONENTS.map((pkg) => {
    const named = pkg as unknown as {
      agent?: Parameters<typeof createAgent>[0]["components"][number];
    };
    return named.agent;
  }).filter((d): d is Parameters<typeof createAgent>[0]["components"][number] => d !== undefined);

  const agent = createAgent({
    components: descriptors,
    root: options.root,
    allow: options.allow,
  });

  const tools = createTools(agent, {
    prefix: options.prefix ?? "corex_",
    debugging: true,
  });

  return {
    tools,
    destroy() {
      agent.destroy();
    },
  };
}

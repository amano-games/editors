import { NodeAction } from "./node-action";
import { NodeComp } from "./node-comp";
import { NodeDeco } from "./node-deco";

export { NodeComp } from "./node-comp";
export { NodeAction } from "./node-action";
export { NodeDeco } from "./node-deco";

export type BNode = NodeComp | NodeAction | NodeDeco;

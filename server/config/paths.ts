import path from "node:path";
import { fileURLToPath } from "node:url";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);
const projectRoot = path.resolve(dirname, "../..");

export const DATA_PATH = path.join(projectRoot, "data.csv");
export const CLIENT_DIST_PATH = path.join(projectRoot, "dist");

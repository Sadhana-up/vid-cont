import {spawnSync} from "node:child_process";
import {existsSync, mkdirSync, readFileSync} from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(here, "..");
const repoRoot = path.resolve(projectRoot, "..");

const input = process.argv[2];
if (!input) {
  console.error(
    "Usage: node scripts/render.mjs <lesson.json> [output.mp4]",
  );
  process.exit(1);
}

const lessonPath = path.resolve(process.cwd(), input);
if (!existsSync(lessonPath)) {
  console.error(`Lesson JSON not found: ${lessonPath}`);
  process.exit(1);
}

let lesson;
try {
  lesson = JSON.parse(readFileSync(lessonPath, "utf8"));
} catch (error) {
  console.error(`Could not parse lesson JSON: ${error}`);
  process.exit(1);
}

if (!lesson || !Array.isArray(lesson.scenes) || lesson.scenes.length === 0) {
  console.error("Lesson JSON must contain a non-empty scenes array.");
  process.exit(1);
}

const defaultOutput = path.join(
  repoRoot,
  "output",
  "videos",
  `${path.basename(lessonPath, ".json")}.mp4`,
);
const outputPath = path.resolve(process.cwd(), process.argv[3] || defaultOutput);
mkdirSync(path.dirname(outputPath), {recursive: true});

const remotionBin = path.join(
  projectRoot,
  "node_modules",
  ".bin",
  process.platform === "win32" ? "remotion.cmd" : "remotion",
);

const result = spawnSync(
  remotionBin,
  [
    "render",
    "src/index.ts",
    "Lesson",
    outputPath,
    `--props=${lessonPath}`,
    "--codec=h264",
    "--overwrite",
  ],
  {
    cwd: projectRoot,
    stdio: "inherit",
    env: {
      ...process.env,
      REMOTION_BROWSER_EXECUTABLE:
        process.env.REMOTION_BROWSER_EXECUTABLE || "",
    },
  },
);

if (result.error) {
  console.error(result.error);
  process.exit(1);
}
process.exit(result.status ?? 1);

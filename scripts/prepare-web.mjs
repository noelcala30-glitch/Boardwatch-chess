import { mkdir, copyFile } from "node:fs/promises";
await mkdir("www/engine", { recursive: true });
await copyFile("index.html", "www/index.html");

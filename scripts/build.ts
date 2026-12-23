import { build } from "esbuild";
import { rm, mkdir, writeFile } from "node:fs/promises";

const awsTargets = [
    { name: "createItem",      entry: "src/aws/handlers/createItem.ts" },
    { name: "listItems",       entry: "src/aws/handlers/listItems.ts" },
    { name: "markFound",       entry: "src/aws/handlers/markItemAsFound.ts" },
    { name: "onItemFound",     entry: "src/aws/handlers/onItemFound.ts" },
];

async function main() {
    await rm("dist/aws", { recursive: true, force: true });

    for (const target of awsTargets) {
        await build({
            entryPoints: [target.entry],
            bundle: true,
            platform: "node",
            outfile: `dist/aws/${target.name}/index.mjs`,
            target: "node24",
            external: ["@aws-sdk/*"],
            format: "esm"
        });
        console.log(`Built ${target.name}`);
    }
}

main().catch((error) => {
    console.error("Build failed:", error);
    process.exit(1);
});
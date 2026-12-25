import { build } from "esbuild";
import { rm, mkdir, writeFile, readFile } from "node:fs/promises";

const awsTargets = [
    { name: "createItem",      entry: "src/aws/handlers/createItem.ts" },
    { name: "listItems",       entry: "src/aws/handlers/listItems.ts" },
    { name: "markFound",       entry: "src/aws/handlers/markItemAsFound.ts" },
    { name: "onItemFound",     entry: "src/aws/handlers/onItemFound.ts" },
];

const gcpTargets = [
    { name: "createItem",      entry: "src/gcp/handlers/createItem.ts", deps: ["@google-cloud/firestore"] },
    { name: "listItems",       entry: "src/gcp/handlers/listItems.ts", deps: ["@google-cloud/firestore"] },
    { name: "markFound",       entry: "src/gcp/handlers/markItemAsFound.ts", deps: ["@google-cloud/firestore", "@google-cloud/pubsub"] },
    { name: "onItemFound",     entry: "src/gcp/handlers/onItemFound.ts", deps: ["@google-cloud/functions-framework"] },
];

async function buildAws() {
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

async function buildGcp() {
    await rm("dist/gcp", { recursive: true, force: true });
    const rootPkg = JSON.parse(await readFile("package.json", "utf-8"));

    for (const target of gcpTargets) {

        await build({
            entryPoints: [target.entry],
            bundle: true,
            platform: "node",
            outfile: `dist/gcp/${target.name}/index.mjs`,
            target: "node24",
            external: ["@google-cloud/*"],
            format: "esm"
        });
        
        const dependencies = Object.fromEntries(
            target.deps.map((dep: string) => [dep, rootPkg.dependencies[dep]])
        )

        await writeFile(
            `dist/gcp/${target.name}/package.json`, 
            JSON.stringify({ main: "index.mjs", dependencies }, null, 2)
        );
    }
}

async function main() {
    await buildAws();
    await buildGcp();
}

main().catch((error) => {
    console.error("Build failed:", error);
    process.exit(1);
});
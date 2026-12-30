import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = "plugins/brightshoal";
const read = (file) => readFileSync(root + "/" + file, "utf8");
const manifest = JSON.parse(read("plugin.json"));
const openai = manifest.extensions["com.openai"];
const auth = JSON.parse(read("mcp.json")).mcpServers.brightshoal;
const endpoint = JSON.parse(read(".mcp.json")).mcpServers.brightshoal.url;
const cursor = JSON.parse(read(".cursor-plugin/plugin.json"));
const desktop = JSON.parse(read(cursor.mcpServers)).mcpServers.brightshoal;
assert.deepEqual(desktop, {
  type: "http",
  url: endpoint,
  auth: { CLIENT_ID: "https://cursor.com/oauth/mcp-client.json" },
});
assert.equal(auth.url, endpoint);
assert.equal(endpoint, "https://api.brightshoal.com/mcp");
const extensions = JSON.parse(readFileSync("scripts/openai-auth.json", "utf8"));
const config = extensions["com.openai"].auth;
assert.equal(config.type, "oauth");
assert.deepEqual(Object.keys(config).sort(), ["authorizationUrl", "client", "tokenUrl", "type"]);
assert.deepEqual(config.client, { mode: "cimd" });

for (const key of ["authorizationUrl", "tokenUrl"]) assert.equal(new URL(config[key]).origin, new URL(endpoint).origin);
for (const key of ["websiteURL", "supportURL", "privacyPolicyURL", "termsOfServiceURL"]) {
  assert.equal(new URL(openai.interface[key]).protocol, "https:");
}
assert.ok(openai.interface.shortDescription.length <= 30);
assert.equal(openai.review.test_cases.positive.length, 5);
assert.equal(openai.review.test_cases.negative.length, 3);
for (const file of [".claude-plugin/plugin.json", ".cursor-plugin/plugin.json"]) {
  const client = JSON.parse(read(file));
  assert.equal(client.version, manifest.version);
  assert.equal(client.name, manifest.name);
}

// Import a reviewed platform checkout explicitly. Standalone builds use the tracked snapshot.
const platform = process.argv[2];
if (platform) {
  const { workflows } = await import(pathToFileURL(resolve(platform, "apps/api/src/mcp/workflows.ts")));
  for (const { name, files } of workflows) {
    for (const [path, text] of Object.entries(files)) {
      const file = root + "/skills/" + name + "/" + path;
      if (process.argv.includes("--sync")) {
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, text);
      }
      assert.equal(readFileSync(file, "utf8"), text, file);
    }
  }
  assert.deepEqual(readdirSync(root + "/skills").sort(), workflows.map(({ name }) => name).sort());
}
const files = ["plugin.json", "mcp.json", "assets/icon.png", "README.md", "LICENSE"];
const skills = readdirSync(root + "/skills").sort();
assert.ok(skills.length);
for (const name of skills) {
  assert.match(name, /^[a-z0-9]+(-[a-z0-9]+)*$/);
  const path = "skills/" + name + "/";
  assert.ok(read(path + "SKILL.md").startsWith("---\nname: " + name + "\ndescription: "));
  assert.ok(read(path + "SKILL.md").includes("(references/checks.md)"));
  assert.ok(read(path + "references/checks.md").trim());
  files.push(path + "SKILL.md", path + "references/checks.md");
}
mkdirSync("dist", { recursive: true });
for (const variant of ["portable", "openai"]) {
  const output = resolve("dist/brightshoal-" + variant + "-" + manifest.version + ".zip");
  const server = JSON.parse(read("mcp.json"));
  if (variant === "openai") server.mcpServers.brightshoal.extensions = extensions;
  execFileSync("python3", ["-c", `
import sys, zipfile
mcp = sys.stdin.buffer.read()
with zipfile.ZipFile(sys.argv[1], "w") as z:
    for path in sys.argv[2:]:
        with open(path, "rb") as f:
            z.writestr(zipfile.ZipInfo(path), mcp if path == "mcp.json" else f.read(), compress_type=zipfile.ZIP_DEFLATED)
with zipfile.ZipFile(sys.argv[1]) as z:
    assert z.testzip() is None and z.namelist() == sys.argv[2:]
    assert z.read("mcp.json") == mcp
`, output, ...files], { cwd: root, input: JSON.stringify(server, null, 2) + "\n" });
  console.log(skills.length, "skills packaged in", output);
}

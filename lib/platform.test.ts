import assert from "node:assert/strict";
import { test } from "node:test";
import { assetFor, isPlatform, platformOf } from "./platform.ts";

test("platformOf picks the installer from the User-Agent", () => {
  const cases: [string, ReturnType<typeof platformOf>][] = [
    ["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36", "windows"],
    ["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/19.0 Safari/605.1.15", "macos"],
    ["Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:145.0) Gecko/20100101 Firefox/145.0", "deb"],
    ["Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36", "deb"],
    ["Mozilla/5.0 (X11; Fedora; Linux x86_64; rv:145.0) Gecko/20100101 Firefox/145.0", "rpm"],
    ["Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Mobile Safari/537.36", null],
    ["Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/19.0 Mobile/15E148 Safari/604.1", null],
    ["curl/8.15.0", null],
    ["", null],
  ];
  for (const [userAgent, platform] of cases) assert.equal(platformOf(userAgent), platform, userAgent);
});

test("assetFor finds the file by its extension, and nothing for a kind the release lacks", () => {
  const assets = [
    { id: 1, name: "duke-romchi-1.0.0-linux-x64.deb", size: 10 },
    { id: 2, name: "duke-romchi-1.0.0-macos-arm64.dmg", size: 20 },
    { id: 3, name: "duke-romchi-1.0.0-windows-x64.msi", size: 30 },
  ];
  assert.equal(assetFor(assets, "windows")?.id, 3);
  assert.equal(assetFor(assets, "macos")?.id, 2);
  assert.equal(assetFor(assets, "deb")?.id, 1);
  assert.equal(assetFor(assets, "rpm"), undefined);
  assert.equal(assetFor([], "deb"), undefined);
});

test("isPlatform takes the four names only", () => {
  assert.ok(isPlatform("rpm"));
  assert.ok(!isPlatform("toString"));
  assert.ok(!isPlatform(""));
});

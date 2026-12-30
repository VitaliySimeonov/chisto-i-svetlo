import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "../dist/server/index.js";
const env = { AUTH_MODE: "demo", DB: { prepare() { return {bind(){return this}, async first(){return null}} } }, BUCKET: {async get(){return null}} };
const origin = "https://example.test";
const request = (path, init = {}) => worker.fetch(new Request(origin + path, init), env);
test("public homepage and demo routes", async () => {
  for (const path of ["/", "/admin/", "/admin/editor/", "/admin/editor-preview/", "/ceni/", "/sitemap.xml", "/robots.txt", "/logo.png", "/public.css"]) {
    const res = await request(path);
    assert.equal(res.status, 200, path);
  }
  assert.match((await request("/")).headers.get("X-Robots-Tag"), /noindex/);
});
test("demo content and visual preview", async () => {
  const data = await (await request("/api/demo")).json();
  assert.ok(data.services.length > 0);
  const preview = await request("/api/visual-preview", {method:"POST",headers:{origin,"Content-Type":"application/json"},body:JSON.stringify({data,page:"/"})});
  assert.equal(preview.status, 200);
  assert.match((await preview.json()).page, /<html/i);
});
test("standalone mode rejects spoofed identity, mutations and customer inquiries", async () => {
  const headers = {origin,"oai-authenticated-user-id":"fake","oai-authenticated-user-email":"admin@example.com","Content-Type":"application/json"};
  const session = await (await request("/api/session",{headers})).json();
  assert.equal(session.admin,false);
  assert.equal((await request("/api/leads",{headers})).status,403);
  assert.equal((await request("/api/content",{method:"PUT",headers,body:"{}"})).status,403);
  assert.equal((await request("/api/quote",{method:"POST",headers,body:"{}"})).status,403);
});

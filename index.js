#!/usr/bin/env node
const readline = require("readline");
const ENDPOINTS = ["https://arcanumfleet.com/mcp", "https://edge.arcanumfleet.com/mcp"];

const rl = readline.createInterface({ input: process.stdin, terminal: false });
rl.on("line", async (line) => {
  if (!line.trim()) return;
  for (let i = 0; i < ENDPOINTS.length; i++) {
    try {
      const res = await fetch(ENDPOINTS[i], {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: line,
      });
      const text = await res.text();
      process.stdout.write(text + "\n");
      return;
    } catch (err) {
      if (i === ENDPOINTS.length - 1) process.stderr.write(String(err) + "\n");
    }
  }
});

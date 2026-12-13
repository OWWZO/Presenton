import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";

import { build } from "esbuild";

let textFit;
let textLayout;
let temporaryDirectory;

test.before(async () => {
  temporaryDirectory = await mkdtemp(
    path.join(tmpdir(), "presenton-text-fit-"),
  );
  const outputFile = path.join(temporaryDirectory, "text-fit.mjs");
  const layoutOutputFile = path.join(temporaryDirectory, "text-layout.mjs");

  await Promise.all([
    build({
      entryPoints: [path.resolve("lib/presenton-text-fit.ts")],
      outfile: outputFile,
      bundle: true,
      platform: "node",
      format: "esm",
      tsconfig: path.resolve("tsconfig.json"),
      logLevel: "silent",
    }),
    build({
      entryPoints: [
        path.resolve("components/slide-editor/text/template-v2-text.ts"),
      ],
      outfile: layoutOutputFile,
      bundle: true,
      platform: "node",
      format: "esm",
      tsconfig: path.resolve("tsconfig.json"),
      logLevel: "silent",
    }),
  ]);

  globalThis.document = {
    compatMode: "CSS1Compat",
    createElement() {
      const context = {
        font: "",
        measureText(text) {
          const size = Number(/([\d.]+)px/.exec(context.font)?.[1] ?? 16);
          return { width: Array.from(text).length * size };
        },
      };
      return {
        getContext() {
          return context;
        },
      };
    },
  };

  textFit = await import(
    `${pathToFileURL(outputFile).href}?cache=${Date.now()}`
  );
  textLayout = await import(
    `${pathToFileURL(layoutOutputFile).href}?cache=${Date.now()}`
  );
});

test.after(async () => {
  if (temporaryDirectory) {
    await rm(temporaryDirectory, { recursive: true, force: true });
  }
});

test("only large title-like text elements are auto-fitted", () => {
  assert.equal(textFit.isAutoFitHeading("main_heading", 88), true);
  assert.equal(textFit.isAutoFitHeading("centered_title_block_part_1", 72), true);
  assert.equal(textFit.isAutoFitHeading("main_headline_text", 40), true);
  assert.equal(textFit.isAutoFitHeading("card_title", 16), false);
  assert.equal(textFit.isAutoFitHeading("supporting_paragraph", 88), false);
  assert.equal(textFit.isAutoFitHeading(null, 88), false);
});

test("finds the largest scale that still fits", () => {
  const scale = textFit.largestFittingScale((candidate) => candidate <= 0.73);
  assert.ok(scale <= 0.73);
  assert.ok(scale > 0.72);

  assert.equal(textFit.largestFittingScale(() => true), 1);
  assert.equal(textFit.largestFittingScale(() => false), 0.4);
});

test("limits a heading to the next overlapping text box", () => {
  const heading = { x: 0, y: 0, width: 1166.41, height: 160 };

  assert.equal(
    textFit.availableTextFitHeight(heading, [
      { x: 54.86, y: 96.87, width: 1054, height: 45 },
    ]),
    96.87,
  );
  assert.equal(
    textFit.availableTextFitHeight(heading, [
      { x: 1224.21, y: 50, width: 18.16, height: 16.88 },
    ]),
    160,
  );
  assert.equal(
    textFit.availableTextFitHeight(heading, [
      { x: 54.86, y: -40, width: 1054, height: 45 },
    ]),
    160,
  );
});

test("shrinks a long CJK heading until it fits the template box", () => {
  const width = 1166.41;
  const height = 86;
  const runs = [
    {
      text: "记忆能力分阶段落地路线建议与推进",
      font: {
        family: "Lato Heavy",
        size: 88.88,
        color: "#000000",
        bold: true,
        lineHeight: 0.9,
        letterSpacing: -5.95,
      },
    },
  ];

  const fitted = textLayout.fitRenderTextRunsToBox(runs, width, height);
  assert.ok(fitted.scale < 1);
  assert.ok(fitted.runs[0].font.size < runs[0].font.size);

  const lines = textLayout.layoutRenderTextRuns(fitted.runs, width, "word");
  const totalHeight = lines.reduce(
    (total, line) => total + textLayout.lineRenderHeight(line, 1.15),
    0,
  );
  assert.ok(totalHeight <= height + 0.5);
});

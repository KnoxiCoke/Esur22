// F09-F01 / F09-F02. Exercise the controlled UI, including native number inputs.
const {
  test, expect, openApp, openHsrTab, clickSeg, setLang, resetApp, tryptaseOutput,
  flowOutput, acuteOutput, switchOutput, nihrOutput,
} = require("./helpers/ui");

const positive = "The result is suggestive of an IHR.";
const negative = "The result does not show an acute-over-baseline elevation";
const invalid = "Please enter valid numeric values.";

test.beforeEach(async ({ page }) => {
  await openApp(page);
  await openHsrTab(page, "tryptase");
});

async function enter(page, baseline, acute) {
  await page.locator("#baseline").fill(baseline);
  await page.locator("#acute").fill(acute);
}

async function calculate(page) {
  await page.locator("#calcTryptase").click();
}

async function expectPending(page, lang = "en") {
  const out = tryptaseOutput(page);
  expect(await out.textContent()).toContain(lang === "en"
    ? "Enter an acute tryptase value" : "Einen akuten Tryptasewert eingeben");
  await expect(out.locator("strong")).toHaveCount(0);
  await expect(out).not.toContainText(/Please enter valid|Bitte gültige/);
}

for (const [baseline, acute, display] of [
  ["1.1", "3.32", "3.32"], ["2.2", "4.64", "4.64"], ["5", "8", "8.00"],
  ["11e-1", "332e-2", "3.32"], ["1.234567890123456789", "3.4814814681481481468", "3.48"],
]) {
  test(`F09-F01 equality ${baseline} / ${acute} keeps display precision`, async ({ page }) => {
    await enter(page, baseline, acute);
    await calculate(page);
    const text = await tryptaseOutput(page).textContent();
    expect(text).toContain("Threshold: " + display + " ng/mL");
    expect(text).toContain("Acute tryptase: " + display + " ng/mL");
    expect(text).toContain(positive);
    expect(text).not.toContain(negative);
  });
}

test("F09-F01 exact boundaries including 300 independent scaled-integer cases", async ({ page }) => {
  const cases = [
    ["0", "0", false], ["0", "2", true], ["-0", "2", true], [".5", "2.6", true],
    ["1.1", "3.319999999999999999999999999999", false],
    ["1.1", "3.320000000000000000000000000001", true],
    ["2.2", "4.639999999999999999999999999999", false],
    ["2.2", "4.640000000000000000000000000001", true],
    ["5", "7.999999999999999999999999999999", false],
    ["5", "8.000000000000000000000000000001", true],
    ["1.100000000000000000000000000001", "3.32", false],
    ["1e308", "1.2e308", false], ["1e308", "1.2000000000000001e308", true],
    ["1e-1000000000", "2", false], ["1e-1000000000", "2.00000000000000000001", true],
  ];
  const format = (n, places) => {
    const digits = n.toString().padStart(places + 1, "0");
    return places ? digits.slice(0, -places) + "." + digits.slice(-places) : digits;
  };
  for (let i = 1; i <= 100; i++) {
    const places = i % 31;
    const units = BigInt(i) * 12345678901234567890123456789n + 17n;
    const threshold = 12n * units + 20n * 10n ** BigInt(places);
    for (const delta of [-1n, 0n, 1n]) {
      cases.push([format(units, places), format(threshold + delta, places + 1), delta >= 0n]);
    }
  }

  // Batch real DOM interactions in Chromium to avoid hundreds of protocol round trips.
  const failures = await page.evaluate(({ cases, positive, negative }) => {
    const b = document.getElementById("baseline");
    const a = document.getElementById("acute");
    const button = document.getElementById("calcTryptase");
    const out = document.getElementById("tryptaseOutput");
    return cases.filter(([baseline, acute, expected]) => {
      b.value = baseline;
      a.value = acute;
      b.dispatchEvent(new Event("input", { bubbles: true }));
      a.dispatchEvent(new Event("input", { bubbles: true }));
      button.click();
      return b.value !== baseline || a.value !== acute ||
        out.textContent.includes(positive) !== expected || out.textContent.includes(negative) === expected;
    });
  }, { cases, positive, negative });
  expect(failures).toEqual([]);
});

test("F09-F02 language never submits pending inputs and translates submitted results", async ({ page }) => {
  await enter(page, "5", "15");
  await expectPending(page);
  await setLang(page, "de");
  await expectPending(page, "de");
  await calculate(page);
  const out = tryptaseOutput(page);
  await expect(out).toContainText("Das Ergebnis ist hinweisend auf eine IHR.");
  await setLang(page, "en");
  await expect(out).toContainText(positive);
  await page.locator("#acute").fill("6");
  await expectPending(page);
  await setLang(page, "de");
  await expectPending(page, "de");
  await calculate(page);
  await expect(out).toContainText("Akute Tryptase: 6.00 ng/mL");
  await expect(out).toContainText("Das Ergebnis zeigt keinen akuten Anstieg");
  await setLang(page, "en");
  await expect(out).toContainText(negative);
});

for (const id of ["baseline", "acute"]) {
  for (const event of ["input", "change"]) {
    test(`F09-F02 ${id} ${event} clears the old result until Calculate`, async ({ page }) => {
      await enter(page, "5", "15");
      await calculate(page);
      await expect(tryptaseOutput(page)).toContainText(positive);
      await page.locator("#" + id).evaluate((el, value) => { el.value = value; }, id === "acute" ? "6" : "12");
      await page.locator("#" + id).dispatchEvent(event);
      await expectPending(page);
      await setLang(page, "de");
      await expectPending(page, "de");
      await setLang(page, "en");
      await expectPending(page);
      await calculate(page);
      await expect(tryptaseOutput(page)).toContainText(negative);
    });
  }
}

test("F09-F02 render detects a changed value even without an edit event", async ({ page }) => {
  await enter(page, "5", "15");
  await calculate(page);
  await expect(tryptaseOutput(page)).toContainText(positive);
  await page.locator("#acute").evaluate(el => { el.value = "6"; });
  await setLang(page, "de");
  await expectPending(page, "de");
});

test("F09-F02 blank, negative and invalid number messages translate until edited", async ({ page }) => {
  const out = tryptaseOutput(page);
  for (const [b, a] of [["", ""], ["", "3"], ["1", ""], ["-1", "4"], ["1", "-3"], ["1", "1e309"]]) {
    await enter(page, b, a === "1e309" ? "3" : a);
    if (a === "1e309") {
      await page.locator("#acute").evaluate(el => { el.value = "1e309"; });
      await expect(page.locator("#acute")).toHaveValue(""); // native sanitization
    }
    await calculate(page);
    await expect(out).toHaveText(invalid);
    await setLang(page, "de");
    expect(await out.textContent()).toContain("Bitte gültige Zahlenwerte eingeben.");
    await setLang(page, "en");
    await expect(out).toHaveText(invalid);
    await enter(page, "5", "8");
    await expectPending(page);
    await setLang(page, "de");
    await expectPending(page, "de");
    await setLang(page, "en");
    await calculate(page);
    await expect(out).toContainText(positive);
  }
});

for (const state of ["pending", "positive", "negative", "invalid", "edited"]) {
  test(`F09-F02 reset clears ${state} and language changes cannot restore it`, async ({ page }) => {
    await enter(page, state === "invalid" ? "-1" : "5", state === "negative" ? "6" : "15");
    if (state !== "pending") {
      await calculate(page);
      await expect(tryptaseOutput(page)).toContainText(
        state === "invalid" ? invalid : state === "negative" ? negative : positive);
    }
    if (state === "edited") await page.locator("#acute").fill("6");
    await resetApp(page);
    await openHsrTab(page, "tryptase");
    await expect(page.locator("#baseline")).toHaveValue("");
    await expect(page.locator("#acute")).toHaveValue("");
    await expectPending(page);
    await setLang(page, "de");
    await expectPending(page, "de");
  });
}

test("F09-F02 F02/F05/F07/F11 interactions keep pending and submitted values separate", async ({ page }) => {
  await enter(page, "5", "15");
  await openHsrTab(page, "guidance");
  await clickSeg(page, "reaction", "moderate");
  await expect(flowOutput(page)).toContainText("Postpone imaging");
  await openHsrTab(page, "acute");
  await clickSeg(page, "acuteSeverity", "severe");
  await expect(acuteOutput(page)).toContainText("0.5 mg adrenaline IM");
  await openHsrTab(page, "switch");
  await clickSeg(page, "cmtype", "icm");
  await clickSeg(page, "icm", "C");
  await expect(switchOutput(page)).toContainText("Group B");
  await openHsrTab(page, "nihr");
  await clickSeg(page, "nihrSeverity", "moderate");
  await expect(nihrOutput(page)).toContainText("Moderate NIHR without danger signs");
  await openHsrTab(page, "tryptase");
  await expectPending(page);
  await calculate(page);
  await expect(tryptaseOutput(page)).toContainText(positive);
  await openHsrTab(page, "switch");
  await expect(switchOutput(page)).toContainText("Group B");
  await clickSeg(page, "icm", "A");
  await openHsrTab(page, "tryptase");
  await expect(tryptaseOutput(page)).toContainText(positive);
});

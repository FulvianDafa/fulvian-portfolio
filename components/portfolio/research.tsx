"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function Research() {
  return (
    <section
      id="research"
      className="research-section"
      aria-labelledby="research-title"
    >
      <div className="container research-layout">
        <div className="research-intro" data-reveal>
          <p className="eyebrow accent">03 / RESEARCH SPOTLIGHT</p>
          <h2 id="research-title">
            When the DOM changes,
            <br />
            <span>
              <em>the test can adapt.</em>
            </span>
          </h2>
          <p>
            Implementing self-healing testing in Selenium WebDriver using
            similarity matching to recover broken DOM locators.
          </p>
          <div className="research-identity">
            <strong>Undergraduate research · Universitas Pendidikan Indonesia</strong>
            <span>Design Research Methodology (DRM)</span>
          </div>
          <div className="research-sut">
            <p className="eyebrow">PRIMARY SYSTEM UNDER TEST</p>
            <h3>Anugrah Jaya inventory &amp; POS</h3>
            <p>
              An inventory and cashier application for a building-materials
              business, built and used to evaluate real UI changes across
              product modals, search fields, transaction controls, and payment
              inputs.
            </p>
            <p>
              All 13 DOM-mutation scenarios recovered with 0% false positives
              and a mean healing time of 2,644.8 ms on this application (a
              subset of the broader 23-SUT experiment).
            </p>
          </div>
        </div>

        <Tabs
          defaultValue="method"
          className="research-tabs"
          data-reveal
          data-reveal-delay="1"
        >
          <TabsList variant="line" className="research-tab-list">
            <TabsTrigger value="method">Method</TabsTrigger>
            <TabsTrigger value="results">Results</TabsTrigger>
            <TabsTrigger value="limits">Limits</TabsTrigger>
          </TabsList>

          <TabsContent value="method" className="research-panel">
            <h3>A focused wrapper inside the Selenium workflow.</h3>
            <p>
              A WebDriver wrapper detects a failed lookup, filters compatible
              candidates, and ranks replacements using a weighted similarity
              score.
            </p>
            <div
              className="weight-chart"
              aria-label="Similarity weights: text 50 percent, locator 30 percent, position 20 percent"
            >
              <div style={{ width: "50%" }}>
                <span>Text</span>
                <strong>50%</strong>
              </div>
              <div style={{ width: "30%" }}>
                <span>Locator</span>
                <strong>30%</strong>
              </div>
              <div style={{ width: "20%" }}>
                <span>Position</span>
                <strong>20%</strong>
              </div>
            </div>
            <div className="method-meta">
              <span>
                Acceptance threshold <strong>0.50</strong>
              </span>
              <span>
                Training data required <strong>None</strong>
              </span>
            </div>
            <p className="panel-note">
              Text scoring combines Levenshtein similarity, token coverage, and
              substring matching. Available weights are normalized when
              historical attributes are missing.
            </p>
          </TabsContent>

          <TabsContent value="results" className="research-panel">
            <h3>Measured across 23 systems under test.</h3>
            <dl className="research-stats">
              <div>
                <dt>Healing success rate</dt>
                <dd>92.31%</dd>
              </div>
              <div>
                <dt>False positive rate</dt>
                <dd>11.46%</dd>
              </div>
              <div>
                <dt>Mean healing time</dt>
                <dd>11.77 s</dd>
              </div>
              <div>
                <dt>Median healing time</dt>
                <dd>5.80 s</dd>
              </div>
            </dl>
            <p className="panel-note">
              104 healing attempts produced 96 accepted recoveries, including
              11 false positives. HSR measures recovery, while FPR separately
              captures incorrect element selection on the evaluated dataset.
            </p>
            <p className="validation-note">
              Practitioner validation: 92.50% from two QA reviewers.
            </p>
          </TabsContent>

          <TabsContent value="limits" className="research-panel">
            <h3>Recovery depends on DOM context.</h3>
            <ul className="limits-list">
              <li>
                Stable labels and compatible elements help the matcher locate
                the intended target.
              </li>
              <li>
                Similar attributes, text-free elements, hidden controls, and
                overlays can cause incorrect selection.
              </li>
              <li>
                Anti-bot protections can block test execution before locator
                healing begins.
              </li>
              <li>
                Healing time varies with DOM size, page loading, and network
                conditions; the dataset does not represent every website.
              </li>
            </ul>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

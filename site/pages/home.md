---
title: "Find the improvements that matter. Check the revision."
description: "Review how useful, clear, credible, and well-presented a tool, site, skill, or portfolio is. CraftAssay gives your agent a method for prioritizing improvements with evidence, then comparing a later revision to see what was resolved and what remains."
order: 0
---

<section class="stage" data-version="first" aria-label="CraftAssay overview">
<div class="copy">
<h1>Find the improvements that matter. Check the revision.</h1>
<p class="lede">CraftAssay gives your agent a method for reviewing a tool, site, skill, or portfolio: rank the improvements with evidence, then compare the next version to see what was resolved.</p>
<a class="cta" href="/docs/install">Install CraftAssay</a>
<div class="review">
<div class="versions" role="group" aria-label="Version">
<button type="button" data-set="first" aria-pressed="true">First review</button>
<button type="button" data-set="revised" aria-pressed="false">After the revision</button>
</div>
<div class="finding" aria-live="polite">
<div data-finding="1">
<h2>The privacy claim contradicts automatic sync</h2>
<div data-in="first"><p>“Nothing leaves your machine. Ever.” sits above “Syncs to every laptop you own.”</p><p class="open">Open, first priority</p></div>
<div data-in="revised" hidden><p>Now: “Notes stay on this device unless you turn on sync.” Accuracy moves from 3 to 6.</p><p class="resolved">Resolved</p></div>
</div>
<div data-finding="2" hidden>
<h2>The privacy whitepaper is missing</h2>
<div data-in="first"><p>The proof offered for the privacy claim leads to a page that isn’t there.</p><p class="open">Open, first priority</p></div>
<div data-in="revised" hidden><p>The revision removes the link.</p><p class="resolved">Resolved</p></div>
</div>
<div data-finding="3" hidden>
<h2>The job arrives after the promise</h2>
<div data-in="first"><p>A newcomer has to work out what the app does after its strongest claim.</p><p class="open">Open, second priority</p></div>
<div data-in="revised" hidden><p>The first sentence is still a slogan. Lead with local notes.</p><p class="open">Still open</p></div>
</div>
<div data-finding="4" hidden>
<h2>Can sync stay off after install?</h2>
<div data-in="first"><p>The page doesn’t say, and no running app was inspected.</p><p class="open">Open, second priority</p></div>
<div data-in="revised" hidden><p>The page now says sync is optional. Confirm it on a first install.</p><p class="open">Still open</p></div>
</div>
</div>
<p class="note">From the sample review of HarborNote, a fictional notes app. An assessment, not a certification. The source stays unchanged.</p>
</div>
</div>
<div class="dish">
<img src="/art/dish.webp" alt="" width="672" height="554">
<button type="button" data-finding="1" aria-pressed="true" aria-label="The privacy claim contradicts automatic sync"><img src="/art/bead.webp" alt="" width="153" height="143"></button>
<button type="button" data-finding="2" aria-pressed="false" aria-label="The privacy whitepaper is missing"><img src="/art/bead.webp" alt="" width="153" height="143"></button>
<button type="button" data-finding="3" aria-pressed="false" aria-label="The job arrives after the promise"><img src="/art/bead.webp" alt="" width="153" height="143"></button>
<button type="button" data-finding="4" aria-pressed="false" aria-label="Can sync stay off after install?"><img src="/art/bead.webp" alt="" width="153" height="143"></button>
<p><span data-in="first">Four findings. Pick a bead.</span><span data-in="revised" hidden>Two findings remain in the dish.</span></p>
</div>
</section>

<figure class="worked-example" id="see-a-sample-review" tabindex="-1">
<figcaption>Resolve a privacy promise that contradicts itself</figcaption>
<p class="example-context">HarborNote is a fictional notes app. These excerpts connect its sample review, the author’s revised page, and the later comparison.</p>
<section class="example-step" aria-labelledby="example-step-1">
<h2 id="example-step-1"><span>1 · Original page</span> Can my notes leave this device?</h2>
<blockquote><p>“Nothing leaves your machine. Ever.”<br>“Syncs to every laptop you own.”</p></blockquote><p>The page offers both claims without explaining how they fit together.</p>
</section>
<section class="example-step example-report" aria-labelledby="example-step-2">
<h2 id="example-step-2"><span>2 · CraftAssay finding</span> Fix the claim before polishing the pitch</h2>
<p><strong>harbornote-F001 · P1 · claim-risk</strong><br>Surface: the page’s privacy and sync claims.</p><p>A privacy-seeking reader cannot tell what stays local. Name which data stays on the machine when sync is off.</p><p>P1 is the highest priority. The finding gives the author a specific correction to make.</p>
</section>
<section class="example-step" aria-labelledby="example-step-3">
<h2 id="example-step-3"><span>3 · Author edit + later review</span> The choice is now explicit</h2>
<blockquote><p>Notes stay on this device unless you turn on sync.</p></blockquote><p><strong>Later comparison:</strong> <code>harbornote-F001 → resolved</code></p><p class="example-payoff">Readers can distinguish local notes from optional sync. The review checks that the contradiction is gone.</p>
</section>
<p class="value-note">This is a review of fictional copy, not a privacy audit. The author makes the edit. Scores support the finding: Accuracy moves from 3 to 6; Utility stays 6.</p>
<p class="example-links"><a href="/docs/sample-report">Read the full review</a> · <a href="/docs/sample-comparison">Inspect the later comparison</a></p>
</figure>

## What it reads, writes, and changes

| | |
| --- | --- |
| Reads | A tool, site, skill, spec, portfolio, URL, or paste |
| Writes | A dated run folder: `report.md`, a scorecard, findings, and coverage |
| Changes | Nothing. Read the findings, then make the smallest useful correction yourself or ask the agent for that named edit |

| Label | Means |
| --- | --- |
| **Review** | Inspect, assess, score, and recommend |
| **Findings** | Specific issues with evidence and the smallest useful correction |
| **Scores** | Seven dimensions from 1 to 10, or NR (not rated) when evidence is missing |
| **Evidence** | What was inspected, and what was not |
| **Compare versions** | Finding status and explained score changes |

Accuracy is freedom from misleading claims in the inspected presentation. It is not a measured bug rate.

## CraftAssay and Cold-eye

[Cold-eye](https://coldeye.dev) asks whether a newcomer can use what is presented as ready. CraftAssay asks how useful, clear, credible, and well-presented the work is. First-use friction still belongs in a CraftAssay finding when it affects those scores. CraftAssay does not issue a release-readiness verdict. A clean Cold-eye review does not mean CraftAssay will score the work highly.

[Smell Check](https://smellcheck.dev) reviews unearned language. [Detangler](https://detangler.dev) reviews what editing tangled.

Built by [Catalyst Forge LLC](https://www.catalystforge.com). MIT. [About](/about)

<script src="/dish.js" defer></script>

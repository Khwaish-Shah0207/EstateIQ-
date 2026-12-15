# About page — complete style reference

Scope: current About page, all three breakpoints, shared Main Layout, referenced local components and styles. No project changes were made.

This is a design-value inventory and CSS translation, not a byte-for-byte export of Framer’s generated production CSS. Flexible sizes, inherited component values, image cropping, font loading, auto-fit headings and spring animation need runtime-specific handling. The accompanying JSON preserves the original inspected values, including interactions and effects.

## Responsive layout

| View | Range | Design width |
|---|---|---|
| Desktop | 1200px and above | 1200px |
| Tablet | 810–1199.98px | 810px |
| Phone | Below 810px | 390px |

## Colors

| Role | Value |
|---|---|
| Primary | #111111 |
| Accent Soft | #EFF29B |
| Background | #F7F6F2 |
| Accent Mint | #C8F0BE |
| Secondary | #A6A6A1 |
| Tertiary | #5C5C57 |
| Surface | #FFFFFF |
| Border | #E3E2DC |
| On Dark Muted | #8C8C87 |
| Accent | #D8F05E |

## Typography

| Style | Family | Weight | Desktop | Tablet | Phone | Line height | Tracking |
|---|---|---|---|---|---|---|---|
| Body Large | Inter | 500 | 18px | 17px | 16px | 1.5em | -0.012em |
| Label | Inter | 500 | 12px | 12px | 12px | 1.3em | 0.02em |
| H1 | Inter Display | 700 | 96px | 72px | 48px | 1em | -0.045em |
| H2 | Inter Display | 700 | 64px | 56px | 42px | 1.02em | -0.04em |
| Body | Inter | 400 | 15px | 15px | 15px | 1.55em | -0.005em |
| Display Number | LED Dot | 400 | 30px | 30px | 30px | 1.1em | 0em |
| H4 | Inter Display | 600 | 24px | 22px | 21px | 1.2em | -0.02em |
| Number | LED Dot | 400 | 15px | 15px | 15px | 1.2em | 0em |
| Small | Inter | 500 | 13px | 13px | 13px | 1.4em | 0em |
| H3 | Inter Display | 600 | 36px | 32px | 26px | 1.12em | -0.03em |
| Button | Inter | 600 | 12px | 12px | 12px | 1em | 0.03em |

## Link states

### Logo Link

```json
{
  "textColor": "var(--token-FwLjtCwYX)",
  "hover": {
    "textColor": "var(--token-QnXqcgprQ)"
  },
  "current": {
    "textColor": "var(--token-FwLjtCwYX)"
  },
  "transition": {
    "type": "tween",
    "ease": [
      0.44,
      0,
      0.56,
      1
    ],
    "duration": "0.2s",
    "delay": "0s"
  }
}
```

### Nav Link

```json
{
  "textColor": "var(--token-FwLjtCwYX)",
  "hover": {
    "textColor": "var(--token-lNMLIMWSS)"
  },
  "current": {
    "textColor": "var(--token-lNMLIMWSS)"
  },
  "transition": {
    "type": "tween",
    "ease": [
      0.44,
      0,
      0.56,
      1
    ],
    "duration": "0.2s",
    "delay": "0s"
  }
}
```

### Footer Link

```json
{
  "textColor": "var(--token-XsaisJQki)",
  "hover": {
    "textColor": "var(--token-l0y2v46aE)"
  },
  "current": {
    "textColor": "var(--token-l0y2v46aE)"
  },
  "transition": {
    "type": "tween",
    "ease": [
      0.44,
      0,
      0.56,
      1
    ],
    "duration": "0.2s",
    "delay": "0s"
  }
}
```

## Complete CSS reference

Selectors below are descriptive export labels, not the live site’s selectors. Breakpoint and variant paths are retained in comments so each treatment can be located. For exact original layout, motion, controls and image references, use the full values JSON.

```css
/* Reference CSS translated from the About page, shared layout and local components.
   Framer flexible dimensions, image assets, auto-fit text and spring motion require
   implementation-specific handling; this is not Framer's compiled stylesheet. */
:root {
  --primary: #111111;
  --accent-soft: #EFF29B;
  --background: #F7F6F2;
  --accent-mint: #C8F0BE;
  --secondary: #A6A6A1;
  --tertiary: #5C5C57;
  --surface: #FFFFFF;
  --border: #E3E2DC;
  --on-dark-muted: #8C8C87;
  --accent: #D8F05E;
}

.text-body-large {
  font-family: "Inter", sans-serif;
  font-size: 18px;
  font-style: normal;
  font-weight: 500;
  letter-spacing: -0.012em;
  line-height: 1.5em;
  text-alignment: start;
  color: var(--primary);
  text-decoration: none;
  text-transform: none;
}
@media (min-width: 810px) and (max-width: 1199.98px) {
  .text-body-large {
    min-width: 810px;
    font-size: 17px;
    letter-spacing: -0.012em;
    line-height: 1.5em;
  }
}
@media (max-width: 809.98px) {
  .text-body-large {
    min-width: 0px;
    font-size: 16px;
    letter-spacing: -0.012em;
    line-height: 1.5em;
  }
}

.text-label {
  font-family: "Inter", sans-serif;
  font-size: 12px;
  font-style: normal;
  font-weight: 500;
  letter-spacing: 0.02em;
  line-height: 1.3em;
  text-alignment: start;
  color: var(--primary);
  text-decoration: none;
  text-transform: uppercase;
}

.text-h1 {
  font-family: "Inter Display", sans-serif;
  font-size: 96px;
  font-style: normal;
  font-weight: 700;
  letter-spacing: -0.045em;
  line-height: 1em;
  text-alignment: start;
  color: var(--primary);
  text-decoration: none;
  text-transform: none;
}
@media (min-width: 810px) and (max-width: 1199.98px) {
  .text-h1 {
    min-width: 810px;
    font-size: 72px;
    letter-spacing: -0.045em;
    line-height: 1em;
  }
}
@media (max-width: 809.98px) {
  .text-h1 {
    min-width: 0px;
    font-size: 48px;
    letter-spacing: -0.045em;
    line-height: 1em;
  }
}

.text-h2 {
  font-family: "Inter Display", sans-serif;
  font-size: 64px;
  font-style: normal;
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1.02em;
  text-alignment: start;
  color: var(--primary);
  text-decoration: none;
  text-transform: none;
}
@media (min-width: 810px) and (max-width: 1199.98px) {
  .text-h2 {
    min-width: 810px;
    font-size: 56px;
    letter-spacing: -0.04em;
    line-height: 1.02em;
  }
}
@media (max-width: 809.98px) {
  .text-h2 {
    min-width: 0px;
    font-size: 42px;
    letter-spacing: -0.04em;
    line-height: 1.02em;
  }
}

.text-body {
  font-family: "Inter", sans-serif;
  font-size: 15px;
  font-style: normal;
  font-weight: 400;
  letter-spacing: -0.005em;
  line-height: 1.55em;
  text-alignment: start;
  color: var(--primary);
  text-decoration: none;
  text-transform: none;
}

.text-display-number {
  font-family: "LED Dot", sans-serif;
  font-size: 30px;
  font-style: normal;
  font-weight: 400;
  letter-spacing: 0em;
  line-height: 1.1em;
  text-alignment: start;
  color: var(--primary);
  text-decoration: none;
  text-transform: none;
}

.text-h4 {
  font-family: "Inter Display", sans-serif;
  font-size: 24px;
  font-style: normal;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.2em;
  text-alignment: start;
  color: var(--primary);
  text-decoration: none;
  text-transform: none;
}
@media (min-width: 810px) and (max-width: 1199.98px) {
  .text-h4 {
    min-width: 810px;
    font-size: 22px;
    letter-spacing: -0.02em;
    line-height: 1.2em;
  }
}
@media (max-width: 809.98px) {
  .text-h4 {
    min-width: 0px;
    font-size: 21px;
    letter-spacing: -0.02em;
    line-height: 1.2em;
  }
}

.text-number {
  font-family: "LED Dot", sans-serif;
  font-size: 15px;
  font-style: normal;
  font-weight: 400;
  letter-spacing: 0em;
  line-height: 1.2em;
  text-alignment: start;
  color: var(--primary);
  text-decoration: none;
  text-transform: none;
}

.text-small {
  font-family: "Inter", sans-serif;
  font-size: 13px;
  font-style: normal;
  font-weight: 500;
  letter-spacing: 0em;
  line-height: 1.4em;
  text-alignment: start;
  color: var(--primary);
  text-decoration: none;
  text-transform: none;
}

.text-h3 {
  font-family: "Inter Display", sans-serif;
  font-size: 36px;
  font-style: normal;
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.12em;
  text-alignment: start;
  color: var(--primary);
  text-decoration: none;
  text-transform: none;
}
@media (min-width: 810px) and (max-width: 1199.98px) {
  .text-h3 {
    min-width: 810px;
    font-size: 32px;
    letter-spacing: -0.03em;
    line-height: 1.12em;
  }
}
@media (max-width: 809.98px) {
  .text-h3 {
    min-width: 0px;
    font-size: 26px;
    letter-spacing: -0.03em;
    line-height: 1.12em;
  }
}

.text-button {
  font-family: "Inter", sans-serif;
  font-size: 12px;
  font-style: normal;
  font-weight: 600;
  letter-spacing: 0.03em;
  line-height: 1em;
  text-alignment: start;
  color: var(--primary);
  text-decoration: none;
  text-transform: uppercase;
}

/* About / Desktop */
.layer-1-desktop {
  display: flex;
  background: #FFFFFF;
  gap: 0px;
  height: 4744px;
  left: 0px;
  opacity: 1;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  top: 0px;
  width: 1200px;
}

/* About / Desktop / Page Content */
.layer-2-page-content {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  overflow: clip;
  padding: 0px;
  position: relative;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Desktop / Page Content / Page Hero */
.layer-3-page-hero {
  height: auto;
  opacity: 1;
  position: relative;
  width: 100%;
}

/* About / Desktop / Page Content / Biography */
.layer-4-biography {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 120px 48px 120px 48px;
  position: relative;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Desktop / Page Content / Biography / Container */
.layer-5-container {
  display: flex;
  gap: 64px;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Desktop / Page Content / Biography / Container / Section Header */
.layer-6-section-header {
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Desktop / Page Content / Biography / Container / Biography Row */
.layer-7-biography-row {
  display: flex;
  gap: 48px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: horizontal;
  justify-content: flex-start;
  flex: 1;
}

/* About / Desktop / Page Content / Biography / Container / Biography Row / Portrait */
.layer-8-portrait {
  background: data:framer/asset-reference,yy9XREMmFU30I0Eu82HRLj4ww4g.jpg?originalFilename=photo-1612548403247-aa2873e9422d%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400;
  height: 620px;
  opacity: 1;
  position: relative;
  border-radius: 8px;
  flex: 1;
}

/* About / Desktop / Page Content / Biography / Container / Biography Row / Story */
.layer-9-story {
  display: flex;
  gap: 24px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  flex: 1;
}

/* About / Desktop / Page Content / Biography / Container / Biography Row / Story / Paragraph 1 */
.layer-10-paragraph-1 {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Desktop / Page Content / Biography / Container / Biography Row / Story / Paragraph 1 / TextBlock */
.layer-11-textblock {
  color: var(--primary);
}

/* About / Desktop / Page Content / Biography / Container / Biography Row / Story / Paragraph 1 / TextBlock / TextRun */
.layer-12-textrun {
  color: var(--primary);
}

/* About / Desktop / Page Content / Biography / Container / Biography Row / Story / Paragraph 2 */
.layer-13-paragraph-2 {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Desktop / Page Content / Biography / Container / Biography Row / Story / Paragraph 2 / TextBlock */
.layer-14-textblock {
  color: var(--primary);
}

/* About / Desktop / Page Content / Biography / Container / Biography Row / Story / Paragraph 2 / TextBlock / TextRun */
.layer-15-textrun {
  color: var(--primary);
}

/* About / Desktop / Page Content / Biography / Container / Biography Row / Story / Paragraph 3 */
.layer-16-paragraph-3 {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Desktop / Page Content / Biography / Container / Biography Row / Story / Paragraph 3 / TextBlock */
.layer-17-textblock {
  color: var(--primary);
}

/* About / Desktop / Page Content / Biography / Container / Biography Row / Story / Paragraph 3 / TextBlock / TextRun */
.layer-18-textrun {
  color: var(--primary);
}

/* About / Desktop / Page Content / Biography / Container / Biography Row / Story / Highlight */
.layer-19-highlight {
  display: flex;
  background: var(--accent-soft);
  gap: 10px;
  height: auto;
  opacity: 1;
  padding: 12px 16px 12px 16px;
  position: relative;
  border-radius: 8px;
  align-items: center;
  flex-direction: horizontal;
  justify-content: flex-start;
  width: auto;
}

/* About / Desktop / Page Content / Biography / Container / Biography Row / Story / Highlight / Highlight Text */
.layer-20-highlight-text {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* About / Desktop / Page Content / Biography / Container / Biography Row / Story / Highlight / Highlight Text / TextBlock */
.layer-21-textblock {
  color: var(--primary);
}

/* About / Desktop / Page Content / Biography / Container / Biography Row / Story / Highlight / Highlight Text / TextBlock / TextRun */
.layer-22-textrun {
  color: var(--primary);
}

/* About / Desktop / Page Content / Services Overview */
.layer-23-services-overview {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 120px 48px 120px 48px;
  position: relative;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Desktop / Page Content / Services Overview / Container */
.layer-24-container {
  display: flex;
  gap: 64px;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Desktop / Page Content / Services Overview / Container / Section Header */
.layer-25-section-header {
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Desktop / Page Content / Services Overview / Container / Service Grid */
.layer-26-service-grid {
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  width: 100%;
}

/* About / Desktop / Page Content / Services Overview / Container / Service Grid / Service Card */
.layer-27-service-card {
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Desktop / Page Content / Awards & Recognition */
.layer-28-awards-recognition {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 120px 48px 120px 48px;
  position: relative;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Desktop / Page Content / Awards & Recognition / Container */
.layer-29-container {
  display: flex;
  gap: 64px;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Desktop / Page Content / Awards & Recognition / Container / Section Header */
.layer-30-section-header {
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Desktop / Page Content / Awards & Recognition / Container / Award List */
.layer-31-award-list {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Desktop / Page Content / Awards & Recognition / Container / Award List / Award Row */
.layer-32-award-row {
  height: 88px;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Desktop / Page Content / Playlist */
.layer-33-playlist {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 120px 48px 120px 48px;
  position: relative;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Desktop / Page Content / Playlist / Container */
.layer-34-container {
  display: flex;
  gap: 64px;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Desktop / Page Content / Playlist / Container / Section Header */
.layer-35-section-header {
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Desktop / Page Content / Playlist / Container / Spotify Embed */
.layer-36-spotify-embed {
  display: flex;
  gap: 0px;
  height: 899px;
  opacity: 1;
  overflow: clip;
  padding: 0px;
  position: relative;
  border-radius: 12px;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Desktop / Page Content / Playlist / Container / Spotify Embed / Spotify Playlist */
.layer-37-spotify-playlist {
  flex: 1;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Desktop / Page Content / Closing CTA */
.layer-38-closing-cta {
  height: auto;
  opacity: 1;
  position: relative;
  width: 100%;
}

/* About / Tablet */
.layer-39-tablet {
  display: flex;
  background: #FFFFFF;
  gap: 0px;
  height: 4700px;
  left: 1300px;
  opacity: 1;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  top: 0px;
  width: 810px;
}

/* About / Tablet / Page Content */
.layer-40-page-content {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  overflow: clip;
  padding: 0px;
  position: relative;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Tablet / Page Content / Page Hero */
.layer-41-page-hero {
  height: auto;
  opacity: 1;
  position: relative;
  width: 100%;
}

/* About / Tablet / Page Content / Biography */
.layer-42-biography {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 96px 24px 96px 24px;
  position: relative;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Tablet / Page Content / Biography / Container */
.layer-43-container {
  display: flex;
  gap: 40px;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Tablet / Page Content / Biography / Container / Section Header */
.layer-44-section-header {
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Tablet / Page Content / Biography / Container / Biography Row */
.layer-45-biography-row {
  display: flex;
  gap: 48px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: horizontal;
  justify-content: flex-start;
  flex: 1;
}

/* About / Tablet / Page Content / Biography / Container / Biography Row / Portrait */
.layer-46-portrait {
  background: data:framer/asset-reference,yy9XREMmFU30I0Eu82HRLj4ww4g.jpg?originalFilename=photo-1612548403247-aa2873e9422d%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400;
  height: 560px;
  opacity: 1;
  position: relative;
  border-radius: 8px;
  flex: 1;
}

/* About / Tablet / Page Content / Biography / Container / Biography Row / Story */
.layer-47-story {
  display: flex;
  gap: 24px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  flex: 1;
}

/* About / Tablet / Page Content / Biography / Container / Biography Row / Story / Paragraph 1 */
.layer-48-paragraph-1 {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Tablet / Page Content / Biography / Container / Biography Row / Story / Paragraph 1 / TextBlock */
.layer-49-textblock {
  color: var(--primary);
}

/* About / Tablet / Page Content / Biography / Container / Biography Row / Story / Paragraph 1 / TextBlock / TextRun */
.layer-50-textrun {
  color: var(--primary);
}

/* About / Tablet / Page Content / Biography / Container / Biography Row / Story / Paragraph 2 */
.layer-51-paragraph-2 {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Tablet / Page Content / Biography / Container / Biography Row / Story / Paragraph 2 / TextBlock */
.layer-52-textblock {
  color: var(--primary);
}

/* About / Tablet / Page Content / Biography / Container / Biography Row / Story / Paragraph 2 / TextBlock / TextRun */
.layer-53-textrun {
  color: var(--primary);
}

/* About / Tablet / Page Content / Biography / Container / Biography Row / Story / Paragraph 3 */
.layer-54-paragraph-3 {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Tablet / Page Content / Biography / Container / Biography Row / Story / Paragraph 3 / TextBlock */
.layer-55-textblock {
  color: var(--primary);
}

/* About / Tablet / Page Content / Biography / Container / Biography Row / Story / Paragraph 3 / TextBlock / TextRun */
.layer-56-textrun {
  color: var(--primary);
}

/* About / Tablet / Page Content / Biography / Container / Biography Row / Story / Highlight */
.layer-57-highlight {
  display: flex;
  background: var(--accent-soft);
  gap: 10px;
  height: auto;
  opacity: 1;
  padding: 12px 16px 12px 16px;
  position: relative;
  border-radius: 8px;
  align-items: center;
  flex-direction: horizontal;
  justify-content: flex-start;
  width: auto;
}

/* About / Tablet / Page Content / Biography / Container / Biography Row / Story / Highlight / Highlight Text */
.layer-58-highlight-text {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* About / Tablet / Page Content / Biography / Container / Biography Row / Story / Highlight / Highlight Text / TextBlock */
.layer-59-textblock {
  color: var(--primary);
}

/* About / Tablet / Page Content / Biography / Container / Biography Row / Story / Highlight / Highlight Text / TextBlock / TextRun */
.layer-60-textrun {
  color: var(--primary);
}

/* About / Tablet / Page Content / Services Overview */
.layer-61-services-overview {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 96px 24px 96px 24px;
  position: relative;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Tablet / Page Content / Services Overview / Container */
.layer-62-container {
  display: flex;
  gap: 40px;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Tablet / Page Content / Services Overview / Container / Section Header */
.layer-63-section-header {
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Tablet / Page Content / Services Overview / Container / Service Grid */
.layer-64-service-grid {
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  width: 100%;
}

/* About / Tablet / Page Content / Services Overview / Container / Service Grid / Service Card */
.layer-65-service-card {
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Tablet / Page Content / Awards & Recognition */
.layer-66-awards-recognition {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 96px 24px 96px 24px;
  position: relative;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Tablet / Page Content / Awards & Recognition / Container */
.layer-67-container {
  display: flex;
  gap: 40px;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Tablet / Page Content / Awards & Recognition / Container / Section Header */
.layer-68-section-header {
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Tablet / Page Content / Awards & Recognition / Container / Award List */
.layer-69-award-list {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Tablet / Page Content / Awards & Recognition / Container / Award List / Award Row */
.layer-70-award-row {
  height: 88px;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Tablet / Page Content / Playlist */
.layer-71-playlist {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 96px 24px 96px 24px;
  position: relative;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Tablet / Page Content / Playlist / Container */
.layer-72-container {
  display: flex;
  gap: 40px;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Tablet / Page Content / Playlist / Container / Section Header */
.layer-73-section-header {
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Tablet / Page Content / Playlist / Container / Spotify Embed */
.layer-74-spotify-embed {
  display: flex;
  gap: 0px;
  height: 899px;
  opacity: 1;
  overflow: clip;
  padding: 0px;
  position: relative;
  border-radius: 12px;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Tablet / Page Content / Playlist / Container / Spotify Embed / Spotify Playlist */
.layer-75-spotify-playlist {
  flex: 1;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Tablet / Page Content / Closing CTA */
.layer-76-closing-cta {
  height: auto;
  opacity: 1;
  position: relative;
  width: 100%;
}

/* About / Phone */
.layer-77-phone {
  display: flex;
  background: #FFFFFF;
  gap: 0px;
  height: 6081px;
  left: 2210px;
  opacity: 1;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  top: 0px;
  width: 390px;
}

/* About / Phone / Page Content */
.layer-78-page-content {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  overflow: clip;
  padding: 0px;
  position: relative;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Phone / Page Content / Page Hero */
.layer-79-page-hero {
  height: auto;
  opacity: 1;
  position: relative;
  width: 100%;
}

/* About / Phone / Page Content / Biography */
.layer-80-biography {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 72px 24px 72px 24px;
  position: relative;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Phone / Page Content / Biography / Container */
.layer-81-container {
  display: flex;
  gap: 40px;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Phone / Page Content / Biography / Container / Section Header */
.layer-82-section-header {
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Phone / Page Content / Biography / Container / Biography Row */
.layer-83-biography-row {
  display: flex;
  gap: 32px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  flex: 1;
}

/* About / Phone / Page Content / Biography / Container / Biography Row / Portrait */
.layer-84-portrait {
  background: data:framer/asset-reference,yy9XREMmFU30I0Eu82HRLj4ww4g.jpg?originalFilename=photo-1612548403247-aa2873e9422d%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400;
  height: 400px;
  opacity: 1;
  position: relative;
  border-radius: 8px;
  flex: 1;
}

/* About / Phone / Page Content / Biography / Container / Biography Row / Story */
.layer-85-story {
  display: flex;
  gap: 24px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  flex: 1;
}

/* About / Phone / Page Content / Biography / Container / Biography Row / Story / Paragraph 1 */
.layer-86-paragraph-1 {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Phone / Page Content / Biography / Container / Biography Row / Story / Paragraph 1 / TextBlock */
.layer-87-textblock {
  color: var(--primary);
}

/* About / Phone / Page Content / Biography / Container / Biography Row / Story / Paragraph 1 / TextBlock / TextRun */
.layer-88-textrun {
  color: var(--primary);
}

/* About / Phone / Page Content / Biography / Container / Biography Row / Story / Paragraph 2 */
.layer-89-paragraph-2 {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Phone / Page Content / Biography / Container / Biography Row / Story / Paragraph 2 / TextBlock */
.layer-90-textblock {
  color: var(--primary);
}

/* About / Phone / Page Content / Biography / Container / Biography Row / Story / Paragraph 2 / TextBlock / TextRun */
.layer-91-textrun {
  color: var(--primary);
}

/* About / Phone / Page Content / Biography / Container / Biography Row / Story / Paragraph 3 */
.layer-92-paragraph-3 {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Phone / Page Content / Biography / Container / Biography Row / Story / Paragraph 3 / TextBlock */
.layer-93-textblock {
  color: var(--primary);
}

/* About / Phone / Page Content / Biography / Container / Biography Row / Story / Paragraph 3 / TextBlock / TextRun */
.layer-94-textrun {
  color: var(--primary);
}

/* About / Phone / Page Content / Biography / Container / Biography Row / Story / Highlight */
.layer-95-highlight {
  display: flex;
  background: var(--accent-soft);
  gap: 10px;
  height: auto;
  max-width: 340px;
  opacity: 1;
  padding: 12px 16px 12px 16px;
  position: relative;
  border-radius: 8px;
  align-items: center;
  flex-direction: horizontal;
  justify-content: flex-start;
  flex: 1;
}

/* About / Phone / Page Content / Biography / Container / Biography Row / Story / Highlight / Highlight Text */
.layer-96-highlight-text {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Phone / Page Content / Biography / Container / Biography Row / Story / Highlight / Highlight Text / TextBlock */
.layer-97-textblock {
  color: var(--primary);
}

/* About / Phone / Page Content / Biography / Container / Biography Row / Story / Highlight / Highlight Text / TextBlock / TextRun */
.layer-98-textrun {
  color: var(--primary);
}

/* About / Phone / Page Content / Services Overview */
.layer-99-services-overview {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 72px 24px 72px 24px;
  position: relative;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Phone / Page Content / Services Overview / Container */
.layer-100-container {
  display: flex;
  gap: 40px;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Phone / Page Content / Services Overview / Container / Section Header */
.layer-101-section-header {
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Phone / Page Content / Services Overview / Container / Service Grid */
.layer-102-service-grid {
  display: flex;
  gap: 12px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Phone / Page Content / Services Overview / Container / Service Grid / Service Card */
.layer-103-service-card {
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Phone / Page Content / Awards & Recognition */
.layer-104-awards-recognition {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 72px 24px 72px 24px;
  position: relative;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Phone / Page Content / Awards & Recognition / Container */
.layer-105-container {
  display: flex;
  gap: 40px;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Phone / Page Content / Awards & Recognition / Container / Section Header */
.layer-106-section-header {
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Phone / Page Content / Awards & Recognition / Container / Award List */
.layer-107-award-list {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Phone / Page Content / Awards & Recognition / Container / Award List / Award Row */
.layer-108-award-row {
  height: 88px;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Phone / Page Content / Playlist */
.layer-109-playlist {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 72px 24px 72px 24px;
  position: relative;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Phone / Page Content / Playlist / Container */
.layer-110-container {
  display: flex;
  gap: 40px;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Phone / Page Content / Playlist / Container / Section Header */
.layer-111-section-header {
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Phone / Page Content / Playlist / Container / Spotify Embed */
.layer-112-spotify-embed {
  display: flex;
  gap: 0px;
  height: 846px;
  opacity: 1;
  overflow: clip;
  padding: 0px;
  position: relative;
  border-radius: 12px;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* About / Phone / Page Content / Playlist / Container / Spotify Embed / Spotify Playlist */
.layer-113-spotify-playlist {
  flex: 1;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* About / Phone / Page Content / Closing CTA */
.layer-114-closing-cta {
  height: auto;
  opacity: 1;
  position: relative;
  width: 100%;
}

/* Main Layout / Desktop */
.layer-115-desktop {
  display: flex;
  background: var(--background);
  gap: 0px;
  height: 6000px;
  left: 0px;
  opacity: 1;
  overflow: clip;
  padding: 0px;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  top: 0px;
  width: 1200px;
}

/* Main Layout / Desktop / Navigation */
.layer-116-navigation {
  height: auto;
  left: 0px;
  opacity: 1;
  position: fixed;
  right: 0px;
  top: 0px;
  width: 100%;
  z-index: 10;
}

/* Main Layout / Desktop / PlaceholderNode */
.layer-117-placeholdernode {
  position: relative;
}

/* Main Layout / Desktop / Footer */
.layer-118-footer {
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Main Layout / Tablet */
.layer-119-tablet {
  display: flex;
  background: var(--background);
  gap: 0px;
  height: 6000px;
  left: 1300px;
  opacity: 1;
  overflow: clip;
  padding: 0px;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  top: 0px;
  width: 810px;
}

/* Main Layout / Tablet / Navigation */
.layer-120-navigation {
  height: auto;
  left: 0px;
  opacity: 1;
  position: fixed;
  right: 0px;
  top: 0px;
  width: 100%;
  z-index: 10;
}

/* Main Layout / Tablet / PlaceholderNode */
.layer-121-placeholdernode {
  position: relative;
}

/* Main Layout / Tablet / Footer */
.layer-122-footer {
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Main Layout / Phone */
.layer-123-phone {
  display: flex;
  background: var(--background);
  gap: 0px;
  height: 6000px;
  left: 2210px;
  opacity: 1;
  overflow: clip;
  padding: 0px;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  top: 0px;
  width: 390px;
}

/* Main Layout / Phone / Navigation */
.layer-124-navigation {
  height: auto;
  left: 0px;
  opacity: 1;
  position: fixed;
  right: 0px;
  top: 0px;
  width: 100%;
  z-index: 10;
}

/* Main Layout / Phone / PlaceholderNode */
.layer-125-placeholdernode {
  position: relative;
}

/* Main Layout / Phone / Footer */
.layer-126-footer {
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Page Hero / Desktop */
.layer-127-desktop {
  display: flex;
  background: var(--background);
  gap: 0px;
  height: auto;
  left: 0px;
  opacity: 1;
  overflow: clip;
  padding: 176px 48px 64px 48px;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  top: 0px;
  width: 1200px;
}

/* Page Hero / Desktop / Glow Mint */
.layer-128-glow-mint {
  background: var(--accent-mint);
  height: 520px;
  left: -160px;
  opacity: 1;
  position: absolute;
  border-radius: 50%;
  top: -200px;
  width: 620px;
  z-index: 0;
}

/* Page Hero / Desktop / Glow Yellow */
.layer-129-glow-yellow {
  background: var(--accent-soft);
  height: 460px;
  left: 240px;
  opacity: 1;
  position: absolute;
  border-radius: 50%;
  top: -260px;
  width: 620px;
  z-index: 0;
}

/* Page Hero / Desktop / Content */
.layer-130-content {
  display: flex;
  gap: 32px;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
  z-index: 1;
}

/* Page Hero / Desktop / Content / Eyebrow */
.layer-131-eyebrow {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Page Hero / Desktop / Content / Heading */
.layer-132-heading {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  flex: 1;
}

/* Page Hero / Desktop / Content / Heading / Line One */
.layer-133-line-one {
  color: var(--secondary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Page Hero / Desktop / Content / Heading / Line Two */
.layer-134-line-two {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Page Hero / Desktop / Content / Details */
.layer-135-details {
  display: flex;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-end;
  flex-direction: horizontal;
  justify-content: space-between;
  flex: 1;
}

/* Page Hero / Desktop / Content / Details / Copy */
.layer-136-copy {
  color: var(--primary);
  height: auto;
  max-width: 100%;
  opacity: 1;
  position: relative;
  width: 620px;
}

/* Page Hero / Desktop / Content / Details / Caption */
.layer-137-caption {
  color: var(--tertiary);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Page Hero / Stacked */
.layer-138-stacked {
  display: flex;
  background: var(--background);
  gap: 0px;
  height: auto;
  left: 1300px;
  opacity: 1;
  overflow: clip;
  padding: 128px 24px 40px 24px;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  top: 0px;
  width: 390px;
}

/* Page Hero / Stacked / Glow Mint */
.layer-139-glow-mint {
  background: var(--accent-mint);
  height: 520px;
  left: -160px;
  opacity: 1;
  position: absolute;
  border-radius: 50%;
  top: -200px;
  width: 620px;
  z-index: 0;
}

/* Page Hero / Stacked / Glow Yellow */
.layer-140-glow-yellow {
  background: var(--accent-soft);
  height: 460px;
  left: 240px;
  opacity: 1;
  position: absolute;
  border-radius: 50%;
  top: -260px;
  width: 620px;
  z-index: 0;
}

/* Page Hero / Stacked / Content */
.layer-141-content {
  display: flex;
  gap: 32px;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
  z-index: 1;
}

/* Page Hero / Stacked / Content / Eyebrow */
.layer-142-eyebrow {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Page Hero / Stacked / Content / Heading */
.layer-143-heading {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  flex: 1;
}

/* Page Hero / Stacked / Content / Heading / Line One */
.layer-144-line-one {
  color: var(--secondary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Page Hero / Stacked / Content / Heading / Line Two */
.layer-145-line-two {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Page Hero / Stacked / Content / Details */
.layer-146-details {
  display: flex;
  gap: 20px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  flex: 1;
}

/* Page Hero / Stacked / Content / Details / Copy */
.layer-147-copy {
  color: var(--primary);
  height: auto;
  max-width: 100%;
  opacity: 1;
  position: relative;
  width: 100%;
}

/* Page Hero / Stacked / Content / Details / Caption */
.layer-148-caption {
  color: var(--tertiary);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Section Header / Desktop */
.layer-149-desktop {
  display: flex;
  background: var(--background);
  gap: 48px;
  height: auto;
  left: 0px;
  opacity: 1;
  padding: 0px;
  align-items: flex-end;
  flex-direction: horizontal;
  justify-content: flex-start;
  top: 0px;
  width: 1104px;
}

/* Section Header / Desktop / Heading */
.layer-150-heading {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  flex: 1;
}

/* Section Header / Desktop / Heading / Line One */
.layer-151-line-one {
  color: var(--secondary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Section Header / Desktop / Heading / Line Two */
.layer-152-line-two {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Section Header / Desktop / Details */
.layer-153-details {
  display: flex;
  gap: 14px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 300px;
}

/* Section Header / Desktop / Details / Label */
.layer-154-label {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Section Header / Desktop / Details / Description */
.layer-155-description {
  color: var(--tertiary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Section Header / Stacked */
.layer-156-stacked {
  display: flex;
  background: var(--background);
  gap: 24px;
  height: auto;
  left: 1200px;
  opacity: 1;
  padding: 0px;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  top: 0px;
  width: 390px;
}

/* Section Header / Stacked / Heading */
.layer-157-heading {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  flex: 1;
}

/* Section Header / Stacked / Heading / Line One */
.layer-158-line-one {
  color: var(--secondary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Section Header / Stacked / Heading / Line Two */
.layer-159-line-two {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Section Header / Stacked / Details */
.layer-160-details {
  display: flex;
  gap: 14px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  flex: 1;
}

/* Section Header / Stacked / Details / Label */
.layer-161-label {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Section Header / Stacked / Details / Description */
.layer-162-description {
  color: var(--tertiary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Service Card / Default */
.layer-163-default {
  display: flex;
  cursor: default;
  background: var(--surface);
  gap: 56px;
  height: auto;
  left: 0px;
  opacity: 1;
  padding: 28px;
  border-radius: 8px;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  top: 0px;
  width: 352px;
}

/* Service Card / Default / Number */
.layer-164-number {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Service Card / Default / Text */
.layer-165-text {
  display: flex;
  gap: 10px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  flex: 1;
}

/* Service Card / Default / Text / Title */
.layer-166-title {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Service Card / Default / Text / Description */
.layer-167-description {
  color: var(--tertiary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Service Card / Hover */
.layer-168-hover {
  display: flex;
  cursor: default;
  background: var(--accent-soft);
  gap: 56px;
  height: auto;
  left: 0px;
  opacity: 1;
  padding: 28px;
  border-radius: 8px;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  top: 400px;
  width: 352px;
}

/* Service Card / Hover / Number */
.layer-169-number {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Service Card / Hover / Text */
.layer-170-text {
  display: flex;
  gap: 10px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  flex: 1;
}

/* Service Card / Hover / Text / Title */
.layer-171-title {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Service Card / Hover / Text / Description */
.layer-172-description {
  color: var(--tertiary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Award Row / Default */
.layer-173-default {
  display: flex;
  border-bottom: 0px;
  border-color: var(--border);
  border-left: 0px;
  border-right: 0px;
  border-style: solid;
  border-top: 1px;
  background: var(--background);
  gap: 24px;
  height: 88px;
  left: 0px;
  opacity: 1;
  padding: 0px;
  align-items: center;
  flex-direction: horizontal;
  justify-content: flex-start;
  top: 0px;
  width: 700px;
}

/* Award Row / Default / Year */
.layer-174-year {
  color: var(--tertiary);
  height: auto;
  opacity: 1;
  position: relative;
  width: 64px;
}

/* Award Row / Default / Title */
.layer-175-title {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* CTA Banner / Desktop */
.layer-176-desktop {
  display: flex;
  background: var(--background);
  gap: 0px;
  height: auto;
  left: 0px;
  opacity: 1;
  overflow: clip;
  padding: 140px 48px 140px 48px;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  top: 0px;
  width: 1200px;
}

/* CTA Banner / Desktop / Content */
.layer-177-content {
  display: flex;
  gap: 40px;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* CTA Banner / Desktop / Content / Heading */
.layer-178-heading {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  flex: 1;
}

/* CTA Banner / Desktop / Content / Heading / Line One */
.layer-179-line-one {
  color: var(--secondary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* CTA Banner / Desktop / Content / Heading / Line Two */
.layer-180-line-two {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* CTA Banner / Desktop / Content / Details */
.layer-181-details {
  display: flex;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-end;
  flex-direction: horizontal;
  justify-content: space-between;
  flex: 1;
}

/* CTA Banner / Desktop / Content / Details / Copy */
.layer-182-copy {
  color: var(--primary);
  height: auto;
  max-width: 100%;
  opacity: 1;
  position: relative;
  width: 560px;
}

/* CTA Banner / Desktop / Content / Details / Button */
.layer-183-button {
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* CTA Banner / Stacked */
.layer-184-stacked {
  display: flex;
  background: var(--background);
  gap: 0px;
  height: auto;
  left: 1300px;
  opacity: 1;
  overflow: clip;
  padding: 80px 24px 80px 24px;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  top: 0px;
  width: 390px;
}

/* CTA Banner / Stacked / Content */
.layer-185-content {
  display: flex;
  gap: 40px;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* CTA Banner / Stacked / Content / Heading */
.layer-186-heading {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  flex: 1;
}

/* CTA Banner / Stacked / Content / Heading / Line One */
.layer-187-line-one {
  color: var(--secondary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* CTA Banner / Stacked / Content / Heading / Line Two */
.layer-188-line-two {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* CTA Banner / Stacked / Content / Details */
.layer-189-details {
  display: flex;
  gap: 24px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  flex: 1;
}

/* CTA Banner / Stacked / Content / Details / Copy */
.layer-190-copy {
  color: var(--primary);
  height: auto;
  max-width: 100%;
  opacity: 1;
  position: relative;
  width: 100%;
}

/* CTA Banner / Stacked / Content / Details / Button */
.layer-191-button {
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Navigation / Desktop */
.layer-192-desktop {
  display: flex;
  background: rgba(247,246,242,0.5);
  gap: 0px;
  height: 72px;
  left: 0px;
  opacity: 1;
  overflow: clip;
  padding: 0px 48px 0px 48px;
  align-items: center;
  flex-direction: horizontal;
  justify-content: space-between;
  top: 0px;
  width: 1200px;
}

/* Navigation / Desktop / Logo, Menu */
.layer-193-logo-menu {
  display: flex;
  gap: 24px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: center;
  flex-direction: horizontal;
  justify-content: flex-start;
  width: auto;
}

/* Navigation / Desktop / Logo, Menu / Logo */
.layer-194-logo {
  font-family: "Inter Display", sans-serif;
  font-size: 20px;
  font-style: normal;
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1em;
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Navigation / Desktop / Logo, Menu / Logo / TextBlock */
.layer-195-textblock {
  font-family: "Inter Display", sans-serif;
  font-size: 20px;
  font-style: normal;
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1em;
  color: var(--primary);
}

/* Navigation / Desktop / Logo, Menu / Logo / TextBlock / TextRun */
.layer-196-textrun {
  font-family: "Inter Display", sans-serif;
  font-size: 20px;
  font-style: normal;
  font-weight: 700;
  letter-spacing: -0.04em;
  color: var(--primary);
}

/* Navigation / Desktop / Logo, Menu / Role */
.layer-197-role {
  color: var(--tertiary);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Navigation / Desktop / Logo, Menu / Role / TextBlock */
.layer-198-textblock {
  color: var(--tertiary);
}

/* Navigation / Desktop / Logo, Menu / Role / TextBlock / TextRun */
.layer-199-textrun {
  color: var(--tertiary);
}

/* Navigation / Desktop / Logo, Menu / Menu Icon */
.layer-200-menu-icon {
  cursor: pointer;
  height: 28px;
  opacity: 1;
  position: relative;
  width: 28px;
}

/* Navigation / Desktop / Logo, Menu / Menu Icon / Top */
.layer-201-top {
  background: var(--primary);
  height: 2px;
  left: 3px;
  opacity: 1;
  border-radius: 2px;
  top: 9px;
  width: 22px;
}

/* Navigation / Desktop / Logo, Menu / Menu Icon / Bottom */
.layer-202-bottom {
  background: var(--primary);
  height: 2px;
  left: 3px;
  opacity: 1;
  border-radius: 2px;
  top: 17px;
  width: 22px;
}

/* Navigation / Desktop / Links */
.layer-203-links {
  display: flex;
  gap: 32px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: center;
  flex-direction: horizontal;
  justify-content: flex-start;
  width: auto;
}

/* Navigation / Desktop / Links / Home */
.layer-204-home {
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Navigation / Desktop / Links / About */
.layer-205-about {
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Navigation / Desktop / Links / Work */
.layer-206-work {
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Navigation / Desktop / Links / Contact */
.layer-207-contact {
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Navigation / Desktop / Actions */
.layer-208-actions {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: center;
  flex-direction: horizontal;
  justify-content: flex-start;
  width: auto;
}

/* Navigation / Desktop / Actions / CTA Button */
.layer-209-cta-button {
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Navigation / Phone */
.layer-210-phone {
  display: flex;
  background: rgba(247,246,242,0.72);
  gap: 0px;
  height: 64px;
  left: 1300px;
  opacity: 1;
  overflow: clip;
  padding: 0px 24px 0px 24px;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  top: 0px;
  width: 390px;
}

/* Navigation / Phone / Logo, Menu */
.layer-211-logo-menu {
  display: flex;
  gap: 24px;
  height: 64px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: center;
  flex-direction: horizontal;
  justify-content: space-between;
  flex: 1;
}

/* Navigation / Phone / Logo, Menu / Logo */
.layer-212-logo {
  font-family: "Inter Display", sans-serif;
  font-size: 20px;
  font-style: normal;
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1em;
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Navigation / Phone / Logo, Menu / Logo / TextBlock */
.layer-213-textblock {
  font-family: "Inter Display", sans-serif;
  font-size: 20px;
  font-style: normal;
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1em;
  color: var(--primary);
}

/* Navigation / Phone / Logo, Menu / Logo / TextBlock / TextRun */
.layer-214-textrun {
  font-family: "Inter Display", sans-serif;
  font-size: 20px;
  font-style: normal;
  font-weight: 700;
  letter-spacing: -0.04em;
  color: var(--primary);
}

/* Navigation / Phone / Logo, Menu / Role */
.layer-215-role {
  color: var(--tertiary);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Navigation / Phone / Logo, Menu / Role / TextBlock */
.layer-216-textblock {
  color: var(--tertiary);
}

/* Navigation / Phone / Logo, Menu / Role / TextBlock / TextRun */
.layer-217-textrun {
  color: var(--tertiary);
}

/* Navigation / Phone / Logo, Menu / Menu Icon */
.layer-218-menu-icon {
  cursor: pointer;
  height: 28px;
  opacity: 1;
  position: relative;
  width: 28px;
}

/* Navigation / Phone / Logo, Menu / Menu Icon / Top */
.layer-219-top {
  background: var(--primary);
  height: 2px;
  left: 3px;
  opacity: 1;
  border-radius: 2px;
  top: 9px;
  width: 22px;
}

/* Navigation / Phone / Logo, Menu / Menu Icon / Bottom */
.layer-220-bottom {
  background: var(--primary);
  height: 2px;
  left: 3px;
  opacity: 1;
  border-radius: 2px;
  top: 17px;
  width: 22px;
}

/* Navigation / Phone / Links */
.layer-221-links {
  display: flex;
  gap: 14px;
  height: auto;
  opacity: 1;
  padding: 12px 0px 20px 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  flex: 1;
}

/* Navigation / Phone / Links / Home */
.layer-222-home {
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Navigation / Phone / Links / About */
.layer-223-about {
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Navigation / Phone / Links / Work */
.layer-224-work {
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Navigation / Phone / Links / Contact */
.layer-225-contact {
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Navigation / Phone / Actions */
.layer-226-actions {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 0px 0px 24px 0px;
  position: relative;
  align-items: center;
  flex-direction: horizontal;
  justify-content: flex-start;
  flex: 1;
}

/* Navigation / Phone / Actions / CTA Button */
.layer-227-cta-button {
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Navigation / Phone Open */
.layer-228-phone-open {
  display: flex;
  background: var(--background);
  gap: 0px;
  height: auto;
  left: 1800px;
  opacity: 1;
  overflow: clip;
  padding: 0px 24px 0px 24px;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  top: 0px;
  width: 390px;
}

/* Navigation / Phone Open / Logo, Menu */
.layer-229-logo-menu {
  display: flex;
  gap: 24px;
  height: 64px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: center;
  flex-direction: horizontal;
  justify-content: space-between;
  flex: 1;
}

/* Navigation / Phone Open / Logo, Menu / Logo */
.layer-230-logo {
  font-family: "Inter Display", sans-serif;
  font-size: 20px;
  font-style: normal;
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1em;
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Navigation / Phone Open / Logo, Menu / Logo / TextBlock */
.layer-231-textblock {
  font-family: "Inter Display", sans-serif;
  font-size: 20px;
  font-style: normal;
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1em;
  color: var(--primary);
}

/* Navigation / Phone Open / Logo, Menu / Logo / TextBlock / TextRun */
.layer-232-textrun {
  font-family: "Inter Display", sans-serif;
  font-size: 20px;
  font-style: normal;
  font-weight: 700;
  letter-spacing: -0.04em;
  color: var(--primary);
}

/* Navigation / Phone Open / Logo, Menu / Role */
.layer-233-role {
  color: var(--tertiary);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Navigation / Phone Open / Logo, Menu / Role / TextBlock */
.layer-234-textblock {
  color: var(--tertiary);
}

/* Navigation / Phone Open / Logo, Menu / Role / TextBlock / TextRun */
.layer-235-textrun {
  color: var(--tertiary);
}

/* Navigation / Phone Open / Logo, Menu / Menu Icon */
.layer-236-menu-icon {
  cursor: pointer;
  height: 28px;
  opacity: 1;
  position: relative;
  width: 28px;
}

/* Navigation / Phone Open / Logo, Menu / Menu Icon / Top */
.layer-237-top {
  background: var(--primary);
  height: 2px;
  left: 3px;
  opacity: 1;
  border-radius: 2px;
  top: 13px;
  width: 22px;
}

/* Navigation / Phone Open / Logo, Menu / Menu Icon / Bottom */
.layer-238-bottom {
  background: var(--primary);
  height: 2px;
  left: 3px;
  opacity: 1;
  border-radius: 2px;
  top: 13px;
  width: 22px;
}

/* Navigation / Phone Open / Links */
.layer-239-links {
  display: flex;
  gap: 14px;
  height: auto;
  opacity: 1;
  padding: 12px 0px 20px 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  flex: 1;
}

/* Navigation / Phone Open / Links / Home */
.layer-240-home {
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Navigation / Phone Open / Links / About */
.layer-241-about {
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Navigation / Phone Open / Links / Work */
.layer-242-work {
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Navigation / Phone Open / Links / Contact */
.layer-243-contact {
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Navigation / Phone Open / Actions */
.layer-244-actions {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 0px 0px 24px 0px;
  position: relative;
  align-items: center;
  flex-direction: horizontal;
  justify-content: flex-start;
  flex: 1;
}

/* Navigation / Phone Open / Actions / CTA Button */
.layer-245-cta-button {
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Desktop */
.layer-246-desktop {
  display: flex;
  background: var(--primary);
  gap: 0px;
  height: auto;
  left: 0px;
  opacity: 1;
  overflow: clip;
  padding: 0px;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  top: 0px;
  width: 1200px;
}

/* Footer / Desktop / Gradient Strip */
.layer-247-gradient-strip {
  background: linear-gradient(90deg, #C8F0BE 0%, #D8F05E 55.00000000000001%, #EFF29B 100%);
  height: 36px;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Footer / Desktop / Body */
.layer-248-body {
  display: flex;
  gap: 72px;
  height: auto;
  opacity: 1;
  padding: 24px 48px 24px 48px;
  position: relative;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  flex: 1;
}

/* Footer / Desktop / Body / Top Row */
.layer-249-top-row {
  display: flex;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: horizontal;
  justify-content: space-between;
  width: 100%;
}

/* Footer / Desktop / Body / Top Row / Availability */
.layer-250-availability {
  color: var(--on-dark-muted);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Desktop / Body / Top Row / Availability / TextBlock */
.layer-251-textblock {
  color: var(--on-dark-muted);
}

/* Footer / Desktop / Body / Top Row / Availability / TextBlock / TextRun */
.layer-252-textrun {
  color: var(--on-dark-muted);
}

/* Footer / Desktop / Body / Top Row / Location */
.layer-253-location {
  color: var(--on-dark-muted);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Desktop / Body / Top Row / Location / TextBlock */
.layer-254-textblock {
  color: var(--on-dark-muted);
}

/* Footer / Desktop / Body / Top Row / Location / TextBlock / TextRun */
.layer-255-textrun {
  color: var(--on-dark-muted);
}

/* Footer / Desktop / Body / Top Row / Reach */
.layer-256-reach {
  color: var(--on-dark-muted);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Desktop / Body / Top Row / Reach / TextBlock */
.layer-257-textblock {
  color: var(--on-dark-muted);
}

/* Footer / Desktop / Body / Top Row / Reach / TextBlock / TextRun */
.layer-258-textrun {
  color: var(--on-dark-muted);
}

/* Footer / Desktop / Body / Main Row */
.layer-259-main-row {
  display: flex;
  gap: 48px;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: horizontal;
  justify-content: flex-start;
  width: 100%;
}

/* Footer / Desktop / Body / Main Row / CTA */
.layer-260-cta {
  display: flex;
  gap: 16px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  flex: 1;
}

/* Footer / Desktop / Body / Main Row / CTA / CTA Heading */
.layer-261-cta-heading {
  color: var(--surface);
  height: auto;
  max-width: 460px;
  opacity: 1;
  position: relative;
  width: 100%;
}

/* Footer / Desktop / Body / Main Row / CTA / CTA Heading / TextBlock */
.layer-262-textblock {
  color: var(--surface);
}

/* Footer / Desktop / Body / Main Row / CTA / CTA Heading / TextBlock / TextRun */
.layer-263-textrun {
  color: var(--surface);
}

/* Footer / Desktop / Body / Main Row / CTA / Supporting Line */
.layer-264-supporting-line {
  color: var(--on-dark-muted);
  height: auto;
  max-width: 420px;
  opacity: 1;
  position: relative;
  width: 100%;
}

/* Footer / Desktop / Body / Main Row / CTA / Supporting Line / TextBlock */
.layer-265-textblock {
  color: var(--on-dark-muted);
}

/* Footer / Desktop / Body / Main Row / CTA / Supporting Line / TextBlock / TextRun */
.layer-266-textrun {
  color: var(--on-dark-muted);
}

/* Footer / Desktop / Body / Main Row / CTA / Button Wrap */
.layer-267-button-wrap {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 8px 0px 0px 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: horizontal;
  justify-content: flex-start;
  width: auto;
}

/* Footer / Desktop / Body / Main Row / CTA / Button Wrap / Button */
.layer-268-button {
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Desktop / Body / Main Row / Links */
.layer-269-links {
  display: flex;
  gap: 72px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: horizontal;
  justify-content: flex-start;
  width: auto;
}

/* Footer / Desktop / Body / Main Row / Links / Navigation */
.layer-270-navigation {
  display: flex;
  gap: 10px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: auto;
}

/* Footer / Desktop / Body / Main Row / Links / Navigation / Home */
.layer-271-home {
  color: var(--surface);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Desktop / Body / Main Row / Links / Navigation / Home / TextBlock */
.layer-272-textblock {
  color: var(--surface);
}

/* Footer / Desktop / Body / Main Row / Links / Navigation / Home / TextBlock / TextRun */
.layer-273-textrun {
  color: var(--surface);
}

/* Footer / Desktop / Body / Main Row / Links / Navigation / About */
.layer-274-about {
  color: var(--surface);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Desktop / Body / Main Row / Links / Navigation / About / TextBlock */
.layer-275-textblock {
  color: var(--surface);
}

/* Footer / Desktop / Body / Main Row / Links / Navigation / About / TextBlock / TextRun */
.layer-276-textrun {
  color: var(--surface);
}

/* Footer / Desktop / Body / Main Row / Links / Navigation / Work */
.layer-277-work {
  color: var(--surface);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Desktop / Body / Main Row / Links / Navigation / Work / TextBlock */
.layer-278-textblock {
  color: var(--surface);
}

/* Footer / Desktop / Body / Main Row / Links / Navigation / Work / TextBlock / TextRun */
.layer-279-textrun {
  color: var(--surface);
}

/* Footer / Desktop / Body / Main Row / Links / Navigation / Contact */
.layer-280-contact {
  color: var(--surface);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Desktop / Body / Main Row / Links / Navigation / Contact / TextBlock */
.layer-281-textblock {
  color: var(--surface);
}

/* Footer / Desktop / Body / Main Row / Links / Navigation / Contact / TextBlock / TextRun */
.layer-282-textrun {
  color: var(--surface);
}

/* Footer / Desktop / Body / Main Row / Links / Socials */
.layer-283-socials {
  display: flex;
  gap: 10px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: auto;
}

/* Footer / Desktop / Body / Main Row / Links / Socials / Instagram */
.layer-284-instagram {
  color: var(--surface);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Desktop / Body / Main Row / Links / Socials / Instagram / TextBlock */
.layer-285-textblock {
  color: var(--surface);
}

/* Footer / Desktop / Body / Main Row / Links / Socials / Instagram / TextBlock / TextRun */
.layer-286-textrun {
  color: var(--surface);
}

/* Footer / Desktop / Body / Main Row / Links / Socials / Vimeo */
.layer-287-vimeo {
  color: var(--surface);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Desktop / Body / Main Row / Links / Socials / Vimeo / TextBlock */
.layer-288-textblock {
  color: var(--surface);
}

/* Footer / Desktop / Body / Main Row / Links / Socials / Vimeo / TextBlock / TextRun */
.layer-289-textrun {
  color: var(--surface);
}

/* Footer / Desktop / Body / Main Row / Links / Socials / TikTok */
.layer-290-tiktok {
  color: var(--surface);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Desktop / Body / Main Row / Links / Socials / TikTok / TextBlock */
.layer-291-textblock {
  color: var(--surface);
}

/* Footer / Desktop / Body / Main Row / Links / Socials / TikTok / TextBlock / TextRun */
.layer-292-textrun {
  color: var(--surface);
}

/* Footer / Desktop / Body / Main Row / Links / Socials / Threads */
.layer-293-threads {
  color: var(--surface);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Desktop / Body / Main Row / Links / Socials / Threads / TextBlock */
.layer-294-textblock {
  color: var(--surface);
}

/* Footer / Desktop / Body / Main Row / Links / Socials / Threads / TextBlock / TextRun */
.layer-295-textrun {
  color: var(--surface);
}

/* Footer / Desktop / Body / Wordmark */
.layer-296-wordmark {
  font-family: "Inter Display", sans-serif;
  font-style: normal;
  font-weight: 700;
  letter-spacing: -0.05em;
  line-height: 1em;
  color: var(--surface);
  height: auto;
  max-width: 1320px;
  opacity: 1;
  overflow: visible;
  position: relative;
  width: 100%;
}

/* Footer / Desktop / Body / Wordmark / TextBlock */
.layer-297-textblock {
  font-family: "Inter Display", sans-serif;
  font-size: 200px;
  font-style: normal;
  font-weight: 700;
  letter-spacing: -0.05em;
  line-height: 1em;
  color: var(--surface);
}

/* Footer / Desktop / Body / Wordmark / TextBlock / TextRun */
.layer-298-textrun {
  font-family: "Inter Display", sans-serif;
  font-size: 200px;
  font-style: normal;
  font-weight: 700;
  letter-spacing: -0.05em;
  color: var(--surface);
}

/* Footer / Desktop / Body / Bottom Row */
.layer-299-bottom-row {
  display: flex;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: horizontal;
  justify-content: space-between;
  width: 100%;
}

/* Footer / Desktop / Body / Bottom Row / Copyright */
.layer-300-copyright {
  color: var(--on-dark-muted);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Desktop / Body / Bottom Row / Copyright / TextBlock */
.layer-301-textblock {
  color: var(--on-dark-muted);
}

/* Footer / Desktop / Body / Bottom Row / Copyright / TextBlock / TextRun */
.layer-302-textrun {
  color: var(--on-dark-muted);
}

/* Footer / Desktop / Body / Bottom Row / Footer Note */
.layer-303-footer-note {
  color: var(--on-dark-muted);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Desktop / Body / Bottom Row / Footer Note / TextBlock */
.layer-304-textblock {
  color: var(--on-dark-muted);
}

/* Footer / Desktop / Body / Bottom Row / Footer Note / TextBlock / TextRun */
.layer-305-textrun {
  color: var(--on-dark-muted);
}

/* Footer / Stacked */
.layer-306-stacked {
  display: flex;
  background: var(--primary);
  gap: 0px;
  height: auto;
  left: 1300px;
  opacity: 1;
  overflow: clip;
  padding: 0px;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  top: 0px;
  width: 390px;
}

/* Footer / Stacked / Gradient Strip */
.layer-307-gradient-strip {
  background: linear-gradient(90deg, #C8F0BE 0%, #D8F05E 55.00000000000001%, #EFF29B 100%);
  height: 36px;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Footer / Stacked / Body */
.layer-308-body {
  display: flex;
  gap: 48px;
  height: auto;
  opacity: 1;
  padding: 24px;
  position: relative;
  align-items: center;
  flex-direction: vertical;
  justify-content: flex-start;
  flex: 1;
}

/* Footer / Stacked / Body / Top Row */
.layer-309-top-row {
  display: flex;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: horizontal;
  justify-content: space-between;
  width: 100%;
}

/* Footer / Stacked / Body / Top Row / Availability */
.layer-310-availability {
  color: var(--on-dark-muted);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Stacked / Body / Top Row / Availability / TextBlock */
.layer-311-textblock {
  color: var(--on-dark-muted);
}

/* Footer / Stacked / Body / Top Row / Availability / TextBlock / TextRun */
.layer-312-textrun {
  color: var(--on-dark-muted);
}

/* Footer / Stacked / Body / Top Row / Location */
.layer-313-location {
  color: var(--on-dark-muted);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Stacked / Body / Top Row / Location / TextBlock */
.layer-314-textblock {
  color: var(--on-dark-muted);
}

/* Footer / Stacked / Body / Top Row / Location / TextBlock / TextRun */
.layer-315-textrun {
  color: var(--on-dark-muted);
}

/* Footer / Stacked / Body / Top Row / Reach */
.layer-316-reach {
  color: var(--on-dark-muted);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Stacked / Body / Top Row / Reach / TextBlock */
.layer-317-textblock {
  color: var(--on-dark-muted);
}

/* Footer / Stacked / Body / Top Row / Reach / TextBlock / TextRun */
.layer-318-textrun {
  color: var(--on-dark-muted);
}

/* Footer / Stacked / Body / Main Row */
.layer-319-main-row {
  display: flex;
  gap: 40px;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* Footer / Stacked / Body / Main Row / CTA */
.layer-320-cta {
  display: flex;
  gap: 16px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  flex: 1;
}

/* Footer / Stacked / Body / Main Row / CTA / CTA Heading */
.layer-321-cta-heading {
  color: var(--surface);
  height: auto;
  max-width: 460px;
  opacity: 1;
  position: relative;
  width: 100%;
}

/* Footer / Stacked / Body / Main Row / CTA / CTA Heading / TextBlock */
.layer-322-textblock {
  color: var(--surface);
}

/* Footer / Stacked / Body / Main Row / CTA / CTA Heading / TextBlock / TextRun */
.layer-323-textrun {
  color: var(--surface);
}

/* Footer / Stacked / Body / Main Row / CTA / Supporting Line */
.layer-324-supporting-line {
  color: var(--on-dark-muted);
  height: auto;
  max-width: 420px;
  opacity: 1;
  position: relative;
  width: 100%;
}

/* Footer / Stacked / Body / Main Row / CTA / Supporting Line / TextBlock */
.layer-325-textblock {
  color: var(--on-dark-muted);
}

/* Footer / Stacked / Body / Main Row / CTA / Supporting Line / TextBlock / TextRun */
.layer-326-textrun {
  color: var(--on-dark-muted);
}

/* Footer / Stacked / Body / Main Row / CTA / Button Wrap */
.layer-327-button-wrap {
  display: flex;
  gap: 0px;
  height: auto;
  opacity: 1;
  padding: 8px 0px 0px 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: horizontal;
  justify-content: flex-start;
  width: auto;
}

/* Footer / Stacked / Body / Main Row / CTA / Button Wrap / Button */
.layer-328-button {
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Stacked / Body / Main Row / Links */
.layer-329-links {
  display: flex;
  gap: 72px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: horizontal;
  justify-content: flex-start;
  width: auto;
}

/* Footer / Stacked / Body / Main Row / Links / Navigation */
.layer-330-navigation {
  display: flex;
  gap: 10px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: auto;
}

/* Footer / Stacked / Body / Main Row / Links / Navigation / Home */
.layer-331-home {
  color: var(--surface);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Stacked / Body / Main Row / Links / Navigation / Home / TextBlock */
.layer-332-textblock {
  color: var(--surface);
}

/* Footer / Stacked / Body / Main Row / Links / Navigation / Home / TextBlock / TextRun */
.layer-333-textrun {
  color: var(--surface);
}

/* Footer / Stacked / Body / Main Row / Links / Navigation / About */
.layer-334-about {
  color: var(--surface);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Stacked / Body / Main Row / Links / Navigation / About / TextBlock */
.layer-335-textblock {
  color: var(--surface);
}

/* Footer / Stacked / Body / Main Row / Links / Navigation / About / TextBlock / TextRun */
.layer-336-textrun {
  color: var(--surface);
}

/* Footer / Stacked / Body / Main Row / Links / Navigation / Work */
.layer-337-work {
  color: var(--surface);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Stacked / Body / Main Row / Links / Navigation / Work / TextBlock */
.layer-338-textblock {
  color: var(--surface);
}

/* Footer / Stacked / Body / Main Row / Links / Navigation / Work / TextBlock / TextRun */
.layer-339-textrun {
  color: var(--surface);
}

/* Footer / Stacked / Body / Main Row / Links / Navigation / Contact */
.layer-340-contact {
  color: var(--surface);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Stacked / Body / Main Row / Links / Navigation / Contact / TextBlock */
.layer-341-textblock {
  color: var(--surface);
}

/* Footer / Stacked / Body / Main Row / Links / Navigation / Contact / TextBlock / TextRun */
.layer-342-textrun {
  color: var(--surface);
}

/* Footer / Stacked / Body / Main Row / Links / Socials */
.layer-343-socials {
  display: flex;
  gap: 10px;
  height: auto;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: auto;
}

/* Footer / Stacked / Body / Main Row / Links / Socials / Instagram */
.layer-344-instagram {
  color: var(--surface);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Stacked / Body / Main Row / Links / Socials / Instagram / TextBlock */
.layer-345-textblock {
  color: var(--surface);
}

/* Footer / Stacked / Body / Main Row / Links / Socials / Instagram / TextBlock / TextRun */
.layer-346-textrun {
  color: var(--surface);
}

/* Footer / Stacked / Body / Main Row / Links / Socials / Vimeo */
.layer-347-vimeo {
  color: var(--surface);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Stacked / Body / Main Row / Links / Socials / Vimeo / TextBlock */
.layer-348-textblock {
  color: var(--surface);
}

/* Footer / Stacked / Body / Main Row / Links / Socials / Vimeo / TextBlock / TextRun */
.layer-349-textrun {
  color: var(--surface);
}

/* Footer / Stacked / Body / Main Row / Links / Socials / TikTok */
.layer-350-tiktok {
  color: var(--surface);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Stacked / Body / Main Row / Links / Socials / TikTok / TextBlock */
.layer-351-textblock {
  color: var(--surface);
}

/* Footer / Stacked / Body / Main Row / Links / Socials / TikTok / TextBlock / TextRun */
.layer-352-textrun {
  color: var(--surface);
}

/* Footer / Stacked / Body / Main Row / Links / Socials / Threads */
.layer-353-threads {
  color: var(--surface);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Footer / Stacked / Body / Main Row / Links / Socials / Threads / TextBlock */
.layer-354-textblock {
  color: var(--surface);
}

/* Footer / Stacked / Body / Main Row / Links / Socials / Threads / TextBlock / TextRun */
.layer-355-textrun {
  color: var(--surface);
}

/* Footer / Stacked / Body / Wordmark */
.layer-356-wordmark {
  font-family: "Inter Display", sans-serif;
  font-style: normal;
  font-weight: 700;
  letter-spacing: -0.05em;
  line-height: 1em;
  color: var(--surface);
  height: auto;
  max-width: 1320px;
  opacity: 1;
  overflow: visible;
  position: relative;
  width: 100%;
}

/* Footer / Stacked / Body / Wordmark / TextBlock */
.layer-357-textblock {
  font-family: "Inter Display", sans-serif;
  font-size: 200px;
  font-style: normal;
  font-weight: 700;
  letter-spacing: -0.05em;
  line-height: 1em;
  color: var(--surface);
}

/* Footer / Stacked / Body / Wordmark / TextBlock / TextRun */
.layer-358-textrun {
  font-family: "Inter Display", sans-serif;
  font-size: 200px;
  font-style: normal;
  font-weight: 700;
  letter-spacing: -0.05em;
  color: var(--surface);
}

/* Footer / Stacked / Body / Bottom Row */
.layer-359-bottom-row {
  display: flex;
  gap: 8px;
  height: auto;
  max-width: 1320px;
  opacity: 1;
  padding: 0px;
  position: relative;
  align-items: flex-start;
  flex-direction: vertical;
  justify-content: flex-start;
  width: 100%;
}

/* Footer / Stacked / Body / Bottom Row / Copyright */
.layer-360-copyright {
  color: var(--on-dark-muted);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Footer / Stacked / Body / Bottom Row / Copyright / TextBlock */
.layer-361-textblock {
  color: var(--on-dark-muted);
}

/* Footer / Stacked / Body / Bottom Row / Copyright / TextBlock / TextRun */
.layer-362-textrun {
  color: var(--on-dark-muted);
}

/* Footer / Stacked / Body / Bottom Row / Footer Note */
.layer-363-footer-note {
  color: var(--on-dark-muted);
  height: auto;
  opacity: 1;
  position: relative;
  flex: 1;
}

/* Footer / Stacked / Body / Bottom Row / Footer Note / TextBlock */
.layer-364-textblock {
  color: var(--on-dark-muted);
}

/* Footer / Stacked / Body / Bottom Row / Footer Note / TextBlock / TextRun */
.layer-365-textrun {
  color: var(--on-dark-muted);
}

/* Button / Dark */
.layer-366-dark {
  display: flex;
  cursor: pointer;
  background: var(--primary);
  gap: 10px;
  height: auto;
  left: 0px;
  opacity: 1;
  overflow: clip;
  padding: 16px 22px 16px 22px;
  border-radius: 8px;
  align-items: center;
  flex-direction: horizontal;
  justify-content: center;
  top: 0px;
  width: auto;
}

/* Button / Dark / Dot */
.layer-367-dot {
  background: var(--accent);
  height: 6px;
  opacity: 1;
  position: relative;
  border-radius: 1px;
  width: 6px;
}

/* Button / Dark / Label */
.layer-368-label {
  color: var(--surface);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Button / Dark Hover */
.layer-369-dark-hover {
  display: flex;
  cursor: pointer;
  background: var(--accent);
  gap: 10px;
  height: auto;
  left: 0px;
  opacity: 1;
  overflow: clip;
  padding: 16px 22px 16px 22px;
  border-radius: 8px;
  align-items: center;
  flex-direction: horizontal;
  justify-content: center;
  top: 120px;
  width: auto;
}

/* Button / Dark Hover / Dot */
.layer-370-dot {
  background: var(--primary);
  height: 6px;
  opacity: 1;
  position: relative;
  border-radius: 1px;
  width: 6px;
}

/* Button / Dark Hover / Label */
.layer-371-label {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Button / Light */
.layer-372-light {
  display: flex;
  cursor: pointer;
  background: var(--surface);
  gap: 10px;
  height: auto;
  left: 300px;
  opacity: 1;
  overflow: clip;
  padding: 16px 22px 16px 22px;
  border-radius: 8px;
  align-items: center;
  flex-direction: horizontal;
  justify-content: center;
  top: 0px;
  width: auto;
}

/* Button / Light / Dot */
.layer-373-dot {
  background: var(--primary);
  height: 6px;
  opacity: 1;
  position: relative;
  border-radius: 1px;
  width: 6px;
}

/* Button / Light / Label */
.layer-374-label {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

/* Button / Light Hover */
.layer-375-light-hover {
  display: flex;
  cursor: pointer;
  background: var(--accent);
  gap: 10px;
  height: auto;
  left: 300px;
  opacity: 1;
  overflow: clip;
  padding: 16px 22px 16px 22px;
  border-radius: 8px;
  align-items: center;
  flex-direction: horizontal;
  justify-content: center;
  top: 120px;
  width: auto;
}

/* Button / Light Hover / Dot */
.layer-376-dot {
  background: var(--primary);
  height: 6px;
  opacity: 1;
  position: relative;
  border-radius: 1px;
  width: 6px;
}

/* Button / Light Hover / Label */
.layer-377-label {
  color: var(--primary);
  height: auto;
  opacity: 1;
  position: relative;
  width: auto;
}

```

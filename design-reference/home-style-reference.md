# Virelune — Home complete style reference

Route: /

Read with global-design-system.md for global tokens, shared components and limitations. All breakpoint descendants below are recorded independently. Stored dimensions and measured rectangles are distinct. Child order is listed explicitly. Unexposed margins and image defaults are unknown, not zero or centered by assumption.

## Breakpoints

```json
[
  {
    "id": "WQLkyLRf1",
    "name": "Desktop",
    "mediaQueryRange": "(min-width: 1200px)"
  },
  {
    "id": "cch314Zyo",
    "name": "Tablet",
    "mediaQueryRange": "(min-width: 810px) and (max-width: 1199.98px)"
  },
  {
    "id": "NT7HWxgLa",
    "name": "Phone",
    "mediaQueryRange": "(max-width: 809.98px)"
  }
]
```

## All page layers, dimensions and styling


### Home

```json
{
  "id": "augiA20Il",
  "type": "WebPageNode",
  "name": "Home",
  "$breakpoints": [
    {
      "id": "WQLkyLRf1",
      "name": "Desktop",
      "mediaQueryRange": "(min-width: 1200px)"
    },
    {
      "id": "cch314Zyo",
      "name": "Tablet",
      "mediaQueryRange": "(min-width: 810px) and (max-width: 1199.98px)"
    },
    {
      "id": "NT7HWxgLa",
      "name": "Phone",
      "mediaQueryRange": "(max-width: 809.98px)"
    }
  ],
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$parentId": "sn7IXw6X9",
  "metadata": {
    "title": "Virelune — Photographer, Filmmaker & Visual Storyteller",
    "description": "Virelune is an independent photographer and filmmaker creating thoughtful imagery, cinematic films and visual stories for brands, artists and creative projects."
  },
  "path": "/",
  "variables": [],
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 0,
    "height": 0
  }
}
```

Element order: 1. Desktop; 2. Tablet; 3. Phone

### Home / Desktop

```json
{
  "id": "WQLkyLRf1",
  "type": "FrameNode",
  "name": "Desktop",
  "$groundNodeId": "WQLkyLRf1",
  "$isPrimary": true,
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "fill": "white",
  "gap": "0px",
  "height": "6764px",
  "layout": "stack",
  "left": "0px",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "top": "0px",
  "transition": {
    "type": "spring",
    "stiffness": 500,
    "damping": 60,
    "mass": 1,
    "delay": "0s"
  },
  "width": "1200px",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1200,
    "height": 7553
  }
}
```

Element order: 1. Page Content

### Home / Desktop / Page Content

```json
{
  "id": "QpvaFIkXG",
  "type": "FrameNode",
  "name": "Page Content",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "overflow": "clip",
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1200,
    "height": 6764
  }
}
```

Element order: 1. Hero; 2. Introduction; 3. Selected Work; 4. Services; 5. Clients; 6. Closing CTA

### Home / Desktop / Page Content / Hero

```json
{
  "id": "UmNwQoN6v",
  "type": "FrameNode",
  "name": "Hero",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "overflow": "clip",
  "padding": "120px 48px 96px 48px",
  "paddingBottom": "96px",
  "paddingLeft": "48px",
  "paddingRight": "48px",
  "paddingTop": "120px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1200,
    "height": 1007
  }
}
```

Element order: 1. Glow Mint; 2. Glow Yellow; 3. Container

### Home / Desktop / Page Content / Hero / Glow Mint

```json
{
  "id": "WHZg5FSAm",
  "type": "FrameNode",
  "name": "Glow Mint",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "blur": "90px",
  "constraintsLocked": false,
  "fill": "var(--token-AWk56l6fJ)",
  "height": "560px",
  "left": "-160px",
  "opacity": 1,
  "position": "absolute",
  "radius": "50%",
  "radiusBottomLeft": "50%",
  "radiusBottomRight": "50%",
  "radiusTopLeft": "50%",
  "radiusTopRight": "50%",
  "top": "-200px",
  "visible": true,
  "width": "620px",
  "zIndex": 0,
  "$rect": {
    "x": -160,
    "y": -200,
    "width": 620,
    "height": 560
  }
}
```

### Home / Desktop / Page Content / Hero / Glow Yellow

```json
{
  "id": "ZmmEfUWL6",
  "type": "FrameNode",
  "name": "Glow Yellow",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "blur": "90px",
  "constraintsLocked": false,
  "fill": "var(--token-E3qwCAZjj)",
  "height": "480px",
  "left": "240px",
  "opacity": 1,
  "position": "absolute",
  "radius": "50%",
  "radiusBottomLeft": "50%",
  "radiusBottomRight": "50%",
  "radiusTopLeft": "50%",
  "radiusTopRight": "50%",
  "top": "-260px",
  "visible": true,
  "width": "640px",
  "zIndex": 0,
  "$rect": {
    "x": 240,
    "y": -260,
    "width": 640,
    "height": 480
  }
}
```

### Home / Desktop / Page Content / Hero / Container

```json
{
  "id": "tQPWnG0oz",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "gap": "56px",
  "height": "auto",
  "layout": "stack",
  "maxWidth": "1320px",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "zIndex": 1,
  "$rect": {
    "x": 48,
    "y": 120,
    "width": 1104,
    "height": 791
  }
}
```

Element order: 1. Top; 2. Intro Row

### Home / Desktop / Page Content / Hero / Container / Top

```json
{
  "id": "bZs2h_K01",
  "type": "FrameNode",
  "name": "Top",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "gap": "20px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1104,
    "height": 285
  }
}
```

Element order: 1. Eyebrow Row; 2. Wordmark

### Home / Desktop / Page Content / Hero / Container / Top / Eyebrow Row

```json
{
  "id": "e28T9COl2",
  "type": "FrameNode",
  "name": "Eyebrow Row",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "space-between",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1104,
    "height": 18
  }
}
```

Element order: 1. Eyebrow; 2. Date Stamp

### Home / Desktop / Page Content / Hero / Container / Top / Eyebrow Row / Eyebrow

```json
{
  "id": "HUXi74cCF",
  "type": "RichTextNode",
  "name": "Eyebrow",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Photographer & Filmmaker",
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 0,
    "y": 1,
    "width": 190,
    "height": 16
  }
}
```

Element order: 1. TextBlock

### Home / Desktop / Page Content / Hero / Container / Top / Eyebrow Row / Eyebrow / TextBlock

```json
{
  "id": "v:HUXi74cCF:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Home / Desktop / Page Content / Hero / Container / Top / Eyebrow Row / Eyebrow / TextBlock / TextRun

```json
{
  "id": "v:HUXi74cCF:0:0",
  "type": "TextRun",
  "text": "Photographer & Filmmaker",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Home / Desktop / Page Content / Hero / Container / Top / Eyebrow Row / Date Stamp

```json
{
  "id": "v1ZIpaXvX",
  "type": "RichTextNode",
  "name": "Date Stamp",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "pssFAFhQB",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Los Angeles ’26",
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 998,
    "y": 0,
    "width": 106,
    "height": 18
  }
}
```

Element order: 1. TextBlock

### Home / Desktop / Page Content / Hero / Container / Top / Eyebrow Row / Date Stamp / TextBlock

```json
{
  "id": "v:v1ZIpaXvX:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "pssFAFhQB"
}
```

Element order: 1. TextRun

### Home / Desktop / Page Content / Hero / Container / Top / Eyebrow Row / Date Stamp / TextBlock / TextRun

```json
{
  "id": "v:v1ZIpaXvX:0:0",
  "type": "TextRun",
  "text": "Los Angeles ’26",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Home / Desktop / Page Content / Hero / Container / Top / Wordmark

```json
{
  "id": "sHpRcVIbZ",
  "type": "RichTextNode",
  "name": "Wordmark",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "fontName": "Inter Display",
  "fontSize": "auto-fit",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.05em",
  "lineHeight": "1em",
  "textColor": "var(--token-FwLjtCwYX)",
  "fontSizeScale": "100%",
  "height": "auto",
  "opacity": 1,
  "overflow": "visible",
  "position": "relative",
  "tag": "h1",
  "text": "VIRELUNE",
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 38,
    "width": 1104,
    "height": 247
  }
}
```

Element order: 1. TextBlock

### Home / Desktop / Page Content / Hero / Container / Top / Wordmark / TextBlock

```json
{
  "id": "v:sHpRcVIbZ:0",
  "type": "TextBlock",
  "tag": "h1",
  "fontName": "Inter Display",
  "fontSize": "200px",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.05em",
  "lineHeight": "1em",
  "textColor": "var(--token-FwLjtCwYX)"
}
```

Element order: 1. TextRun

### Home / Desktop / Page Content / Hero / Container / Top / Wordmark / TextBlock / TextRun

```json
{
  "id": "v:sHpRcVIbZ:0:0",
  "type": "TextRun",
  "text": "VIRELUNE",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "fontName": "Inter Display",
  "fontSize": "200px",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.05em",
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Home / Desktop / Page Content / Hero / Container / Intro Row

```json
{
  "id": "VWYQNJ8Ge",
  "type": "FrameNode",
  "name": "Intro Row",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "gap": "48px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "end",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 341,
    "width": 1104,
    "height": 450
  }
}
```

Element order: 1. Statement; 2. Feature Image

### Home / Desktop / Page Content / Hero / Container / Intro Row / Statement

```json
{
  "id": "cI6SEV5et",
  "type": "FrameNode",
  "name": "Statement",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.1s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.1s",
        "stagger": "0s"
      }
    }
  },
  "gap": "20px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 208,
    "width": 528,
    "height": 242
  }
}
```

Element order: 1. Hero Statement; 2. Supporting Copy; 3. CTAs

### Home / Desktop / Page Content / Hero / Container / Intro Row / Statement / Hero Statement

```json
{
  "id": "SnqjtS1Cl",
  "type": "RichTextNode",
  "name": "Hero Statement",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "maxWidth": "460px",
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": "I create images that make you feel something.",
  "textWrap": "balance",
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 460,
    "height": 81
  }
}
```

Element order: 1. TextBlock

### Home / Desktop / Page Content / Hero / Container / Intro Row / Statement / Hero Statement / TextBlock

```json
{
  "id": "v:SnqjtS1Cl:0",
  "type": "TextBlock",
  "tag": "h3",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextRun

### Home / Desktop / Page Content / Hero / Container / Intro Row / Statement / Hero Statement / TextBlock / TextRun

```json
{
  "id": "v:SnqjtS1Cl:0:0",
  "type": "TextRun",
  "text": "I create images that make you feel something.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Home / Desktop / Page Content / Hero / Container / Intro Row / Statement / Supporting Copy

```json
{
  "id": "Nz9zt6OqF",
  "type": "RichTextNode",
  "name": "Supporting Copy",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "hr8BsBI0X",
  "height": "auto",
  "maxWidth": "460px",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "An independent photographer and filmmaker crafting thoughtful imagery, cinematic films and visual worlds for people, brands and ideas with something to say.",
  "textWrap": "pretty",
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 101,
    "width": 460,
    "height": 69
  }
}
```

Element order: 1. TextBlock

### Home / Desktop / Page Content / Hero / Container / Intro Row / Statement / Supporting Copy / TextBlock

```json
{
  "id": "v:Nz9zt6OqF:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "hr8BsBI0X"
}
```

Element order: 1. TextRun

### Home / Desktop / Page Content / Hero / Container / Intro Row / Statement / Supporting Copy / TextBlock / TextRun

```json
{
  "id": "v:Nz9zt6OqF:0:0",
  "type": "TextRun",
  "text": "An independent photographer and filmmaker crafting thoughtful imagery, cinematic films and visual worlds for people, brands and ideas with something to say.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-QnXqcgprQ)"
}
```

### Home / Desktop / Page Content / Hero / Container / Intro Row / Statement / CTAs

```json
{
  "id": "NIDdRaBbO",
  "type": "FrameNode",
  "name": "CTAs",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "gap": "24px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "8px 0px 0px 0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "8px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 0,
    "y": 190,
    "width": 314,
    "height": 52
  }
}
```

Element order: 1. Primary CTA; 2. Secondary CTA

### Home / Desktop / Page Content / Hero / Container / Intro Row / Statement / CTAs / Primary CTA

```json
{
  "id": "EgjuF3fd3",
  "type": "ComponentInstanceNode",
  "name": "Primary CTA",
  "$componentDisplayName": "Button",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "ZZhVRYocK",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__wMOZQ0Xc6": "Explore my work",
  "$control__VKhHbPbmf": "/work",
  "$rect": {
    "x": 0,
    "y": 8,
    "width": 183,
    "height": 44
  }
}
```

### Home / Desktop / Page Content / Hero / Container / Intro Row / Statement / CTAs / Secondary CTA

```json
{
  "id": "WRJk7yzfY",
  "type": "ComponentInstanceNode",
  "name": "Secondary CTA",
  "$componentDisplayName": "Text Link",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "BpRdBCBEl",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__hG62Ntt6I": "More about me",
  "$control__KDG_Go05K": "/about",
  "$rect": {
    "x": 207,
    "y": 18,
    "width": 107,
    "height": 24
  }
}
```

### Home / Desktop / Page Content / Hero / Container / Intro Row / Feature Image

```json
{
  "id": "yplIYPGt1",
  "type": "FrameNode",
  "name": "Feature Image",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.2s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.2s",
        "stagger": "0s"
      }
    }
  },
  "gap": "12px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 576,
    "y": 0,
    "width": 528,
    "height": 450
  }
}
```

Element order: 1. Image; 2. Caption

### Home / Desktop / Page Content / Hero / Container / Intro Row / Feature Image / Image

```json
{
  "id": "t_V9irAwo",
  "type": "FrameNode",
  "name": "Image",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "altText": "Figure in a red suit photographed against a deep blue sky",
  "fill": "data:framer/asset-reference,8bjt8TJNEfhE9QdyZa09ifx26a8.jpg?originalFilename=photo-1662532577856-e8ee8b138a8b%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1085",
  "height": "420px",
  "opacity": 1,
  "position": "relative",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 528,
    "height": 420
  }
}
```

### Home / Desktop / Page Content / Hero / Container / Intro Row / Feature Image / Caption

```json
{
  "id": "dSbItO5nP",
  "type": "FrameNode",
  "name": "Caption",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "space-between",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 432,
    "width": 528,
    "height": 18
  }
}
```

Element order: 1. Caption Title; 2. Caption Year

### Home / Desktop / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Title

```json
{
  "id": "ZNyqcB_g9",
  "type": "RichTextNode",
  "name": "Caption Title",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Selected portrait series",
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 145,
    "height": 18
  }
}
```

Element order: 1. TextBlock

### Home / Desktop / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Title / TextBlock

```json
{
  "id": "v:ZNyqcB_g9:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Home / Desktop / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Title / TextBlock / TextRun

```json
{
  "id": "v:ZNyqcB_g9:0:0",
  "type": "TextRun",
  "text": "Selected portrait series",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Home / Desktop / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Year

```json
{
  "id": "LNMF6yhR9",
  "type": "RichTextNode",
  "name": "Caption Year",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "pssFAFhQB",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "2026",
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 495,
    "y": 0,
    "width": 33,
    "height": 18
  }
}
```

Element order: 1. TextBlock

### Home / Desktop / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Year / TextBlock

```json
{
  "id": "v:LNMF6yhR9:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "pssFAFhQB"
}
```

Element order: 1. TextRun

### Home / Desktop / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Year / TextBlock / TextRun

```json
{
  "id": "v:LNMF6yhR9:0:0",
  "type": "TextRun",
  "text": "2026",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-QnXqcgprQ)"
}
```

### Home / Desktop / Page Content / Introduction

```json
{
  "id": "n9yexdYvx",
  "type": "FrameNode",
  "name": "Introduction",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "120px 48px 120px 48px",
  "paddingBottom": "120px",
  "paddingLeft": "48px",
  "paddingRight": "48px",
  "paddingTop": "120px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 1007,
    "width": 1200,
    "height": 895
  }
}
```

Element order: 1. Container

### Home / Desktop / Page Content / Introduction / Container

```json
{
  "id": "mEwoSajkE",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "gap": "64px",
  "height": "auto",
  "layout": "stack",
  "maxWidth": "1320px",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "zIndex": 1,
  "$rect": {
    "x": 48,
    "y": 120,
    "width": 1104,
    "height": 655
  }
}
```

Element order: 1. Section Header; 2. Intro Row

### Home / Desktop / Page Content / Introduction / Container / Section Header

```json
{
  "id": "id67iEjq_",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "paginationVariants": null,
  "component": "YrPliQgkY",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__PiE0ctXOa": "A point of view,",
  "$control__rvR3JwTID": "told through pictures.",
  "$control__qxJl5JG4i": "A little about me",
  "$control__V3SqWp64N": "",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1104,
    "height": 131
  }
}
```

### Home / Desktop / Page Content / Introduction / Container / Intro Row

```json
{
  "id": "h1X13F0IQ",
  "type": "FrameNode",
  "name": "Intro Row",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "gap": "48px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 195,
    "width": 1104,
    "height": 460
  }
}
```

Element order: 1. Portrait; 2. Text

### Home / Desktop / Page Content / Introduction / Container / Intro Row / Portrait

```json
{
  "id": "wOVilXzeB",
  "type": "FrameNode",
  "name": "Portrait",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "altText": "Photographer with a camera slung across a grey jacket",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "fill": "data:framer/asset-reference,Lneyf50C75E2c28mu8MBV4GAeWA.jpg?originalFilename=photo-1499343245400-cddc78a01317%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1067",
  "height": "460px",
  "opacity": 1,
  "position": "relative",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 528,
    "height": 460
  }
}
```

### Home / Desktop / Page Content / Introduction / Container / Intro Row / Text

```json
{
  "id": "Mss1YRA4l",
  "type": "FrameNode",
  "name": "Text",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.15s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.15s",
        "stagger": "0s"
      }
    }
  },
  "gap": "28px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 576,
    "y": 0,
    "width": 528,
    "height": 395
  }
}
```

Element order: 1. Statement; 2. Text Link

### Home / Desktop / Page Content / Introduction / Container / Intro Row / Text / Statement

```json
{
  "id": "wMbkOgvVg",
  "type": "RichTextNode",
  "name": "Statement",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": "\nI’m Virelune — a photographer, filmmaker and visual storyteller drawn to honest moments, considered details and the feeling behind an image. Working across stills and motion, I bring a cinematic eye and a collaborative approach to every project.",
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 528,
    "height": 343
  }
}
```

Element order: 1. TextBlock; 2. TextBlock

### Home / Desktop / Page Content / Introduction / Container / Intro Row / Text / Statement / TextBlock

```json
{
  "id": "v:wMbkOgvVg:0",
  "type": "TextBlock",
  "tag": "h3",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextLineBreak

### Home / Desktop / Page Content / Introduction / Container / Intro Row / Text / Statement / TextBlock / TextLineBreak

```json
{
  "id": "v:wMbkOgvVg:0:0",
  "type": "TextLineBreak"
}
```

### Home / Desktop / Page Content / Introduction / Container / Intro Row / Text / Statement / TextBlock

```json
{
  "id": "v:wMbkOgvVg:1",
  "type": "TextBlock",
  "tag": "h3",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextRun; 2. TextRun

### Home / Desktop / Page Content / Introduction / Container / Intro Row / Text / Statement / TextBlock / TextRun

```json
{
  "id": "v:wMbkOgvVg:1:0",
  "type": "TextRun",
  "text": "I’m Virelune — a photographer, filmmaker and visual storyteller drawn to honest moments, considered details and the feeling behind an image. ",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Home / Desktop / Page Content / Introduction / Container / Intro Row / Text / Statement / TextBlock / TextRun

```json
{
  "id": "v:wMbkOgvVg:1:1",
  "type": "TextRun",
  "text": "Working across stills and motion, I bring a cinematic eye and a collaborative approach to every project.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-lNMLIMWSS)"
}
```

### Home / Desktop / Page Content / Introduction / Container / Intro Row / Text / Text Link

```json
{
  "id": "S0tSAIPSP",
  "type": "ComponentInstanceNode",
  "name": "Text Link",
  "$componentDisplayName": "Text Link",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "BpRdBCBEl",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__hG62Ntt6I": "Get to know me",
  "$control__KDG_Go05K": "/about",
  "$rect": {
    "x": 0,
    "y": 371,
    "width": 112,
    "height": 24
  }
}
```

### Home / Desktop / Page Content / Selected Work

```json
{
  "id": "PHI9z3UrH",
  "type": "FrameNode",
  "name": "Selected Work",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "120px 48px 120px 48px",
  "paddingBottom": "120px",
  "paddingLeft": "48px",
  "paddingRight": "48px",
  "paddingTop": "120px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 1902,
    "width": 1200,
    "height": 2071
  }
}
```

Element order: 1. Container

### Home / Desktop / Page Content / Selected Work / Container

```json
{
  "id": "CUkDuHwLQ",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "gap": "64px",
  "height": "auto",
  "layout": "stack",
  "maxWidth": "1320px",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "zIndex": 1,
  "$rect": {
    "x": 48,
    "y": 120,
    "width": 1104,
    "height": 1831
  }
}
```

Element order: 1. Section Header; 2. Project Grid; 3. Action

### Home / Desktop / Page Content / Selected Work / Container / Section Header

```json
{
  "id": "gFsbxOi5l",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "paginationVariants": null,
  "component": "YrPliQgkY",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__PiE0ctXOa": "A few things I’ve",
  "$control__rvR3JwTID": "brought to life.",
  "$control__qxJl5JG4i": "Selected work",
  "$control__V3SqWp64N": "A collection of photographs, films and creative collaborations made with curiosity, intention and a love for visual storytelling.",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1104,
    "height": 131
  }
}
```

### Home / Desktop / Page Content / Selected Work / Container / Project Grid

```json
{
  "id": "xTZuLVtzE",
  "type": "FrameNode",
  "name": "Project Grid",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "gap": "48px",
  "gridAlignment": "center",
  "gridColumnCount": 2,
  "gridColumnMinWidth": "50px",
  "gridRowCount": 1,
  "gridRowHeight": "200px",
  "gridRowHeightType": "fit",
  "height": "auto",
  "layout": "grid",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 195,
    "width": 1104,
    "height": 1528
  }
}
```

Element order: 1. Project 1; 2. Project 2; 3. Project 3; 4. Project 4

### Home / Desktop / Page Content / Selected Work / Container / Project Grid / Project 1

```json
{
  "id": "s5W8hd3NT",
  "type": "FrameNode",
  "name": "Project 1",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "collectionList": {
    "collection": "rQNH14Vb5",
    "repeatedDescendantId": "FiZbZ95gv",
    "limit": 1,
    "offset": 0
  },
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px 96px 0px 0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "96px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 528,
    "height": 600
  }
}
```

Element order: 1. Project Card

### Home / Desktop / Page Content / Selected Work / Container / Project Grid / Project 1 / Project Card

```json
{
  "id": "FiZbZ95gv",
  "type": "ComponentInstanceNode",
  "name": "Project Card",
  "$componentDisplayName": "Project Card",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "HfD4UTceF",
  "height": "600px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__l0Anr249N": {
    "type": "reference",
    "id": "B6cS9AHb_",
    "providerId": "s5W8hd3NT"
  },
  "$control__DlS9yjX39": {
    "type": "reference",
    "id": "NqWce7cOX",
    "providerId": "s5W8hd3NT"
  },
  "$control__Ex_k5jwHn": {
    "type": "reference",
    "id": "XUY07Hw_n",
    "providerId": "s5W8hd3NT"
  },
  "$control__oCsXZKcNv": {
    "from": {
      "type": "reference",
      "id": "ZTHfrtvqW",
      "providerId": "s5W8hd3NT"
    },
    "transforms": [
      {
        "name": "extractDateSegment",
        "segment": "year"
      },
      {
        "name": "toString"
      }
    ]
  },
  "$control__RngPjhebG": {
    "href": "/work/:rQNH14Vb5",
    "collectionItem": {
      "type": "reference",
      "id": "DvpLT5dm4",
      "providerId": "s5W8hd3NT"
    }
  },
  "$control__D8kDp8Ri7": "",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 432,
    "height": 600
  }
}
```

### Home / Desktop / Page Content / Selected Work / Container / Project Grid / Project 2

```json
{
  "id": "c0xiZYyjV",
  "type": "FrameNode",
  "name": "Project 2",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.15s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.15s",
        "stagger": "0s"
      }
    }
  },
  "collectionList": {
    "collection": "rQNH14Vb5",
    "repeatedDescendantId": "OFbHqDMsp",
    "limit": 1,
    "offset": 1
  },
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "140px 0px 0px 0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "140px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 576,
    "y": 0,
    "width": 528,
    "height": 740
  }
}
```

Element order: 1. Project Card

### Home / Desktop / Page Content / Selected Work / Container / Project Grid / Project 2 / Project Card

```json
{
  "id": "OFbHqDMsp",
  "type": "ComponentInstanceNode",
  "name": "Project Card",
  "$componentDisplayName": "Project Card",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "HfD4UTceF",
  "height": "600px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__l0Anr249N": {
    "type": "reference",
    "id": "B6cS9AHb_",
    "providerId": "c0xiZYyjV"
  },
  "$control__DlS9yjX39": {
    "type": "reference",
    "id": "NqWce7cOX",
    "providerId": "c0xiZYyjV"
  },
  "$control__Ex_k5jwHn": {
    "type": "reference",
    "id": "XUY07Hw_n",
    "providerId": "c0xiZYyjV"
  },
  "$control__oCsXZKcNv": {
    "from": {
      "type": "reference",
      "id": "ZTHfrtvqW",
      "providerId": "c0xiZYyjV"
    },
    "transforms": [
      {
        "name": "extractDateSegment",
        "segment": "year"
      },
      {
        "name": "toString"
      }
    ]
  },
  "$control__RngPjhebG": {
    "href": "/work/:rQNH14Vb5",
    "collectionItem": {
      "type": "reference",
      "id": "DvpLT5dm4",
      "providerId": "c0xiZYyjV"
    }
  },
  "$control__D8kDp8Ri7": "",
  "$rect": {
    "x": 0,
    "y": 140,
    "width": 528,
    "height": 600
  }
}
```

### Home / Desktop / Page Content / Selected Work / Container / Project Grid / Project 3

```json
{
  "id": "al57GCo5x",
  "type": "FrameNode",
  "name": "Project 3",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "collectionList": {
    "collection": "rQNH14Vb5",
    "repeatedDescendantId": "FB6b9u_ku",
    "limit": 1,
    "offset": 2
  },
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 788,
    "width": 528,
    "height": 600
  }
}
```

Element order: 1. Project Card

### Home / Desktop / Page Content / Selected Work / Container / Project Grid / Project 3 / Project Card

```json
{
  "id": "FB6b9u_ku",
  "type": "ComponentInstanceNode",
  "name": "Project Card",
  "$componentDisplayName": "Project Card",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "HfD4UTceF",
  "height": "600px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__l0Anr249N": {
    "type": "reference",
    "id": "B6cS9AHb_",
    "providerId": "al57GCo5x"
  },
  "$control__DlS9yjX39": {
    "type": "reference",
    "id": "NqWce7cOX",
    "providerId": "al57GCo5x"
  },
  "$control__Ex_k5jwHn": {
    "type": "reference",
    "id": "XUY07Hw_n",
    "providerId": "al57GCo5x"
  },
  "$control__oCsXZKcNv": {
    "from": {
      "type": "reference",
      "id": "ZTHfrtvqW",
      "providerId": "al57GCo5x"
    },
    "transforms": [
      {
        "name": "extractDateSegment",
        "segment": "year"
      },
      {
        "name": "toString"
      }
    ]
  },
  "$control__RngPjhebG": {
    "href": "/work/:rQNH14Vb5",
    "collectionItem": {
      "type": "reference",
      "id": "DvpLT5dm4",
      "providerId": "al57GCo5x"
    }
  },
  "$control__D8kDp8Ri7": "",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 528,
    "height": 600
  }
}
```

### Home / Desktop / Page Content / Selected Work / Container / Project Grid / Project 4

```json
{
  "id": "kl76qq7sU",
  "type": "FrameNode",
  "name": "Project 4",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.15s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.15s",
        "stagger": "0s"
      }
    }
  },
  "collectionList": {
    "collection": "rQNH14Vb5",
    "repeatedDescendantId": "TPbGJAV77",
    "limit": 1,
    "offset": 3
  },
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "140px 96px 0px 0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "96px",
  "paddingTop": "140px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 576,
    "y": 788,
    "width": 528,
    "height": 740
  }
}
```

Element order: 1. Project Card

### Home / Desktop / Page Content / Selected Work / Container / Project Grid / Project 4 / Project Card

```json
{
  "id": "TPbGJAV77",
  "type": "ComponentInstanceNode",
  "name": "Project Card",
  "$componentDisplayName": "Project Card",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "HfD4UTceF",
  "height": "600px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__l0Anr249N": {
    "type": "reference",
    "id": "B6cS9AHb_",
    "providerId": "kl76qq7sU"
  },
  "$control__DlS9yjX39": {
    "type": "reference",
    "id": "NqWce7cOX",
    "providerId": "kl76qq7sU"
  },
  "$control__Ex_k5jwHn": {
    "type": "reference",
    "id": "XUY07Hw_n",
    "providerId": "kl76qq7sU"
  },
  "$control__oCsXZKcNv": {
    "from": {
      "type": "reference",
      "id": "ZTHfrtvqW",
      "providerId": "kl76qq7sU"
    },
    "transforms": [
      {
        "name": "extractDateSegment",
        "segment": "year"
      },
      {
        "name": "toString"
      }
    ]
  },
  "$control__RngPjhebG": {
    "href": "/work/:rQNH14Vb5",
    "collectionItem": {
      "type": "reference",
      "id": "DvpLT5dm4",
      "providerId": "kl76qq7sU"
    }
  },
  "$control__D8kDp8Ri7": "",
  "$rect": {
    "x": 0,
    "y": 140,
    "width": 432,
    "height": 600
  }
}
```

### Home / Desktop / Page Content / Selected Work / Container / Action

```json
{
  "id": "dF4syfN9W",
  "type": "FrameNode",
  "name": "Action",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "horizontal",
  "stackDistribution": "center",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 1787,
    "width": 1104,
    "height": 44
  }
}
```

Element order: 1. CTA

### Home / Desktop / Page Content / Selected Work / Container / Action / CTA

```json
{
  "id": "DW8nTxu7a",
  "type": "ComponentInstanceNode",
  "name": "CTA",
  "$componentDisplayName": "Button",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "ZZhVRYocK",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__wMOZQ0Xc6": "View all projects",
  "$control__VKhHbPbmf": "/work",
  "$rect": {
    "x": 457,
    "y": 0,
    "width": 190,
    "height": 44
  }
}
```

### Home / Desktop / Page Content / Services

```json
{
  "id": "kG5OMG8hy",
  "type": "FrameNode",
  "name": "Services",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "120px 48px 120px 48px",
  "paddingBottom": "120px",
  "paddingLeft": "48px",
  "paddingRight": "48px",
  "paddingTop": "120px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 3973,
    "width": 1200,
    "height": 1442
  }
}
```

Element order: 1. Container

### Home / Desktop / Page Content / Services / Container

```json
{
  "id": "KKVPNcZHR",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "gap": "64px",
  "height": "auto",
  "layout": "stack",
  "maxWidth": "1320px",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "zIndex": 1,
  "$rect": {
    "x": 48,
    "y": 120,
    "width": 1104,
    "height": 1202
  }
}
```

Element order: 1. Section Header; 2. Service List

### Home / Desktop / Page Content / Services / Container / Section Header

```json
{
  "id": "Nimn6dnav",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "paginationVariants": null,
  "component": "YrPliQgkY",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__PiE0ctXOa": "From the first idea",
  "$control__rvR3JwTID": "to the final frame.",
  "$control__qxJl5JG4i": "What I do",
  "$control__V3SqWp64N": "Whether it’s a single portrait or a fully developed visual campaign, I help shape ideas into images and films that feel distinctive, purposeful and alive.",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1104,
    "height": 130
  }
}
```

### Home / Desktop / Page Content / Services / Container / Service List

```json
{
  "id": "SwI8l9kuq",
  "type": "FrameNode",
  "name": "Service List",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "collectionList": {
    "collection": "yLdTMTNeQ",
    "repeatedDescendantId": "jyb424vpq"
  },
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 194,
    "width": 1104,
    "height": 1008
  }
}
```

Element order: 1. Service Row

### Home / Desktop / Page Content / Services / Container / Service List / Service Row

```json
{
  "id": "jyb424vpq",
  "type": "ComponentInstanceNode",
  "name": "Service Row",
  "$componentDisplayName": "Service Row",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 28,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 28,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "paginationVariants": null,
  "component": "zGB6uzYXv",
  "height": "168px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__iDv91YLBn": {
    "type": "reference",
    "id": "rQlVAMzrG",
    "providerId": "SwI8l9kuq"
  },
  "$control__QTzCJ3KxF": {
    "type": "reference",
    "id": "EjKmrNlaC",
    "providerId": "SwI8l9kuq"
  },
  "$control__RjMNh2w0N": {
    "type": "reference",
    "id": "SCe3AvWpC",
    "providerId": "SwI8l9kuq"
  },
  "$control__LBBX7F_63": {
    "type": "reference",
    "id": "TKxVyWPT4",
    "providerId": "SwI8l9kuq"
  },
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1104,
    "height": 168
  }
}
```

### Home / Desktop / Page Content / Clients

```json
{
  "id": "uX1BkuWVA",
  "type": "FrameNode",
  "name": "Clients",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "120px 48px 120px 48px",
  "paddingBottom": "120px",
  "paddingLeft": "48px",
  "paddingRight": "48px",
  "paddingTop": "120px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 5415,
    "width": 1200,
    "height": 783
  }
}
```

Element order: 1. Container

### Home / Desktop / Page Content / Clients / Container

```json
{
  "id": "x6A0K2Eh7",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "gap": "64px",
  "height": "auto",
  "layout": "stack",
  "maxWidth": "1320px",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "zIndex": 1,
  "$rect": {
    "x": 48,
    "y": 120,
    "width": 1104,
    "height": 543
  }
}
```

Element order: 1. Section Header; 2. Client Grid

### Home / Desktop / Page Content / Clients / Container / Section Header

```json
{
  "id": "r2pw7B1s_",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "paginationVariants": null,
  "component": "YrPliQgkY",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__PiE0ctXOa": "Made better",
  "$control__rvR3JwTID": "together.",
  "$control__qxJl5JG4i": "Good company",
  "$control__V3SqWp64N": "A selection of creative teams, independent businesses and ambitious people I’ve had the pleasure of collaborating with.",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1104,
    "height": 131
  }
}
```

### Home / Desktop / Page Content / Clients / Container / Client Grid

```json
{
  "id": "Rl2RZp5Mv",
  "type": "FrameNode",
  "name": "Client Grid",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "collectionList": {
    "collection": "A2hVyke9z",
    "repeatedDescendantId": "aYUWbfJrk"
  },
  "gap": "12px",
  "gridAlignment": "center",
  "gridColumnCount": 3,
  "gridColumnMinWidth": "50px",
  "height": "auto",
  "layout": "grid",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 195,
    "width": 1104,
    "height": 348
  }
}
```

Element order: 1. Client Card

### Home / Desktop / Page Content / Clients / Container / Client Grid / Client Card

```json
{
  "id": "aYUWbfJrk",
  "type": "ComponentInstanceNode",
  "name": "Client Card",
  "$componentDisplayName": "Client Card",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 28,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 28,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "paginationVariants": null,
  "component": "zXJGAY5w5",
  "height": "168px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__rp1schxgp": {
    "type": "reference",
    "id": "F_py_WqJZ",
    "providerId": "Rl2RZp5Mv"
  },
  "$control__ma78q1njT": {
    "type": "reference",
    "id": "qFkRHqr1m",
    "providerId": "Rl2RZp5Mv"
  },
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 360,
    "height": 168
  }
}
```

### Home / Desktop / Page Content / Closing CTA

```json
{
  "id": "LWhlSLoGb",
  "type": "ComponentInstanceNode",
  "name": "Closing CTA",
  "$componentDisplayName": "CTA Banner",
  "$groundNodeId": "WQLkyLRf1",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "paginationVariants": null,
  "component": "xnqnLto1r",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "100%",
  "$control__jKr7WpvHk": "Have a story",
  "$control__UBDK3HkVN": "worth telling?",
  "$control__JKd8wZGpM": "Have a project in mind, a new idea taking shape or simply want to make something meaningful? I’d love to hear about it.",
  "$control__EeXbLrktU": "Let’s talk",
  "$control__BFG5MXwIg": "/contact",
  "$rect": {
    "x": 0,
    "y": 6198,
    "width": 1200,
    "height": 566
  }
}
```

### Home / Tablet

```json
{
  "id": "cch314Zyo",
  "type": "FrameNode",
  "name": "Tablet",
  "$groundNodeId": "cch314Zyo",
  "$isReplica": true,
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "WQLkyLRf1",
  "$scopeId": "augiA20Il",
  "fill": "white",
  "gap": "0px",
  "height": "6111px",
  "layout": "stack",
  "left": "1300px",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "top": "0px",
  "transition": {
    "type": "spring",
    "stiffness": 500,
    "damping": 60,
    "mass": 1,
    "delay": "0s"
  },
  "width": "810px",
  "$rect": {
    "x": 1300,
    "y": 0,
    "width": 810,
    "height": 6863
  }
}
```

Element order: 1. Page Content

### Home / Tablet / Page Content

```json
{
  "id": "cch314ZyoQpvaFIkXG",
  "type": "FrameNode",
  "name": "Page Content",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "QpvaFIkXG",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "overflow": "clip",
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 810,
    "height": 6111
  }
}
```

Element order: 1. Hero; 2. Introduction; 3. Selected Work; 4. Services; 5. Clients; 6. Closing CTA

### Home / Tablet / Page Content / Hero

```json
{
  "id": "cch314ZyoUmNwQoN6v",
  "type": "FrameNode",
  "name": "Hero",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "UmNwQoN6v",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "overflow": "clip",
  "padding": "96px 24px 64px 24px",
  "paddingBottom": "64px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "96px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 810,
    "height": 875
  }
}
```

Element order: 1. Glow Mint; 2. Glow Yellow; 3. Container

### Home / Tablet / Page Content / Hero / Glow Mint

```json
{
  "id": "cch314ZyoWHZg5FSAm",
  "type": "FrameNode",
  "name": "Glow Mint",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "WHZg5FSAm",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "blur": "90px",
  "constraintsLocked": false,
  "fill": "var(--token-AWk56l6fJ)",
  "height": "560px",
  "left": "-160px",
  "opacity": 1,
  "position": "absolute",
  "radius": "50%",
  "radiusBottomLeft": "50%",
  "radiusBottomRight": "50%",
  "radiusTopLeft": "50%",
  "radiusTopRight": "50%",
  "top": "-200px",
  "visible": true,
  "width": "620px",
  "zIndex": 0,
  "$rect": {
    "x": -160,
    "y": -200,
    "width": 620,
    "height": 560
  }
}
```

### Home / Tablet / Page Content / Hero / Glow Yellow

```json
{
  "id": "cch314ZyoZmmEfUWL6",
  "type": "FrameNode",
  "name": "Glow Yellow",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "ZmmEfUWL6",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "blur": "90px",
  "constraintsLocked": false,
  "fill": "var(--token-E3qwCAZjj)",
  "height": "480px",
  "left": "240px",
  "opacity": 1,
  "position": "absolute",
  "radius": "50%",
  "radiusBottomLeft": "50%",
  "radiusBottomRight": "50%",
  "radiusTopLeft": "50%",
  "radiusTopRight": "50%",
  "top": "-260px",
  "visible": true,
  "width": "640px",
  "zIndex": 0,
  "$rect": {
    "x": 240,
    "y": -260,
    "width": 640,
    "height": 480
  }
}
```

### Home / Tablet / Page Content / Hero / Container

```json
{
  "id": "cch314ZyotQPWnG0oz",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "tQPWnG0oz",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "gap": "56px",
  "height": "auto",
  "layout": "stack",
  "maxWidth": "1320px",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "zIndex": 1,
  "$rect": {
    "x": 24,
    "y": 96,
    "width": 762,
    "height": 715
  }
}
```

Element order: 1. Top; 2. Intro Row

### Home / Tablet / Page Content / Hero / Container / Top

```json
{
  "id": "cch314ZyobZs2h_K01",
  "type": "FrameNode",
  "name": "Top",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "bZs2h_K01",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "gap": "20px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 762,
    "height": 209
  }
}
```

Element order: 1. Eyebrow Row; 2. Wordmark

### Home / Tablet / Page Content / Hero / Container / Top / Eyebrow Row

```json
{
  "id": "cch314Zyoe28T9COl2",
  "type": "FrameNode",
  "name": "Eyebrow Row",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "e28T9COl2",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "space-between",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 762,
    "height": 18
  }
}
```

Element order: 1. Eyebrow; 2. Date Stamp

### Home / Tablet / Page Content / Hero / Container / Top / Eyebrow Row / Eyebrow

```json
{
  "id": "cch314ZyoHUXi74cCF",
  "type": "RichTextNode",
  "name": "Eyebrow",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "HUXi74cCF",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Photographer & Filmmaker",
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 0,
    "y": 1,
    "width": 190,
    "height": 16
  }
}
```

Element order: 1. TextBlock

### Home / Tablet / Page Content / Hero / Container / Top / Eyebrow Row / Eyebrow / TextBlock

```json
{
  "id": "v:cch314ZyoHUXi74cCF:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Home / Tablet / Page Content / Hero / Container / Top / Eyebrow Row / Eyebrow / TextBlock / TextRun

```json
{
  "id": "v:cch314ZyoHUXi74cCF:0:0",
  "type": "TextRun",
  "text": "Photographer & Filmmaker",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Home / Tablet / Page Content / Hero / Container / Top / Eyebrow Row / Date Stamp

```json
{
  "id": "cch314Zyov1ZIpaXvX",
  "type": "RichTextNode",
  "name": "Date Stamp",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "v1ZIpaXvX",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "pssFAFhQB",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Los Angeles ’26",
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 656,
    "y": 0,
    "width": 106,
    "height": 18
  }
}
```

Element order: 1. TextBlock

### Home / Tablet / Page Content / Hero / Container / Top / Eyebrow Row / Date Stamp / TextBlock

```json
{
  "id": "v:cch314Zyov1ZIpaXvX:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "pssFAFhQB"
}
```

Element order: 1. TextRun

### Home / Tablet / Page Content / Hero / Container / Top / Eyebrow Row / Date Stamp / TextBlock / TextRun

```json
{
  "id": "v:cch314Zyov1ZIpaXvX:0:0",
  "type": "TextRun",
  "text": "Los Angeles ’26",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Home / Tablet / Page Content / Hero / Container / Top / Wordmark

```json
{
  "id": "cch314ZyosHpRcVIbZ",
  "type": "RichTextNode",
  "name": "Wordmark",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "sHpRcVIbZ",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "fontName": "Inter Display",
  "fontSize": "auto-fit",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.05em",
  "lineHeight": "1em",
  "textColor": "var(--token-FwLjtCwYX)",
  "fontSizeScale": "100%",
  "height": "auto",
  "opacity": 1,
  "overflow": "visible",
  "position": "relative",
  "tag": "h1",
  "text": "VIRELUNE",
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 38,
    "width": 762,
    "height": 171
  }
}
```

Element order: 1. TextBlock

### Home / Tablet / Page Content / Hero / Container / Top / Wordmark / TextBlock

```json
{
  "id": "v:cch314ZyosHpRcVIbZ:0",
  "type": "TextBlock",
  "tag": "h1",
  "fontName": "Inter Display",
  "fontSize": "200px",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.05em",
  "lineHeight": "1em",
  "textColor": "var(--token-FwLjtCwYX)"
}
```

Element order: 1. TextRun

### Home / Tablet / Page Content / Hero / Container / Top / Wordmark / TextBlock / TextRun

```json
{
  "id": "v:cch314ZyosHpRcVIbZ:0:0",
  "type": "TextRun",
  "text": "VIRELUNE",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "fontName": "Inter Display",
  "fontSize": "200px",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.05em",
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Home / Tablet / Page Content / Hero / Container / Intro Row

```json
{
  "id": "cch314ZyoVWYQNJ8Ge",
  "type": "FrameNode",
  "name": "Intro Row",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "VWYQNJ8Ge",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "gap": "48px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "end",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 265,
    "width": 762,
    "height": 450
  }
}
```

Element order: 1. Statement; 2. Feature Image

### Home / Tablet / Page Content / Hero / Container / Intro Row / Statement

```json
{
  "id": "cch314ZyocI6SEV5et",
  "type": "FrameNode",
  "name": "Statement",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "cI6SEV5et",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.1s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.1s",
        "stagger": "0s"
      }
    }
  },
  "gap": "20px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 193,
    "width": 357,
    "height": 257
  }
}
```

Element order: 1. Hero Statement; 2. Supporting Copy; 3. CTAs

### Home / Tablet / Page Content / Hero / Container / Intro Row / Statement / Hero Statement

```json
{
  "id": "cch314ZyoSnqjtS1Cl",
  "type": "RichTextNode",
  "name": "Hero Statement",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "SnqjtS1Cl",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "maxWidth": "460px",
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": "I create images that make you feel something.",
  "textWrap": "balance",
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 357,
    "height": 72
  }
}
```

Element order: 1. TextBlock

### Home / Tablet / Page Content / Hero / Container / Intro Row / Statement / Hero Statement / TextBlock

```json
{
  "id": "v:cch314ZyoSnqjtS1Cl:0",
  "type": "TextBlock",
  "tag": "h3",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextRun

### Home / Tablet / Page Content / Hero / Container / Intro Row / Statement / Hero Statement / TextBlock / TextRun

```json
{
  "id": "v:cch314ZyoSnqjtS1Cl:0:0",
  "type": "TextRun",
  "text": "I create images that make you feel something.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Home / Tablet / Page Content / Hero / Container / Intro Row / Statement / Supporting Copy

```json
{
  "id": "cch314ZyoNz9zt6OqF",
  "type": "RichTextNode",
  "name": "Supporting Copy",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "Nz9zt6OqF",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "hr8BsBI0X",
  "height": "auto",
  "maxWidth": "460px",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "An independent photographer and filmmaker crafting thoughtful imagery, cinematic films and visual worlds for people, brands and ideas with something to say.",
  "textWrap": "pretty",
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 92,
    "width": 357,
    "height": 93
  }
}
```

Element order: 1. TextBlock

### Home / Tablet / Page Content / Hero / Container / Intro Row / Statement / Supporting Copy / TextBlock

```json
{
  "id": "v:cch314ZyoNz9zt6OqF:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "hr8BsBI0X"
}
```

Element order: 1. TextRun

### Home / Tablet / Page Content / Hero / Container / Intro Row / Statement / Supporting Copy / TextBlock / TextRun

```json
{
  "id": "v:cch314ZyoNz9zt6OqF:0:0",
  "type": "TextRun",
  "text": "An independent photographer and filmmaker crafting thoughtful imagery, cinematic films and visual worlds for people, brands and ideas with something to say.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-QnXqcgprQ)"
}
```

### Home / Tablet / Page Content / Hero / Container / Intro Row / Statement / CTAs

```json
{
  "id": "cch314ZyoNIDdRaBbO",
  "type": "FrameNode",
  "name": "CTAs",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "NIDdRaBbO",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "gap": "24px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "8px 0px 0px 0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "8px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 0,
    "y": 205,
    "width": 314,
    "height": 52
  }
}
```

Element order: 1. Primary CTA; 2. Secondary CTA

### Home / Tablet / Page Content / Hero / Container / Intro Row / Statement / CTAs / Primary CTA

```json
{
  "id": "cch314ZyoEgjuF3fd3",
  "type": "ComponentInstanceNode",
  "name": "Primary CTA",
  "$componentDisplayName": "Button",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "EgjuF3fd3",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "ZZhVRYocK",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__wMOZQ0Xc6": "Explore my work",
  "$control__VKhHbPbmf": "/work",
  "$rect": {
    "x": 0,
    "y": 8,
    "width": 183,
    "height": 44
  }
}
```

### Home / Tablet / Page Content / Hero / Container / Intro Row / Statement / CTAs / Secondary CTA

```json
{
  "id": "cch314ZyoWRJk7yzfY",
  "type": "ComponentInstanceNode",
  "name": "Secondary CTA",
  "$componentDisplayName": "Text Link",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "WRJk7yzfY",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "BpRdBCBEl",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__hG62Ntt6I": "More about me",
  "$control__KDG_Go05K": "/about",
  "$rect": {
    "x": 207,
    "y": 18,
    "width": 107,
    "height": 24
  }
}
```

### Home / Tablet / Page Content / Hero / Container / Intro Row / Feature Image

```json
{
  "id": "cch314ZyoyplIYPGt1",
  "type": "FrameNode",
  "name": "Feature Image",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "yplIYPGt1",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.2s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.2s",
        "stagger": "0s"
      }
    }
  },
  "gap": "12px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 405,
    "y": 0,
    "width": 357,
    "height": 450
  }
}
```

Element order: 1. Image; 2. Caption

### Home / Tablet / Page Content / Hero / Container / Intro Row / Feature Image / Image

```json
{
  "id": "cch314Zyot_V9irAwo",
  "type": "FrameNode",
  "name": "Image",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "t_V9irAwo",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "altText": "Figure in a red suit photographed against a deep blue sky",
  "fill": "data:framer/asset-reference,8bjt8TJNEfhE9QdyZa09ifx26a8.jpg?originalFilename=photo-1662532577856-e8ee8b138a8b%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1085",
  "height": "420px",
  "opacity": 1,
  "position": "relative",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 357,
    "height": 420
  }
}
```

### Home / Tablet / Page Content / Hero / Container / Intro Row / Feature Image / Caption

```json
{
  "id": "cch314ZyodSbItO5nP",
  "type": "FrameNode",
  "name": "Caption",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "dSbItO5nP",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "space-between",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 432,
    "width": 357,
    "height": 18
  }
}
```

Element order: 1. Caption Title; 2. Caption Year

### Home / Tablet / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Title

```json
{
  "id": "cch314ZyoZNyqcB_g9",
  "type": "RichTextNode",
  "name": "Caption Title",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "ZNyqcB_g9",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Selected portrait series",
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 145,
    "height": 18
  }
}
```

Element order: 1. TextBlock

### Home / Tablet / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Title / TextBlock

```json
{
  "id": "v:cch314ZyoZNyqcB_g9:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Home / Tablet / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Title / TextBlock / TextRun

```json
{
  "id": "v:cch314ZyoZNyqcB_g9:0:0",
  "type": "TextRun",
  "text": "Selected portrait series",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Home / Tablet / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Year

```json
{
  "id": "cch314ZyoLNMF6yhR9",
  "type": "RichTextNode",
  "name": "Caption Year",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "LNMF6yhR9",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "pssFAFhQB",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "2026",
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 324,
    "y": 0,
    "width": 33,
    "height": 18
  }
}
```

Element order: 1. TextBlock

### Home / Tablet / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Year / TextBlock

```json
{
  "id": "v:cch314ZyoLNMF6yhR9:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "pssFAFhQB"
}
```

Element order: 1. TextRun

### Home / Tablet / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Year / TextBlock / TextRun

```json
{
  "id": "v:cch314ZyoLNMF6yhR9:0:0",
  "type": "TextRun",
  "text": "2026",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-QnXqcgprQ)"
}
```

### Home / Tablet / Page Content / Introduction

```json
{
  "id": "cch314Zyon9yexdYvx",
  "type": "FrameNode",
  "name": "Introduction",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "n9yexdYvx",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "96px 24px 96px 24px",
  "paddingBottom": "96px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "96px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 875,
    "width": 810,
    "height": 866
  }
}
```

Element order: 1. Container

### Home / Tablet / Page Content / Introduction / Container

```json
{
  "id": "cch314ZyomEwoSajkE",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "mEwoSajkE",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "gap": "40px",
  "height": "auto",
  "layout": "stack",
  "maxWidth": "1320px",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "zIndex": 1,
  "$rect": {
    "x": 24,
    "y": 96,
    "width": 762,
    "height": 674
  }
}
```

Element order: 1. Section Header; 2. Intro Row

### Home / Tablet / Page Content / Introduction / Container / Section Header

```json
{
  "id": "cch314Zyoid67iEjq_",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "id67iEjq_",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "paginationVariants": null,
  "component": "YrPliQgkY",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__variant": "o3mi7Qkik",
  "$control__PiE0ctXOa": "A point of view,",
  "$control__rvR3JwTID": "told through pictures.",
  "$control__qxJl5JG4i": "A little about me",
  "$control__V3SqWp64N": "",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 762,
    "height": 168
  }
}
```

### Home / Tablet / Page Content / Introduction / Container / Intro Row

```json
{
  "id": "cch314Zyoh1X13F0IQ",
  "type": "FrameNode",
  "name": "Intro Row",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "h1X13F0IQ",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "gap": "48px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 208,
    "width": 762,
    "height": 466
  }
}
```

Element order: 1. Portrait; 2. Text

### Home / Tablet / Page Content / Introduction / Container / Intro Row / Portrait

```json
{
  "id": "cch314ZyowOVilXzeB",
  "type": "FrameNode",
  "name": "Portrait",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "wOVilXzeB",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "altText": "Photographer with a camera slung across a grey jacket",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "fill": "data:framer/asset-reference,Lneyf50C75E2c28mu8MBV4GAeWA.jpg?originalFilename=photo-1499343245400-cddc78a01317%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1067",
  "height": "460px",
  "opacity": 1,
  "position": "relative",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 357,
    "height": 460
  }
}
```

### Home / Tablet / Page Content / Introduction / Container / Intro Row / Text

```json
{
  "id": "cch314ZyoMss1YRA4l",
  "type": "FrameNode",
  "name": "Text",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "Mss1YRA4l",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.15s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.15s",
        "stagger": "0s"
      }
    }
  },
  "gap": "28px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 405,
    "y": 0,
    "width": 357,
    "height": 466
  }
}
```

Element order: 1. Statement; 2. Text Link

### Home / Tablet / Page Content / Introduction / Container / Intro Row / Text / Statement

```json
{
  "id": "cch314ZyowMbkOgvVg",
  "type": "RichTextNode",
  "name": "Statement",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "wMbkOgvVg",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": "\nI’m Virelune — a photographer, filmmaker and visual storyteller drawn to honest moments, considered details and the feeling behind an image. Working across stills and motion, I bring a cinematic eye and a collaborative approach to every project.",
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 357,
    "height": 414
  }
}
```

Element order: 1. TextBlock; 2. TextBlock

### Home / Tablet / Page Content / Introduction / Container / Intro Row / Text / Statement / TextBlock

```json
{
  "id": "v:cch314ZyowMbkOgvVg:0",
  "type": "TextBlock",
  "tag": "h3",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextLineBreak

### Home / Tablet / Page Content / Introduction / Container / Intro Row / Text / Statement / TextBlock / TextLineBreak

```json
{
  "id": "v:cch314ZyowMbkOgvVg:0:0",
  "type": "TextLineBreak"
}
```

### Home / Tablet / Page Content / Introduction / Container / Intro Row / Text / Statement / TextBlock

```json
{
  "id": "v:cch314ZyowMbkOgvVg:1",
  "type": "TextBlock",
  "tag": "h3",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextRun; 2. TextRun

### Home / Tablet / Page Content / Introduction / Container / Intro Row / Text / Statement / TextBlock / TextRun

```json
{
  "id": "v:cch314ZyowMbkOgvVg:1:0",
  "type": "TextRun",
  "text": "I’m Virelune — a photographer, filmmaker and visual storyteller drawn to honest moments, considered details and the feeling behind an image. ",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Home / Tablet / Page Content / Introduction / Container / Intro Row / Text / Statement / TextBlock / TextRun

```json
{
  "id": "v:cch314ZyowMbkOgvVg:1:1",
  "type": "TextRun",
  "text": "Working across stills and motion, I bring a cinematic eye and a collaborative approach to every project.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-lNMLIMWSS)"
}
```

### Home / Tablet / Page Content / Introduction / Container / Intro Row / Text / Text Link

```json
{
  "id": "cch314ZyoS0tSAIPSP",
  "type": "ComponentInstanceNode",
  "name": "Text Link",
  "$componentDisplayName": "Text Link",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "S0tSAIPSP",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "BpRdBCBEl",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__hG62Ntt6I": "Get to know me",
  "$control__KDG_Go05K": "/about",
  "$rect": {
    "x": 0,
    "y": 442,
    "width": 112,
    "height": 24
  }
}
```

### Home / Tablet / Page Content / Selected Work

```json
{
  "id": "cch314ZyoPHI9z3UrH",
  "type": "FrameNode",
  "name": "Selected Work",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "PHI9z3UrH",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "96px 24px 96px 24px",
  "paddingBottom": "96px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "96px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 1741,
    "width": 810,
    "height": 1658
  }
}
```

Element order: 1. Container

### Home / Tablet / Page Content / Selected Work / Container

```json
{
  "id": "cch314ZyoCUkDuHwLQ",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "CUkDuHwLQ",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "gap": "40px",
  "height": "auto",
  "layout": "stack",
  "maxWidth": "1320px",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "zIndex": 1,
  "$rect": {
    "x": 24,
    "y": 96,
    "width": 762,
    "height": 1466
  }
}
```

Element order: 1. Section Header; 2. Project Grid; 3. Action

### Home / Tablet / Page Content / Selected Work / Container / Section Header

```json
{
  "id": "cch314ZyogFsbxOi5l",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "gFsbxOi5l",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "paginationVariants": null,
  "component": "YrPliQgkY",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__variant": "o3mi7Qkik",
  "$control__PiE0ctXOa": "A few things I’ve",
  "$control__rvR3JwTID": "brought to life.",
  "$control__qxJl5JG4i": "Selected work",
  "$control__V3SqWp64N": "A collection of photographs, films and creative collaborations made with curiosity, intention and a love for visual storytelling.",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 762,
    "height": 214
  }
}
```

### Home / Tablet / Page Content / Selected Work / Container / Project Grid

```json
{
  "id": "cch314ZyoxTZuLVtzE",
  "type": "FrameNode",
  "name": "Project Grid",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "xTZuLVtzE",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "gap": "24px",
  "gridAlignment": "center",
  "gridColumnCount": 2,
  "gridColumnMinWidth": "50px",
  "gridRowCount": 1,
  "gridRowHeight": "200px",
  "gridRowHeightType": "fit",
  "height": "auto",
  "layout": "grid",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 254,
    "width": 762,
    "height": 1128
  }
}
```

Element order: 1. Project 1; 2. Project 2; 3. Project 3; 4. Project 4

### Home / Tablet / Page Content / Selected Work / Container / Project Grid / Project 1

```json
{
  "id": "cch314Zyos5W8hd3NT",
  "type": "FrameNode",
  "name": "Project 1",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "s5W8hd3NT",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "collectionList": {
    "collection": "rQNH14Vb5",
    "repeatedDescendantId": "FiZbZ95gv",
    "limit": 1,
    "offset": 0
  },
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 369,
    "height": 480
  }
}
```

Element order: 1. Project Card

### Home / Tablet / Page Content / Selected Work / Container / Project Grid / Project 1 / Project Card

```json
{
  "id": "cch314ZyoFiZbZ95gv",
  "type": "ComponentInstanceNode",
  "name": "Project Card",
  "$componentDisplayName": "Project Card",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "FiZbZ95gv",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "HfD4UTceF",
  "height": "480px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__l0Anr249N": {
    "type": "reference",
    "id": "B6cS9AHb_",
    "providerId": "s5W8hd3NT"
  },
  "$control__DlS9yjX39": {
    "type": "reference",
    "id": "NqWce7cOX",
    "providerId": "s5W8hd3NT"
  },
  "$control__Ex_k5jwHn": {
    "type": "reference",
    "id": "XUY07Hw_n",
    "providerId": "s5W8hd3NT"
  },
  "$control__oCsXZKcNv": {
    "from": {
      "type": "reference",
      "id": "ZTHfrtvqW",
      "providerId": "s5W8hd3NT"
    },
    "transforms": [
      {
        "name": "extractDateSegment",
        "segment": "year"
      },
      {
        "name": "toString"
      }
    ]
  },
  "$control__RngPjhebG": {
    "href": "/work/:rQNH14Vb5",
    "collectionItem": {
      "type": "reference",
      "id": "DvpLT5dm4",
      "providerId": "s5W8hd3NT"
    }
  },
  "$control__D8kDp8Ri7": "",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 369,
    "height": 480
  }
}
```

### Home / Tablet / Page Content / Selected Work / Container / Project Grid / Project 2

```json
{
  "id": "cch314Zyoc0xiZYyjV",
  "type": "FrameNode",
  "name": "Project 2",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "c0xiZYyjV",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.15s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.15s",
        "stagger": "0s"
      }
    }
  },
  "collectionList": {
    "collection": "rQNH14Vb5",
    "repeatedDescendantId": "OFbHqDMsp",
    "limit": 1,
    "offset": 1
  },
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "72px 0px 0px 0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "72px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 393,
    "y": 0,
    "width": 369,
    "height": 552
  }
}
```

Element order: 1. Project Card

### Home / Tablet / Page Content / Selected Work / Container / Project Grid / Project 2 / Project Card

```json
{
  "id": "cch314ZyoOFbHqDMsp",
  "type": "ComponentInstanceNode",
  "name": "Project Card",
  "$componentDisplayName": "Project Card",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "OFbHqDMsp",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "HfD4UTceF",
  "height": "480px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__l0Anr249N": {
    "type": "reference",
    "id": "B6cS9AHb_",
    "providerId": "c0xiZYyjV"
  },
  "$control__DlS9yjX39": {
    "type": "reference",
    "id": "NqWce7cOX",
    "providerId": "c0xiZYyjV"
  },
  "$control__Ex_k5jwHn": {
    "type": "reference",
    "id": "XUY07Hw_n",
    "providerId": "c0xiZYyjV"
  },
  "$control__oCsXZKcNv": {
    "from": {
      "type": "reference",
      "id": "ZTHfrtvqW",
      "providerId": "c0xiZYyjV"
    },
    "transforms": [
      {
        "name": "extractDateSegment",
        "segment": "year"
      },
      {
        "name": "toString"
      }
    ]
  },
  "$control__RngPjhebG": {
    "href": "/work/:rQNH14Vb5",
    "collectionItem": {
      "type": "reference",
      "id": "DvpLT5dm4",
      "providerId": "c0xiZYyjV"
    }
  },
  "$control__D8kDp8Ri7": "",
  "$rect": {
    "x": 0,
    "y": 72,
    "width": 369,
    "height": 480
  }
}
```

### Home / Tablet / Page Content / Selected Work / Container / Project Grid / Project 3

```json
{
  "id": "cch314Zyoal57GCo5x",
  "type": "FrameNode",
  "name": "Project 3",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "al57GCo5x",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "collectionList": {
    "collection": "rQNH14Vb5",
    "repeatedDescendantId": "FB6b9u_ku",
    "limit": 1,
    "offset": 2
  },
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 576,
    "width": 369,
    "height": 480
  }
}
```

Element order: 1. Project Card

### Home / Tablet / Page Content / Selected Work / Container / Project Grid / Project 3 / Project Card

```json
{
  "id": "cch314ZyoFB6b9u_ku",
  "type": "ComponentInstanceNode",
  "name": "Project Card",
  "$componentDisplayName": "Project Card",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "FB6b9u_ku",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "HfD4UTceF",
  "height": "480px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__l0Anr249N": {
    "type": "reference",
    "id": "B6cS9AHb_",
    "providerId": "al57GCo5x"
  },
  "$control__DlS9yjX39": {
    "type": "reference",
    "id": "NqWce7cOX",
    "providerId": "al57GCo5x"
  },
  "$control__Ex_k5jwHn": {
    "type": "reference",
    "id": "XUY07Hw_n",
    "providerId": "al57GCo5x"
  },
  "$control__oCsXZKcNv": {
    "from": {
      "type": "reference",
      "id": "ZTHfrtvqW",
      "providerId": "al57GCo5x"
    },
    "transforms": [
      {
        "name": "extractDateSegment",
        "segment": "year"
      },
      {
        "name": "toString"
      }
    ]
  },
  "$control__RngPjhebG": {
    "href": "/work/:rQNH14Vb5",
    "collectionItem": {
      "type": "reference",
      "id": "DvpLT5dm4",
      "providerId": "al57GCo5x"
    }
  },
  "$control__D8kDp8Ri7": "",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 369,
    "height": 480
  }
}
```

### Home / Tablet / Page Content / Selected Work / Container / Project Grid / Project 4

```json
{
  "id": "cch314Zyokl76qq7sU",
  "type": "FrameNode",
  "name": "Project 4",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "kl76qq7sU",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.15s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.15s",
        "stagger": "0s"
      }
    }
  },
  "collectionList": {
    "collection": "rQNH14Vb5",
    "repeatedDescendantId": "TPbGJAV77",
    "limit": 1,
    "offset": 3
  },
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "72px 0px 0px 0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "72px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 393,
    "y": 576,
    "width": 369,
    "height": 552
  }
}
```

Element order: 1. Project Card

### Home / Tablet / Page Content / Selected Work / Container / Project Grid / Project 4 / Project Card

```json
{
  "id": "cch314ZyoTPbGJAV77",
  "type": "ComponentInstanceNode",
  "name": "Project Card",
  "$componentDisplayName": "Project Card",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "TPbGJAV77",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "HfD4UTceF",
  "height": "480px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__l0Anr249N": {
    "type": "reference",
    "id": "B6cS9AHb_",
    "providerId": "kl76qq7sU"
  },
  "$control__DlS9yjX39": {
    "type": "reference",
    "id": "NqWce7cOX",
    "providerId": "kl76qq7sU"
  },
  "$control__Ex_k5jwHn": {
    "type": "reference",
    "id": "XUY07Hw_n",
    "providerId": "kl76qq7sU"
  },
  "$control__oCsXZKcNv": {
    "from": {
      "type": "reference",
      "id": "ZTHfrtvqW",
      "providerId": "kl76qq7sU"
    },
    "transforms": [
      {
        "name": "extractDateSegment",
        "segment": "year"
      },
      {
        "name": "toString"
      }
    ]
  },
  "$control__RngPjhebG": {
    "href": "/work/:rQNH14Vb5",
    "collectionItem": {
      "type": "reference",
      "id": "DvpLT5dm4",
      "providerId": "kl76qq7sU"
    }
  },
  "$control__D8kDp8Ri7": "",
  "$rect": {
    "x": 0,
    "y": 72,
    "width": 369,
    "height": 480
  }
}
```

### Home / Tablet / Page Content / Selected Work / Container / Action

```json
{
  "id": "cch314ZyodF4syfN9W",
  "type": "FrameNode",
  "name": "Action",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "dF4syfN9W",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "horizontal",
  "stackDistribution": "center",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 1422,
    "width": 762,
    "height": 44
  }
}
```

Element order: 1. CTA

### Home / Tablet / Page Content / Selected Work / Container / Action / CTA

```json
{
  "id": "cch314ZyoDW8nTxu7a",
  "type": "ComponentInstanceNode",
  "name": "CTA",
  "$componentDisplayName": "Button",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "DW8nTxu7a",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "ZZhVRYocK",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__wMOZQ0Xc6": "View all projects",
  "$control__VKhHbPbmf": "/work",
  "$rect": {
    "x": 286,
    "y": 0,
    "width": 190,
    "height": 44
  }
}
```

### Home / Tablet / Page Content / Services

```json
{
  "id": "cch314ZyokG5OMG8hy",
  "type": "FrameNode",
  "name": "Services",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "kG5OMG8hy",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "96px 24px 96px 24px",
  "paddingBottom": "96px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "96px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 3399,
    "width": 810,
    "height": 1455
  }
}
```

Element order: 1. Container

### Home / Tablet / Page Content / Services / Container

```json
{
  "id": "cch314ZyoKKVPNcZHR",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "KKVPNcZHR",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "gap": "40px",
  "height": "auto",
  "layout": "stack",
  "maxWidth": "1320px",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "zIndex": 1,
  "$rect": {
    "x": 24,
    "y": 96,
    "width": 762,
    "height": 1263
  }
}
```

Element order: 1. Section Header; 2. Service List

### Home / Tablet / Page Content / Services / Container / Section Header

```json
{
  "id": "cch314ZyoNimn6dnav",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "Nimn6dnav",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "paginationVariants": null,
  "component": "YrPliQgkY",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__variant": "o3mi7Qkik",
  "$control__PiE0ctXOa": "From the first idea",
  "$control__rvR3JwTID": "to the final frame.",
  "$control__qxJl5JG4i": "What I do",
  "$control__V3SqWp64N": "Whether it’s a single portrait or a fully developed visual campaign, I help shape ideas into images and films that feel distinctive, purposeful and alive.",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 762,
    "height": 215
  }
}
```

### Home / Tablet / Page Content / Services / Container / Service List

```json
{
  "id": "cch314ZyoSwI8l9kuq",
  "type": "FrameNode",
  "name": "Service List",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "SwI8l9kuq",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "collectionList": {
    "collection": "yLdTMTNeQ",
    "repeatedDescendantId": "jyb424vpq"
  },
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 255,
    "width": 762,
    "height": 1008
  }
}
```

Element order: 1. Service Row

### Home / Tablet / Page Content / Services / Container / Service List / Service Row

```json
{
  "id": "cch314Zyojyb424vpq",
  "type": "ComponentInstanceNode",
  "name": "Service Row",
  "$componentDisplayName": "Service Row",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "jyb424vpq",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 28,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 28,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "paginationVariants": null,
  "component": "zGB6uzYXv",
  "height": "168px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__iDv91YLBn": {
    "type": "reference",
    "id": "rQlVAMzrG",
    "providerId": "SwI8l9kuq"
  },
  "$control__QTzCJ3KxF": {
    "type": "reference",
    "id": "EjKmrNlaC",
    "providerId": "SwI8l9kuq"
  },
  "$control__RjMNh2w0N": {
    "type": "reference",
    "id": "SCe3AvWpC",
    "providerId": "SwI8l9kuq"
  },
  "$control__LBBX7F_63": {
    "type": "reference",
    "id": "TKxVyWPT4",
    "providerId": "SwI8l9kuq"
  },
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 762,
    "height": 168
  }
}
```

### Home / Tablet / Page Content / Clients

```json
{
  "id": "cch314ZyouX1BkuWVA",
  "type": "FrameNode",
  "name": "Clients",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "uX1BkuWVA",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "96px 24px 96px 24px",
  "paddingBottom": "96px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "96px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 4854,
    "width": 810,
    "height": 794
  }
}
```

Element order: 1. Container

### Home / Tablet / Page Content / Clients / Container

```json
{
  "id": "cch314Zyox6A0K2Eh7",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "x6A0K2Eh7",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "gap": "40px",
  "height": "auto",
  "layout": "stack",
  "maxWidth": "1320px",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "zIndex": 1,
  "$rect": {
    "x": 24,
    "y": 96,
    "width": 762,
    "height": 602
  }
}
```

Element order: 1. Section Header; 2. Client Grid

### Home / Tablet / Page Content / Clients / Container / Section Header

```json
{
  "id": "cch314Zyor2pw7B1s_",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "r2pw7B1s_",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "paginationVariants": null,
  "component": "YrPliQgkY",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__variant": "o3mi7Qkik",
  "$control__PiE0ctXOa": "Made better",
  "$control__rvR3JwTID": "together.",
  "$control__qxJl5JG4i": "Good company",
  "$control__V3SqWp64N": "A selection of creative teams, independent businesses and ambitious people I’ve had the pleasure of collaborating with.",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 762,
    "height": 214
  }
}
```

### Home / Tablet / Page Content / Clients / Container / Client Grid

```json
{
  "id": "cch314ZyoRl2RZp5Mv",
  "type": "FrameNode",
  "name": "Client Grid",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "Rl2RZp5Mv",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "collectionList": {
    "collection": "A2hVyke9z",
    "repeatedDescendantId": "aYUWbfJrk"
  },
  "gap": "12px",
  "gridAlignment": "center",
  "gridColumnCount": 3,
  "gridColumnMinWidth": "50px",
  "height": "auto",
  "layout": "grid",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 254,
    "width": 762,
    "height": 348
  }
}
```

Element order: 1. Client Card

### Home / Tablet / Page Content / Clients / Container / Client Grid / Client Card

```json
{
  "id": "cch314ZyoaYUWbfJrk",
  "type": "ComponentInstanceNode",
  "name": "Client Card",
  "$componentDisplayName": "Client Card",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "aYUWbfJrk",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 28,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 28,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "paginationVariants": null,
  "component": "zXJGAY5w5",
  "height": "168px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__rp1schxgp": {
    "type": "reference",
    "id": "F_py_WqJZ",
    "providerId": "Rl2RZp5Mv"
  },
  "$control__ma78q1njT": {
    "type": "reference",
    "id": "qFkRHqr1m",
    "providerId": "Rl2RZp5Mv"
  },
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 246,
    "height": 168
  }
}
```

### Home / Tablet / Page Content / Closing CTA

```json
{
  "id": "cch314ZyoLWhlSLoGb",
  "type": "ComponentInstanceNode",
  "name": "Closing CTA",
  "$componentDisplayName": "CTA Banner",
  "$groundNodeId": "cch314Zyo",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "LWhlSLoGb",
  "$replicaId": "cch314Zyo",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "paginationVariants": null,
  "component": "xnqnLto1r",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "100%",
  "$control__variant": "Bx2GxBQ_g",
  "$control__jKr7WpvHk": "Have a story",
  "$control__UBDK3HkVN": "worth telling?",
  "$control__JKd8wZGpM": "Have a project in mind, a new idea taking shape or simply want to make something meaningful? I’d love to hear about it.",
  "$control__EeXbLrktU": "Let’s talk",
  "$control__BFG5MXwIg": "/contact",
  "$rect": {
    "x": 0,
    "y": 5648,
    "width": 810,
    "height": 463
  }
}
```

### Home / Phone

```json
{
  "id": "NT7HWxgLa",
  "type": "FrameNode",
  "name": "Phone",
  "$groundNodeId": "NT7HWxgLa",
  "$isReplica": true,
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "WQLkyLRf1",
  "$scopeId": "augiA20Il",
  "fill": "white",
  "gap": "0px",
  "height": "7714px",
  "layout": "stack",
  "left": "2210px",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "top": "0px",
  "transition": {
    "type": "spring",
    "stiffness": 500,
    "damping": 60,
    "mass": 1,
    "delay": "0s"
  },
  "width": "390px",
  "$rect": {
    "x": 2210,
    "y": 0,
    "width": 390,
    "height": 7714
  }
}
```

Element order: 1. Page Content

### Home / Phone / Page Content

```json
{
  "id": "NT7HWxgLaQpvaFIkXG",
  "type": "FrameNode",
  "name": "Page Content",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "QpvaFIkXG",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "overflow": "clip",
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Hero; 2. Introduction; 3. Selected Work; 4. Services; 5. Clients; 6. Closing CTA

### Home / Phone / Page Content / Hero

```json
{
  "id": "NT7HWxgLaUmNwQoN6v",
  "type": "FrameNode",
  "name": "Hero",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "UmNwQoN6v",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "overflow": "clip",
  "padding": "96px 24px 64px 24px",
  "paddingBottom": "64px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "96px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Glow Mint; 2. Glow Yellow; 3. Container

### Home / Phone / Page Content / Hero / Glow Mint

```json
{
  "id": "NT7HWxgLaWHZg5FSAm",
  "type": "FrameNode",
  "name": "Glow Mint",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "WHZg5FSAm",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "blur": "90px",
  "constraintsLocked": false,
  "fill": "var(--token-AWk56l6fJ)",
  "height": "560px",
  "left": "-160px",
  "opacity": 1,
  "position": "absolute",
  "radius": "50%",
  "radiusBottomLeft": "50%",
  "radiusBottomRight": "50%",
  "radiusTopLeft": "50%",
  "radiusTopRight": "50%",
  "top": "-200px",
  "visible": true,
  "width": "620px",
  "zIndex": 0,
  "$rect": {
    "x": -160,
    "y": -200,
    "width": 620,
    "height": 560
  }
}
```

### Home / Phone / Page Content / Hero / Glow Yellow

```json
{
  "id": "NT7HWxgLaZmmEfUWL6",
  "type": "FrameNode",
  "name": "Glow Yellow",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "ZmmEfUWL6",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "blur": "90px",
  "constraintsLocked": false,
  "fill": "var(--token-E3qwCAZjj)",
  "height": "480px",
  "left": "240px",
  "opacity": 1,
  "position": "absolute",
  "radius": "50%",
  "radiusBottomLeft": "50%",
  "radiusBottomRight": "50%",
  "radiusTopLeft": "50%",
  "radiusTopRight": "50%",
  "top": "-260px",
  "visible": true,
  "width": "640px",
  "zIndex": 0,
  "$rect": {
    "x": 240,
    "y": -260,
    "width": 640,
    "height": 480
  }
}
```

### Home / Phone / Page Content / Hero / Container

```json
{
  "id": "NT7HWxgLatQPWnG0oz",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "tQPWnG0oz",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "gap": "56px",
  "height": "auto",
  "layout": "stack",
  "maxWidth": "1320px",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "zIndex": 1,
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Top; 2. Intro Row

### Home / Phone / Page Content / Hero / Container / Top

```json
{
  "id": "NT7HWxgLabZs2h_K01",
  "type": "FrameNode",
  "name": "Top",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "bZs2h_K01",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "gap": "20px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Eyebrow Row; 2. Wordmark

### Home / Phone / Page Content / Hero / Container / Top / Eyebrow Row

```json
{
  "id": "NT7HWxgLae28T9COl2",
  "type": "FrameNode",
  "name": "Eyebrow Row",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "e28T9COl2",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "space-between",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Eyebrow; 2. Date Stamp

### Home / Phone / Page Content / Hero / Container / Top / Eyebrow Row / Eyebrow

```json
{
  "id": "NT7HWxgLaHUXi74cCF",
  "type": "RichTextNode",
  "name": "Eyebrow",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "HUXi74cCF",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Photographer & Filmmaker",
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. TextBlock

### Home / Phone / Page Content / Hero / Container / Top / Eyebrow Row / Eyebrow / TextBlock

```json
{
  "id": "v:NT7HWxgLaHUXi74cCF:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Home / Phone / Page Content / Hero / Container / Top / Eyebrow Row / Eyebrow / TextBlock / TextRun

```json
{
  "id": "v:NT7HWxgLaHUXi74cCF:0:0",
  "type": "TextRun",
  "text": "Photographer & Filmmaker",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Home / Phone / Page Content / Hero / Container / Top / Eyebrow Row / Date Stamp

```json
{
  "id": "NT7HWxgLav1ZIpaXvX",
  "type": "RichTextNode",
  "name": "Date Stamp",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "v1ZIpaXvX",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "pssFAFhQB",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Los Angeles ’26",
  "visible": false,
  "width": "auto",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. TextBlock

### Home / Phone / Page Content / Hero / Container / Top / Eyebrow Row / Date Stamp / TextBlock

```json
{
  "id": "v:NT7HWxgLav1ZIpaXvX:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "pssFAFhQB"
}
```

Element order: 1. TextRun

### Home / Phone / Page Content / Hero / Container / Top / Eyebrow Row / Date Stamp / TextBlock / TextRun

```json
{
  "id": "v:NT7HWxgLav1ZIpaXvX:0:0",
  "type": "TextRun",
  "text": "Los Angeles ’26",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Home / Phone / Page Content / Hero / Container / Top / Wordmark

```json
{
  "id": "NT7HWxgLasHpRcVIbZ",
  "type": "RichTextNode",
  "name": "Wordmark",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "sHpRcVIbZ",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "fontName": "Inter Display",
  "fontSize": "auto-fit",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.05em",
  "lineHeight": "1em",
  "textColor": "var(--token-FwLjtCwYX)",
  "fontSizeScale": "100%",
  "height": "auto",
  "opacity": 1,
  "overflow": "visible",
  "position": "relative",
  "tag": "h1",
  "text": "VIRELUNE",
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. TextBlock

### Home / Phone / Page Content / Hero / Container / Top / Wordmark / TextBlock

```json
{
  "id": "v:NT7HWxgLasHpRcVIbZ:0",
  "type": "TextBlock",
  "tag": "h1",
  "fontName": "Inter Display",
  "fontSize": "200px",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.05em",
  "lineHeight": "1em",
  "textColor": "var(--token-FwLjtCwYX)"
}
```

Element order: 1. TextRun

### Home / Phone / Page Content / Hero / Container / Top / Wordmark / TextBlock / TextRun

```json
{
  "id": "v:NT7HWxgLasHpRcVIbZ:0:0",
  "type": "TextRun",
  "text": "VIRELUNE",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "fontName": "Inter Display",
  "fontSize": "200px",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.05em",
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Home / Phone / Page Content / Hero / Container / Intro Row

```json
{
  "id": "NT7HWxgLaVWYQNJ8Ge",
  "type": "FrameNode",
  "name": "Intro Row",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "VWYQNJ8Ge",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "gap": "40px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Statement; 2. Feature Image

### Home / Phone / Page Content / Hero / Container / Intro Row / Statement

```json
{
  "id": "NT7HWxgLacI6SEV5et",
  "type": "FrameNode",
  "name": "Statement",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "cI6SEV5et",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.1s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.1s",
        "stagger": "0s"
      }
    }
  },
  "gap": "20px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Hero Statement; 2. Supporting Copy; 3. CTAs

### Home / Phone / Page Content / Hero / Container / Intro Row / Statement / Hero Statement

```json
{
  "id": "NT7HWxgLaSnqjtS1Cl",
  "type": "RichTextNode",
  "name": "Hero Statement",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "SnqjtS1Cl",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "maxWidth": "460px",
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": "I create images that make you feel something.",
  "textWrap": "balance",
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. TextBlock

### Home / Phone / Page Content / Hero / Container / Intro Row / Statement / Hero Statement / TextBlock

```json
{
  "id": "v:NT7HWxgLaSnqjtS1Cl:0",
  "type": "TextBlock",
  "tag": "h3",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextRun

### Home / Phone / Page Content / Hero / Container / Intro Row / Statement / Hero Statement / TextBlock / TextRun

```json
{
  "id": "v:NT7HWxgLaSnqjtS1Cl:0:0",
  "type": "TextRun",
  "text": "I create images that make you feel something.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Home / Phone / Page Content / Hero / Container / Intro Row / Statement / Supporting Copy

```json
{
  "id": "NT7HWxgLaNz9zt6OqF",
  "type": "RichTextNode",
  "name": "Supporting Copy",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "Nz9zt6OqF",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "hr8BsBI0X",
  "height": "auto",
  "maxWidth": "460px",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "An independent photographer and filmmaker crafting thoughtful imagery, cinematic films and visual worlds for people, brands and ideas with something to say.",
  "textWrap": "pretty",
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. TextBlock

### Home / Phone / Page Content / Hero / Container / Intro Row / Statement / Supporting Copy / TextBlock

```json
{
  "id": "v:NT7HWxgLaNz9zt6OqF:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "hr8BsBI0X"
}
```

Element order: 1. TextRun

### Home / Phone / Page Content / Hero / Container / Intro Row / Statement / Supporting Copy / TextBlock / TextRun

```json
{
  "id": "v:NT7HWxgLaNz9zt6OqF:0:0",
  "type": "TextRun",
  "text": "An independent photographer and filmmaker crafting thoughtful imagery, cinematic films and visual worlds for people, brands and ideas with something to say.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-QnXqcgprQ)"
}
```

### Home / Phone / Page Content / Hero / Container / Intro Row / Statement / CTAs

```json
{
  "id": "NT7HWxgLaNIDdRaBbO",
  "type": "FrameNode",
  "name": "CTAs",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "NIDdRaBbO",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "gap": "24px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "8px 0px 0px 0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "8px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": true,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Primary CTA; 2. Secondary CTA

### Home / Phone / Page Content / Hero / Container / Intro Row / Statement / CTAs / Primary CTA

```json
{
  "id": "NT7HWxgLaEgjuF3fd3",
  "type": "ComponentInstanceNode",
  "name": "Primary CTA",
  "$componentDisplayName": "Button",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "EgjuF3fd3",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "ZZhVRYocK",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__wMOZQ0Xc6": "Explore my work",
  "$control__VKhHbPbmf": "/work",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### Home / Phone / Page Content / Hero / Container / Intro Row / Statement / CTAs / Secondary CTA

```json
{
  "id": "NT7HWxgLaWRJk7yzfY",
  "type": "ComponentInstanceNode",
  "name": "Secondary CTA",
  "$componentDisplayName": "Text Link",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "WRJk7yzfY",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "BpRdBCBEl",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__hG62Ntt6I": "More about me",
  "$control__KDG_Go05K": "/about",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### Home / Phone / Page Content / Hero / Container / Intro Row / Feature Image

```json
{
  "id": "NT7HWxgLayplIYPGt1",
  "type": "FrameNode",
  "name": "Feature Image",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "yplIYPGt1",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.2s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.2s",
        "stagger": "0s"
      }
    }
  },
  "gap": "12px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Image; 2. Caption

### Home / Phone / Page Content / Hero / Container / Intro Row / Feature Image / Image

```json
{
  "id": "NT7HWxgLat_V9irAwo",
  "type": "FrameNode",
  "name": "Image",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "t_V9irAwo",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "altText": "Figure in a red suit photographed against a deep blue sky",
  "fill": "data:framer/asset-reference,8bjt8TJNEfhE9QdyZa09ifx26a8.jpg?originalFilename=photo-1662532577856-e8ee8b138a8b%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1085",
  "height": "420px",
  "opacity": 1,
  "position": "relative",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -210,
    "width": 200,
    "height": 420
  }
}
```

### Home / Phone / Page Content / Hero / Container / Intro Row / Feature Image / Caption

```json
{
  "id": "NT7HWxgLadSbItO5nP",
  "type": "FrameNode",
  "name": "Caption",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "dSbItO5nP",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "space-between",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Caption Title; 2. Caption Year

### Home / Phone / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Title

```json
{
  "id": "NT7HWxgLaZNyqcB_g9",
  "type": "RichTextNode",
  "name": "Caption Title",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "ZNyqcB_g9",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Selected portrait series",
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. TextBlock

### Home / Phone / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Title / TextBlock

```json
{
  "id": "v:NT7HWxgLaZNyqcB_g9:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Home / Phone / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Title / TextBlock / TextRun

```json
{
  "id": "v:NT7HWxgLaZNyqcB_g9:0:0",
  "type": "TextRun",
  "text": "Selected portrait series",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Home / Phone / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Year

```json
{
  "id": "NT7HWxgLaLNMF6yhR9",
  "type": "RichTextNode",
  "name": "Caption Year",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "LNMF6yhR9",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "pssFAFhQB",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "2026",
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. TextBlock

### Home / Phone / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Year / TextBlock

```json
{
  "id": "v:NT7HWxgLaLNMF6yhR9:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "pssFAFhQB"
}
```

Element order: 1. TextRun

### Home / Phone / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Year / TextBlock / TextRun

```json
{
  "id": "v:NT7HWxgLaLNMF6yhR9:0:0",
  "type": "TextRun",
  "text": "2026",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-QnXqcgprQ)"
}
```

### Home / Phone / Page Content / Introduction

```json
{
  "id": "NT7HWxgLan9yexdYvx",
  "type": "FrameNode",
  "name": "Introduction",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "n9yexdYvx",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "72px 24px 72px 24px",
  "paddingBottom": "72px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "72px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Container

### Home / Phone / Page Content / Introduction / Container

```json
{
  "id": "NT7HWxgLamEwoSajkE",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "mEwoSajkE",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "gap": "40px",
  "height": "auto",
  "layout": "stack",
  "maxWidth": "1320px",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "zIndex": 1,
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Section Header; 2. Intro Row

### Home / Phone / Page Content / Introduction / Container / Section Header

```json
{
  "id": "NT7HWxgLaid67iEjq_",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "id67iEjq_",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "paginationVariants": null,
  "component": "YrPliQgkY",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__variant": "o3mi7Qkik",
  "$control__PiE0ctXOa": "A point of view,",
  "$control__rvR3JwTID": "told through pictures.",
  "$control__qxJl5JG4i": "A little about me",
  "$control__V3SqWp64N": "",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### Home / Phone / Page Content / Introduction / Container / Intro Row

```json
{
  "id": "NT7HWxgLah1X13F0IQ",
  "type": "FrameNode",
  "name": "Intro Row",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "h1X13F0IQ",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "gap": "32px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Portrait; 2. Text

### Home / Phone / Page Content / Introduction / Container / Intro Row / Portrait

```json
{
  "id": "NT7HWxgLawOVilXzeB",
  "type": "FrameNode",
  "name": "Portrait",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "wOVilXzeB",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "altText": "Photographer with a camera slung across a grey jacket",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "fill": "data:framer/asset-reference,Lneyf50C75E2c28mu8MBV4GAeWA.jpg?originalFilename=photo-1499343245400-cddc78a01317%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1067",
  "height": "340px",
  "opacity": 1,
  "position": "relative",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -170,
    "width": 200,
    "height": 340
  }
}
```

### Home / Phone / Page Content / Introduction / Container / Intro Row / Text

```json
{
  "id": "NT7HWxgLaMss1YRA4l",
  "type": "FrameNode",
  "name": "Text",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "Mss1YRA4l",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.15s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.15s",
        "stagger": "0s"
      }
    }
  },
  "gap": "28px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Statement; 2. Text Link

### Home / Phone / Page Content / Introduction / Container / Intro Row / Text / Statement

```json
{
  "id": "NT7HWxgLawMbkOgvVg",
  "type": "RichTextNode",
  "name": "Statement",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "wMbkOgvVg",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": "\nI’m Virelune — a photographer, filmmaker and visual storyteller drawn to honest moments, considered details and the feeling behind an image. Working across stills and motion, I bring a cinematic eye and a collaborative approach to every project.",
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. TextBlock; 2. TextBlock

### Home / Phone / Page Content / Introduction / Container / Intro Row / Text / Statement / TextBlock

```json
{
  "id": "v:NT7HWxgLawMbkOgvVg:0",
  "type": "TextBlock",
  "tag": "h3",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextLineBreak

### Home / Phone / Page Content / Introduction / Container / Intro Row / Text / Statement / TextBlock / TextLineBreak

```json
{
  "id": "v:NT7HWxgLawMbkOgvVg:0:0",
  "type": "TextLineBreak"
}
```

### Home / Phone / Page Content / Introduction / Container / Intro Row / Text / Statement / TextBlock

```json
{
  "id": "v:NT7HWxgLawMbkOgvVg:1",
  "type": "TextBlock",
  "tag": "h3",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextRun; 2. TextRun

### Home / Phone / Page Content / Introduction / Container / Intro Row / Text / Statement / TextBlock / TextRun

```json
{
  "id": "v:NT7HWxgLawMbkOgvVg:1:0",
  "type": "TextRun",
  "text": "I’m Virelune — a photographer, filmmaker and visual storyteller drawn to honest moments, considered details and the feeling behind an image. ",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Home / Phone / Page Content / Introduction / Container / Intro Row / Text / Statement / TextBlock / TextRun

```json
{
  "id": "v:NT7HWxgLawMbkOgvVg:1:1",
  "type": "TextRun",
  "text": "Working across stills and motion, I bring a cinematic eye and a collaborative approach to every project.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-lNMLIMWSS)"
}
```

### Home / Phone / Page Content / Introduction / Container / Intro Row / Text / Text Link

```json
{
  "id": "NT7HWxgLaS0tSAIPSP",
  "type": "ComponentInstanceNode",
  "name": "Text Link",
  "$componentDisplayName": "Text Link",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "S0tSAIPSP",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "BpRdBCBEl",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__hG62Ntt6I": "Get to know me",
  "$control__KDG_Go05K": "/about",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### Home / Phone / Page Content / Selected Work

```json
{
  "id": "NT7HWxgLaPHI9z3UrH",
  "type": "FrameNode",
  "name": "Selected Work",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "PHI9z3UrH",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "72px 24px 72px 24px",
  "paddingBottom": "72px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "72px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Container

### Home / Phone / Page Content / Selected Work / Container

```json
{
  "id": "NT7HWxgLaCUkDuHwLQ",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "CUkDuHwLQ",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "gap": "40px",
  "height": "auto",
  "layout": "stack",
  "maxWidth": "1320px",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "zIndex": 1,
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Section Header; 2. Project Grid; 3. Action

### Home / Phone / Page Content / Selected Work / Container / Section Header

```json
{
  "id": "NT7HWxgLagFsbxOi5l",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "gFsbxOi5l",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "paginationVariants": null,
  "component": "YrPliQgkY",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__variant": "o3mi7Qkik",
  "$control__PiE0ctXOa": "A few things I’ve",
  "$control__rvR3JwTID": "brought to life.",
  "$control__qxJl5JG4i": "Selected work",
  "$control__V3SqWp64N": "A collection of photographs, films and creative collaborations made with curiosity, intention and a love for visual storytelling.",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### Home / Phone / Page Content / Selected Work / Container / Project Grid

```json
{
  "id": "NT7HWxgLaxTZuLVtzE",
  "type": "FrameNode",
  "name": "Project Grid",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "xTZuLVtzE",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "gap": "32px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Project 1; 2. Project 2; 3. Project 3; 4. Project 4

### Home / Phone / Page Content / Selected Work / Container / Project Grid / Project 1

```json
{
  "id": "NT7HWxgLas5W8hd3NT",
  "type": "FrameNode",
  "name": "Project 1",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "s5W8hd3NT",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "collectionList": {
    "collection": "rQNH14Vb5",
    "repeatedDescendantId": "FiZbZ95gv",
    "limit": 1,
    "offset": 0
  },
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Project Card

### Home / Phone / Page Content / Selected Work / Container / Project Grid / Project 1 / Project Card

```json
{
  "id": "NT7HWxgLaFiZbZ95gv",
  "type": "ComponentInstanceNode",
  "name": "Project Card",
  "$componentDisplayName": "Project Card",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "FiZbZ95gv",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "HfD4UTceF",
  "height": "460px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__l0Anr249N": {
    "type": "reference",
    "id": "B6cS9AHb_",
    "providerId": "s5W8hd3NT"
  },
  "$control__DlS9yjX39": {
    "type": "reference",
    "id": "NqWce7cOX",
    "providerId": "s5W8hd3NT"
  },
  "$control__Ex_k5jwHn": {
    "type": "reference",
    "id": "XUY07Hw_n",
    "providerId": "s5W8hd3NT"
  },
  "$control__oCsXZKcNv": {
    "from": {
      "type": "reference",
      "id": "ZTHfrtvqW",
      "providerId": "s5W8hd3NT"
    },
    "transforms": [
      {
        "name": "extractDateSegment",
        "segment": "year"
      },
      {
        "name": "toString"
      }
    ]
  },
  "$control__RngPjhebG": {
    "href": "/work/:rQNH14Vb5",
    "collectionItem": {
      "type": "reference",
      "id": "DvpLT5dm4",
      "providerId": "s5W8hd3NT"
    }
  },
  "$control__D8kDp8Ri7": "",
  "$rect": {
    "x": -100,
    "y": -230,
    "width": 200,
    "height": 460
  }
}
```

### Home / Phone / Page Content / Selected Work / Container / Project Grid / Project 2

```json
{
  "id": "NT7HWxgLac0xiZYyjV",
  "type": "FrameNode",
  "name": "Project 2",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "c0xiZYyjV",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.15s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.15s",
        "stagger": "0s"
      }
    }
  },
  "collectionList": {
    "collection": "rQNH14Vb5",
    "repeatedDescendantId": "OFbHqDMsp",
    "limit": 1,
    "offset": 1
  },
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Project Card

### Home / Phone / Page Content / Selected Work / Container / Project Grid / Project 2 / Project Card

```json
{
  "id": "NT7HWxgLaOFbHqDMsp",
  "type": "ComponentInstanceNode",
  "name": "Project Card",
  "$componentDisplayName": "Project Card",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "OFbHqDMsp",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "HfD4UTceF",
  "height": "460px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__l0Anr249N": {
    "type": "reference",
    "id": "B6cS9AHb_",
    "providerId": "c0xiZYyjV"
  },
  "$control__DlS9yjX39": {
    "type": "reference",
    "id": "NqWce7cOX",
    "providerId": "c0xiZYyjV"
  },
  "$control__Ex_k5jwHn": {
    "type": "reference",
    "id": "XUY07Hw_n",
    "providerId": "c0xiZYyjV"
  },
  "$control__oCsXZKcNv": {
    "from": {
      "type": "reference",
      "id": "ZTHfrtvqW",
      "providerId": "c0xiZYyjV"
    },
    "transforms": [
      {
        "name": "extractDateSegment",
        "segment": "year"
      },
      {
        "name": "toString"
      }
    ]
  },
  "$control__RngPjhebG": {
    "href": "/work/:rQNH14Vb5",
    "collectionItem": {
      "type": "reference",
      "id": "DvpLT5dm4",
      "providerId": "c0xiZYyjV"
    }
  },
  "$control__D8kDp8Ri7": "",
  "$rect": {
    "x": -100,
    "y": -230,
    "width": 200,
    "height": 460
  }
}
```

### Home / Phone / Page Content / Selected Work / Container / Project Grid / Project 3

```json
{
  "id": "NT7HWxgLaal57GCo5x",
  "type": "FrameNode",
  "name": "Project 3",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "al57GCo5x",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "collectionList": {
    "collection": "rQNH14Vb5",
    "repeatedDescendantId": "FB6b9u_ku",
    "limit": 1,
    "offset": 2
  },
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Project Card

### Home / Phone / Page Content / Selected Work / Container / Project Grid / Project 3 / Project Card

```json
{
  "id": "NT7HWxgLaFB6b9u_ku",
  "type": "ComponentInstanceNode",
  "name": "Project Card",
  "$componentDisplayName": "Project Card",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "FB6b9u_ku",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "HfD4UTceF",
  "height": "460px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__l0Anr249N": {
    "type": "reference",
    "id": "B6cS9AHb_",
    "providerId": "al57GCo5x"
  },
  "$control__DlS9yjX39": {
    "type": "reference",
    "id": "NqWce7cOX",
    "providerId": "al57GCo5x"
  },
  "$control__Ex_k5jwHn": {
    "type": "reference",
    "id": "XUY07Hw_n",
    "providerId": "al57GCo5x"
  },
  "$control__oCsXZKcNv": {
    "from": {
      "type": "reference",
      "id": "ZTHfrtvqW",
      "providerId": "al57GCo5x"
    },
    "transforms": [
      {
        "name": "extractDateSegment",
        "segment": "year"
      },
      {
        "name": "toString"
      }
    ]
  },
  "$control__RngPjhebG": {
    "href": "/work/:rQNH14Vb5",
    "collectionItem": {
      "type": "reference",
      "id": "DvpLT5dm4",
      "providerId": "al57GCo5x"
    }
  },
  "$control__D8kDp8Ri7": "",
  "$rect": {
    "x": -100,
    "y": -230,
    "width": 200,
    "height": 460
  }
}
```

### Home / Phone / Page Content / Selected Work / Container / Project Grid / Project 4

```json
{
  "id": "NT7HWxgLakl76qq7sU",
  "type": "FrameNode",
  "name": "Project 4",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "kl76qq7sU",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.15s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0.15s",
        "stagger": "0s"
      }
    }
  },
  "collectionList": {
    "collection": "rQNH14Vb5",
    "repeatedDescendantId": "TPbGJAV77",
    "limit": 1,
    "offset": 3
  },
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Project Card

### Home / Phone / Page Content / Selected Work / Container / Project Grid / Project 4 / Project Card

```json
{
  "id": "NT7HWxgLaTPbGJAV77",
  "type": "ComponentInstanceNode",
  "name": "Project Card",
  "$componentDisplayName": "Project Card",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "TPbGJAV77",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "HfD4UTceF",
  "height": "460px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__l0Anr249N": {
    "type": "reference",
    "id": "B6cS9AHb_",
    "providerId": "kl76qq7sU"
  },
  "$control__DlS9yjX39": {
    "type": "reference",
    "id": "NqWce7cOX",
    "providerId": "kl76qq7sU"
  },
  "$control__Ex_k5jwHn": {
    "type": "reference",
    "id": "XUY07Hw_n",
    "providerId": "kl76qq7sU"
  },
  "$control__oCsXZKcNv": {
    "from": {
      "type": "reference",
      "id": "ZTHfrtvqW",
      "providerId": "kl76qq7sU"
    },
    "transforms": [
      {
        "name": "extractDateSegment",
        "segment": "year"
      },
      {
        "name": "toString"
      }
    ]
  },
  "$control__RngPjhebG": {
    "href": "/work/:rQNH14Vb5",
    "collectionItem": {
      "type": "reference",
      "id": "DvpLT5dm4",
      "providerId": "kl76qq7sU"
    }
  },
  "$control__D8kDp8Ri7": "",
  "$rect": {
    "x": -100,
    "y": -230,
    "width": 200,
    "height": 460
  }
}
```

### Home / Phone / Page Content / Selected Work / Container / Action

```json
{
  "id": "NT7HWxgLadF4syfN9W",
  "type": "FrameNode",
  "name": "Action",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "dF4syfN9W",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "horizontal",
  "stackDistribution": "center",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. CTA

### Home / Phone / Page Content / Selected Work / Container / Action / CTA

```json
{
  "id": "NT7HWxgLaDW8nTxu7a",
  "type": "ComponentInstanceNode",
  "name": "CTA",
  "$componentDisplayName": "Button",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "DW8nTxu7a",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "paginationVariants": null,
  "component": "ZZhVRYocK",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__wMOZQ0Xc6": "View all projects",
  "$control__VKhHbPbmf": "/work",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### Home / Phone / Page Content / Services

```json
{
  "id": "NT7HWxgLakG5OMG8hy",
  "type": "FrameNode",
  "name": "Services",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "kG5OMG8hy",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "72px 24px 72px 24px",
  "paddingBottom": "72px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "72px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Container

### Home / Phone / Page Content / Services / Container

```json
{
  "id": "NT7HWxgLaKKVPNcZHR",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "KKVPNcZHR",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "gap": "40px",
  "height": "auto",
  "layout": "stack",
  "maxWidth": "1320px",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "zIndex": 1,
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Section Header; 2. Service List

### Home / Phone / Page Content / Services / Container / Section Header

```json
{
  "id": "NT7HWxgLaNimn6dnav",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "Nimn6dnav",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "paginationVariants": null,
  "component": "YrPliQgkY",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__variant": "o3mi7Qkik",
  "$control__PiE0ctXOa": "From the first idea",
  "$control__rvR3JwTID": "to the final frame.",
  "$control__qxJl5JG4i": "What I do",
  "$control__V3SqWp64N": "Whether it’s a single portrait or a fully developed visual campaign, I help shape ideas into images and films that feel distinctive, purposeful and alive.",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### Home / Phone / Page Content / Services / Container / Service List

```json
{
  "id": "NT7HWxgLaSwI8l9kuq",
  "type": "FrameNode",
  "name": "Service List",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "SwI8l9kuq",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "collectionList": {
    "collection": "yLdTMTNeQ",
    "repeatedDescendantId": "jyb424vpq"
  },
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Service Row

### Home / Phone / Page Content / Services / Container / Service List / Service Row

```json
{
  "id": "NT7HWxgLajyb424vpq",
  "type": "ComponentInstanceNode",
  "name": "Service Row",
  "$componentDisplayName": "Service Row",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "jyb424vpq",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 28,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 28,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "paginationVariants": null,
  "component": "zGB6uzYXv",
  "height": "252px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__variant": "sXQzrdbwm",
  "$control__iDv91YLBn": {
    "type": "reference",
    "id": "rQlVAMzrG",
    "providerId": "SwI8l9kuq"
  },
  "$control__QTzCJ3KxF": {
    "type": "reference",
    "id": "EjKmrNlaC",
    "providerId": "SwI8l9kuq"
  },
  "$control__RjMNh2w0N": {
    "type": "reference",
    "id": "SCe3AvWpC",
    "providerId": "SwI8l9kuq"
  },
  "$control__LBBX7F_63": {
    "type": "reference",
    "id": "TKxVyWPT4",
    "providerId": "SwI8l9kuq"
  },
  "$rect": {
    "x": -100,
    "y": -126,
    "width": 200,
    "height": 252
  }
}
```

### Home / Phone / Page Content / Clients

```json
{
  "id": "NT7HWxgLauX1BkuWVA",
  "type": "FrameNode",
  "name": "Clients",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "uX1BkuWVA",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "72px 24px 72px 24px",
  "paddingBottom": "72px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "72px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Container

### Home / Phone / Page Content / Clients / Container

```json
{
  "id": "NT7HWxgLax6A0K2Eh7",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "x6A0K2Eh7",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "gap": "40px",
  "height": "auto",
  "layout": "stack",
  "maxWidth": "1320px",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "zIndex": 1,
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Section Header; 2. Client Grid

### Home / Phone / Page Content / Clients / Container / Section Header

```json
{
  "id": "NT7HWxgLar2pw7B1s_",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "r2pw7B1s_",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "paginationVariants": null,
  "component": "YrPliQgkY",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__variant": "o3mi7Qkik",
  "$control__PiE0ctXOa": "Made better",
  "$control__rvR3JwTID": "together.",
  "$control__qxJl5JG4i": "Good company",
  "$control__V3SqWp64N": "A selection of creative teams, independent businesses and ambitious people I’ve had the pleasure of collaborating with.",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### Home / Phone / Page Content / Clients / Container / Client Grid

```json
{
  "id": "NT7HWxgLaRl2RZp5Mv",
  "type": "FrameNode",
  "name": "Client Grid",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "Rl2RZp5Mv",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "collectionList": {
    "collection": "A2hVyke9z",
    "repeatedDescendantId": "aYUWbfJrk"
  },
  "gap": "12px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "center",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Client Card

### Home / Phone / Page Content / Clients / Container / Client Grid / Client Card

```json
{
  "id": "NT7HWxgLaaYUWbfJrk",
  "type": "ComponentInstanceNode",
  "name": "Client Card",
  "$componentDisplayName": "Client Card",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "aYUWbfJrk",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 28,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 28,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "paginationVariants": null,
  "component": "zXJGAY5w5",
  "height": "128px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__variant": "hO3Yr2VbE",
  "$control__rp1schxgp": {
    "type": "reference",
    "id": "F_py_WqJZ",
    "providerId": "Rl2RZp5Mv"
  },
  "$control__ma78q1njT": {
    "type": "reference",
    "id": "qFkRHqr1m",
    "providerId": "Rl2RZp5Mv"
  },
  "$rect": {
    "x": -100,
    "y": -64,
    "width": 200,
    "height": 128
  }
}
```

### Home / Phone / Page Content / Closing CTA

```json
{
  "id": "NT7HWxgLaLWhlSLoGb",
  "type": "ComponentInstanceNode",
  "name": "Closing CTA",
  "$componentDisplayName": "CTA Banner",
  "$groundNodeId": "NT7HWxgLa",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "LWhlSLoGb",
  "$replicaId": "NT7HWxgLa",
  "$scopeId": "augiA20Il",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    },
    "exit": {
      "opacity": 0,
      "x": 0,
      "y": 48,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
      "transition": {
        "type": "tween",
        "ease": [
          0.22,
          1,
          0.36,
          1
        ],
        "duration": "0.9s",
        "delay": "0s",
        "stagger": "0s"
      }
    }
  },
  "paginationVariants": null,
  "component": "xnqnLto1r",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "100%",
  "$control__variant": "Bx2GxBQ_g",
  "$control__jKr7WpvHk": "Have a story",
  "$control__UBDK3HkVN": "worth telling?",
  "$control__JKd8wZGpM": "Have a project in mind, a new idea taking shape or simply want to make something meaningful? I’d love to hear about it.",
  "$control__EeXbLrktU": "Let’s talk",
  "$control__BFG5MXwIg": "/contact",
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

## Image containers

```json
[
  {
    "path": "Home / Desktop / Page Content / Hero / Container / Intro Row / Feature Image / Image",
    "reference": "data:framer/asset-reference,8bjt8TJNEfhE9QdyZa09ifx26a8.jpg?originalFilename=photo-1662532577856-e8ee8b138a8b%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1085",
    "declaredAspectRatio": "not exposed",
    "width": "1fr",
    "height": "420px",
    "measuredRectangle": {
      "x": 0,
      "y": 0,
      "width": 528,
      "height": 420
    },
    "positionX": "not explicitly exposed",
    "positionY": "not explicitly exposed",
    "objectFit": "not exposed; no inferred CSS object-fit value",
    "overflow": "not exposed",
    "radius": "8px"
  },
  {
    "path": "Home / Desktop / Page Content / Introduction / Container / Intro Row / Portrait",
    "reference": "data:framer/asset-reference,Lneyf50C75E2c28mu8MBV4GAeWA.jpg?originalFilename=photo-1499343245400-cddc78a01317%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1067",
    "declaredAspectRatio": "not exposed",
    "width": "1fr",
    "height": "460px",
    "measuredRectangle": {
      "x": 0,
      "y": 0,
      "width": 528,
      "height": 460
    },
    "positionX": "not explicitly exposed",
    "positionY": "not explicitly exposed",
    "objectFit": "not exposed; no inferred CSS object-fit value",
    "overflow": "not exposed",
    "radius": "8px"
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Container / Intro Row / Feature Image / Image",
    "reference": "data:framer/asset-reference,8bjt8TJNEfhE9QdyZa09ifx26a8.jpg?originalFilename=photo-1662532577856-e8ee8b138a8b%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1085",
    "declaredAspectRatio": "not exposed",
    "width": "1fr",
    "height": "420px",
    "measuredRectangle": {
      "x": 0,
      "y": 0,
      "width": 357,
      "height": 420
    },
    "positionX": "not explicitly exposed",
    "positionY": "not explicitly exposed",
    "objectFit": "not exposed; no inferred CSS object-fit value",
    "overflow": "not exposed",
    "radius": "8px"
  },
  {
    "path": "Home / Tablet / Page Content / Introduction / Container / Intro Row / Portrait",
    "reference": "data:framer/asset-reference,Lneyf50C75E2c28mu8MBV4GAeWA.jpg?originalFilename=photo-1499343245400-cddc78a01317%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1067",
    "declaredAspectRatio": "not exposed",
    "width": "1fr",
    "height": "460px",
    "measuredRectangle": {
      "x": 0,
      "y": 0,
      "width": 357,
      "height": 460
    },
    "positionX": "not explicitly exposed",
    "positionY": "not explicitly exposed",
    "objectFit": "not exposed; no inferred CSS object-fit value",
    "overflow": "not exposed",
    "radius": "8px"
  },
  {
    "path": "Home / Phone / Page Content / Hero / Container / Intro Row / Feature Image / Image",
    "reference": "data:framer/asset-reference,8bjt8TJNEfhE9QdyZa09ifx26a8.jpg?originalFilename=photo-1662532577856-e8ee8b138a8b%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1085",
    "declaredAspectRatio": "not exposed",
    "width": "1fr",
    "height": "420px",
    "measuredRectangle": {
      "x": -100,
      "y": -210,
      "width": 200,
      "height": 420
    },
    "positionX": "not explicitly exposed",
    "positionY": "not explicitly exposed",
    "objectFit": "not exposed; no inferred CSS object-fit value",
    "overflow": "not exposed",
    "radius": "8px"
  },
  {
    "path": "Home / Phone / Page Content / Introduction / Container / Intro Row / Portrait",
    "reference": "data:framer/asset-reference,Lneyf50C75E2c28mu8MBV4GAeWA.jpg?originalFilename=photo-1499343245400-cddc78a01317%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1067",
    "declaredAspectRatio": "not exposed",
    "width": "1fr",
    "height": "340px",
    "measuredRectangle": {
      "x": -100,
      "y": -170,
      "width": 200,
      "height": 340
    },
    "positionX": "not explicitly exposed",
    "positionY": "not explicitly exposed",
    "objectFit": "not exposed; no inferred CSS object-fit value",
    "overflow": "not exposed",
    "radius": "8px"
  }
]
```

## Page asset references

```json
[
  {
    "location": "Home / children / 0 / children / 0 / children / 0 / children / 2 / children / 1 / children / 1 / children / 0 / fill",
    "reference": "data:framer/asset-reference,8bjt8TJNEfhE9QdyZa09ifx26a8.jpg?originalFilename=photo-1662532577856-e8ee8b138a8b%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1085",
    "originalFilename": "photo-1662532577856-e8ee8b138a8b?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
    "intrinsicWidth": 1600,
    "intrinsicHeight": 1085,
    "intrinsicAspectRatio": "1600 / 1085"
  },
  {
    "location": "Home / children / 0 / children / 0 / children / 1 / children / 0 / children / 1 / children / 0 / fill",
    "reference": "data:framer/asset-reference,Lneyf50C75E2c28mu8MBV4GAeWA.jpg?originalFilename=photo-1499343245400-cddc78a01317%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1067",
    "originalFilename": "photo-1499343245400-cddc78a01317?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
    "intrinsicWidth": 1600,
    "intrinsicHeight": 1067,
    "intrinsicAspectRatio": "1600 / 1067"
  },
  {
    "location": "Home / children / 1 / children / 0 / children / 0 / children / 2 / children / 1 / children / 1 / children / 0 / fill",
    "reference": "data:framer/asset-reference,8bjt8TJNEfhE9QdyZa09ifx26a8.jpg?originalFilename=photo-1662532577856-e8ee8b138a8b%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1085",
    "originalFilename": "photo-1662532577856-e8ee8b138a8b?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
    "intrinsicWidth": 1600,
    "intrinsicHeight": 1085,
    "intrinsicAspectRatio": "1600 / 1085"
  },
  {
    "location": "Home / children / 1 / children / 0 / children / 1 / children / 0 / children / 1 / children / 0 / fill",
    "reference": "data:framer/asset-reference,Lneyf50C75E2c28mu8MBV4GAeWA.jpg?originalFilename=photo-1499343245400-cddc78a01317%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1067",
    "originalFilename": "photo-1499343245400-cddc78a01317?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
    "intrinsicWidth": 1600,
    "intrinsicHeight": 1067,
    "intrinsicAspectRatio": "1600 / 1067"
  },
  {
    "location": "Home / children / 2 / children / 0 / children / 0 / children / 2 / children / 1 / children / 1 / children / 0 / fill",
    "reference": "data:framer/asset-reference,8bjt8TJNEfhE9QdyZa09ifx26a8.jpg?originalFilename=photo-1662532577856-e8ee8b138a8b%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1085",
    "originalFilename": "photo-1662532577856-e8ee8b138a8b?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
    "intrinsicWidth": 1600,
    "intrinsicHeight": 1085,
    "intrinsicAspectRatio": "1600 / 1085"
  },
  {
    "location": "Home / children / 2 / children / 0 / children / 1 / children / 0 / children / 1 / children / 0 / fill",
    "reference": "data:framer/asset-reference,Lneyf50C75E2c28mu8MBV4GAeWA.jpg?originalFilename=photo-1499343245400-cddc78a01317%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1067",
    "originalFilename": "photo-1499343245400-cddc78a01317?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
    "intrinsicWidth": 1600,
    "intrinsicHeight": 1067,
    "intrinsicAspectRatio": "1600 / 1067"
  }
]
```

## Interactions

```json
[
  {
    "path": "Home / Desktop",
    "values": {
      "transition": {
        "type": "spring",
        "stiffness": 500,
        "damping": 60,
        "mass": 1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Home / Desktop / Page Content / Hero / Container / Intro Row / Statement",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.1s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.1s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Desktop / Page Content / Hero / Container / Intro Row / Feature Image",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.2s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.2s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Desktop / Page Content / Introduction / Container / Section Header",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Desktop / Page Content / Introduction / Container / Intro Row / Portrait",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Desktop / Page Content / Introduction / Container / Intro Row / Text",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.15s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.15s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Desktop / Page Content / Selected Work / Container / Section Header",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Desktop / Page Content / Selected Work / Container / Project Grid / Project 1",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Desktop / Page Content / Selected Work / Container / Project Grid / Project 2",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.15s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.15s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Desktop / Page Content / Selected Work / Container / Project Grid / Project 3",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Desktop / Page Content / Selected Work / Container / Project Grid / Project 4",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.15s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.15s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Desktop / Page Content / Services / Container / Section Header",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Desktop / Page Content / Services / Container / Service List / Service Row",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 28,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 28,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Desktop / Page Content / Clients / Container / Section Header",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Desktop / Page Content / Clients / Container / Client Grid / Client Card",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 28,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 28,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Desktop / Page Content / Closing CTA",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Tablet",
    "values": {
      "transition": {
        "type": "spring",
        "stiffness": 500,
        "damping": 60,
        "mass": 1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Container / Intro Row / Statement",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.1s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.1s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Container / Intro Row / Feature Image",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.2s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.2s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Tablet / Page Content / Introduction / Container / Section Header",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Tablet / Page Content / Introduction / Container / Intro Row / Portrait",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Tablet / Page Content / Introduction / Container / Intro Row / Text",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.15s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.15s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Tablet / Page Content / Selected Work / Container / Section Header",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Tablet / Page Content / Selected Work / Container / Project Grid / Project 1",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Tablet / Page Content / Selected Work / Container / Project Grid / Project 2",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.15s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.15s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Tablet / Page Content / Selected Work / Container / Project Grid / Project 3",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Tablet / Page Content / Selected Work / Container / Project Grid / Project 4",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.15s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.15s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Tablet / Page Content / Services / Container / Section Header",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Tablet / Page Content / Services / Container / Service List / Service Row",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 28,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 28,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Tablet / Page Content / Clients / Container / Section Header",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Tablet / Page Content / Clients / Container / Client Grid / Client Card",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 28,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 28,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Tablet / Page Content / Closing CTA",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Phone",
    "values": {
      "transition": {
        "type": "spring",
        "stiffness": 500,
        "damping": 60,
        "mass": 1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Home / Phone / Page Content / Hero / Container / Intro Row / Statement",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.1s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.1s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Phone / Page Content / Hero / Container / Intro Row / Feature Image",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.2s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.2s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Phone / Page Content / Introduction / Container / Section Header",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Phone / Page Content / Introduction / Container / Intro Row / Portrait",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Phone / Page Content / Introduction / Container / Intro Row / Text",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.15s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.15s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Phone / Page Content / Selected Work / Container / Section Header",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Phone / Page Content / Selected Work / Container / Project Grid / Project 1",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Phone / Page Content / Selected Work / Container / Project Grid / Project 2",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.15s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.15s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Phone / Page Content / Selected Work / Container / Project Grid / Project 3",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Phone / Page Content / Selected Work / Container / Project Grid / Project 4",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.15s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0.15s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Phone / Page Content / Services / Container / Section Header",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Phone / Page Content / Services / Container / Service List / Service Row",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 28,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 28,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Phone / Page Content / Clients / Container / Section Header",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Phone / Page Content / Clients / Container / Client Grid / Client Card",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 28,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 28,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  },
  {
    "path": "Home / Phone / Page Content / Closing CTA",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        },
        "exit": {
          "opacity": 0,
          "x": 0,
          "y": 48,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
          "transition": {
            "type": "tween",
            "ease": [
              0.22,
              1,
              0.36,
              1
            ],
            "duration": "0.9s",
            "delay": "0s",
            "stagger": "0s"
          }
        }
      }
    }
  }
]
```

## Responsive effective-value differences

```json
[
  {
    "path": "Home / Tablet",
    "original": "WQLkyLRf1",
    "comparison": "against serialized primary",
    "differences": {
      "height": "6111px",
      "left": "1300px",
      "width": "810px"
    }
  },
  {
    "path": "Home / Tablet / Page Content",
    "original": "QpvaFIkXG",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Hero",
    "original": "UmNwQoN6v",
    "comparison": "against serialized primary",
    "differences": {
      "padding": "96px 24px 64px 24px",
      "paddingBottom": "64px",
      "paddingLeft": "24px",
      "paddingRight": "24px",
      "paddingTop": "96px"
    }
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Glow Mint",
    "original": "WHZg5FSAm",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Glow Yellow",
    "original": "ZmmEfUWL6",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Container",
    "original": "tQPWnG0oz",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Container / Top",
    "original": "bZs2h_K01",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Container / Top / Eyebrow Row",
    "original": "e28T9COl2",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Container / Top / Eyebrow Row / Eyebrow",
    "original": "HUXi74cCF",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Container / Top / Eyebrow Row / Date Stamp",
    "original": "v1ZIpaXvX",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Container / Top / Wordmark",
    "original": "sHpRcVIbZ",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Container / Intro Row",
    "original": "VWYQNJ8Ge",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Container / Intro Row / Statement",
    "original": "cI6SEV5et",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Container / Intro Row / Statement / Hero Statement",
    "original": "SnqjtS1Cl",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Container / Intro Row / Statement / Supporting Copy",
    "original": "Nz9zt6OqF",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Container / Intro Row / Statement / CTAs",
    "original": "NIDdRaBbO",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Container / Intro Row / Statement / CTAs / Primary CTA",
    "original": "EgjuF3fd3",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Container / Intro Row / Statement / CTAs / Secondary CTA",
    "original": "WRJk7yzfY",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Container / Intro Row / Feature Image",
    "original": "yplIYPGt1",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Container / Intro Row / Feature Image / Image",
    "original": "t_V9irAwo",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Container / Intro Row / Feature Image / Caption",
    "original": "dSbItO5nP",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Title",
    "original": "ZNyqcB_g9",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Year",
    "original": "LNMF6yhR9",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Introduction",
    "original": "n9yexdYvx",
    "comparison": "against serialized primary",
    "differences": {
      "padding": "96px 24px 96px 24px",
      "paddingBottom": "96px",
      "paddingLeft": "24px",
      "paddingRight": "24px",
      "paddingTop": "96px"
    }
  },
  {
    "path": "Home / Tablet / Page Content / Introduction / Container",
    "original": "mEwoSajkE",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px"
    }
  },
  {
    "path": "Home / Tablet / Page Content / Introduction / Container / Section Header",
    "original": "id67iEjq_",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Introduction / Container / Intro Row",
    "original": "h1X13F0IQ",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Introduction / Container / Intro Row / Portrait",
    "original": "wOVilXzeB",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Introduction / Container / Intro Row / Text",
    "original": "Mss1YRA4l",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Introduction / Container / Intro Row / Text / Statement",
    "original": "wMbkOgvVg",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Introduction / Container / Intro Row / Text / Text Link",
    "original": "S0tSAIPSP",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Selected Work",
    "original": "PHI9z3UrH",
    "comparison": "against serialized primary",
    "differences": {
      "padding": "96px 24px 96px 24px",
      "paddingBottom": "96px",
      "paddingLeft": "24px",
      "paddingRight": "24px",
      "paddingTop": "96px"
    }
  },
  {
    "path": "Home / Tablet / Page Content / Selected Work / Container",
    "original": "CUkDuHwLQ",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px"
    }
  },
  {
    "path": "Home / Tablet / Page Content / Selected Work / Container / Section Header",
    "original": "gFsbxOi5l",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Selected Work / Container / Project Grid",
    "original": "xTZuLVtzE",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "24px"
    }
  },
  {
    "path": "Home / Tablet / Page Content / Selected Work / Container / Project Grid / Project 1",
    "original": "s5W8hd3NT",
    "comparison": "against serialized primary",
    "differences": {
      "padding": "0px",
      "paddingRight": "0px"
    }
  },
  {
    "path": "Home / Tablet / Page Content / Selected Work / Container / Project Grid / Project 1 / Project Card",
    "original": "FiZbZ95gv",
    "comparison": "against serialized primary",
    "differences": {
      "height": "480px"
    }
  },
  {
    "path": "Home / Tablet / Page Content / Selected Work / Container / Project Grid / Project 2",
    "original": "c0xiZYyjV",
    "comparison": "against serialized primary",
    "differences": {
      "padding": "72px 0px 0px 0px",
      "paddingTop": "72px"
    }
  },
  {
    "path": "Home / Tablet / Page Content / Selected Work / Container / Project Grid / Project 2 / Project Card",
    "original": "OFbHqDMsp",
    "comparison": "against serialized primary",
    "differences": {
      "height": "480px"
    }
  },
  {
    "path": "Home / Tablet / Page Content / Selected Work / Container / Project Grid / Project 3",
    "original": "al57GCo5x",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Selected Work / Container / Project Grid / Project 3 / Project Card",
    "original": "FB6b9u_ku",
    "comparison": "against serialized primary",
    "differences": {
      "height": "480px"
    }
  },
  {
    "path": "Home / Tablet / Page Content / Selected Work / Container / Project Grid / Project 4",
    "original": "kl76qq7sU",
    "comparison": "against serialized primary",
    "differences": {
      "padding": "72px 0px 0px 0px",
      "paddingRight": "0px",
      "paddingTop": "72px"
    }
  },
  {
    "path": "Home / Tablet / Page Content / Selected Work / Container / Project Grid / Project 4 / Project Card",
    "original": "TPbGJAV77",
    "comparison": "against serialized primary",
    "differences": {
      "height": "480px"
    }
  },
  {
    "path": "Home / Tablet / Page Content / Selected Work / Container / Action",
    "original": "dF4syfN9W",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Selected Work / Container / Action / CTA",
    "original": "DW8nTxu7a",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Services",
    "original": "kG5OMG8hy",
    "comparison": "against serialized primary",
    "differences": {
      "padding": "96px 24px 96px 24px",
      "paddingBottom": "96px",
      "paddingLeft": "24px",
      "paddingRight": "24px",
      "paddingTop": "96px"
    }
  },
  {
    "path": "Home / Tablet / Page Content / Services / Container",
    "original": "KKVPNcZHR",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px"
    }
  },
  {
    "path": "Home / Tablet / Page Content / Services / Container / Section Header",
    "original": "Nimn6dnav",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Services / Container / Service List",
    "original": "SwI8l9kuq",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Services / Container / Service List / Service Row",
    "original": "jyb424vpq",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Clients",
    "original": "uX1BkuWVA",
    "comparison": "against serialized primary",
    "differences": {
      "padding": "96px 24px 96px 24px",
      "paddingBottom": "96px",
      "paddingLeft": "24px",
      "paddingRight": "24px",
      "paddingTop": "96px"
    }
  },
  {
    "path": "Home / Tablet / Page Content / Clients / Container",
    "original": "x6A0K2Eh7",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px"
    }
  },
  {
    "path": "Home / Tablet / Page Content / Clients / Container / Section Header",
    "original": "r2pw7B1s_",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Clients / Container / Client Grid",
    "original": "Rl2RZp5Mv",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Clients / Container / Client Grid / Client Card",
    "original": "aYUWbfJrk",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Tablet / Page Content / Closing CTA",
    "original": "LWhlSLoGb",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone",
    "original": "WQLkyLRf1",
    "comparison": "against serialized primary",
    "differences": {
      "height": "7714px",
      "left": "2210px",
      "width": "390px"
    }
  },
  {
    "path": "Home / Phone / Page Content",
    "original": "QpvaFIkXG",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Hero",
    "original": "UmNwQoN6v",
    "comparison": "against serialized primary",
    "differences": {
      "padding": "96px 24px 64px 24px",
      "paddingBottom": "64px",
      "paddingLeft": "24px",
      "paddingRight": "24px",
      "paddingTop": "96px"
    }
  },
  {
    "path": "Home / Phone / Page Content / Hero / Glow Mint",
    "original": "WHZg5FSAm",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Hero / Glow Yellow",
    "original": "ZmmEfUWL6",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Hero / Container",
    "original": "tQPWnG0oz",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Hero / Container / Top",
    "original": "bZs2h_K01",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Hero / Container / Top / Eyebrow Row",
    "original": "e28T9COl2",
    "comparison": "against serialized primary",
    "differences": {
      "stackAlignment": "start",
      "stackDirection": "vertical"
    }
  },
  {
    "path": "Home / Phone / Page Content / Hero / Container / Top / Eyebrow Row / Eyebrow",
    "original": "HUXi74cCF",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Hero / Container / Top / Eyebrow Row / Date Stamp",
    "original": "v1ZIpaXvX",
    "comparison": "against serialized primary",
    "differences": {
      "visible": false
    }
  },
  {
    "path": "Home / Phone / Page Content / Hero / Container / Top / Wordmark",
    "original": "sHpRcVIbZ",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Hero / Container / Intro Row",
    "original": "VWYQNJ8Ge",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px",
      "stackAlignment": "start",
      "stackDirection": "vertical"
    }
  },
  {
    "path": "Home / Phone / Page Content / Hero / Container / Intro Row / Statement",
    "original": "cI6SEV5et",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Hero / Container / Intro Row / Statement / Hero Statement",
    "original": "SnqjtS1Cl",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Hero / Container / Intro Row / Statement / Supporting Copy",
    "original": "Nz9zt6OqF",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Hero / Container / Intro Row / Statement / CTAs",
    "original": "NIDdRaBbO",
    "comparison": "against serialized primary",
    "differences": {
      "stackWrapEnabled": true,
      "width": "1fr"
    }
  },
  {
    "path": "Home / Phone / Page Content / Hero / Container / Intro Row / Statement / CTAs / Primary CTA",
    "original": "EgjuF3fd3",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Hero / Container / Intro Row / Statement / CTAs / Secondary CTA",
    "original": "WRJk7yzfY",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Hero / Container / Intro Row / Feature Image",
    "original": "yplIYPGt1",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Hero / Container / Intro Row / Feature Image / Image",
    "original": "t_V9irAwo",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Hero / Container / Intro Row / Feature Image / Caption",
    "original": "dSbItO5nP",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Title",
    "original": "ZNyqcB_g9",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Hero / Container / Intro Row / Feature Image / Caption / Caption Year",
    "original": "LNMF6yhR9",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Introduction",
    "original": "n9yexdYvx",
    "comparison": "against serialized primary",
    "differences": {
      "padding": "72px 24px 72px 24px",
      "paddingBottom": "72px",
      "paddingLeft": "24px",
      "paddingRight": "24px",
      "paddingTop": "72px"
    }
  },
  {
    "path": "Home / Phone / Page Content / Introduction / Container",
    "original": "mEwoSajkE",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px"
    }
  },
  {
    "path": "Home / Phone / Page Content / Introduction / Container / Section Header",
    "original": "id67iEjq_",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Introduction / Container / Intro Row",
    "original": "h1X13F0IQ",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "32px",
      "stackDirection": "vertical"
    }
  },
  {
    "path": "Home / Phone / Page Content / Introduction / Container / Intro Row / Portrait",
    "original": "wOVilXzeB",
    "comparison": "against serialized primary",
    "differences": {
      "height": "340px"
    }
  },
  {
    "path": "Home / Phone / Page Content / Introduction / Container / Intro Row / Text",
    "original": "Mss1YRA4l",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Introduction / Container / Intro Row / Text / Statement",
    "original": "wMbkOgvVg",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Introduction / Container / Intro Row / Text / Text Link",
    "original": "S0tSAIPSP",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Selected Work",
    "original": "PHI9z3UrH",
    "comparison": "against serialized primary",
    "differences": {
      "padding": "72px 24px 72px 24px",
      "paddingBottom": "72px",
      "paddingLeft": "24px",
      "paddingRight": "24px",
      "paddingTop": "72px"
    }
  },
  {
    "path": "Home / Phone / Page Content / Selected Work / Container",
    "original": "CUkDuHwLQ",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px"
    }
  },
  {
    "path": "Home / Phone / Page Content / Selected Work / Container / Section Header",
    "original": "gFsbxOi5l",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Selected Work / Container / Project Grid",
    "original": "xTZuLVtzE",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "32px",
      "layout": "stack",
      "stackAlignment": "start",
      "stackDirection": "vertical",
      "stackDistribution": "start",
      "stackWrapEnabled": false
    }
  },
  {
    "path": "Home / Phone / Page Content / Selected Work / Container / Project Grid / Project 1",
    "original": "s5W8hd3NT",
    "comparison": "against serialized primary",
    "differences": {
      "padding": "0px",
      "paddingRight": "0px"
    }
  },
  {
    "path": "Home / Phone / Page Content / Selected Work / Container / Project Grid / Project 1 / Project Card",
    "original": "FiZbZ95gv",
    "comparison": "against serialized primary",
    "differences": {
      "height": "460px"
    }
  },
  {
    "path": "Home / Phone / Page Content / Selected Work / Container / Project Grid / Project 2",
    "original": "c0xiZYyjV",
    "comparison": "against serialized primary",
    "differences": {
      "padding": "0px",
      "paddingTop": "0px"
    }
  },
  {
    "path": "Home / Phone / Page Content / Selected Work / Container / Project Grid / Project 2 / Project Card",
    "original": "OFbHqDMsp",
    "comparison": "against serialized primary",
    "differences": {
      "height": "460px"
    }
  },
  {
    "path": "Home / Phone / Page Content / Selected Work / Container / Project Grid / Project 3",
    "original": "al57GCo5x",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Selected Work / Container / Project Grid / Project 3 / Project Card",
    "original": "FB6b9u_ku",
    "comparison": "against serialized primary",
    "differences": {
      "height": "460px"
    }
  },
  {
    "path": "Home / Phone / Page Content / Selected Work / Container / Project Grid / Project 4",
    "original": "kl76qq7sU",
    "comparison": "against serialized primary",
    "differences": {
      "padding": "0px",
      "paddingRight": "0px",
      "paddingTop": "0px"
    }
  },
  {
    "path": "Home / Phone / Page Content / Selected Work / Container / Project Grid / Project 4 / Project Card",
    "original": "TPbGJAV77",
    "comparison": "against serialized primary",
    "differences": {
      "height": "460px"
    }
  },
  {
    "path": "Home / Phone / Page Content / Selected Work / Container / Action",
    "original": "dF4syfN9W",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Selected Work / Container / Action / CTA",
    "original": "DW8nTxu7a",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Services",
    "original": "kG5OMG8hy",
    "comparison": "against serialized primary",
    "differences": {
      "padding": "72px 24px 72px 24px",
      "paddingBottom": "72px",
      "paddingLeft": "24px",
      "paddingRight": "24px",
      "paddingTop": "72px"
    }
  },
  {
    "path": "Home / Phone / Page Content / Services / Container",
    "original": "KKVPNcZHR",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px"
    }
  },
  {
    "path": "Home / Phone / Page Content / Services / Container / Section Header",
    "original": "Nimn6dnav",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Services / Container / Service List",
    "original": "SwI8l9kuq",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Services / Container / Service List / Service Row",
    "original": "jyb424vpq",
    "comparison": "against serialized primary",
    "differences": {
      "height": "252px"
    }
  },
  {
    "path": "Home / Phone / Page Content / Clients",
    "original": "uX1BkuWVA",
    "comparison": "against serialized primary",
    "differences": {
      "padding": "72px 24px 72px 24px",
      "paddingBottom": "72px",
      "paddingLeft": "24px",
      "paddingRight": "24px",
      "paddingTop": "72px"
    }
  },
  {
    "path": "Home / Phone / Page Content / Clients / Container",
    "original": "x6A0K2Eh7",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px"
    }
  },
  {
    "path": "Home / Phone / Page Content / Clients / Container / Section Header",
    "original": "r2pw7B1s_",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Home / Phone / Page Content / Clients / Container / Client Grid",
    "original": "Rl2RZp5Mv",
    "comparison": "against serialized primary",
    "differences": {
      "layout": "stack",
      "stackAlignment": "center",
      "stackDirection": "vertical",
      "stackDistribution": "center",
      "stackWrapEnabled": false
    }
  },
  {
    "path": "Home / Phone / Page Content / Clients / Container / Client Grid / Client Card",
    "original": "aYUWbfJrk",
    "comparison": "against serialized primary",
    "differences": {
      "height": "128px"
    }
  },
  {
    "path": "Home / Phone / Page Content / Closing CTA",
    "original": "LWhlSLoGb",
    "comparison": "against serialized primary",
    "differences": {}
  }
]
```

# Virelune — About complete style reference

Route: /about

Read with global-design-system.md for global tokens, shared components and limitations. All breakpoint descendants below are recorded independently. Stored dimensions and measured rectangles are distinct. Child order is listed explicitly. Unexposed margins and image defaults are unknown, not zero or centered by assumption.

## Breakpoints

```json
[
  {
    "id": "JXjG4tQtb",
    "name": "Desktop",
    "mediaQueryRange": "(min-width: 1200px)"
  },
  {
    "id": "fjUHpwUbd",
    "name": "Tablet",
    "mediaQueryRange": "(min-width: 810px) and (max-width: 1199.98px)"
  },
  {
    "id": "KGjaqkskL",
    "name": "Phone",
    "mediaQueryRange": "(max-width: 809.98px)"
  }
]
```

## All page layers, dimensions and styling


### About

```json
{
  "id": "JOEQg_iaj",
  "type": "WebPageNode",
  "name": "About",
  "$breakpoints": [
    {
      "id": "JXjG4tQtb",
      "name": "Desktop",
      "mediaQueryRange": "(min-width: 1200px)"
    },
    {
      "id": "fjUHpwUbd",
      "name": "Tablet",
      "mediaQueryRange": "(min-width: 810px) and (max-width: 1199.98px)"
    },
    {
      "id": "KGjaqkskL",
      "name": "Phone",
      "mediaQueryRange": "(max-width: 809.98px)"
    }
  ],
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$parentId": "sn7IXw6X9",
  "layoutTemplate": "Vu0Ckq4_t",
  "metadata": {
    "title": "About Virelune — The Story Behind the Lens",
    "description": "Meet Virelune, a photographer and filmmaker driven by curiosity, visual storytelling and a thoughtful approach to creative collaboration."
  },
  "path": "/about",
  "variables": [],
  "visible": false,
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 0,
    "height": 0
  }
}
```

Element order: 1. Desktop; 2. Tablet; 3. Phone

### About / Desktop

```json
{
  "id": "JXjG4tQtb",
  "type": "FrameNode",
  "name": "Desktop",
  "$groundNodeId": "JXjG4tQtb",
  "$isPrimary": true,
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
  "constraintsLocked": false,
  "fill": "#FFFFFF",
  "gap": "0px",
  "height": "4744px",
  "layout": "stack",
  "left": "0px",
  "opacity": 1,
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.4s",
    "bounce": 0.2,
    "delay": "0s"
  },
  "visible": true,
  "width": "1200px",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1200,
    "height": 6058
  }
}
```

Element order: 1. Page Content

### About / Desktop / Page Content

```json
{
  "id": "WwIu5j3bb",
  "type": "FrameNode",
  "name": "Page Content",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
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
    "height": 5269
  }
}
```

Element order: 1. Page Hero; 2. Biography; 3. Services Overview; 4. Awards & Recognition; 5. Playlist; 6. Closing CTA

### About / Desktop / Page Content / Page Hero

```json
{
  "id": "VINfyviPT",
  "type": "ComponentInstanceNode",
  "name": "Page Hero",
  "$componentDisplayName": "Page Hero",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
  "paginationVariants": null,
  "component": "UCwnLrzaO",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "100%",
  "$control__r9KF1QGnU": "The person behind the pictures",
  "$control__naQZBO3HR": "Curious by nature.",
  "$control__hDoHgyUNJ": "Creative by instinct.",
  "$control__nxyACE3GJ": "I’m Virelune, a photographer and filmmaker interested in the stories that live between the obvious moments. My work brings together observation, atmosphere and a thoughtful approach to image-making.",
  "$control__OWAAQQQ2f": "Los Angeles ’26",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1200,
    "height": 593
  }
}
```

### About / Desktop / Page Content / Biography

```json
{
  "id": "C_slVMT9z",
  "type": "FrameNode",
  "name": "Biography",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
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
    "y": 593,
    "width": 1200,
    "height": 1054
  }
}
```

Element order: 1. Container

### About / Desktop / Page Content / Biography / Container

```json
{
  "id": "R9P9zdqws",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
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
  "$rect": {
    "x": 48,
    "y": 120,
    "width": 1104,
    "height": 814
  }
}
```

Element order: 1. Section Header; 2. Biography Row

### About / Desktop / Page Content / Biography / Container / Section Header

```json
{
  "id": "nd0lDQZp2",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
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
  "$control__PiE0ctXOa": "A little about",
  "$control__rvR3JwTID": "my journey.",
  "$control__qxJl5JG4i": "Biography",
  "$control__V3SqWp64N": "",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1104,
    "height": 130
  }
}
```

### About / Desktop / Page Content / Biography / Container / Biography Row

```json
{
  "id": "eMaxjdeJk",
  "type": "FrameNode",
  "name": "Biography Row",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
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
    "y": 194,
    "width": 1104,
    "height": 620
  }
}
```

Element order: 1. Portrait; 2. Story

### About / Desktop / Page Content / Biography / Container / Biography Row / Portrait

```json
{
  "id": "RnJx107Qz",
  "type": "FrameNode",
  "name": "Portrait",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
  "altText": "Cinema camera on a tripod lit in blue and pink",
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
  "fill": "data:framer/asset-reference,yy9XREMmFU30I0Eu82HRLj4ww4g.jpg?originalFilename=photo-1612548403247-aa2873e9422d%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
  "height": "620px",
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
    "height": 620
  }
}
```

### About / Desktop / Page Content / Biography / Container / Biography Row / Story

```json
{
  "id": "Qfzb0ry4l",
  "type": "FrameNode",
  "name": "Story",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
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
  "gap": "24px",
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
    "height": 490
  }
}
```

Element order: 1. Paragraph 1; 2. Paragraph 2; 3. Paragraph 3; 4. Highlight

### About / Desktop / Page Content / Biography / Container / Biography Row / Story / Paragraph 1

```json
{
  "id": "W0RqQ4oHj",
  "type": "RichTextNode",
  "name": "Paragraph 1",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "My relationship with photography began with a simple habit: noticing things. The way light moves across a room, the expression someone makes when they forget the camera is there, or the small details that give a place its character. What started as a way to document the world gradually became a way to understand and interpret it.",
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 528,
    "height": 162
  }
}
```

Element order: 1. TextBlock

### About / Desktop / Page Content / Biography / Container / Biography Row / Story / Paragraph 1 / TextBlock

```json
{
  "id": "v:W0RqQ4oHj:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv"
}
```

Element order: 1. TextRun

### About / Desktop / Page Content / Biography / Container / Biography Row / Story / Paragraph 1 / TextBlock / TextRun

```json
{
  "id": "v:W0RqQ4oHj:0:0",
  "type": "TextRun",
  "text": "My relationship with photography began with a simple habit: noticing things. The way light moves across a room, the expression someone makes when they forget the camera is there, or the small details that give a place its character. What started as a way to document the world gradually became a way to understand and interpret it.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### About / Desktop / Page Content / Biography / Container / Biography Row / Story / Paragraph 2

```json
{
  "id": "WxrF0HzU6",
  "type": "RichTextNode",
  "name": "Paragraph 2",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Over time, that curiosity grew into a creative practice spanning photography, filmmaking and visual direction. I enjoy working with people who care about the details and believe that strong creative work should feel as considered as it looks.",
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 186,
    "width": 528,
    "height": 108
  }
}
```

Element order: 1. TextBlock

### About / Desktop / Page Content / Biography / Container / Biography Row / Story / Paragraph 2 / TextBlock

```json
{
  "id": "v:WxrF0HzU6:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv"
}
```

Element order: 1. TextRun

### About / Desktop / Page Content / Biography / Container / Biography Row / Story / Paragraph 2 / TextBlock / TextRun

```json
{
  "id": "v:WxrF0HzU6:0:0",
  "type": "TextRun",
  "text": "Over time, that curiosity grew into a creative practice spanning photography, filmmaking and visual direction. I enjoy working with people who care about the details and believe that strong creative work should feel as considered as it looks.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### About / Desktop / Page Content / Biography / Container / Biography Row / Story / Paragraph 3

```json
{
  "id": "naGbSrW4m",
  "type": "RichTextNode",
  "name": "Paragraph 3",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Today, I collaborate with brands, artists and creative teams to develop visual stories with clarity, character and feeling. From the first conversation to the final image, I value openness, experimentation and making work that stays with you.",
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 318,
    "width": 528,
    "height": 108
  }
}
```

Element order: 1. TextBlock

### About / Desktop / Page Content / Biography / Container / Biography Row / Story / Paragraph 3 / TextBlock

```json
{
  "id": "v:naGbSrW4m:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv"
}
```

Element order: 1. TextRun

### About / Desktop / Page Content / Biography / Container / Biography Row / Story / Paragraph 3 / TextBlock / TextRun

```json
{
  "id": "v:naGbSrW4m:0:0",
  "type": "TextRun",
  "text": "Today, I collaborate with brands, artists and creative teams to develop visual stories with clarity, character and feeling. From the first conversation to the final image, I value openness, experimentation and making work that stays with you.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### About / Desktop / Page Content / Biography / Container / Biography Row / Story / Highlight

```json
{
  "id": "zCscdk1SL",
  "type": "FrameNode",
  "name": "Highlight",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
  "fill": "var(--token-E3qwCAZjj)",
  "gap": "10px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "12px 16px 12px 16px",
  "paddingBottom": "12px",
  "paddingLeft": "16px",
  "paddingRight": "16px",
  "paddingTop": "12px",
  "position": "relative",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 0,
    "y": 450,
    "width": 366,
    "height": 40
  }
}
```

Element order: 1. Highlight Text

### About / Desktop / Page Content / Biography / Container / Biography Row / Story / Highlight / Highlight Text

```json
{
  "id": "elVOfwZcy",
  "type": "RichTextNode",
  "name": "Highlight Text",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Based between projects • Available worldwide",
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 16,
    "y": 12,
    "width": 334,
    "height": 16
  }
}
```

Element order: 1. TextBlock

### About / Desktop / Page Content / Biography / Container / Biography Row / Story / Highlight / Highlight Text / TextBlock

```json
{
  "id": "v:elVOfwZcy:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### About / Desktop / Page Content / Biography / Container / Biography Row / Story / Highlight / Highlight Text / TextBlock / TextRun

```json
{
  "id": "v:elVOfwZcy:0:0",
  "type": "TextRun",
  "text": "Based between projects • Available worldwide",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### About / Desktop / Page Content / Services Overview

```json
{
  "id": "tF5AjYPYM",
  "type": "FrameNode",
  "name": "Services Overview",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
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
    "y": 1647,
    "width": 1200,
    "height": 1024
  }
}
```

Element order: 1. Container

### About / Desktop / Page Content / Services Overview / Container

```json
{
  "id": "ylxbtFe1x",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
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
  "$rect": {
    "x": 48,
    "y": 120,
    "width": 1104,
    "height": 784
  }
}
```

Element order: 1. Section Header; 2. Service Grid

### About / Desktop / Page Content / Services Overview / Container / Section Header

```json
{
  "id": "TyKJ3YkWJ",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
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
  "$control__PiE0ctXOa": "Ways we can",
  "$control__rvR3JwTID": "work together.",
  "$control__qxJl5JG4i": "Services",
  "$control__V3SqWp64N": "Photography, branding, strategic creative support, videography, video production and casting — shaped around the needs and ambition of each project.",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1104,
    "height": 131
  }
}
```

### About / Desktop / Page Content / Services Overview / Container / Service Grid

```json
{
  "id": "sCGgJU65v",
  "type": "FrameNode",
  "name": "Service Grid",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
  "collectionList": {
    "collection": "yLdTMTNeQ",
    "repeatedDescendantId": "g7OWlWbl5"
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
    "height": 589
  }
}
```

Element order: 1. Service Card

### About / Desktop / Page Content / Services Overview / Container / Service Grid / Service Card

```json
{
  "id": "g7OWlWbl5",
  "type": "ComponentInstanceNode",
  "name": "Service Card",
  "$componentDisplayName": "Service Card",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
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
  "component": "IrTdWVumM",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__OnKHDoiY6": {
    "type": "reference",
    "id": "rQlVAMzrG",
    "providerId": "sCGgJU65v"
  },
  "$control__uz9nLU8bY": {
    "type": "reference",
    "id": "EjKmrNlaC",
    "providerId": "sCGgJU65v"
  },
  "$control__dwkYnNWPv": {
    "type": "reference",
    "id": "SCe3AvWpC",
    "providerId": "sCGgJU65v"
  },
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 360,
    "height": 300
  }
}
```

### About / Desktop / Page Content / Awards & Recognition

```json
{
  "id": "icE4V_3rg",
  "type": "FrameNode",
  "name": "Awards & Recognition",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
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
    "y": 2671,
    "width": 1200,
    "height": 698
  }
}
```

Element order: 1. Container

### About / Desktop / Page Content / Awards & Recognition / Container

```json
{
  "id": "dvGq7yPLl",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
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
  "$rect": {
    "x": 48,
    "y": 120,
    "width": 1104,
    "height": 458
  }
}
```

Element order: 1. Section Header; 2. Award List

### About / Desktop / Page Content / Awards & Recognition / Container / Section Header

```json
{
  "id": "QHHCvrgS4",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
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
  "$control__PiE0ctXOa": "A few proud",
  "$control__rvR3JwTID": "moments.",
  "$control__qxJl5JG4i": "Awards & recognition",
  "$control__V3SqWp64N": "Selected recognition and milestones from an evolving creative practice.",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1104,
    "height": 130
  }
}
```

### About / Desktop / Page Content / Awards & Recognition / Container / Award List

```json
{
  "id": "ZYfkKGD9c",
  "type": "FrameNode",
  "name": "Award List",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
  "collectionList": {
    "collection": "xoHOVHTQE",
    "repeatedDescendantId": "eJGcmn7gj"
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
    "height": 264
  }
}
```

Element order: 1. Award Row

### About / Desktop / Page Content / Awards & Recognition / Container / Award List / Award Row

```json
{
  "id": "eJGcmn7gj",
  "type": "ComponentInstanceNode",
  "name": "Award Row",
  "$componentDisplayName": "Award Row",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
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
  "component": "iArcxVwBp",
  "height": "88px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__o29Ti2O5N": {
    "type": "reference",
    "id": "SCkMUflWB",
    "providerId": "ZYfkKGD9c"
  },
  "$control__mHAVAUnUK": {
    "type": "reference",
    "id": "e1UKS4Hr9",
    "providerId": "ZYfkKGD9c"
  },
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1104,
    "height": 88
  }
}
```

### About / Desktop / Page Content / Playlist

```json
{
  "id": "KuaslZIRA",
  "type": "FrameNode",
  "name": "Playlist",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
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
    "y": 3369,
    "width": 1200,
    "height": 1334
  }
}
```

Element order: 1. Container

### About / Desktop / Page Content / Playlist / Container

```json
{
  "id": "Z4940lRHx",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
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
  "$rect": {
    "x": 48,
    "y": 120,
    "width": 1104,
    "height": 1094
  }
}
```

Element order: 1. Section Header; 2. Spotify Embed

### About / Desktop / Page Content / Playlist / Container / Section Header

```json
{
  "id": "cijpvOMiZ",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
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
  "$control__PiE0ctXOa": "A soundtrack",
  "$control__rvR3JwTID": "for the process.",
  "$control__qxJl5JG4i": "Personal note",
  "$control__V3SqWp64N": "A rotating collection of records, sounds and discoveries that keep the ideas moving. Press play and stay a little longer.",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1104,
    "height": 131
  }
}
```

### About / Desktop / Page Content / Playlist / Container / Spotify Embed

```json
{
  "id": "pUXpjjXYB",
  "type": "FrameNode",
  "name": "Spotify Embed",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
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
  "gap": "0px",
  "height": "899px",
  "layout": "stack",
  "opacity": 1,
  "overflow": "clip",
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "radius": "12px",
  "radiusBottomLeft": "12px",
  "radiusBottomRight": "12px",
  "radiusTopLeft": "12px",
  "radiusTopRight": "12px",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 195,
    "width": 1104,
    "height": 899
  }
}
```

Element order: 1. Spotify Playlist

### About / Desktop / Page Content / Playlist / Container / Spotify Embed / Spotify Playlist

```json
{
  "id": "MXlONYfAf",
  "type": "ComponentInstanceNode",
  "name": "Spotify Playlist",
  "$componentDisplayName": "Spotify",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
  "paginationVariants": null,
  "component": "tW1ExjbbJRt9YcZ0Gyxk",
  "height": "1fr",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__url": "https://open.spotify.com/album/31qVWUdRrlb8thMvts0yYL?si=Jl-8Mnc3RNGuOtqRC7NXVg",
  "$control__theme": 1,
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1104,
    "height": 899
  }
}
```

### About / Desktop / Page Content / Closing CTA

```json
{
  "id": "ZNsg1xj1S",
  "type": "ComponentInstanceNode",
  "name": "Closing CTA",
  "$componentDisplayName": "CTA Banner",
  "$groundNodeId": "JXjG4tQtb",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "JOEQg_iaj",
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
  "$control__jKr7WpvHk": "Let’s make something",
  "$control__UBDK3HkVN": "with meaning.",
  "$control__JKd8wZGpM": "Have a project in mind, a new idea taking shape or simply want to make something meaningful? I’d love to hear about it.",
  "$control__EeXbLrktU": "Start a conversation",
  "$control__BFG5MXwIg": "/contact",
  "$rect": {
    "x": 0,
    "y": 4703,
    "width": 1200,
    "height": 566
  }
}
```

### About / Tablet

```json
{
  "id": "fjUHpwUbd",
  "type": "FrameNode",
  "name": "Tablet",
  "$groundNodeId": "fjUHpwUbd",
  "$isReplica": true,
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "JXjG4tQtb",
  "$scopeId": "JOEQg_iaj",
  "constraintsLocked": false,
  "fill": "#FFFFFF",
  "gap": "0px",
  "height": "4700px",
  "layout": "stack",
  "left": "1300px",
  "opacity": 1,
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.4s",
    "bounce": 0.2,
    "delay": "0s"
  },
  "visible": true,
  "width": "810px",
  "$rect": {
    "x": 1300,
    "y": 0,
    "width": 810,
    "height": 6066
  }
}
```

Element order: 1. Page Content

### About / Tablet / Page Content

```json
{
  "id": "fjUHpwUbdWwIu5j3bb",
  "type": "FrameNode",
  "name": "Page Content",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "WwIu5j3bb",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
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
    "height": 5314
  }
}
```

Element order: 1. Page Hero; 2. Biography; 3. Services Overview; 4. Awards & Recognition; 5. Playlist; 6. Closing CTA

### About / Tablet / Page Content / Page Hero

```json
{
  "id": "fjUHpwUbdVINfyviPT",
  "type": "ComponentInstanceNode",
  "name": "Page Hero",
  "$componentDisplayName": "Page Hero",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "VINfyviPT",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
  "paginationVariants": null,
  "component": "UCwnLrzaO",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "100%",
  "$control__variant": "hpHGTCk4J",
  "$control__r9KF1QGnU": "The person behind the pictures",
  "$control__naQZBO3HR": "Curious by nature.",
  "$control__hDoHgyUNJ": "Creative by instinct.",
  "$control__nxyACE3GJ": "I’m Virelune, a photographer and filmmaker interested in the stories that live between the obvious moments. My work brings together observation, atmosphere and a thoughtful approach to image-making.",
  "$control__OWAAQQQ2f": "Los Angeles ’26",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 810,
    "height": 504
  }
}
```

### About / Tablet / Page Content / Biography

```json
{
  "id": "fjUHpwUbdC_slVMT9z",
  "type": "FrameNode",
  "name": "Biography",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "C_slVMT9z",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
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
    "y": 504,
    "width": 810,
    "height": 1021
  }
}
```

Element order: 1. Container

### About / Tablet / Page Content / Biography / Container

```json
{
  "id": "fjUHpwUbdR9P9zdqws",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "R9P9zdqws",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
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
  "$rect": {
    "x": 24,
    "y": 96,
    "width": 762,
    "height": 829
  }
}
```

Element order: 1. Section Header; 2. Biography Row

### About / Tablet / Page Content / Biography / Container / Section Header

```json
{
  "id": "fjUHpwUbdnd0lDQZp2",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "nd0lDQZp2",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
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
  "$control__PiE0ctXOa": "A little about",
  "$control__rvR3JwTID": "my journey.",
  "$control__qxJl5JG4i": "Biography",
  "$control__V3SqWp64N": "",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 762,
    "height": 168
  }
}
```

### About / Tablet / Page Content / Biography / Container / Biography Row

```json
{
  "id": "fjUHpwUbdeMaxjdeJk",
  "type": "FrameNode",
  "name": "Biography Row",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "eMaxjdeJk",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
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
    "height": 621
  }
}
```

Element order: 1. Portrait; 2. Story

### About / Tablet / Page Content / Biography / Container / Biography Row / Portrait

```json
{
  "id": "fjUHpwUbdRnJx107Qz",
  "type": "FrameNode",
  "name": "Portrait",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "RnJx107Qz",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
  "altText": "Cinema camera on a tripod lit in blue and pink",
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
  "fill": "data:framer/asset-reference,yy9XREMmFU30I0Eu82HRLj4ww4g.jpg?originalFilename=photo-1612548403247-aa2873e9422d%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
  "height": "560px",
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
    "height": 560
  }
}
```

### About / Tablet / Page Content / Biography / Container / Biography Row / Story

```json
{
  "id": "fjUHpwUbdQfzb0ry4l",
  "type": "FrameNode",
  "name": "Story",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "Qfzb0ry4l",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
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
  "gap": "24px",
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
    "height": 621
  }
}
```

Element order: 1. Paragraph 1; 2. Paragraph 2; 3. Paragraph 3; 4. Highlight

### About / Tablet / Page Content / Biography / Container / Biography Row / Story / Paragraph 1

```json
{
  "id": "fjUHpwUbdW0RqQ4oHj",
  "type": "RichTextNode",
  "name": "Paragraph 1",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "W0RqQ4oHj",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "My relationship with photography began with a simple habit: noticing things. The way light moves across a room, the expression someone makes when they forget the camera is there, or the small details that give a place its character. What started as a way to document the world gradually became a way to understand and interpret it.",
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 357,
    "height": 204
  }
}
```

Element order: 1. TextBlock

### About / Tablet / Page Content / Biography / Container / Biography Row / Story / Paragraph 1 / TextBlock

```json
{
  "id": "v:fjUHpwUbdW0RqQ4oHj:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv"
}
```

Element order: 1. TextRun

### About / Tablet / Page Content / Biography / Container / Biography Row / Story / Paragraph 1 / TextBlock / TextRun

```json
{
  "id": "v:fjUHpwUbdW0RqQ4oHj:0:0",
  "type": "TextRun",
  "text": "My relationship with photography began with a simple habit: noticing things. The way light moves across a room, the expression someone makes when they forget the camera is there, or the small details that give a place its character. What started as a way to document the world gradually became a way to understand and interpret it.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### About / Tablet / Page Content / Biography / Container / Biography Row / Story / Paragraph 2

```json
{
  "id": "fjUHpwUbdWxrF0HzU6",
  "type": "RichTextNode",
  "name": "Paragraph 2",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "WxrF0HzU6",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Over time, that curiosity grew into a creative practice spanning photography, filmmaking and visual direction. I enjoy working with people who care about the details and believe that strong creative work should feel as considered as it looks.",
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 228,
    "width": 357,
    "height": 153
  }
}
```

Element order: 1. TextBlock

### About / Tablet / Page Content / Biography / Container / Biography Row / Story / Paragraph 2 / TextBlock

```json
{
  "id": "v:fjUHpwUbdWxrF0HzU6:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv"
}
```

Element order: 1. TextRun

### About / Tablet / Page Content / Biography / Container / Biography Row / Story / Paragraph 2 / TextBlock / TextRun

```json
{
  "id": "v:fjUHpwUbdWxrF0HzU6:0:0",
  "type": "TextRun",
  "text": "Over time, that curiosity grew into a creative practice spanning photography, filmmaking and visual direction. I enjoy working with people who care about the details and believe that strong creative work should feel as considered as it looks.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### About / Tablet / Page Content / Biography / Container / Biography Row / Story / Paragraph 3

```json
{
  "id": "fjUHpwUbdnaGbSrW4m",
  "type": "RichTextNode",
  "name": "Paragraph 3",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "naGbSrW4m",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Today, I collaborate with brands, artists and creative teams to develop visual stories with clarity, character and feeling. From the first conversation to the final image, I value openness, experimentation and making work that stays with you.",
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": 0,
    "y": 405,
    "width": 357,
    "height": 153
  }
}
```

Element order: 1. TextBlock

### About / Tablet / Page Content / Biography / Container / Biography Row / Story / Paragraph 3 / TextBlock

```json
{
  "id": "v:fjUHpwUbdnaGbSrW4m:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv"
}
```

Element order: 1. TextRun

### About / Tablet / Page Content / Biography / Container / Biography Row / Story / Paragraph 3 / TextBlock / TextRun

```json
{
  "id": "v:fjUHpwUbdnaGbSrW4m:0:0",
  "type": "TextRun",
  "text": "Today, I collaborate with brands, artists and creative teams to develop visual stories with clarity, character and feeling. From the first conversation to the final image, I value openness, experimentation and making work that stays with you.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### About / Tablet / Page Content / Biography / Container / Biography Row / Story / Highlight

```json
{
  "id": "fjUHpwUbdzCscdk1SL",
  "type": "FrameNode",
  "name": "Highlight",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "zCscdk1SL",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
  "fill": "var(--token-E3qwCAZjj)",
  "gap": "10px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "12px 16px 12px 16px",
  "paddingBottom": "12px",
  "paddingLeft": "16px",
  "paddingRight": "16px",
  "paddingTop": "12px",
  "position": "relative",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 0,
    "y": 582,
    "width": 366,
    "height": 39
  }
}
```

Element order: 1. Highlight Text

### About / Tablet / Page Content / Biography / Container / Biography Row / Story / Highlight / Highlight Text

```json
{
  "id": "fjUHpwUbdelVOfwZcy",
  "type": "RichTextNode",
  "name": "Highlight Text",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "elVOfwZcy",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Based between projects • Available worldwide",
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 16,
    "y": 12,
    "width": 334,
    "height": 15
  }
}
```

Element order: 1. TextBlock

### About / Tablet / Page Content / Biography / Container / Biography Row / Story / Highlight / Highlight Text / TextBlock

```json
{
  "id": "v:fjUHpwUbdelVOfwZcy:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### About / Tablet / Page Content / Biography / Container / Biography Row / Story / Highlight / Highlight Text / TextBlock / TextRun

```json
{
  "id": "v:fjUHpwUbdelVOfwZcy:0:0",
  "type": "TextRun",
  "text": "Based between projects • Available worldwide",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### About / Tablet / Page Content / Services Overview

```json
{
  "id": "fjUHpwUbdtF5AjYPYM",
  "type": "FrameNode",
  "name": "Services Overview",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "tF5AjYPYM",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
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
    "y": 1525,
    "width": 810,
    "height": 1294
  }
}
```

Element order: 1. Container

### About / Tablet / Page Content / Services Overview / Container

```json
{
  "id": "fjUHpwUbdylxbtFe1x",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "ylxbtFe1x",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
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
  "$rect": {
    "x": 24,
    "y": 96,
    "width": 762,
    "height": 1102
  }
}
```

Element order: 1. Section Header; 2. Service Grid

### About / Tablet / Page Content / Services Overview / Container / Section Header

```json
{
  "id": "fjUHpwUbdTyKJ3YkWJ",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "TyKJ3YkWJ",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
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
  "$control__PiE0ctXOa": "Ways we can",
  "$control__rvR3JwTID": "work together.",
  "$control__qxJl5JG4i": "Services",
  "$control__V3SqWp64N": "Photography, branding, strategic creative support, videography, video production and casting — shaped around the needs and ambition of each project.",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 762,
    "height": 215
  }
}
```

### About / Tablet / Page Content / Services Overview / Container / Service Grid

```json
{
  "id": "fjUHpwUbdsCGgJU65v",
  "type": "FrameNode",
  "name": "Service Grid",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "sCGgJU65v",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
  "collectionList": {
    "collection": "yLdTMTNeQ",
    "repeatedDescendantId": "g7OWlWbl5"
  },
  "gap": "12px",
  "gridAlignment": "center",
  "gridColumnCount": 2,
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
    "y": 255,
    "width": 762,
    "height": 847
  }
}
```

Element order: 1. Service Card

### About / Tablet / Page Content / Services Overview / Container / Service Grid / Service Card

```json
{
  "id": "fjUHpwUbdg7OWlWbl5",
  "type": "ComponentInstanceNode",
  "name": "Service Card",
  "$componentDisplayName": "Service Card",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "g7OWlWbl5",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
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
  "component": "IrTdWVumM",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__OnKHDoiY6": {
    "type": "reference",
    "id": "rQlVAMzrG",
    "providerId": "sCGgJU65v"
  },
  "$control__uz9nLU8bY": {
    "type": "reference",
    "id": "EjKmrNlaC",
    "providerId": "sCGgJU65v"
  },
  "$control__dwkYnNWPv": {
    "type": "reference",
    "id": "SCe3AvWpC",
    "providerId": "sCGgJU65v"
  },
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 375,
    "height": 274
  }
}
```

### About / Tablet / Page Content / Awards & Recognition

```json
{
  "id": "fjUHpwUbdicE4V_3rg",
  "type": "FrameNode",
  "name": "Awards & Recognition",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "icE4V_3rg",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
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
    "y": 2819,
    "width": 810,
    "height": 687
  }
}
```

Element order: 1. Container

### About / Tablet / Page Content / Awards & Recognition / Container

```json
{
  "id": "fjUHpwUbddvGq7yPLl",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "dvGq7yPLl",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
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
  "$rect": {
    "x": 24,
    "y": 96,
    "width": 762,
    "height": 495
  }
}
```

Element order: 1. Section Header; 2. Award List

### About / Tablet / Page Content / Awards & Recognition / Container / Section Header

```json
{
  "id": "fjUHpwUbdQHHCvrgS4",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "QHHCvrgS4",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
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
  "$control__PiE0ctXOa": "A few proud",
  "$control__rvR3JwTID": "moments.",
  "$control__qxJl5JG4i": "Awards & recognition",
  "$control__V3SqWp64N": "Selected recognition and milestones from an evolving creative practice.",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 762,
    "height": 191
  }
}
```

### About / Tablet / Page Content / Awards & Recognition / Container / Award List

```json
{
  "id": "fjUHpwUbdZYfkKGD9c",
  "type": "FrameNode",
  "name": "Award List",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "ZYfkKGD9c",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
  "collectionList": {
    "collection": "xoHOVHTQE",
    "repeatedDescendantId": "eJGcmn7gj"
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
    "y": 231,
    "width": 762,
    "height": 264
  }
}
```

Element order: 1. Award Row

### About / Tablet / Page Content / Awards & Recognition / Container / Award List / Award Row

```json
{
  "id": "fjUHpwUbdeJGcmn7gj",
  "type": "ComponentInstanceNode",
  "name": "Award Row",
  "$componentDisplayName": "Award Row",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "eJGcmn7gj",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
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
  "component": "iArcxVwBp",
  "height": "88px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__o29Ti2O5N": {
    "type": "reference",
    "id": "SCkMUflWB",
    "providerId": "ZYfkKGD9c"
  },
  "$control__mHAVAUnUK": {
    "type": "reference",
    "id": "e1UKS4Hr9",
    "providerId": "ZYfkKGD9c"
  },
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 762,
    "height": 88
  }
}
```

### About / Tablet / Page Content / Playlist

```json
{
  "id": "fjUHpwUbdKuaslZIRA",
  "type": "FrameNode",
  "name": "Playlist",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "KuaslZIRA",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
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
    "y": 3506,
    "width": 810,
    "height": 1345
  }
}
```

Element order: 1. Container

### About / Tablet / Page Content / Playlist / Container

```json
{
  "id": "fjUHpwUbdZ4940lRHx",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "Z4940lRHx",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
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
  "$rect": {
    "x": 24,
    "y": 96,
    "width": 762,
    "height": 1153
  }
}
```

Element order: 1. Section Header; 2. Spotify Embed

### About / Tablet / Page Content / Playlist / Container / Section Header

```json
{
  "id": "fjUHpwUbdcijpvOMiZ",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "cijpvOMiZ",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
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
  "$control__PiE0ctXOa": "A soundtrack",
  "$control__rvR3JwTID": "for the process.",
  "$control__qxJl5JG4i": "Personal note",
  "$control__V3SqWp64N": "A rotating collection of records, sounds and discoveries that keep the ideas moving. Press play and stay a little longer.",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 762,
    "height": 214
  }
}
```

### About / Tablet / Page Content / Playlist / Container / Spotify Embed

```json
{
  "id": "fjUHpwUbdpUXpjjXYB",
  "type": "FrameNode",
  "name": "Spotify Embed",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "pUXpjjXYB",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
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
  "gap": "0px",
  "height": "899px",
  "layout": "stack",
  "opacity": 1,
  "overflow": "clip",
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "radius": "12px",
  "radiusBottomLeft": "12px",
  "radiusBottomRight": "12px",
  "radiusTopLeft": "12px",
  "radiusTopRight": "12px",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": 0,
    "y": 254,
    "width": 762,
    "height": 899
  }
}
```

Element order: 1. Spotify Playlist

### About / Tablet / Page Content / Playlist / Container / Spotify Embed / Spotify Playlist

```json
{
  "id": "fjUHpwUbdMXlONYfAf",
  "type": "ComponentInstanceNode",
  "name": "Spotify Playlist",
  "$componentDisplayName": "Spotify",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "MXlONYfAf",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
  "paginationVariants": null,
  "component": "tW1ExjbbJRt9YcZ0Gyxk",
  "height": "1fr",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__url": "https://open.spotify.com/album/31qVWUdRrlb8thMvts0yYL?si=Jl-8Mnc3RNGuOtqRC7NXVg",
  "$control__theme": 1,
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 762,
    "height": 899
  }
}
```

### About / Tablet / Page Content / Closing CTA

```json
{
  "id": "fjUHpwUbdZNsg1xj1S",
  "type": "ComponentInstanceNode",
  "name": "Closing CTA",
  "$componentDisplayName": "CTA Banner",
  "$groundNodeId": "fjUHpwUbd",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "ZNsg1xj1S",
  "$replicaId": "fjUHpwUbd",
  "$scopeId": "JOEQg_iaj",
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
  "$control__jKr7WpvHk": "Let’s make something",
  "$control__UBDK3HkVN": "with meaning.",
  "$control__JKd8wZGpM": "Have a project in mind, a new idea taking shape or simply want to make something meaningful? I’d love to hear about it.",
  "$control__EeXbLrktU": "Start a conversation",
  "$control__BFG5MXwIg": "/contact",
  "$rect": {
    "x": 0,
    "y": 4851,
    "width": 810,
    "height": 463
  }
}
```

### About / Phone

```json
{
  "id": "KGjaqkskL",
  "type": "FrameNode",
  "name": "Phone",
  "$groundNodeId": "KGjaqkskL",
  "$isReplica": true,
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "JXjG4tQtb",
  "$scopeId": "JOEQg_iaj",
  "constraintsLocked": false,
  "fill": "#FFFFFF",
  "gap": "0px",
  "height": "6081px",
  "layout": "stack",
  "left": "2210px",
  "opacity": 1,
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.4s",
    "bounce": 0.2,
    "delay": "0s"
  },
  "visible": true,
  "width": "390px",
  "$rect": {
    "x": 2210,
    "y": 0,
    "width": 390,
    "height": 6081
  }
}
```

Element order: 1. Page Content

### About / Phone / Page Content

```json
{
  "id": "KGjaqkskLWwIu5j3bb",
  "type": "FrameNode",
  "name": "Page Content",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "WwIu5j3bb",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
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

Element order: 1. Page Hero; 2. Biography; 3. Services Overview; 4. Awards & Recognition; 5. Playlist; 6. Closing CTA

### About / Phone / Page Content / Page Hero

```json
{
  "id": "KGjaqkskLVINfyviPT",
  "type": "ComponentInstanceNode",
  "name": "Page Hero",
  "$componentDisplayName": "Page Hero",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "VINfyviPT",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
  "paginationVariants": null,
  "component": "UCwnLrzaO",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "100%",
  "$control__variant": "hpHGTCk4J",
  "$control__r9KF1QGnU": "The person behind the pictures",
  "$control__naQZBO3HR": "Curious by nature.",
  "$control__hDoHgyUNJ": "Creative by instinct.",
  "$control__nxyACE3GJ": "I’m Virelune, a photographer and filmmaker interested in the stories that live between the obvious moments. My work brings together observation, atmosphere and a thoughtful approach to image-making.",
  "$control__OWAAQQQ2f": "Los Angeles ’26",
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

### About / Phone / Page Content / Biography

```json
{
  "id": "KGjaqkskLC_slVMT9z",
  "type": "FrameNode",
  "name": "Biography",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "C_slVMT9z",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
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

### About / Phone / Page Content / Biography / Container

```json
{
  "id": "KGjaqkskLR9P9zdqws",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "R9P9zdqws",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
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
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Section Header; 2. Biography Row

### About / Phone / Page Content / Biography / Container / Section Header

```json
{
  "id": "KGjaqkskLnd0lDQZp2",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "nd0lDQZp2",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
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
  "$control__PiE0ctXOa": "A little about",
  "$control__rvR3JwTID": "my journey.",
  "$control__qxJl5JG4i": "Biography",
  "$control__V3SqWp64N": "",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### About / Phone / Page Content / Biography / Container / Biography Row

```json
{
  "id": "KGjaqkskLeMaxjdeJk",
  "type": "FrameNode",
  "name": "Biography Row",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "eMaxjdeJk",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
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

Element order: 1. Portrait; 2. Story

### About / Phone / Page Content / Biography / Container / Biography Row / Portrait

```json
{
  "id": "KGjaqkskLRnJx107Qz",
  "type": "FrameNode",
  "name": "Portrait",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "RnJx107Qz",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
  "altText": "Cinema camera on a tripod lit in blue and pink",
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
  "fill": "data:framer/asset-reference,yy9XREMmFU30I0Eu82HRLj4ww4g.jpg?originalFilename=photo-1612548403247-aa2873e9422d%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
  "height": "400px",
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
    "y": -200,
    "width": 200,
    "height": 400
  }
}
```

### About / Phone / Page Content / Biography / Container / Biography Row / Story

```json
{
  "id": "KGjaqkskLQfzb0ry4l",
  "type": "FrameNode",
  "name": "Story",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "Qfzb0ry4l",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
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
  "gap": "24px",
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

Element order: 1. Paragraph 1; 2. Paragraph 2; 3. Paragraph 3; 4. Highlight

### About / Phone / Page Content / Biography / Container / Biography Row / Story / Paragraph 1

```json
{
  "id": "KGjaqkskLW0RqQ4oHj",
  "type": "RichTextNode",
  "name": "Paragraph 1",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "W0RqQ4oHj",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "My relationship with photography began with a simple habit: noticing things. The way light moves across a room, the expression someone makes when they forget the camera is there, or the small details that give a place its character. What started as a way to document the world gradually became a way to understand and interpret it.",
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

Element order: 1. TextBlock

### About / Phone / Page Content / Biography / Container / Biography Row / Story / Paragraph 1 / TextBlock

```json
{
  "id": "v:KGjaqkskLW0RqQ4oHj:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv"
}
```

Element order: 1. TextRun

### About / Phone / Page Content / Biography / Container / Biography Row / Story / Paragraph 1 / TextBlock / TextRun

```json
{
  "id": "v:KGjaqkskLW0RqQ4oHj:0:0",
  "type": "TextRun",
  "text": "My relationship with photography began with a simple habit: noticing things. The way light moves across a room, the expression someone makes when they forget the camera is there, or the small details that give a place its character. What started as a way to document the world gradually became a way to understand and interpret it.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### About / Phone / Page Content / Biography / Container / Biography Row / Story / Paragraph 2

```json
{
  "id": "KGjaqkskLWxrF0HzU6",
  "type": "RichTextNode",
  "name": "Paragraph 2",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "WxrF0HzU6",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Over time, that curiosity grew into a creative practice spanning photography, filmmaking and visual direction. I enjoy working with people who care about the details and believe that strong creative work should feel as considered as it looks.",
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

Element order: 1. TextBlock

### About / Phone / Page Content / Biography / Container / Biography Row / Story / Paragraph 2 / TextBlock

```json
{
  "id": "v:KGjaqkskLWxrF0HzU6:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv"
}
```

Element order: 1. TextRun

### About / Phone / Page Content / Biography / Container / Biography Row / Story / Paragraph 2 / TextBlock / TextRun

```json
{
  "id": "v:KGjaqkskLWxrF0HzU6:0:0",
  "type": "TextRun",
  "text": "Over time, that curiosity grew into a creative practice spanning photography, filmmaking and visual direction. I enjoy working with people who care about the details and believe that strong creative work should feel as considered as it looks.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### About / Phone / Page Content / Biography / Container / Biography Row / Story / Paragraph 3

```json
{
  "id": "KGjaqkskLnaGbSrW4m",
  "type": "RichTextNode",
  "name": "Paragraph 3",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "naGbSrW4m",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Today, I collaborate with brands, artists and creative teams to develop visual stories with clarity, character and feeling. From the first conversation to the final image, I value openness, experimentation and making work that stays with you.",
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

Element order: 1. TextBlock

### About / Phone / Page Content / Biography / Container / Biography Row / Story / Paragraph 3 / TextBlock

```json
{
  "id": "v:KGjaqkskLnaGbSrW4m:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv"
}
```

Element order: 1. TextRun

### About / Phone / Page Content / Biography / Container / Biography Row / Story / Paragraph 3 / TextBlock / TextRun

```json
{
  "id": "v:KGjaqkskLnaGbSrW4m:0:0",
  "type": "TextRun",
  "text": "Today, I collaborate with brands, artists and creative teams to develop visual stories with clarity, character and feeling. From the first conversation to the final image, I value openness, experimentation and making work that stays with you.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### About / Phone / Page Content / Biography / Container / Biography Row / Story / Highlight

```json
{
  "id": "KGjaqkskLzCscdk1SL",
  "type": "FrameNode",
  "name": "Highlight",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "zCscdk1SL",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
  "fill": "var(--token-E3qwCAZjj)",
  "gap": "10px",
  "height": "auto",
  "layout": "stack",
  "maxWidth": "340px",
  "opacity": 1,
  "padding": "12px 16px 12px 16px",
  "paddingBottom": "12px",
  "paddingLeft": "16px",
  "paddingRight": "16px",
  "paddingTop": "12px",
  "position": "relative",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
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

Element order: 1. Highlight Text

### About / Phone / Page Content / Biography / Container / Biography Row / Story / Highlight / Highlight Text

```json
{
  "id": "KGjaqkskLelVOfwZcy",
  "type": "RichTextNode",
  "name": "Highlight Text",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "elVOfwZcy",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Based between projects • Available worldwide",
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

Element order: 1. TextBlock

### About / Phone / Page Content / Biography / Container / Biography Row / Story / Highlight / Highlight Text / TextBlock

```json
{
  "id": "v:KGjaqkskLelVOfwZcy:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### About / Phone / Page Content / Biography / Container / Biography Row / Story / Highlight / Highlight Text / TextBlock / TextRun

```json
{
  "id": "v:KGjaqkskLelVOfwZcy:0:0",
  "type": "TextRun",
  "text": "Based between projects • Available worldwide",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### About / Phone / Page Content / Services Overview

```json
{
  "id": "KGjaqkskLtF5AjYPYM",
  "type": "FrameNode",
  "name": "Services Overview",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "tF5AjYPYM",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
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

### About / Phone / Page Content / Services Overview / Container

```json
{
  "id": "KGjaqkskLylxbtFe1x",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "ylxbtFe1x",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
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
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Section Header; 2. Service Grid

### About / Phone / Page Content / Services Overview / Container / Section Header

```json
{
  "id": "KGjaqkskLTyKJ3YkWJ",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "TyKJ3YkWJ",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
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
  "$control__PiE0ctXOa": "Ways we can",
  "$control__rvR3JwTID": "work together.",
  "$control__qxJl5JG4i": "Services",
  "$control__V3SqWp64N": "Photography, branding, strategic creative support, videography, video production and casting — shaped around the needs and ambition of each project.",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### About / Phone / Page Content / Services Overview / Container / Service Grid

```json
{
  "id": "KGjaqkskLsCGgJU65v",
  "type": "FrameNode",
  "name": "Service Grid",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "sCGgJU65v",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
  "collectionList": {
    "collection": "yLdTMTNeQ",
    "repeatedDescendantId": "g7OWlWbl5"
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
  "width": "100%",
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Service Card

### About / Phone / Page Content / Services Overview / Container / Service Grid / Service Card

```json
{
  "id": "KGjaqkskLg7OWlWbl5",
  "type": "ComponentInstanceNode",
  "name": "Service Card",
  "$componentDisplayName": "Service Card",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "g7OWlWbl5",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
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
  "component": "IrTdWVumM",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__OnKHDoiY6": {
    "type": "reference",
    "id": "rQlVAMzrG",
    "providerId": "sCGgJU65v"
  },
  "$control__uz9nLU8bY": {
    "type": "reference",
    "id": "EjKmrNlaC",
    "providerId": "sCGgJU65v"
  },
  "$control__dwkYnNWPv": {
    "type": "reference",
    "id": "SCe3AvWpC",
    "providerId": "sCGgJU65v"
  },
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### About / Phone / Page Content / Awards & Recognition

```json
{
  "id": "KGjaqkskLicE4V_3rg",
  "type": "FrameNode",
  "name": "Awards & Recognition",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "icE4V_3rg",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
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

### About / Phone / Page Content / Awards & Recognition / Container

```json
{
  "id": "KGjaqkskLdvGq7yPLl",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "dvGq7yPLl",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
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
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Section Header; 2. Award List

### About / Phone / Page Content / Awards & Recognition / Container / Section Header

```json
{
  "id": "KGjaqkskLQHHCvrgS4",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "QHHCvrgS4",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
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
  "$control__PiE0ctXOa": "A few proud",
  "$control__rvR3JwTID": "moments.",
  "$control__qxJl5JG4i": "Awards & recognition",
  "$control__V3SqWp64N": "Selected recognition and milestones from an evolving creative practice.",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### About / Phone / Page Content / Awards & Recognition / Container / Award List

```json
{
  "id": "KGjaqkskLZYfkKGD9c",
  "type": "FrameNode",
  "name": "Award List",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "ZYfkKGD9c",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
  "collectionList": {
    "collection": "xoHOVHTQE",
    "repeatedDescendantId": "eJGcmn7gj"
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

Element order: 1. Award Row

### About / Phone / Page Content / Awards & Recognition / Container / Award List / Award Row

```json
{
  "id": "KGjaqkskLeJGcmn7gj",
  "type": "ComponentInstanceNode",
  "name": "Award Row",
  "$componentDisplayName": "Award Row",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "eJGcmn7gj",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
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
  "component": "iArcxVwBp",
  "height": "88px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__o29Ti2O5N": {
    "type": "reference",
    "id": "SCkMUflWB",
    "providerId": "ZYfkKGD9c"
  },
  "$control__mHAVAUnUK": {
    "type": "reference",
    "id": "e1UKS4Hr9",
    "providerId": "ZYfkKGD9c"
  },
  "$rect": {
    "x": -100,
    "y": -44,
    "width": 200,
    "height": 88
  }
}
```

### About / Phone / Page Content / Playlist

```json
{
  "id": "KGjaqkskLKuaslZIRA",
  "type": "FrameNode",
  "name": "Playlist",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "KuaslZIRA",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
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

### About / Phone / Page Content / Playlist / Container

```json
{
  "id": "KGjaqkskLZ4940lRHx",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "Z4940lRHx",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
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
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Section Header; 2. Spotify Embed

### About / Phone / Page Content / Playlist / Container / Section Header

```json
{
  "id": "KGjaqkskLcijpvOMiZ",
  "type": "ComponentInstanceNode",
  "name": "Section Header",
  "$componentDisplayName": "Section Header",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "cijpvOMiZ",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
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
  "$control__PiE0ctXOa": "A soundtrack",
  "$control__rvR3JwTID": "for the process.",
  "$control__qxJl5JG4i": "Personal note",
  "$control__V3SqWp64N": "A rotating collection of records, sounds and discoveries that keep the ideas moving. Press play and stay a little longer.",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### About / Phone / Page Content / Playlist / Container / Spotify Embed

```json
{
  "id": "KGjaqkskLpUXpjjXYB",
  "type": "FrameNode",
  "name": "Spotify Embed",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "pUXpjjXYB",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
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
  "gap": "0px",
  "height": "846px",
  "layout": "stack",
  "opacity": 1,
  "overflow": "clip",
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "radius": "12px",
  "radiusBottomLeft": "12px",
  "radiusBottomRight": "12px",
  "radiusTopLeft": "12px",
  "radiusTopRight": "12px",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": -195,
    "y": -423,
    "width": 390,
    "height": 846
  }
}
```

Element order: 1. Spotify Playlist

### About / Phone / Page Content / Playlist / Container / Spotify Embed / Spotify Playlist

```json
{
  "id": "KGjaqkskLMXlONYfAf",
  "type": "ComponentInstanceNode",
  "name": "Spotify Playlist",
  "$componentDisplayName": "Spotify",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "MXlONYfAf",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
  "paginationVariants": null,
  "component": "tW1ExjbbJRt9YcZ0Gyxk",
  "height": "1fr",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__url": "https://open.spotify.com/album/31qVWUdRrlb8thMvts0yYL?si=Jl-8Mnc3RNGuOtqRC7NXVg",
  "$control__theme": 1,
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### About / Phone / Page Content / Closing CTA

```json
{
  "id": "KGjaqkskLZNsg1xj1S",
  "type": "ComponentInstanceNode",
  "name": "Closing CTA",
  "$componentDisplayName": "CTA Banner",
  "$groundNodeId": "KGjaqkskL",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "ZNsg1xj1S",
  "$replicaId": "KGjaqkskL",
  "$scopeId": "JOEQg_iaj",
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
  "$control__jKr7WpvHk": "Let’s make something",
  "$control__UBDK3HkVN": "with meaning.",
  "$control__JKd8wZGpM": "Have a project in mind, a new idea taking shape or simply want to make something meaningful? I’d love to hear about it.",
  "$control__EeXbLrktU": "Start a conversation",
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
    "path": "About / Desktop / Page Content / Biography / Container / Biography Row / Portrait",
    "reference": "data:framer/asset-reference,yy9XREMmFU30I0Eu82HRLj4ww4g.jpg?originalFilename=photo-1612548403247-aa2873e9422d%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
    "declaredAspectRatio": "not exposed",
    "width": "1fr",
    "height": "620px",
    "measuredRectangle": {
      "x": 0,
      "y": 0,
      "width": 528,
      "height": 620
    },
    "positionX": "not explicitly exposed",
    "positionY": "not explicitly exposed",
    "objectFit": "not exposed; no inferred CSS object-fit value",
    "overflow": "not exposed",
    "radius": "8px"
  },
  {
    "path": "About / Tablet / Page Content / Biography / Container / Biography Row / Portrait",
    "reference": "data:framer/asset-reference,yy9XREMmFU30I0Eu82HRLj4ww4g.jpg?originalFilename=photo-1612548403247-aa2873e9422d%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
    "declaredAspectRatio": "not exposed",
    "width": "1fr",
    "height": "560px",
    "measuredRectangle": {
      "x": 0,
      "y": 0,
      "width": 357,
      "height": 560
    },
    "positionX": "not explicitly exposed",
    "positionY": "not explicitly exposed",
    "objectFit": "not exposed; no inferred CSS object-fit value",
    "overflow": "not exposed",
    "radius": "8px"
  },
  {
    "path": "About / Phone / Page Content / Biography / Container / Biography Row / Portrait",
    "reference": "data:framer/asset-reference,yy9XREMmFU30I0Eu82HRLj4ww4g.jpg?originalFilename=photo-1612548403247-aa2873e9422d%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
    "declaredAspectRatio": "not exposed",
    "width": "1fr",
    "height": "400px",
    "measuredRectangle": {
      "x": -100,
      "y": -200,
      "width": 200,
      "height": 400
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
    "location": "About / children / 0 / children / 0 / children / 1 / children / 0 / children / 1 / children / 0 / fill",
    "reference": "data:framer/asset-reference,yy9XREMmFU30I0Eu82HRLj4ww4g.jpg?originalFilename=photo-1612548403247-aa2873e9422d%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
    "originalFilename": "photo-1612548403247-aa2873e9422d?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
    "intrinsicWidth": 1600,
    "intrinsicHeight": 2400,
    "intrinsicAspectRatio": "1600 / 2400"
  },
  {
    "location": "About / children / 1 / children / 0 / children / 1 / children / 0 / children / 1 / children / 0 / fill",
    "reference": "data:framer/asset-reference,yy9XREMmFU30I0Eu82HRLj4ww4g.jpg?originalFilename=photo-1612548403247-aa2873e9422d%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
    "originalFilename": "photo-1612548403247-aa2873e9422d?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
    "intrinsicWidth": 1600,
    "intrinsicHeight": 2400,
    "intrinsicAspectRatio": "1600 / 2400"
  },
  {
    "location": "About / children / 2 / children / 0 / children / 1 / children / 0 / children / 1 / children / 0 / fill",
    "reference": "data:framer/asset-reference,yy9XREMmFU30I0Eu82HRLj4ww4g.jpg?originalFilename=photo-1612548403247-aa2873e9422d%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
    "originalFilename": "photo-1612548403247-aa2873e9422d?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
    "intrinsicWidth": 1600,
    "intrinsicHeight": 2400,
    "intrinsicAspectRatio": "1600 / 2400"
  }
]
```

## Interactions

```json
[
  {
    "path": "About / Desktop",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.4s",
        "bounce": 0.2,
        "delay": "0s"
      }
    }
  },
  {
    "path": "About / Desktop / Page Content / Biography / Container / Section Header",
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
    "path": "About / Desktop / Page Content / Biography / Container / Biography Row / Portrait",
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
    "path": "About / Desktop / Page Content / Biography / Container / Biography Row / Story",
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
    "path": "About / Desktop / Page Content / Services Overview / Container / Section Header",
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
    "path": "About / Desktop / Page Content / Services Overview / Container / Service Grid / Service Card",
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
    "path": "About / Desktop / Page Content / Awards & Recognition / Container / Section Header",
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
    "path": "About / Desktop / Page Content / Awards & Recognition / Container / Award List / Award Row",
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
    "path": "About / Desktop / Page Content / Playlist / Container / Section Header",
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
    "path": "About / Desktop / Page Content / Playlist / Container / Spotify Embed",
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
    "path": "About / Desktop / Page Content / Closing CTA",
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
    "path": "About / Tablet",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.4s",
        "bounce": 0.2,
        "delay": "0s"
      }
    }
  },
  {
    "path": "About / Tablet / Page Content / Biography / Container / Section Header",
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
    "path": "About / Tablet / Page Content / Biography / Container / Biography Row / Portrait",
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
    "path": "About / Tablet / Page Content / Biography / Container / Biography Row / Story",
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
    "path": "About / Tablet / Page Content / Services Overview / Container / Section Header",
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
    "path": "About / Tablet / Page Content / Services Overview / Container / Service Grid / Service Card",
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
    "path": "About / Tablet / Page Content / Awards & Recognition / Container / Section Header",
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
    "path": "About / Tablet / Page Content / Awards & Recognition / Container / Award List / Award Row",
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
    "path": "About / Tablet / Page Content / Playlist / Container / Section Header",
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
    "path": "About / Tablet / Page Content / Playlist / Container / Spotify Embed",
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
    "path": "About / Tablet / Page Content / Closing CTA",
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
    "path": "About / Phone",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.4s",
        "bounce": 0.2,
        "delay": "0s"
      }
    }
  },
  {
    "path": "About / Phone / Page Content / Biography / Container / Section Header",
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
    "path": "About / Phone / Page Content / Biography / Container / Biography Row / Portrait",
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
    "path": "About / Phone / Page Content / Biography / Container / Biography Row / Story",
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
    "path": "About / Phone / Page Content / Services Overview / Container / Section Header",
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
    "path": "About / Phone / Page Content / Services Overview / Container / Service Grid / Service Card",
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
    "path": "About / Phone / Page Content / Awards & Recognition / Container / Section Header",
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
    "path": "About / Phone / Page Content / Awards & Recognition / Container / Award List / Award Row",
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
    "path": "About / Phone / Page Content / Playlist / Container / Section Header",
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
    "path": "About / Phone / Page Content / Playlist / Container / Spotify Embed",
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
    "path": "About / Phone / Page Content / Closing CTA",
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
    "path": "About / Tablet",
    "original": "JXjG4tQtb",
    "comparison": "against serialized primary",
    "differences": {
      "height": "4700px",
      "left": "1300px",
      "width": "810px"
    }
  },
  {
    "path": "About / Tablet / Page Content",
    "original": "WwIu5j3bb",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Tablet / Page Content / Page Hero",
    "original": "VINfyviPT",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Tablet / Page Content / Biography",
    "original": "C_slVMT9z",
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
    "path": "About / Tablet / Page Content / Biography / Container",
    "original": "R9P9zdqws",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px"
    }
  },
  {
    "path": "About / Tablet / Page Content / Biography / Container / Section Header",
    "original": "nd0lDQZp2",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Tablet / Page Content / Biography / Container / Biography Row",
    "original": "eMaxjdeJk",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Tablet / Page Content / Biography / Container / Biography Row / Portrait",
    "original": "RnJx107Qz",
    "comparison": "against serialized primary",
    "differences": {
      "height": "560px"
    }
  },
  {
    "path": "About / Tablet / Page Content / Biography / Container / Biography Row / Story",
    "original": "Qfzb0ry4l",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Tablet / Page Content / Biography / Container / Biography Row / Story / Paragraph 1",
    "original": "W0RqQ4oHj",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Tablet / Page Content / Biography / Container / Biography Row / Story / Paragraph 2",
    "original": "WxrF0HzU6",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Tablet / Page Content / Biography / Container / Biography Row / Story / Paragraph 3",
    "original": "naGbSrW4m",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Tablet / Page Content / Biography / Container / Biography Row / Story / Highlight",
    "original": "zCscdk1SL",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Tablet / Page Content / Biography / Container / Biography Row / Story / Highlight / Highlight Text",
    "original": "elVOfwZcy",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Tablet / Page Content / Services Overview",
    "original": "tF5AjYPYM",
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
    "path": "About / Tablet / Page Content / Services Overview / Container",
    "original": "ylxbtFe1x",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px"
    }
  },
  {
    "path": "About / Tablet / Page Content / Services Overview / Container / Section Header",
    "original": "TyKJ3YkWJ",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Tablet / Page Content / Services Overview / Container / Service Grid",
    "original": "sCGgJU65v",
    "comparison": "against serialized primary",
    "differences": {
      "gridColumnCount": 2
    }
  },
  {
    "path": "About / Tablet / Page Content / Services Overview / Container / Service Grid / Service Card",
    "original": "g7OWlWbl5",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Tablet / Page Content / Awards & Recognition",
    "original": "icE4V_3rg",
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
    "path": "About / Tablet / Page Content / Awards & Recognition / Container",
    "original": "dvGq7yPLl",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px"
    }
  },
  {
    "path": "About / Tablet / Page Content / Awards & Recognition / Container / Section Header",
    "original": "QHHCvrgS4",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Tablet / Page Content / Awards & Recognition / Container / Award List",
    "original": "ZYfkKGD9c",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Tablet / Page Content / Awards & Recognition / Container / Award List / Award Row",
    "original": "eJGcmn7gj",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Tablet / Page Content / Playlist",
    "original": "KuaslZIRA",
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
    "path": "About / Tablet / Page Content / Playlist / Container",
    "original": "Z4940lRHx",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px"
    }
  },
  {
    "path": "About / Tablet / Page Content / Playlist / Container / Section Header",
    "original": "cijpvOMiZ",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Tablet / Page Content / Playlist / Container / Spotify Embed",
    "original": "pUXpjjXYB",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Tablet / Page Content / Playlist / Container / Spotify Embed / Spotify Playlist",
    "original": "MXlONYfAf",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Tablet / Page Content / Closing CTA",
    "original": "ZNsg1xj1S",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Phone",
    "original": "JXjG4tQtb",
    "comparison": "against serialized primary",
    "differences": {
      "height": "6081px",
      "left": "2210px",
      "width": "390px"
    }
  },
  {
    "path": "About / Phone / Page Content",
    "original": "WwIu5j3bb",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Phone / Page Content / Page Hero",
    "original": "VINfyviPT",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Phone / Page Content / Biography",
    "original": "C_slVMT9z",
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
    "path": "About / Phone / Page Content / Biography / Container",
    "original": "R9P9zdqws",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px"
    }
  },
  {
    "path": "About / Phone / Page Content / Biography / Container / Section Header",
    "original": "nd0lDQZp2",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Phone / Page Content / Biography / Container / Biography Row",
    "original": "eMaxjdeJk",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "32px",
      "stackDirection": "vertical"
    }
  },
  {
    "path": "About / Phone / Page Content / Biography / Container / Biography Row / Portrait",
    "original": "RnJx107Qz",
    "comparison": "against serialized primary",
    "differences": {
      "height": "400px"
    }
  },
  {
    "path": "About / Phone / Page Content / Biography / Container / Biography Row / Story",
    "original": "Qfzb0ry4l",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Phone / Page Content / Biography / Container / Biography Row / Story / Paragraph 1",
    "original": "W0RqQ4oHj",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Phone / Page Content / Biography / Container / Biography Row / Story / Paragraph 2",
    "original": "WxrF0HzU6",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Phone / Page Content / Biography / Container / Biography Row / Story / Paragraph 3",
    "original": "naGbSrW4m",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Phone / Page Content / Biography / Container / Biography Row / Story / Highlight",
    "original": "zCscdk1SL",
    "comparison": "against serialized primary",
    "differences": {
      "maxWidth": "340px",
      "width": "1fr"
    }
  },
  {
    "path": "About / Phone / Page Content / Biography / Container / Biography Row / Story / Highlight / Highlight Text",
    "original": "elVOfwZcy",
    "comparison": "against serialized primary",
    "differences": {
      "width": "1fr"
    }
  },
  {
    "path": "About / Phone / Page Content / Services Overview",
    "original": "tF5AjYPYM",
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
    "path": "About / Phone / Page Content / Services Overview / Container",
    "original": "ylxbtFe1x",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px"
    }
  },
  {
    "path": "About / Phone / Page Content / Services Overview / Container / Section Header",
    "original": "TyKJ3YkWJ",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Phone / Page Content / Services Overview / Container / Service Grid",
    "original": "sCGgJU65v",
    "comparison": "against serialized primary",
    "differences": {
      "layout": "stack",
      "stackAlignment": "start",
      "stackDirection": "vertical",
      "stackDistribution": "start",
      "stackWrapEnabled": false
    }
  },
  {
    "path": "About / Phone / Page Content / Services Overview / Container / Service Grid / Service Card",
    "original": "g7OWlWbl5",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Phone / Page Content / Awards & Recognition",
    "original": "icE4V_3rg",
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
    "path": "About / Phone / Page Content / Awards & Recognition / Container",
    "original": "dvGq7yPLl",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px"
    }
  },
  {
    "path": "About / Phone / Page Content / Awards & Recognition / Container / Section Header",
    "original": "QHHCvrgS4",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Phone / Page Content / Awards & Recognition / Container / Award List",
    "original": "ZYfkKGD9c",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Phone / Page Content / Awards & Recognition / Container / Award List / Award Row",
    "original": "eJGcmn7gj",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Phone / Page Content / Playlist",
    "original": "KuaslZIRA",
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
    "path": "About / Phone / Page Content / Playlist / Container",
    "original": "Z4940lRHx",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px"
    }
  },
  {
    "path": "About / Phone / Page Content / Playlist / Container / Section Header",
    "original": "cijpvOMiZ",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Phone / Page Content / Playlist / Container / Spotify Embed",
    "original": "pUXpjjXYB",
    "comparison": "against serialized primary",
    "differences": {
      "height": "846px"
    }
  },
  {
    "path": "About / Phone / Page Content / Playlist / Container / Spotify Embed / Spotify Playlist",
    "original": "MXlONYfAf",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "About / Phone / Page Content / Closing CTA",
    "original": "ZNsg1xj1S",
    "comparison": "against serialized primary",
    "differences": {}
  }
]
```

# Virelune — Contact complete style reference

Route: /contact

Read with global-design-system.md for global tokens, shared components and limitations. All breakpoint descendants below are recorded independently. Stored dimensions and measured rectangles are distinct. Child order is listed explicitly. Unexposed margins and image defaults are unknown, not zero or centered by assumption.

## Breakpoints

```json
[
  {
    "id": "mlADQNN8B",
    "name": "Desktop",
    "mediaQueryRange": "(min-width: 1200px)"
  },
  {
    "id": "TRg3SFBT3",
    "name": "Tablet",
    "mediaQueryRange": "(min-width: 810px) and (max-width: 1199.98px)"
  },
  {
    "id": "lfhgj9Wik",
    "name": "Phone",
    "mediaQueryRange": "(max-width: 809.98px)"
  }
]
```

## All page layers, dimensions and styling


### Contact

```json
{
  "id": "lgJDQkzkA",
  "type": "WebPageNode",
  "name": "Contact",
  "$breakpoints": [
    {
      "id": "mlADQNN8B",
      "name": "Desktop",
      "mediaQueryRange": "(min-width: 1200px)"
    },
    {
      "id": "TRg3SFBT3",
      "name": "Tablet",
      "mediaQueryRange": "(min-width: 810px) and (max-width: 1199.98px)"
    },
    {
      "id": "lfhgj9Wik",
      "name": "Phone",
      "mediaQueryRange": "(max-width: 809.98px)"
    }
  ],
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$parentId": "sn7IXw6X9",
  "layoutTemplate": "Vu0Ckq4_t",
  "metadata": {
    "title": "Contact Virelune — Let’s Create Something",
    "description": "Get in touch with Virelune about photography, branding, videography, video production and creative collaborations."
  },
  "path": "/contact",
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

### Contact / Desktop

```json
{
  "id": "mlADQNN8B",
  "type": "FrameNode",
  "name": "Desktop",
  "$groundNodeId": "mlADQNN8B",
  "$isPrimary": true,
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "constraintsLocked": false,
  "fill": "#FFFFFF",
  "gap": "0px",
  "height": "1631px",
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
    "height": 1631
  }
}
```

Element order: 1. Page Content

### Contact / Desktop / Page Content

```json
{
  "id": "B4zLabpih",
  "type": "FrameNode",
  "name": "Page Content",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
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
    "x": -600,
    "y": -100,
    "width": 1200,
    "height": 200
  }
}
```

Element order: 1. Page Hero; 2. Contact

### Contact / Desktop / Page Content / Page Hero

```json
{
  "id": "czM03TFnv",
  "type": "ComponentInstanceNode",
  "name": "Page Hero",
  "$componentDisplayName": "Page Hero",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "paginationVariants": null,
  "component": "UCwnLrzaO",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "100%",
  "$control__r9KF1QGnU": "Have a good one in mind?",
  "$control__naQZBO3HR": "LET’S MAKE",
  "$control__hDoHgyUNJ": "SOMETHING.",
  "$control__nxyACE3GJ": "Tell me what you’re imagining. Whether you have a fully formed brief or just the beginning of an idea, I’m always happy to start a conversation.",
  "$control__OWAAQQQ2f": "Los Angeles ’26",
  "$rect": {
    "x": -600,
    "y": -100,
    "width": 1200,
    "height": 200
  }
}
```

### Contact / Desktop / Page Content / Contact

```json
{
  "id": "bufwcrziR",
  "type": "FrameNode",
  "name": "Contact",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "64px 48px 120px 48px",
  "paddingBottom": "120px",
  "paddingLeft": "48px",
  "paddingRight": "48px",
  "paddingTop": "64px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": -600,
    "y": -100,
    "width": 1200,
    "height": 200
  }
}
```

Element order: 1. Row

### Contact / Desktop / Page Content / Contact / Row

```json
{
  "id": "dggqn9If7",
  "type": "FrameNode",
  "name": "Row",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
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
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": -600,
    "y": -100,
    "width": 1200,
    "height": 200
  }
}
```

Element order: 1. Details; 2. Form Panel

### Contact / Desktop / Page Content / Contact / Row / Details

```json
{
  "id": "RLJbouCXA",
  "type": "FrameNode",
  "name": "Details",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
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

Element order: 1. Contact Details; 2. Social Links

### Contact / Desktop / Page Content / Contact / Row / Details / Contact Details

```json
{
  "id": "LBgNLv5LX",
  "type": "FrameNode",
  "name": "Contact Details",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "collectionList": {
    "collection": "lb4Q2n33S",
    "repeatedDescendantId": "HjPN2nDX_"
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
  "rotation": "0deg",
  "rotateZ": "0deg",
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

Element order: 1. Contact Card

### Contact / Desktop / Page Content / Contact / Row / Details / Contact Details / Contact Card

```json
{
  "id": "HjPN2nDX_",
  "type": "ComponentInstanceNode",
  "name": "Contact Card",
  "$componentDisplayName": "Contact Card",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "paginationVariants": null,
  "component": "cQ1Gxf_Lz",
  "height": "176px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__fKj0mJ1jB": {
    "type": "reference",
    "id": "PvC8hsx01",
    "providerId": "LBgNLv5LX"
  },
  "$control__eMZtkE6zL": {
    "type": "reference",
    "id": "LeJ12h0Xw",
    "providerId": "LBgNLv5LX"
  },
  "$control__ePV4GEvwu": {
    "type": "reference",
    "id": "IrOL30HXQ",
    "providerId": "LBgNLv5LX"
  },
  "$control__kYDRMtRFv": {
    "type": "reference",
    "id": "T1jB87Aqg",
    "providerId": "LBgNLv5LX"
  },
  "$rect": {
    "x": -100,
    "y": -88,
    "width": 200,
    "height": 176
  }
}
```

### Contact / Desktop / Page Content / Contact / Row / Details / Social Links

```json
{
  "id": "jrfglps29",
  "type": "FrameNode",
  "name": "Social Links",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "gap": "14px",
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

Element order: 1. Label; 2. Social List

### Contact / Desktop / Page Content / Contact / Row / Details / Social Links / Label

```json
{
  "id": "tglHrTvIl",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Elsewhere",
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

### Contact / Desktop / Page Content / Contact / Row / Details / Social Links / Label / TextBlock

```json
{
  "id": "v:tglHrTvIl:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Contact / Desktop / Page Content / Contact / Row / Details / Social Links / Label / TextBlock / TextRun

```json
{
  "id": "v:tglHrTvIl:0:0",
  "type": "TextRun",
  "text": "Elsewhere",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Desktop / Page Content / Contact / Row / Details / Social Links / Social List

```json
{
  "id": "DdUHEXyL2",
  "type": "FrameNode",
  "name": "Social List",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "collectionList": {
    "collection": "HuBXaprlN",
    "repeatedDescendantId": "iz8nLiZSb"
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
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Social Row

### Contact / Desktop / Page Content / Contact / Row / Details / Social Links / Social List / Social Row

```json
{
  "id": "iz8nLiZSb",
  "type": "ComponentInstanceNode",
  "name": "Social Row",
  "$componentDisplayName": "Social Row",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "paginationVariants": null,
  "component": "Ze2J_mqGP",
  "height": "64px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__o29dAR2Wn": {
    "type": "reference",
    "id": "uqXiyBPYV",
    "providerId": "DdUHEXyL2"
  },
  "$control__PAoVjaO0_": {
    "type": "reference",
    "id": "IQZo69Q78",
    "providerId": "DdUHEXyL2"
  },
  "$control__i3cQeId0E": {
    "type": "reference",
    "id": "e1ijOoYlp",
    "providerId": "DdUHEXyL2"
  },
  "$rect": {
    "x": -100,
    "y": -32,
    "width": 200,
    "height": 64
  }
}
```

### Contact / Desktop / Page Content / Contact / Row / Form Panel

```json
{
  "id": "MmQAQyWIO",
  "type": "FrameNode",
  "name": "Form Panel",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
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
  "fill": "var(--token-XsaisJQki)",
  "gap": "28px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "36px",
  "paddingBottom": "36px",
  "paddingLeft": "36px",
  "paddingRight": "36px",
  "paddingTop": "36px",
  "position": "relative",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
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

Element order: 1. Form Heading; 2. Contact Form

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Form Heading

```json
{
  "id": "oUg9AYRPE",
  "type": "RichTextNode",
  "name": "Form Heading",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": "Tell me a little about your project.",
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

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Form Heading / TextBlock

```json
{
  "id": "v:oUg9AYRPE:0",
  "type": "TextBlock",
  "tag": "h3",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextRun

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Form Heading / TextBlock / TextRun

```json
{
  "id": "v:oUg9AYRPE:0:0",
  "type": "TextRun",
  "text": "Tell me a little about your project.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form

```json
{
  "id": "xyalriCFq",
  "type": "FrameNode",
  "name": "Contact Form",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "formSubmitButtonId": "RS5MBGznO",
  "gap": "16px",
  "height": "auto",
  "htmlTag": "form",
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
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Name Field; 2. Email Field; 3. Company / Brand (optional) Field; 4. What do you need? Field; 5. Budget Field; 6. Tell me about the project Field; 7. Submit Button

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Name Field

```json
{
  "id": "qd2lfJdnd",
  "type": "FrameNode",
  "name": "Name Field",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "gap": "8px",
  "height": "auto",
  "htmlTag": "label",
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

Element order: 1. Label; 2. Name

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Name Field / Label

```json
{
  "id": "h2mXNr71e",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Name",
  "userSelect": "none",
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

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Name Field / Label / TextBlock

```json
{
  "id": "v:h2mXNr71e:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Name Field / Label / TextBlock / TextRun

```json
{
  "id": "v:h2mXNr71e:0:0",
  "type": "TextRun",
  "text": "Name",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Name Field / Name

```json
{
  "id": "OO6ILYHT7",
  "type": "FormPlainTextInputNode",
  "name": "Name",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "border": "1px solid var(--token-hPXvCQU2Y)",
  "borderBottom": "1px",
  "borderLeft": "1px",
  "borderRight": "1px",
  "borderWidth": "1px",
  "borderTop": "1px",
  "fill": "var(--token-XsaisJQki)",
  "fontName": "Inter",
  "fontSize": "14px",
  "fontStyle": "normal",
  "fontWeight": 400,
  "letterSpacing": "0em",
  "lineHeight": "1.2em",
  "textColor": "rgba(153, 153, 153, 1)",
  "formInputFocusedBorder": "1px solid #111111",
  "formInputFocusedBorderColor": "#111111",
  "formInputFocusedBorderStyle": "solid",
  "formInputFocusedBorderWidth": 1,
  "formInputName": "Name",
  "formInputPlaceholder": "Your full name",
  "formInputPlaceholderColor": "#A6A6A1",
  "formInputRequired": true,
  "formTextInputType": "text",
  "height": "52px",
  "opacity": 1,
  "padding": "12px",
  "paddingBottom": "12px",
  "paddingLeft": "12px",
  "paddingRight": "12px",
  "paddingTop": "12px",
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
    "y": -26,
    "width": 200,
    "height": 52
  }
}
```

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Email Field

```json
{
  "id": "abjkZHcky",
  "type": "FrameNode",
  "name": "Email Field",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "gap": "8px",
  "height": "auto",
  "htmlTag": "label",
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

Element order: 1. Label; 2. Email

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Email Field / Label

```json
{
  "id": "kiBQc3liq",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Email",
  "userSelect": "none",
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

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Email Field / Label / TextBlock

```json
{
  "id": "v:kiBQc3liq:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Email Field / Label / TextBlock / TextRun

```json
{
  "id": "v:kiBQc3liq:0:0",
  "type": "TextRun",
  "text": "Email",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Email Field / Email

```json
{
  "id": "GG237LSKD",
  "type": "FormPlainTextInputNode",
  "name": "Email",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "border": "1px solid var(--token-hPXvCQU2Y)",
  "borderBottom": "1px",
  "borderLeft": "1px",
  "borderRight": "1px",
  "borderWidth": "1px",
  "borderTop": "1px",
  "fill": "var(--token-XsaisJQki)",
  "fontName": "Inter",
  "fontSize": "14px",
  "fontStyle": "normal",
  "fontWeight": 400,
  "letterSpacing": "0em",
  "lineHeight": "1.2em",
  "textColor": "rgba(153, 153, 153, 1)",
  "formInputFocusedBorder": "1px solid #111111",
  "formInputFocusedBorderColor": "#111111",
  "formInputFocusedBorderStyle": "solid",
  "formInputFocusedBorderWidth": 1,
  "formInputName": "Email",
  "formInputPlaceholder": "you@company.com",
  "formInputPlaceholderColor": "#A6A6A1",
  "formInputRequired": true,
  "formTextInputType": "email",
  "height": "52px",
  "opacity": 1,
  "padding": "12px",
  "paddingBottom": "12px",
  "paddingLeft": "12px",
  "paddingRight": "12px",
  "paddingTop": "12px",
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
    "y": -26,
    "width": 200,
    "height": 52
  }
}
```

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Company / Brand (optional) Field

```json
{
  "id": "oIJmlOLHg",
  "type": "FrameNode",
  "name": "Company / Brand (optional) Field",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "gap": "8px",
  "height": "auto",
  "htmlTag": "label",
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

Element order: 1. Label; 2. Company

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Company / Brand (optional) Field / Label

```json
{
  "id": "cbpsqP07C",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Company / Brand (optional)",
  "userSelect": "none",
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

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Company / Brand (optional) Field / Label / TextBlock

```json
{
  "id": "v:cbpsqP07C:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Company / Brand (optional) Field / Label / TextBlock / TextRun

```json
{
  "id": "v:cbpsqP07C:0:0",
  "type": "TextRun",
  "text": "Company / Brand (optional)",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Company / Brand (optional) Field / Company

```json
{
  "id": "MSaNQgxVW",
  "type": "FormPlainTextInputNode",
  "name": "Company",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "border": "1px solid var(--token-hPXvCQU2Y)",
  "borderBottom": "1px",
  "borderLeft": "1px",
  "borderRight": "1px",
  "borderWidth": "1px",
  "borderTop": "1px",
  "fill": "var(--token-XsaisJQki)",
  "fontName": "Inter",
  "fontSize": "14px",
  "fontStyle": "normal",
  "fontWeight": 400,
  "letterSpacing": "0em",
  "lineHeight": "1.2em",
  "textColor": "rgba(153, 153, 153, 1)",
  "formInputFocusedBorder": "1px solid #111111",
  "formInputFocusedBorderColor": "#111111",
  "formInputFocusedBorderStyle": "solid",
  "formInputFocusedBorderWidth": 1,
  "formInputName": "Company / Brand",
  "formInputPlaceholder": "Company or brand name",
  "formInputPlaceholderColor": "#A6A6A1",
  "formTextInputType": "text",
  "height": "52px",
  "opacity": 1,
  "padding": "12px",
  "paddingBottom": "12px",
  "paddingLeft": "12px",
  "paddingRight": "12px",
  "paddingTop": "12px",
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
    "y": -26,
    "width": 200,
    "height": 52
  }
}
```

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / What do you need? Field

```json
{
  "id": "N5dlwNN7z",
  "type": "FrameNode",
  "name": "What do you need? Field",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "gap": "8px",
  "height": "auto",
  "htmlTag": "label",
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

Element order: 1. Label; 2. Service

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / What do you need? Field / Label

```json
{
  "id": "G5N51z8X6",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "What do you need?",
  "userSelect": "none",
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

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / What do you need? Field / Label / TextBlock

```json
{
  "id": "v:G5N51z8X6:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / What do you need? Field / Label / TextBlock / TextRun

```json
{
  "id": "v:G5N51z8X6:0:0",
  "type": "TextRun",
  "text": "What do you need?",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / What do you need? Field / Service

```json
{
  "id": "cuUyn0RRd",
  "type": "FormSelectNode",
  "name": "Service",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "border": "1px solid var(--token-hPXvCQU2Y)",
  "borderBottom": "1px",
  "borderLeft": "1px",
  "borderRight": "1px",
  "borderWidth": "1px",
  "borderTop": "1px",
  "fill": "var(--token-XsaisJQki)",
  "fontName": "Inter",
  "fontSize": "14px",
  "fontStyle": "normal",
  "fontWeight": 400,
  "letterSpacing": "0em",
  "lineHeight": "1.2em",
  "textColor": "rgba(153, 153, 153, 1)",
  "formInputFocusedBorder": "1px solid #111111",
  "formInputFocusedBorderColor": "#111111",
  "formInputFocusedBorderStyle": "solid",
  "formInputFocusedBorderWidth": 1,
  "formInputIconColor": "rgba(153, 153, 153, 1)",
  "formInputName": "What do you need?",
  "formInputPlaceholderColor": "#A6A6A1",
  "formSelectOptions": [
    {
      "type": "option",
      "value": "Photography",
      "title": "Photography"
    },
    {
      "type": "option",
      "value": "Branding & Art Direction",
      "title": "Branding & Art Direction"
    },
    {
      "type": "option",
      "value": "Videography",
      "title": "Videography"
    },
    {
      "type": "option",
      "value": "Video Production",
      "title": "Video Production"
    },
    {
      "type": "option",
      "value": "Casting",
      "title": "Casting"
    },
    {
      "type": "option",
      "value": "Something Else",
      "title": "Something Else"
    }
  ],
  "height": "52px",
  "opacity": 1,
  "padding": "12px",
  "paddingBottom": "12px",
  "paddingLeft": "12px",
  "paddingRight": "12px",
  "paddingTop": "12px",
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
    "y": -26,
    "width": 200,
    "height": 52
  }
}
```

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Budget Field

```json
{
  "id": "fJjmtEKIX",
  "type": "FrameNode",
  "name": "Budget Field",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "gap": "8px",
  "height": "auto",
  "htmlTag": "label",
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

Element order: 1. Label; 2. Budget

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Budget Field / Label

```json
{
  "id": "TxUnT6aM7",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Budget",
  "userSelect": "none",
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

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Budget Field / Label / TextBlock

```json
{
  "id": "v:TxUnT6aM7:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Budget Field / Label / TextBlock / TextRun

```json
{
  "id": "v:TxUnT6aM7:0:0",
  "type": "TextRun",
  "text": "Budget",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Budget Field / Budget

```json
{
  "id": "im_5erS2I",
  "type": "FormSelectNode",
  "name": "Budget",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "border": "1px solid var(--token-hPXvCQU2Y)",
  "borderBottom": "1px",
  "borderLeft": "1px",
  "borderRight": "1px",
  "borderWidth": "1px",
  "borderTop": "1px",
  "fill": "var(--token-XsaisJQki)",
  "fontName": "Inter",
  "fontSize": "14px",
  "fontStyle": "normal",
  "fontWeight": 400,
  "letterSpacing": "0em",
  "lineHeight": "1.2em",
  "textColor": "rgba(153, 153, 153, 1)",
  "formInputFocusedBorder": "1px solid #111111",
  "formInputFocusedBorderColor": "#111111",
  "formInputFocusedBorderStyle": "solid",
  "formInputFocusedBorderWidth": 1,
  "formInputIconColor": "rgba(153, 153, 153, 1)",
  "formInputName": "Budget",
  "formInputPlaceholderColor": "#A6A6A1",
  "formSelectOptions": [
    {
      "type": "option",
      "value": "Under $1,000",
      "title": "Under $1,000"
    },
    {
      "type": "option",
      "value": "$1,000–$3,000",
      "title": "$1,000–$3,000"
    },
    {
      "type": "option",
      "value": "$3,000–$5,000",
      "title": "$3,000–$5,000"
    },
    {
      "type": "option",
      "value": "$5,000+",
      "title": "$5,000+"
    },
    {
      "type": "option",
      "value": "Let’s discuss",
      "title": "Let’s discuss"
    }
  ],
  "height": "52px",
  "opacity": 1,
  "padding": "12px",
  "paddingBottom": "12px",
  "paddingLeft": "12px",
  "paddingRight": "12px",
  "paddingTop": "12px",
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
    "y": -26,
    "width": 200,
    "height": 52
  }
}
```

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Tell me about the project Field

```json
{
  "id": "rHHbRNdTx",
  "type": "FrameNode",
  "name": "Tell me about the project Field",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "gap": "8px",
  "height": "auto",
  "htmlTag": "label",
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

Element order: 1. Label; 2. Project Details

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Tell me about the project Field / Label

```json
{
  "id": "ZIg84j3uF",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Tell me about the project",
  "userSelect": "none",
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

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Tell me about the project Field / Label / TextBlock

```json
{
  "id": "v:ZIg84j3uF:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Tell me about the project Field / Label / TextBlock / TextRun

```json
{
  "id": "v:ZIg84j3uF:0:0",
  "type": "TextRun",
  "text": "Tell me about the project",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Tell me about the project Field / Project Details

```json
{
  "id": "LnwiFWfv4",
  "type": "FormPlainTextInputNode",
  "name": "Project Details",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "border": "1px solid var(--token-hPXvCQU2Y)",
  "borderBottom": "1px",
  "borderLeft": "1px",
  "borderRight": "1px",
  "borderWidth": "1px",
  "borderTop": "1px",
  "fill": "var(--token-XsaisJQki)",
  "fontName": "Inter",
  "fontSize": "14px",
  "fontStyle": "normal",
  "fontWeight": 400,
  "letterSpacing": "0em",
  "lineHeight": "1.2em",
  "textColor": "rgba(153, 153, 153, 1)",
  "formInputFocusedBorder": "1px solid #111111",
  "formInputFocusedBorderColor": "#111111",
  "formInputFocusedBorderStyle": "solid",
  "formInputFocusedBorderWidth": 1,
  "formInputName": "Project details",
  "formInputPlaceholder": "Share the idea, timing and anything else that helps",
  "formInputPlaceholderColor": "#A6A6A1",
  "formInputRequired": true,
  "formTextInputType": "textarea",
  "height": "140px",
  "opacity": 1,
  "padding": "12px",
  "paddingBottom": "12px",
  "paddingLeft": "12px",
  "paddingRight": "12px",
  "paddingTop": "12px",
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
    "y": -70,
    "width": 200,
    "height": 140
  }
}
```

### Contact / Desktop / Page Content / Contact / Row / Form Panel / Contact Form / Submit Button

```json
{
  "id": "RS5MBGznO",
  "type": "ComponentInstanceNode",
  "name": "Submit Button",
  "$componentDisplayName": "Submit Button",
  "$groundNodeId": "mlADQNN8B",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "lgJDQkzkA",
  "paginationVariants": null,
  "component": "UTQ7nBdVw",
  "formButtonErrorVariant": "HUasPCe4w",
  "formButtonPendingVariant": "DR5Q7csEi",
  "formButtonSuccessVariant": "s8Su4GoTz",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "100%",
  "$control__AFNv33aBw": "Send your message",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### Contact / Tablet

```json
{
  "id": "TRg3SFBT3",
  "type": "FrameNode",
  "name": "Tablet",
  "$groundNodeId": "TRg3SFBT3",
  "$isReplica": true,
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "mlADQNN8B",
  "$scopeId": "lgJDQkzkA",
  "constraintsLocked": false,
  "fill": "#FFFFFF",
  "gap": "0px",
  "height": "2500px",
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
    "height": 2500
  }
}
```

Element order: 1. Page Content

### Contact / Tablet / Page Content

```json
{
  "id": "TRg3SFBT3B4zLabpih",
  "type": "FrameNode",
  "name": "Page Content",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "B4zLabpih",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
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
    "x": -405,
    "y": -100,
    "width": 810,
    "height": 200
  }
}
```

Element order: 1. Page Hero; 2. Contact

### Contact / Tablet / Page Content / Page Hero

```json
{
  "id": "TRg3SFBT3czM03TFnv",
  "type": "ComponentInstanceNode",
  "name": "Page Hero",
  "$componentDisplayName": "Page Hero",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "czM03TFnv",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "paginationVariants": null,
  "component": "UCwnLrzaO",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "100%",
  "$control__variant": "hpHGTCk4J",
  "$control__r9KF1QGnU": "Have a good one in mind?",
  "$control__naQZBO3HR": "LET’S MAKE",
  "$control__hDoHgyUNJ": "SOMETHING.",
  "$control__nxyACE3GJ": "Tell me what you’re imagining. Whether you have a fully formed brief or just the beginning of an idea, I’m always happy to start a conversation.",
  "$control__OWAAQQQ2f": "Los Angeles ’26",
  "$rect": {
    "x": -405,
    "y": -100,
    "width": 810,
    "height": 200
  }
}
```

### Contact / Tablet / Page Content / Contact

```json
{
  "id": "TRg3SFBT3bufwcrziR",
  "type": "FrameNode",
  "name": "Contact",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "bufwcrziR",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "48px 24px 96px 24px",
  "paddingBottom": "96px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "48px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": -405,
    "y": -100,
    "width": 810,
    "height": 200
  }
}
```

Element order: 1. Row

### Contact / Tablet / Page Content / Contact / Row

```json
{
  "id": "TRg3SFBT3dggqn9If7",
  "type": "FrameNode",
  "name": "Row",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "dggqn9If7",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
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
    "x": -405,
    "y": -100,
    "width": 810,
    "height": 200
  }
}
```

Element order: 1. Details; 2. Form Panel

### Contact / Tablet / Page Content / Contact / Row / Details

```json
{
  "id": "TRg3SFBT3RLJbouCXA",
  "type": "FrameNode",
  "name": "Details",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "RLJbouCXA",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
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

Element order: 1. Contact Details; 2. Social Links

### Contact / Tablet / Page Content / Contact / Row / Details / Contact Details

```json
{
  "id": "TRg3SFBT3LBgNLv5LX",
  "type": "FrameNode",
  "name": "Contact Details",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "LBgNLv5LX",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "collectionList": {
    "collection": "lb4Q2n33S",
    "repeatedDescendantId": "HjPN2nDX_"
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
  "rotation": "0deg",
  "rotateZ": "0deg",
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

Element order: 1. Contact Card

### Contact / Tablet / Page Content / Contact / Row / Details / Contact Details / Contact Card

```json
{
  "id": "TRg3SFBT3HjPN2nDX_",
  "type": "ComponentInstanceNode",
  "name": "Contact Card",
  "$componentDisplayName": "Contact Card",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "HjPN2nDX_",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "paginationVariants": null,
  "component": "cQ1Gxf_Lz",
  "height": "176px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__fKj0mJ1jB": {
    "type": "reference",
    "id": "PvC8hsx01",
    "providerId": "LBgNLv5LX"
  },
  "$control__eMZtkE6zL": {
    "type": "reference",
    "id": "LeJ12h0Xw",
    "providerId": "LBgNLv5LX"
  },
  "$control__ePV4GEvwu": {
    "type": "reference",
    "id": "IrOL30HXQ",
    "providerId": "LBgNLv5LX"
  },
  "$control__kYDRMtRFv": {
    "type": "reference",
    "id": "T1jB87Aqg",
    "providerId": "LBgNLv5LX"
  },
  "$rect": {
    "x": -100,
    "y": -88,
    "width": 200,
    "height": 176
  }
}
```

### Contact / Tablet / Page Content / Contact / Row / Details / Social Links

```json
{
  "id": "TRg3SFBT3jrfglps29",
  "type": "FrameNode",
  "name": "Social Links",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "jrfglps29",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "gap": "14px",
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

Element order: 1. Label; 2. Social List

### Contact / Tablet / Page Content / Contact / Row / Details / Social Links / Label

```json
{
  "id": "TRg3SFBT3tglHrTvIl",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "tglHrTvIl",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Elsewhere",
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

### Contact / Tablet / Page Content / Contact / Row / Details / Social Links / Label / TextBlock

```json
{
  "id": "v:TRg3SFBT3tglHrTvIl:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Contact / Tablet / Page Content / Contact / Row / Details / Social Links / Label / TextBlock / TextRun

```json
{
  "id": "v:TRg3SFBT3tglHrTvIl:0:0",
  "type": "TextRun",
  "text": "Elsewhere",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Tablet / Page Content / Contact / Row / Details / Social Links / Social List

```json
{
  "id": "TRg3SFBT3DdUHEXyL2",
  "type": "FrameNode",
  "name": "Social List",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "DdUHEXyL2",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "collectionList": {
    "collection": "HuBXaprlN",
    "repeatedDescendantId": "iz8nLiZSb"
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
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Social Row

### Contact / Tablet / Page Content / Contact / Row / Details / Social Links / Social List / Social Row

```json
{
  "id": "TRg3SFBT3iz8nLiZSb",
  "type": "ComponentInstanceNode",
  "name": "Social Row",
  "$componentDisplayName": "Social Row",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "iz8nLiZSb",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "paginationVariants": null,
  "component": "Ze2J_mqGP",
  "height": "64px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__o29dAR2Wn": {
    "type": "reference",
    "id": "uqXiyBPYV",
    "providerId": "DdUHEXyL2"
  },
  "$control__PAoVjaO0_": {
    "type": "reference",
    "id": "IQZo69Q78",
    "providerId": "DdUHEXyL2"
  },
  "$control__i3cQeId0E": {
    "type": "reference",
    "id": "e1ijOoYlp",
    "providerId": "DdUHEXyL2"
  },
  "$rect": {
    "x": -100,
    "y": -32,
    "width": 200,
    "height": 64
  }
}
```

### Contact / Tablet / Page Content / Contact / Row / Form Panel

```json
{
  "id": "TRg3SFBT3MmQAQyWIO",
  "type": "FrameNode",
  "name": "Form Panel",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "MmQAQyWIO",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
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
  "fill": "var(--token-XsaisJQki)",
  "gap": "28px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "36px",
  "paddingBottom": "36px",
  "paddingLeft": "36px",
  "paddingRight": "36px",
  "paddingTop": "36px",
  "position": "relative",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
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

Element order: 1. Form Heading; 2. Contact Form

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Form Heading

```json
{
  "id": "TRg3SFBT3oUg9AYRPE",
  "type": "RichTextNode",
  "name": "Form Heading",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "oUg9AYRPE",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": "Tell me a little about your project.",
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

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Form Heading / TextBlock

```json
{
  "id": "v:TRg3SFBT3oUg9AYRPE:0",
  "type": "TextBlock",
  "tag": "h3",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextRun

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Form Heading / TextBlock / TextRun

```json
{
  "id": "v:TRg3SFBT3oUg9AYRPE:0:0",
  "type": "TextRun",
  "text": "Tell me a little about your project.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form

```json
{
  "id": "TRg3SFBT3xyalriCFq",
  "type": "FrameNode",
  "name": "Contact Form",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "xyalriCFq",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "formSubmitButtonId": "RS5MBGznO",
  "gap": "16px",
  "height": "auto",
  "htmlTag": "form",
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
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Name Field; 2. Email Field; 3. Company / Brand (optional) Field; 4. What do you need? Field; 5. Budget Field; 6. Tell me about the project Field; 7. Submit Button

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Name Field

```json
{
  "id": "TRg3SFBT3qd2lfJdnd",
  "type": "FrameNode",
  "name": "Name Field",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "qd2lfJdnd",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "gap": "8px",
  "height": "auto",
  "htmlTag": "label",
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

Element order: 1. Label; 2. Name

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Name Field / Label

```json
{
  "id": "TRg3SFBT3h2mXNr71e",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "h2mXNr71e",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Name",
  "userSelect": "none",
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

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Name Field / Label / TextBlock

```json
{
  "id": "v:TRg3SFBT3h2mXNr71e:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Name Field / Label / TextBlock / TextRun

```json
{
  "id": "v:TRg3SFBT3h2mXNr71e:0:0",
  "type": "TextRun",
  "text": "Name",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Name Field / Name

```json
{
  "id": "TRg3SFBT3OO6ILYHT7",
  "type": "FormPlainTextInputNode",
  "name": "Name",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "OO6ILYHT7",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "border": "1px solid var(--token-hPXvCQU2Y)",
  "borderBottom": "1px",
  "borderLeft": "1px",
  "borderRight": "1px",
  "borderWidth": "1px",
  "borderTop": "1px",
  "fill": "var(--token-XsaisJQki)",
  "fontName": "Inter",
  "fontSize": "14px",
  "fontStyle": "normal",
  "fontWeight": 400,
  "letterSpacing": "0em",
  "lineHeight": "1.2em",
  "textColor": "rgba(153, 153, 153, 1)",
  "formInputFocusedBorder": "1px solid #111111",
  "formInputFocusedBorderColor": "#111111",
  "formInputFocusedBorderStyle": "solid",
  "formInputFocusedBorderWidth": 1,
  "formInputName": "Name",
  "formInputPlaceholder": "Your full name",
  "formInputPlaceholderColor": "#A6A6A1",
  "formInputRequired": true,
  "formTextInputType": "text",
  "height": "52px",
  "opacity": 1,
  "padding": "12px",
  "paddingBottom": "12px",
  "paddingLeft": "12px",
  "paddingRight": "12px",
  "paddingTop": "12px",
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
    "y": -26,
    "width": 200,
    "height": 52
  }
}
```

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Email Field

```json
{
  "id": "TRg3SFBT3abjkZHcky",
  "type": "FrameNode",
  "name": "Email Field",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "abjkZHcky",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "gap": "8px",
  "height": "auto",
  "htmlTag": "label",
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

Element order: 1. Label; 2. Email

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Email Field / Label

```json
{
  "id": "TRg3SFBT3kiBQc3liq",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "kiBQc3liq",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Email",
  "userSelect": "none",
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

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Email Field / Label / TextBlock

```json
{
  "id": "v:TRg3SFBT3kiBQc3liq:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Email Field / Label / TextBlock / TextRun

```json
{
  "id": "v:TRg3SFBT3kiBQc3liq:0:0",
  "type": "TextRun",
  "text": "Email",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Email Field / Email

```json
{
  "id": "TRg3SFBT3GG237LSKD",
  "type": "FormPlainTextInputNode",
  "name": "Email",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "GG237LSKD",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "border": "1px solid var(--token-hPXvCQU2Y)",
  "borderBottom": "1px",
  "borderLeft": "1px",
  "borderRight": "1px",
  "borderWidth": "1px",
  "borderTop": "1px",
  "fill": "var(--token-XsaisJQki)",
  "fontName": "Inter",
  "fontSize": "14px",
  "fontStyle": "normal",
  "fontWeight": 400,
  "letterSpacing": "0em",
  "lineHeight": "1.2em",
  "textColor": "rgba(153, 153, 153, 1)",
  "formInputFocusedBorder": "1px solid #111111",
  "formInputFocusedBorderColor": "#111111",
  "formInputFocusedBorderStyle": "solid",
  "formInputFocusedBorderWidth": 1,
  "formInputName": "Email",
  "formInputPlaceholder": "you@company.com",
  "formInputPlaceholderColor": "#A6A6A1",
  "formInputRequired": true,
  "formTextInputType": "email",
  "height": "52px",
  "opacity": 1,
  "padding": "12px",
  "paddingBottom": "12px",
  "paddingLeft": "12px",
  "paddingRight": "12px",
  "paddingTop": "12px",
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
    "y": -26,
    "width": 200,
    "height": 52
  }
}
```

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Company / Brand (optional) Field

```json
{
  "id": "TRg3SFBT3oIJmlOLHg",
  "type": "FrameNode",
  "name": "Company / Brand (optional) Field",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "oIJmlOLHg",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "gap": "8px",
  "height": "auto",
  "htmlTag": "label",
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

Element order: 1. Label; 2. Company

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Company / Brand (optional) Field / Label

```json
{
  "id": "TRg3SFBT3cbpsqP07C",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "cbpsqP07C",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Company / Brand (optional)",
  "userSelect": "none",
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

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Company / Brand (optional) Field / Label / TextBlock

```json
{
  "id": "v:TRg3SFBT3cbpsqP07C:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Company / Brand (optional) Field / Label / TextBlock / TextRun

```json
{
  "id": "v:TRg3SFBT3cbpsqP07C:0:0",
  "type": "TextRun",
  "text": "Company / Brand (optional)",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Company / Brand (optional) Field / Company

```json
{
  "id": "TRg3SFBT3MSaNQgxVW",
  "type": "FormPlainTextInputNode",
  "name": "Company",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "MSaNQgxVW",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "border": "1px solid var(--token-hPXvCQU2Y)",
  "borderBottom": "1px",
  "borderLeft": "1px",
  "borderRight": "1px",
  "borderWidth": "1px",
  "borderTop": "1px",
  "fill": "var(--token-XsaisJQki)",
  "fontName": "Inter",
  "fontSize": "14px",
  "fontStyle": "normal",
  "fontWeight": 400,
  "letterSpacing": "0em",
  "lineHeight": "1.2em",
  "textColor": "rgba(153, 153, 153, 1)",
  "formInputFocusedBorder": "1px solid #111111",
  "formInputFocusedBorderColor": "#111111",
  "formInputFocusedBorderStyle": "solid",
  "formInputFocusedBorderWidth": 1,
  "formInputName": "Company / Brand",
  "formInputPlaceholder": "Company or brand name",
  "formInputPlaceholderColor": "#A6A6A1",
  "formTextInputType": "text",
  "height": "52px",
  "opacity": 1,
  "padding": "12px",
  "paddingBottom": "12px",
  "paddingLeft": "12px",
  "paddingRight": "12px",
  "paddingTop": "12px",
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
    "y": -26,
    "width": 200,
    "height": 52
  }
}
```

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / What do you need? Field

```json
{
  "id": "TRg3SFBT3N5dlwNN7z",
  "type": "FrameNode",
  "name": "What do you need? Field",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "N5dlwNN7z",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "gap": "8px",
  "height": "auto",
  "htmlTag": "label",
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

Element order: 1. Label; 2. Service

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / What do you need? Field / Label

```json
{
  "id": "TRg3SFBT3G5N51z8X6",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "G5N51z8X6",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "What do you need?",
  "userSelect": "none",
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

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / What do you need? Field / Label / TextBlock

```json
{
  "id": "v:TRg3SFBT3G5N51z8X6:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / What do you need? Field / Label / TextBlock / TextRun

```json
{
  "id": "v:TRg3SFBT3G5N51z8X6:0:0",
  "type": "TextRun",
  "text": "What do you need?",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / What do you need? Field / Service

```json
{
  "id": "TRg3SFBT3cuUyn0RRd",
  "type": "FormSelectNode",
  "name": "Service",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "cuUyn0RRd",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "border": "1px solid var(--token-hPXvCQU2Y)",
  "borderBottom": "1px",
  "borderLeft": "1px",
  "borderRight": "1px",
  "borderWidth": "1px",
  "borderTop": "1px",
  "fill": "var(--token-XsaisJQki)",
  "fontName": "Inter",
  "fontSize": "14px",
  "fontStyle": "normal",
  "fontWeight": 400,
  "letterSpacing": "0em",
  "lineHeight": "1.2em",
  "textColor": "rgba(153, 153, 153, 1)",
  "formInputFocusedBorder": "1px solid #111111",
  "formInputFocusedBorderColor": "#111111",
  "formInputFocusedBorderStyle": "solid",
  "formInputFocusedBorderWidth": 1,
  "formInputIconColor": "rgba(153, 153, 153, 1)",
  "formInputName": "What do you need?",
  "formInputPlaceholderColor": "#A6A6A1",
  "formSelectOptions": [
    {
      "type": "option",
      "value": "Photography",
      "title": "Photography"
    },
    {
      "type": "option",
      "value": "Branding & Art Direction",
      "title": "Branding & Art Direction"
    },
    {
      "type": "option",
      "value": "Videography",
      "title": "Videography"
    },
    {
      "type": "option",
      "value": "Video Production",
      "title": "Video Production"
    },
    {
      "type": "option",
      "value": "Casting",
      "title": "Casting"
    },
    {
      "type": "option",
      "value": "Something Else",
      "title": "Something Else"
    }
  ],
  "height": "52px",
  "opacity": 1,
  "padding": "12px",
  "paddingBottom": "12px",
  "paddingLeft": "12px",
  "paddingRight": "12px",
  "paddingTop": "12px",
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
    "y": -26,
    "width": 200,
    "height": 52
  }
}
```

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Budget Field

```json
{
  "id": "TRg3SFBT3fJjmtEKIX",
  "type": "FrameNode",
  "name": "Budget Field",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "fJjmtEKIX",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "gap": "8px",
  "height": "auto",
  "htmlTag": "label",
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

Element order: 1. Label; 2. Budget

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Budget Field / Label

```json
{
  "id": "TRg3SFBT3TxUnT6aM7",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "TxUnT6aM7",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Budget",
  "userSelect": "none",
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

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Budget Field / Label / TextBlock

```json
{
  "id": "v:TRg3SFBT3TxUnT6aM7:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Budget Field / Label / TextBlock / TextRun

```json
{
  "id": "v:TRg3SFBT3TxUnT6aM7:0:0",
  "type": "TextRun",
  "text": "Budget",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Budget Field / Budget

```json
{
  "id": "TRg3SFBT3im_5erS2I",
  "type": "FormSelectNode",
  "name": "Budget",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "im_5erS2I",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "border": "1px solid var(--token-hPXvCQU2Y)",
  "borderBottom": "1px",
  "borderLeft": "1px",
  "borderRight": "1px",
  "borderWidth": "1px",
  "borderTop": "1px",
  "fill": "var(--token-XsaisJQki)",
  "fontName": "Inter",
  "fontSize": "14px",
  "fontStyle": "normal",
  "fontWeight": 400,
  "letterSpacing": "0em",
  "lineHeight": "1.2em",
  "textColor": "rgba(153, 153, 153, 1)",
  "formInputFocusedBorder": "1px solid #111111",
  "formInputFocusedBorderColor": "#111111",
  "formInputFocusedBorderStyle": "solid",
  "formInputFocusedBorderWidth": 1,
  "formInputIconColor": "rgba(153, 153, 153, 1)",
  "formInputName": "Budget",
  "formInputPlaceholderColor": "#A6A6A1",
  "formSelectOptions": [
    {
      "type": "option",
      "value": "Under $1,000",
      "title": "Under $1,000"
    },
    {
      "type": "option",
      "value": "$1,000–$3,000",
      "title": "$1,000–$3,000"
    },
    {
      "type": "option",
      "value": "$3,000–$5,000",
      "title": "$3,000–$5,000"
    },
    {
      "type": "option",
      "value": "$5,000+",
      "title": "$5,000+"
    },
    {
      "type": "option",
      "value": "Let’s discuss",
      "title": "Let’s discuss"
    }
  ],
  "height": "52px",
  "opacity": 1,
  "padding": "12px",
  "paddingBottom": "12px",
  "paddingLeft": "12px",
  "paddingRight": "12px",
  "paddingTop": "12px",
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
    "y": -26,
    "width": 200,
    "height": 52
  }
}
```

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Tell me about the project Field

```json
{
  "id": "TRg3SFBT3rHHbRNdTx",
  "type": "FrameNode",
  "name": "Tell me about the project Field",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "rHHbRNdTx",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "gap": "8px",
  "height": "auto",
  "htmlTag": "label",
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

Element order: 1. Label; 2. Project Details

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Tell me about the project Field / Label

```json
{
  "id": "TRg3SFBT3ZIg84j3uF",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "ZIg84j3uF",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Tell me about the project",
  "userSelect": "none",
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

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Tell me about the project Field / Label / TextBlock

```json
{
  "id": "v:TRg3SFBT3ZIg84j3uF:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Tell me about the project Field / Label / TextBlock / TextRun

```json
{
  "id": "v:TRg3SFBT3ZIg84j3uF:0:0",
  "type": "TextRun",
  "text": "Tell me about the project",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Tell me about the project Field / Project Details

```json
{
  "id": "TRg3SFBT3LnwiFWfv4",
  "type": "FormPlainTextInputNode",
  "name": "Project Details",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "LnwiFWfv4",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "border": "1px solid var(--token-hPXvCQU2Y)",
  "borderBottom": "1px",
  "borderLeft": "1px",
  "borderRight": "1px",
  "borderWidth": "1px",
  "borderTop": "1px",
  "fill": "var(--token-XsaisJQki)",
  "fontName": "Inter",
  "fontSize": "14px",
  "fontStyle": "normal",
  "fontWeight": 400,
  "letterSpacing": "0em",
  "lineHeight": "1.2em",
  "textColor": "rgba(153, 153, 153, 1)",
  "formInputFocusedBorder": "1px solid #111111",
  "formInputFocusedBorderColor": "#111111",
  "formInputFocusedBorderStyle": "solid",
  "formInputFocusedBorderWidth": 1,
  "formInputName": "Project details",
  "formInputPlaceholder": "Share the idea, timing and anything else that helps",
  "formInputPlaceholderColor": "#A6A6A1",
  "formInputRequired": true,
  "formTextInputType": "textarea",
  "height": "140px",
  "opacity": 1,
  "padding": "12px",
  "paddingBottom": "12px",
  "paddingLeft": "12px",
  "paddingRight": "12px",
  "paddingTop": "12px",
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
    "y": -70,
    "width": 200,
    "height": 140
  }
}
```

### Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Submit Button

```json
{
  "id": "TRg3SFBT3RS5MBGznO",
  "type": "ComponentInstanceNode",
  "name": "Submit Button",
  "$componentDisplayName": "Submit Button",
  "$groundNodeId": "TRg3SFBT3",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "RS5MBGznO",
  "$replicaId": "TRg3SFBT3",
  "$scopeId": "lgJDQkzkA",
  "paginationVariants": null,
  "component": "UTQ7nBdVw",
  "formButtonErrorVariant": "HUasPCe4w",
  "formButtonPendingVariant": "DR5Q7csEi",
  "formButtonSuccessVariant": "s8Su4GoTz",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "100%",
  "$control__AFNv33aBw": "Send your message",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### Contact / Phone

```json
{
  "id": "lfhgj9Wik",
  "type": "FrameNode",
  "name": "Phone",
  "$groundNodeId": "lfhgj9Wik",
  "$isReplica": true,
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "mlADQNN8B",
  "$scopeId": "lgJDQkzkA",
  "constraintsLocked": false,
  "fill": "#FFFFFF",
  "gap": "0px",
  "height": "2424px",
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
    "height": 2424
  }
}
```

Element order: 1. Page Content

### Contact / Phone / Page Content

```json
{
  "id": "lfhgj9WikB4zLabpih",
  "type": "FrameNode",
  "name": "Page Content",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "B4zLabpih",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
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

Element order: 1. Page Hero; 2. Contact

### Contact / Phone / Page Content / Page Hero

```json
{
  "id": "lfhgj9WikczM03TFnv",
  "type": "ComponentInstanceNode",
  "name": "Page Hero",
  "$componentDisplayName": "Page Hero",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "czM03TFnv",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "paginationVariants": null,
  "component": "UCwnLrzaO",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "100%",
  "$control__variant": "hpHGTCk4J",
  "$control__r9KF1QGnU": "Have a good one in mind?",
  "$control__naQZBO3HR": "LET’S MAKE",
  "$control__hDoHgyUNJ": "SOMETHING.",
  "$control__nxyACE3GJ": "Tell me what you’re imagining. Whether you have a fully formed brief or just the beginning of an idea, I’m always happy to start a conversation.",
  "$control__OWAAQQQ2f": "Los Angeles ’26",
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

### Contact / Phone / Page Content / Contact

```json
{
  "id": "lfhgj9WikbufwcrziR",
  "type": "FrameNode",
  "name": "Contact",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "bufwcrziR",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "40px 24px 72px 24px",
  "paddingBottom": "72px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "40px",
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

Element order: 1. Row

### Contact / Phone / Page Content / Contact / Row

```json
{
  "id": "lfhgj9Wikdggqn9If7",
  "type": "FrameNode",
  "name": "Row",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "dggqn9If7",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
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

Element order: 1. Details; 2. Form Panel

### Contact / Phone / Page Content / Contact / Row / Details

```json
{
  "id": "lfhgj9WikRLJbouCXA",
  "type": "FrameNode",
  "name": "Details",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "RLJbouCXA",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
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

Element order: 1. Contact Details; 2. Social Links

### Contact / Phone / Page Content / Contact / Row / Details / Contact Details

```json
{
  "id": "lfhgj9WikLBgNLv5LX",
  "type": "FrameNode",
  "name": "Contact Details",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "LBgNLv5LX",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "collectionList": {
    "collection": "lb4Q2n33S",
    "repeatedDescendantId": "HjPN2nDX_"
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
  "rotation": "0deg",
  "rotateZ": "0deg",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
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

Element order: 1. Contact Card

### Contact / Phone / Page Content / Contact / Row / Details / Contact Details / Contact Card

```json
{
  "id": "lfhgj9WikHjPN2nDX_",
  "type": "ComponentInstanceNode",
  "name": "Contact Card",
  "$componentDisplayName": "Contact Card",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "HjPN2nDX_",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "paginationVariants": null,
  "component": "cQ1Gxf_Lz",
  "height": "148px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__fKj0mJ1jB": {
    "type": "reference",
    "id": "PvC8hsx01",
    "providerId": "LBgNLv5LX"
  },
  "$control__eMZtkE6zL": {
    "type": "reference",
    "id": "LeJ12h0Xw",
    "providerId": "LBgNLv5LX"
  },
  "$control__ePV4GEvwu": {
    "type": "reference",
    "id": "IrOL30HXQ",
    "providerId": "LBgNLv5LX"
  },
  "$control__kYDRMtRFv": {
    "type": "reference",
    "id": "T1jB87Aqg",
    "providerId": "LBgNLv5LX"
  },
  "$rect": {
    "x": -100,
    "y": -74,
    "width": 200,
    "height": 148
  }
}
```

### Contact / Phone / Page Content / Contact / Row / Details / Social Links

```json
{
  "id": "lfhgj9Wikjrfglps29",
  "type": "FrameNode",
  "name": "Social Links",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "jrfglps29",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "gap": "14px",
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

Element order: 1. Label; 2. Social List

### Contact / Phone / Page Content / Contact / Row / Details / Social Links / Label

```json
{
  "id": "lfhgj9WiktglHrTvIl",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "tglHrTvIl",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Elsewhere",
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

### Contact / Phone / Page Content / Contact / Row / Details / Social Links / Label / TextBlock

```json
{
  "id": "v:lfhgj9WiktglHrTvIl:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Contact / Phone / Page Content / Contact / Row / Details / Social Links / Label / TextBlock / TextRun

```json
{
  "id": "v:lfhgj9WiktglHrTvIl:0:0",
  "type": "TextRun",
  "text": "Elsewhere",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Phone / Page Content / Contact / Row / Details / Social Links / Social List

```json
{
  "id": "lfhgj9WikDdUHEXyL2",
  "type": "FrameNode",
  "name": "Social List",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "DdUHEXyL2",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "collectionList": {
    "collection": "HuBXaprlN",
    "repeatedDescendantId": "iz8nLiZSb"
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
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Social Row

### Contact / Phone / Page Content / Contact / Row / Details / Social Links / Social List / Social Row

```json
{
  "id": "lfhgj9Wikiz8nLiZSb",
  "type": "ComponentInstanceNode",
  "name": "Social Row",
  "$componentDisplayName": "Social Row",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "iz8nLiZSb",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "paginationVariants": null,
  "component": "Ze2J_mqGP",
  "height": "64px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__o29dAR2Wn": {
    "type": "reference",
    "id": "uqXiyBPYV",
    "providerId": "DdUHEXyL2"
  },
  "$control__PAoVjaO0_": {
    "type": "reference",
    "id": "IQZo69Q78",
    "providerId": "DdUHEXyL2"
  },
  "$control__i3cQeId0E": {
    "type": "reference",
    "id": "e1ijOoYlp",
    "providerId": "DdUHEXyL2"
  },
  "$rect": {
    "x": -100,
    "y": -32,
    "width": 200,
    "height": 64
  }
}
```

### Contact / Phone / Page Content / Contact / Row / Form Panel

```json
{
  "id": "lfhgj9WikMmQAQyWIO",
  "type": "FrameNode",
  "name": "Form Panel",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "MmQAQyWIO",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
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
  "fill": "var(--token-XsaisJQki)",
  "gap": "28px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "24px 20px 24px 20px",
  "paddingBottom": "24px",
  "paddingLeft": "20px",
  "paddingRight": "20px",
  "paddingTop": "24px",
  "position": "relative",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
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

Element order: 1. Form Heading; 2. Contact Form

### Contact / Phone / Page Content / Contact / Row / Form Panel / Form Heading

```json
{
  "id": "lfhgj9WikoUg9AYRPE",
  "type": "RichTextNode",
  "name": "Form Heading",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "oUg9AYRPE",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": "Tell me a little about your project.",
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

### Contact / Phone / Page Content / Contact / Row / Form Panel / Form Heading / TextBlock

```json
{
  "id": "v:lfhgj9WikoUg9AYRPE:0",
  "type": "TextBlock",
  "tag": "h3",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextRun

### Contact / Phone / Page Content / Contact / Row / Form Panel / Form Heading / TextBlock / TextRun

```json
{
  "id": "v:lfhgj9WikoUg9AYRPE:0:0",
  "type": "TextRun",
  "text": "Tell me a little about your project.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form

```json
{
  "id": "lfhgj9WikxyalriCFq",
  "type": "FrameNode",
  "name": "Contact Form",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "xyalriCFq",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "formSubmitButtonId": "RS5MBGznO",
  "gap": "16px",
  "height": "auto",
  "htmlTag": "form",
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
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Name Field; 2. Email Field; 3. Company / Brand (optional) Field; 4. What do you need? Field; 5. Budget Field; 6. Tell me about the project Field; 7. Submit Button

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Name Field

```json
{
  "id": "lfhgj9Wikqd2lfJdnd",
  "type": "FrameNode",
  "name": "Name Field",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "qd2lfJdnd",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "gap": "8px",
  "height": "auto",
  "htmlTag": "label",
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

Element order: 1. Label; 2. Name

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Name Field / Label

```json
{
  "id": "lfhgj9Wikh2mXNr71e",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "h2mXNr71e",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Name",
  "userSelect": "none",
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

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Name Field / Label / TextBlock

```json
{
  "id": "v:lfhgj9Wikh2mXNr71e:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Name Field / Label / TextBlock / TextRun

```json
{
  "id": "v:lfhgj9Wikh2mXNr71e:0:0",
  "type": "TextRun",
  "text": "Name",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Name Field / Name

```json
{
  "id": "lfhgj9WikOO6ILYHT7",
  "type": "FormPlainTextInputNode",
  "name": "Name",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "OO6ILYHT7",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "border": "1px solid var(--token-hPXvCQU2Y)",
  "borderBottom": "1px",
  "borderLeft": "1px",
  "borderRight": "1px",
  "borderWidth": "1px",
  "borderTop": "1px",
  "fill": "var(--token-XsaisJQki)",
  "fontName": "Inter",
  "fontSize": "14px",
  "fontStyle": "normal",
  "fontWeight": 400,
  "letterSpacing": "0em",
  "lineHeight": "1.2em",
  "textColor": "rgba(153, 153, 153, 1)",
  "formInputFocusedBorder": "1px solid #111111",
  "formInputFocusedBorderColor": "#111111",
  "formInputFocusedBorderStyle": "solid",
  "formInputFocusedBorderWidth": 1,
  "formInputName": "Name",
  "formInputPlaceholder": "Your full name",
  "formInputPlaceholderColor": "#A6A6A1",
  "formInputRequired": true,
  "formTextInputType": "text",
  "height": "52px",
  "opacity": 1,
  "padding": "12px",
  "paddingBottom": "12px",
  "paddingLeft": "12px",
  "paddingRight": "12px",
  "paddingTop": "12px",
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
    "y": -26,
    "width": 200,
    "height": 52
  }
}
```

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Email Field

```json
{
  "id": "lfhgj9WikabjkZHcky",
  "type": "FrameNode",
  "name": "Email Field",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "abjkZHcky",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "gap": "8px",
  "height": "auto",
  "htmlTag": "label",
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

Element order: 1. Label; 2. Email

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Email Field / Label

```json
{
  "id": "lfhgj9WikkiBQc3liq",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "kiBQc3liq",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Email",
  "userSelect": "none",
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

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Email Field / Label / TextBlock

```json
{
  "id": "v:lfhgj9WikkiBQc3liq:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Email Field / Label / TextBlock / TextRun

```json
{
  "id": "v:lfhgj9WikkiBQc3liq:0:0",
  "type": "TextRun",
  "text": "Email",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Email Field / Email

```json
{
  "id": "lfhgj9WikGG237LSKD",
  "type": "FormPlainTextInputNode",
  "name": "Email",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "GG237LSKD",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "border": "1px solid var(--token-hPXvCQU2Y)",
  "borderBottom": "1px",
  "borderLeft": "1px",
  "borderRight": "1px",
  "borderWidth": "1px",
  "borderTop": "1px",
  "fill": "var(--token-XsaisJQki)",
  "fontName": "Inter",
  "fontSize": "14px",
  "fontStyle": "normal",
  "fontWeight": 400,
  "letterSpacing": "0em",
  "lineHeight": "1.2em",
  "textColor": "rgba(153, 153, 153, 1)",
  "formInputFocusedBorder": "1px solid #111111",
  "formInputFocusedBorderColor": "#111111",
  "formInputFocusedBorderStyle": "solid",
  "formInputFocusedBorderWidth": 1,
  "formInputName": "Email",
  "formInputPlaceholder": "you@company.com",
  "formInputPlaceholderColor": "#A6A6A1",
  "formInputRequired": true,
  "formTextInputType": "email",
  "height": "52px",
  "opacity": 1,
  "padding": "12px",
  "paddingBottom": "12px",
  "paddingLeft": "12px",
  "paddingRight": "12px",
  "paddingTop": "12px",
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
    "y": -26,
    "width": 200,
    "height": 52
  }
}
```

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Company / Brand (optional) Field

```json
{
  "id": "lfhgj9WikoIJmlOLHg",
  "type": "FrameNode",
  "name": "Company / Brand (optional) Field",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "oIJmlOLHg",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "gap": "8px",
  "height": "auto",
  "htmlTag": "label",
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

Element order: 1. Label; 2. Company

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Company / Brand (optional) Field / Label

```json
{
  "id": "lfhgj9WikcbpsqP07C",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "cbpsqP07C",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Company / Brand (optional)",
  "userSelect": "none",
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

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Company / Brand (optional) Field / Label / TextBlock

```json
{
  "id": "v:lfhgj9WikcbpsqP07C:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Company / Brand (optional) Field / Label / TextBlock / TextRun

```json
{
  "id": "v:lfhgj9WikcbpsqP07C:0:0",
  "type": "TextRun",
  "text": "Company / Brand (optional)",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Company / Brand (optional) Field / Company

```json
{
  "id": "lfhgj9WikMSaNQgxVW",
  "type": "FormPlainTextInputNode",
  "name": "Company",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "MSaNQgxVW",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "border": "1px solid var(--token-hPXvCQU2Y)",
  "borderBottom": "1px",
  "borderLeft": "1px",
  "borderRight": "1px",
  "borderWidth": "1px",
  "borderTop": "1px",
  "fill": "var(--token-XsaisJQki)",
  "fontName": "Inter",
  "fontSize": "14px",
  "fontStyle": "normal",
  "fontWeight": 400,
  "letterSpacing": "0em",
  "lineHeight": "1.2em",
  "textColor": "rgba(153, 153, 153, 1)",
  "formInputFocusedBorder": "1px solid #111111",
  "formInputFocusedBorderColor": "#111111",
  "formInputFocusedBorderStyle": "solid",
  "formInputFocusedBorderWidth": 1,
  "formInputName": "Company / Brand",
  "formInputPlaceholder": "Company or brand name",
  "formInputPlaceholderColor": "#A6A6A1",
  "formTextInputType": "text",
  "height": "52px",
  "opacity": 1,
  "padding": "12px",
  "paddingBottom": "12px",
  "paddingLeft": "12px",
  "paddingRight": "12px",
  "paddingTop": "12px",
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
    "y": -26,
    "width": 200,
    "height": 52
  }
}
```

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / What do you need? Field

```json
{
  "id": "lfhgj9WikN5dlwNN7z",
  "type": "FrameNode",
  "name": "What do you need? Field",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "N5dlwNN7z",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "gap": "8px",
  "height": "auto",
  "htmlTag": "label",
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

Element order: 1. Label; 2. Service

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / What do you need? Field / Label

```json
{
  "id": "lfhgj9WikG5N51z8X6",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "G5N51z8X6",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "What do you need?",
  "userSelect": "none",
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

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / What do you need? Field / Label / TextBlock

```json
{
  "id": "v:lfhgj9WikG5N51z8X6:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / What do you need? Field / Label / TextBlock / TextRun

```json
{
  "id": "v:lfhgj9WikG5N51z8X6:0:0",
  "type": "TextRun",
  "text": "What do you need?",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / What do you need? Field / Service

```json
{
  "id": "lfhgj9WikcuUyn0RRd",
  "type": "FormSelectNode",
  "name": "Service",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "cuUyn0RRd",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "border": "1px solid var(--token-hPXvCQU2Y)",
  "borderBottom": "1px",
  "borderLeft": "1px",
  "borderRight": "1px",
  "borderWidth": "1px",
  "borderTop": "1px",
  "fill": "var(--token-XsaisJQki)",
  "fontName": "Inter",
  "fontSize": "14px",
  "fontStyle": "normal",
  "fontWeight": 400,
  "letterSpacing": "0em",
  "lineHeight": "1.2em",
  "textColor": "rgba(153, 153, 153, 1)",
  "formInputFocusedBorder": "1px solid #111111",
  "formInputFocusedBorderColor": "#111111",
  "formInputFocusedBorderStyle": "solid",
  "formInputFocusedBorderWidth": 1,
  "formInputIconColor": "rgba(153, 153, 153, 1)",
  "formInputName": "What do you need?",
  "formInputPlaceholderColor": "#A6A6A1",
  "formSelectOptions": [
    {
      "type": "option",
      "value": "Photography",
      "title": "Photography"
    },
    {
      "type": "option",
      "value": "Branding & Art Direction",
      "title": "Branding & Art Direction"
    },
    {
      "type": "option",
      "value": "Videography",
      "title": "Videography"
    },
    {
      "type": "option",
      "value": "Video Production",
      "title": "Video Production"
    },
    {
      "type": "option",
      "value": "Casting",
      "title": "Casting"
    },
    {
      "type": "option",
      "value": "Something Else",
      "title": "Something Else"
    }
  ],
  "height": "52px",
  "opacity": 1,
  "padding": "12px",
  "paddingBottom": "12px",
  "paddingLeft": "12px",
  "paddingRight": "12px",
  "paddingTop": "12px",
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
    "y": -26,
    "width": 200,
    "height": 52
  }
}
```

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Budget Field

```json
{
  "id": "lfhgj9WikfJjmtEKIX",
  "type": "FrameNode",
  "name": "Budget Field",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "fJjmtEKIX",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "gap": "8px",
  "height": "auto",
  "htmlTag": "label",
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

Element order: 1. Label; 2. Budget

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Budget Field / Label

```json
{
  "id": "lfhgj9WikTxUnT6aM7",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "TxUnT6aM7",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Budget",
  "userSelect": "none",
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

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Budget Field / Label / TextBlock

```json
{
  "id": "v:lfhgj9WikTxUnT6aM7:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Budget Field / Label / TextBlock / TextRun

```json
{
  "id": "v:lfhgj9WikTxUnT6aM7:0:0",
  "type": "TextRun",
  "text": "Budget",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Budget Field / Budget

```json
{
  "id": "lfhgj9Wikim_5erS2I",
  "type": "FormSelectNode",
  "name": "Budget",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "im_5erS2I",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "border": "1px solid var(--token-hPXvCQU2Y)",
  "borderBottom": "1px",
  "borderLeft": "1px",
  "borderRight": "1px",
  "borderWidth": "1px",
  "borderTop": "1px",
  "fill": "var(--token-XsaisJQki)",
  "fontName": "Inter",
  "fontSize": "14px",
  "fontStyle": "normal",
  "fontWeight": 400,
  "letterSpacing": "0em",
  "lineHeight": "1.2em",
  "textColor": "rgba(153, 153, 153, 1)",
  "formInputFocusedBorder": "1px solid #111111",
  "formInputFocusedBorderColor": "#111111",
  "formInputFocusedBorderStyle": "solid",
  "formInputFocusedBorderWidth": 1,
  "formInputIconColor": "rgba(153, 153, 153, 1)",
  "formInputName": "Budget",
  "formInputPlaceholderColor": "#A6A6A1",
  "formSelectOptions": [
    {
      "type": "option",
      "value": "Under $1,000",
      "title": "Under $1,000"
    },
    {
      "type": "option",
      "value": "$1,000–$3,000",
      "title": "$1,000–$3,000"
    },
    {
      "type": "option",
      "value": "$3,000–$5,000",
      "title": "$3,000–$5,000"
    },
    {
      "type": "option",
      "value": "$5,000+",
      "title": "$5,000+"
    },
    {
      "type": "option",
      "value": "Let’s discuss",
      "title": "Let’s discuss"
    }
  ],
  "height": "52px",
  "opacity": 1,
  "padding": "12px",
  "paddingBottom": "12px",
  "paddingLeft": "12px",
  "paddingRight": "12px",
  "paddingTop": "12px",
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
    "y": -26,
    "width": 200,
    "height": 52
  }
}
```

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Tell me about the project Field

```json
{
  "id": "lfhgj9WikrHHbRNdTx",
  "type": "FrameNode",
  "name": "Tell me about the project Field",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "rHHbRNdTx",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "gap": "8px",
  "height": "auto",
  "htmlTag": "label",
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

Element order: 1. Label; 2. Project Details

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Tell me about the project Field / Label

```json
{
  "id": "lfhgj9WikZIg84j3uF",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "ZIg84j3uF",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Tell me about the project",
  "userSelect": "none",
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

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Tell me about the project Field / Label / TextBlock

```json
{
  "id": "v:lfhgj9WikZIg84j3uF:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Tell me about the project Field / Label / TextBlock / TextRun

```json
{
  "id": "v:lfhgj9WikZIg84j3uF:0:0",
  "type": "TextRun",
  "text": "Tell me about the project",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Tell me about the project Field / Project Details

```json
{
  "id": "lfhgj9WikLnwiFWfv4",
  "type": "FormPlainTextInputNode",
  "name": "Project Details",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "LnwiFWfv4",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "border": "1px solid var(--token-hPXvCQU2Y)",
  "borderBottom": "1px",
  "borderLeft": "1px",
  "borderRight": "1px",
  "borderWidth": "1px",
  "borderTop": "1px",
  "fill": "var(--token-XsaisJQki)",
  "fontName": "Inter",
  "fontSize": "14px",
  "fontStyle": "normal",
  "fontWeight": 400,
  "letterSpacing": "0em",
  "lineHeight": "1.2em",
  "textColor": "rgba(153, 153, 153, 1)",
  "formInputFocusedBorder": "1px solid #111111",
  "formInputFocusedBorderColor": "#111111",
  "formInputFocusedBorderStyle": "solid",
  "formInputFocusedBorderWidth": 1,
  "formInputName": "Project details",
  "formInputPlaceholder": "Share the idea, timing and anything else that helps",
  "formInputPlaceholderColor": "#A6A6A1",
  "formInputRequired": true,
  "formTextInputType": "textarea",
  "height": "140px",
  "opacity": 1,
  "padding": "12px",
  "paddingBottom": "12px",
  "paddingLeft": "12px",
  "paddingRight": "12px",
  "paddingTop": "12px",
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
    "y": -70,
    "width": 200,
    "height": 140
  }
}
```

### Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Submit Button

```json
{
  "id": "lfhgj9WikRS5MBGznO",
  "type": "ComponentInstanceNode",
  "name": "Submit Button",
  "$componentDisplayName": "Submit Button",
  "$groundNodeId": "lfhgj9Wik",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "RS5MBGznO",
  "$replicaId": "lfhgj9Wik",
  "$scopeId": "lgJDQkzkA",
  "paginationVariants": null,
  "component": "UTQ7nBdVw",
  "formButtonErrorVariant": "HUasPCe4w",
  "formButtonPendingVariant": "DR5Q7csEi",
  "formButtonSuccessVariant": "s8Su4GoTz",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "100%",
  "$control__AFNv33aBw": "Send your message",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

## Image containers

```json
[]
```

## Page asset references

```json
[]
```

## Interactions

```json
[
  {
    "path": "Contact / Desktop",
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
    "path": "Contact / Desktop / Page Content / Contact / Row / Details",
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
    "path": "Contact / Desktop / Page Content / Contact / Row / Form Panel",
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
    "path": "Contact / Tablet",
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
    "path": "Contact / Tablet / Page Content / Contact / Row / Details",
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
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel",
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
    "path": "Contact / Phone",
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
    "path": "Contact / Phone / Page Content / Contact / Row / Details",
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
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel",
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
  }
]
```

## Responsive effective-value differences

```json
[
  {
    "path": "Contact / Tablet",
    "original": "mlADQNN8B",
    "comparison": "against serialized primary",
    "differences": {
      "height": "2500px",
      "left": "1300px",
      "width": "810px"
    }
  },
  {
    "path": "Contact / Tablet / Page Content",
    "original": "B4zLabpih",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Page Hero",
    "original": "czM03TFnv",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact",
    "original": "bufwcrziR",
    "comparison": "against serialized primary",
    "differences": {
      "padding": "48px 24px 96px 24px",
      "paddingBottom": "96px",
      "paddingLeft": "24px",
      "paddingRight": "24px",
      "paddingTop": "48px"
    }
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row",
    "original": "dggqn9If7",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px",
      "stackDirection": "vertical"
    }
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Details",
    "original": "RLJbouCXA",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Details / Contact Details",
    "original": "LBgNLv5LX",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Details / Contact Details / Contact Card",
    "original": "HjPN2nDX_",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Details / Social Links",
    "original": "jrfglps29",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Details / Social Links / Label",
    "original": "tglHrTvIl",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Details / Social Links / Social List",
    "original": "DdUHEXyL2",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Details / Social Links / Social List / Social Row",
    "original": "iz8nLiZSb",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel",
    "original": "MmQAQyWIO",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel / Form Heading",
    "original": "oUg9AYRPE",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form",
    "original": "xyalriCFq",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Name Field",
    "original": "qd2lfJdnd",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Name Field / Label",
    "original": "h2mXNr71e",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Name Field / Name",
    "original": "OO6ILYHT7",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Email Field",
    "original": "abjkZHcky",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Email Field / Label",
    "original": "kiBQc3liq",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Email Field / Email",
    "original": "GG237LSKD",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Company / Brand (optional) Field",
    "original": "oIJmlOLHg",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Company / Brand (optional) Field / Label",
    "original": "cbpsqP07C",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Company / Brand (optional) Field / Company",
    "original": "MSaNQgxVW",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / What do you need? Field",
    "original": "N5dlwNN7z",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / What do you need? Field / Label",
    "original": "G5N51z8X6",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / What do you need? Field / Service",
    "original": "cuUyn0RRd",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Budget Field",
    "original": "fJjmtEKIX",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Budget Field / Label",
    "original": "TxUnT6aM7",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Budget Field / Budget",
    "original": "im_5erS2I",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Tell me about the project Field",
    "original": "rHHbRNdTx",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Tell me about the project Field / Label",
    "original": "ZIg84j3uF",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Tell me about the project Field / Project Details",
    "original": "LnwiFWfv4",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Tablet / Page Content / Contact / Row / Form Panel / Contact Form / Submit Button",
    "original": "RS5MBGznO",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone",
    "original": "mlADQNN8B",
    "comparison": "against serialized primary",
    "differences": {
      "height": "2424px",
      "left": "2210px",
      "width": "390px"
    }
  },
  {
    "path": "Contact / Phone / Page Content",
    "original": "B4zLabpih",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Page Hero",
    "original": "czM03TFnv",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact",
    "original": "bufwcrziR",
    "comparison": "against serialized primary",
    "differences": {
      "padding": "40px 24px 72px 24px",
      "paddingBottom": "72px",
      "paddingLeft": "24px",
      "paddingRight": "24px",
      "paddingTop": "40px"
    }
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row",
    "original": "dggqn9If7",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px",
      "stackDirection": "vertical"
    }
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Details",
    "original": "RLJbouCXA",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Details / Contact Details",
    "original": "LBgNLv5LX",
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
    "path": "Contact / Phone / Page Content / Contact / Row / Details / Contact Details / Contact Card",
    "original": "HjPN2nDX_",
    "comparison": "against serialized primary",
    "differences": {
      "height": "148px"
    }
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Details / Social Links",
    "original": "jrfglps29",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Details / Social Links / Label",
    "original": "tglHrTvIl",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Details / Social Links / Social List",
    "original": "DdUHEXyL2",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Details / Social Links / Social List / Social Row",
    "original": "iz8nLiZSb",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel",
    "original": "MmQAQyWIO",
    "comparison": "against serialized primary",
    "differences": {
      "padding": "24px 20px 24px 20px",
      "paddingBottom": "24px",
      "paddingLeft": "20px",
      "paddingRight": "20px",
      "paddingTop": "24px"
    }
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel / Form Heading",
    "original": "oUg9AYRPE",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form",
    "original": "xyalriCFq",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Name Field",
    "original": "qd2lfJdnd",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Name Field / Label",
    "original": "h2mXNr71e",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Name Field / Name",
    "original": "OO6ILYHT7",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Email Field",
    "original": "abjkZHcky",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Email Field / Label",
    "original": "kiBQc3liq",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Email Field / Email",
    "original": "GG237LSKD",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Company / Brand (optional) Field",
    "original": "oIJmlOLHg",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Company / Brand (optional) Field / Label",
    "original": "cbpsqP07C",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Company / Brand (optional) Field / Company",
    "original": "MSaNQgxVW",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / What do you need? Field",
    "original": "N5dlwNN7z",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / What do you need? Field / Label",
    "original": "G5N51z8X6",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / What do you need? Field / Service",
    "original": "cuUyn0RRd",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Budget Field",
    "original": "fJjmtEKIX",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Budget Field / Label",
    "original": "TxUnT6aM7",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Budget Field / Budget",
    "original": "im_5erS2I",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Tell me about the project Field",
    "original": "rHHbRNdTx",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Tell me about the project Field / Label",
    "original": "ZIg84j3uF",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Tell me about the project Field / Project Details",
    "original": "LnwiFWfv4",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Contact / Phone / Page Content / Contact / Row / Form Panel / Contact Form / Submit Button",
    "original": "RS5MBGznO",
    "comparison": "against serialized primary",
    "differences": {}
  }
]
```

## Submission and validation limitations

```json
[
  {
    "page": "Contact",
    "form": "xyalriCFq",
    "destinations": [],
    "antispam": {
      "mode": "basic",
      "filtering": "pass"
    }
  }
]
```

No submission destinations are configured. Runtime/browser validation messages and submission success are not verified. Exact input properties and button state variants are preserved in the page and shared component records.

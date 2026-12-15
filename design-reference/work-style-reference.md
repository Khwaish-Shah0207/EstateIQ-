# Virelune — Work complete style reference

Route: /work

Read with global-design-system.md for global tokens, shared components and limitations. All breakpoint descendants below are recorded independently. Stored dimensions and measured rectangles are distinct. Child order is listed explicitly. Unexposed margins and image defaults are unknown, not zero or centered by assumption.

## Breakpoints

```json
[
  {
    "id": "EKaGSuYHv",
    "name": "Desktop",
    "mediaQueryRange": "(min-width: 1200px)"
  },
  {
    "id": "iw_jmORuK",
    "name": "Tablet",
    "mediaQueryRange": "(min-width: 810px) and (max-width: 1199.98px)"
  },
  {
    "id": "N96AtwKZY",
    "name": "Phone",
    "mediaQueryRange": "(max-width: 809.98px)"
  }
]
```

## All page layers, dimensions and styling


### Work

```json
{
  "id": "BcsFhGGiC",
  "type": "WebPageNode",
  "name": "Work",
  "$breakpoints": [
    {
      "id": "EKaGSuYHv",
      "name": "Desktop",
      "mediaQueryRange": "(min-width: 1200px)"
    },
    {
      "id": "iw_jmORuK",
      "name": "Tablet",
      "mediaQueryRange": "(min-width: 810px) and (max-width: 1199.98px)"
    },
    {
      "id": "N96AtwKZY",
      "name": "Phone",
      "mediaQueryRange": "(max-width: 809.98px)"
    }
  ],
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$parentId": "sn7IXw6X9",
  "layoutTemplate": "Vu0Ckq4_t",
  "metadata": {
    "title": "Selected Work — Virelune Photography & Film",
    "description": "Explore selected photography, films, campaigns and creative collaborations by Virelune."
  },
  "path": "/work",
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

### Work / Desktop

```json
{
  "id": "EKaGSuYHv",
  "type": "FrameNode",
  "name": "Desktop",
  "$groundNodeId": "EKaGSuYHv",
  "$isPrimary": true,
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "BcsFhGGiC",
  "constraintsLocked": false,
  "fill": "#FFFFFF",
  "gap": "0px",
  "height": "3539px",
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
    "height": 3539
  }
}
```

Element order: 1. Page Content

### Work / Desktop / Page Content

```json
{
  "id": "AT7JnCC9O",
  "type": "FrameNode",
  "name": "Page Content",
  "$groundNodeId": "EKaGSuYHv",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "BcsFhGGiC",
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

Element order: 1. Page Hero; 2. Portfolio; 3. Closing CTA

### Work / Desktop / Page Content / Page Hero

```json
{
  "id": "qtdXki7UM",
  "type": "ComponentInstanceNode",
  "name": "Page Hero",
  "$componentDisplayName": "Page Hero",
  "$groundNodeId": "EKaGSuYHv",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "BcsFhGGiC",
  "paginationVariants": null,
  "component": "UCwnLrzaO",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "100%",
  "$control__r9KF1QGnU": "Selected projects",
  "$control__naQZBO3HR": "I make things",
  "$control__hDoHgyUNJ": "worth looking at.",
  "$control__nxyACE3GJ": "Photography, films and creative collaborations — a selection of recent work, experiments and stories made with good people.",
  "$control__OWAAQQQ2f": "(A few things I’ve worked on)",
  "$rect": {
    "x": -600,
    "y": -100,
    "width": 1200,
    "height": 200
  }
}
```

### Work / Desktop / Page Content / Portfolio

```json
{
  "id": "TkXej9Ax5",
  "type": "FrameNode",
  "name": "Portfolio",
  "$groundNodeId": "EKaGSuYHv",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "BcsFhGGiC",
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
    "x": -600,
    "y": -100,
    "width": 1200,
    "height": 200
  }
}
```

Element order: 1. Container

### Work / Desktop / Page Content / Portfolio / Container

```json
{
  "id": "s6vDHdwrU",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "EKaGSuYHv",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "BcsFhGGiC",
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
    "x": -600,
    "y": -100,
    "width": 1200,
    "height": 200
  }
}
```

Element order: 1. Project Grid

### Work / Desktop / Page Content / Portfolio / Container / Project Grid

```json
{
  "id": "lE9Tzx31Y",
  "type": "FrameNode",
  "name": "Project Grid",
  "$groundNodeId": "EKaGSuYHv",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "BcsFhGGiC",
  "collectionList": {
    "collection": "rQNH14Vb5",
    "repeatedDescendantId": "XOoAPyFCT"
  },
  "gap": "64px 32px",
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
    "x": -600,
    "y": -100,
    "width": 1200,
    "height": 200
  }
}
```

Element order: 1. Project Card

### Work / Desktop / Page Content / Portfolio / Container / Project Grid / Project Card

```json
{
  "id": "XOoAPyFCT",
  "type": "ComponentInstanceNode",
  "name": "Project Card",
  "$componentDisplayName": "Project Card",
  "$groundNodeId": "EKaGSuYHv",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "BcsFhGGiC",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 40,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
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
      "y": 40,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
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
  "component": "HfD4UTceF",
  "height": "680px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__variant": "IjKr3bg8a",
  "$control__l0Anr249N": {
    "type": "reference",
    "id": "B6cS9AHb_",
    "providerId": "lE9Tzx31Y"
  },
  "$control__DlS9yjX39": {
    "type": "reference",
    "id": "NqWce7cOX",
    "providerId": "lE9Tzx31Y"
  },
  "$control__Ex_k5jwHn": {
    "type": "reference",
    "id": "XUY07Hw_n",
    "providerId": "lE9Tzx31Y"
  },
  "$control__oCsXZKcNv": {
    "from": {
      "type": "reference",
      "id": "ZTHfrtvqW",
      "providerId": "lE9Tzx31Y"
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
      "providerId": "lE9Tzx31Y"
    }
  },
  "$control__D8kDp8Ri7": {
    "type": "reference",
    "id": "mLCEW7vhJ",
    "providerId": "lE9Tzx31Y"
  },
  "$rect": {
    "x": -100,
    "y": -340,
    "width": 200,
    "height": 680
  }
}
```

### Work / Desktop / Page Content / Closing CTA

```json
{
  "id": "k_I5znMaQ",
  "type": "ComponentInstanceNode",
  "name": "Closing CTA",
  "$componentDisplayName": "CTA Banner",
  "$groundNodeId": "EKaGSuYHv",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "BcsFhGGiC",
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
  "$control__jKr7WpvHk": "Your project",
  "$control__UBDK3HkVN": "could be next.",
  "$control__JKd8wZGpM": "Good ideas start with a conversation. Tell me what you’re working on.",
  "$control__EeXbLrktU": "Let’s collaborate",
  "$control__BFG5MXwIg": "/contact",
  "$rect": {
    "x": -600,
    "y": -100,
    "width": 1200,
    "height": 200
  }
}
```

### Work / Tablet

```json
{
  "id": "iw_jmORuK",
  "type": "FrameNode",
  "name": "Tablet",
  "$groundNodeId": "iw_jmORuK",
  "$isReplica": true,
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "EKaGSuYHv",
  "$scopeId": "BcsFhGGiC",
  "constraintsLocked": false,
  "fill": "#FFFFFF",
  "gap": "0px",
  "height": "2868px",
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
    "height": 2868
  }
}
```

Element order: 1. Page Content

### Work / Tablet / Page Content

```json
{
  "id": "iw_jmORuKAT7JnCC9O",
  "type": "FrameNode",
  "name": "Page Content",
  "$groundNodeId": "iw_jmORuK",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "AT7JnCC9O",
  "$replicaId": "iw_jmORuK",
  "$scopeId": "BcsFhGGiC",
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

Element order: 1. Page Hero; 2. Portfolio; 3. Closing CTA

### Work / Tablet / Page Content / Page Hero

```json
{
  "id": "iw_jmORuKqtdXki7UM",
  "type": "ComponentInstanceNode",
  "name": "Page Hero",
  "$componentDisplayName": "Page Hero",
  "$groundNodeId": "iw_jmORuK",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "qtdXki7UM",
  "$replicaId": "iw_jmORuK",
  "$scopeId": "BcsFhGGiC",
  "paginationVariants": null,
  "component": "UCwnLrzaO",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "100%",
  "$control__variant": "hpHGTCk4J",
  "$control__r9KF1QGnU": "Selected projects",
  "$control__naQZBO3HR": "I make things",
  "$control__hDoHgyUNJ": "worth looking at.",
  "$control__nxyACE3GJ": "Photography, films and creative collaborations — a selection of recent work, experiments and stories made with good people.",
  "$control__OWAAQQQ2f": "(A few things I’ve worked on)",
  "$rect": {
    "x": -405,
    "y": -100,
    "width": 810,
    "height": 200
  }
}
```

### Work / Tablet / Page Content / Portfolio

```json
{
  "id": "iw_jmORuKTkXej9Ax5",
  "type": "FrameNode",
  "name": "Portfolio",
  "$groundNodeId": "iw_jmORuK",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "TkXej9Ax5",
  "$replicaId": "iw_jmORuK",
  "$scopeId": "BcsFhGGiC",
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
    "x": -405,
    "y": -100,
    "width": 810,
    "height": 200
  }
}
```

Element order: 1. Container

### Work / Tablet / Page Content / Portfolio / Container

```json
{
  "id": "iw_jmORuKs6vDHdwrU",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "iw_jmORuK",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "s6vDHdwrU",
  "$replicaId": "iw_jmORuK",
  "$scopeId": "BcsFhGGiC",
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

Element order: 1. Project Grid

### Work / Tablet / Page Content / Portfolio / Container / Project Grid

```json
{
  "id": "iw_jmORuKlE9Tzx31Y",
  "type": "FrameNode",
  "name": "Project Grid",
  "$groundNodeId": "iw_jmORuK",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "lE9Tzx31Y",
  "$replicaId": "iw_jmORuK",
  "$scopeId": "BcsFhGGiC",
  "collectionList": {
    "collection": "rQNH14Vb5",
    "repeatedDescendantId": "XOoAPyFCT"
  },
  "gap": "40px 20px",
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
    "x": -405,
    "y": -100,
    "width": 810,
    "height": 200
  }
}
```

Element order: 1. Project Card

### Work / Tablet / Page Content / Portfolio / Container / Project Grid / Project Card

```json
{
  "id": "iw_jmORuKXOoAPyFCT",
  "type": "ComponentInstanceNode",
  "name": "Project Card",
  "$componentDisplayName": "Project Card",
  "$groundNodeId": "iw_jmORuK",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "XOoAPyFCT",
  "$replicaId": "iw_jmORuK",
  "$scopeId": "BcsFhGGiC",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 40,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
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
      "y": 40,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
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
  "component": "HfD4UTceF",
  "height": "560px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__variant": "IjKr3bg8a",
  "$control__l0Anr249N": {
    "type": "reference",
    "id": "B6cS9AHb_",
    "providerId": "lE9Tzx31Y"
  },
  "$control__DlS9yjX39": {
    "type": "reference",
    "id": "NqWce7cOX",
    "providerId": "lE9Tzx31Y"
  },
  "$control__Ex_k5jwHn": {
    "type": "reference",
    "id": "XUY07Hw_n",
    "providerId": "lE9Tzx31Y"
  },
  "$control__oCsXZKcNv": {
    "from": {
      "type": "reference",
      "id": "ZTHfrtvqW",
      "providerId": "lE9Tzx31Y"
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
      "providerId": "lE9Tzx31Y"
    }
  },
  "$control__D8kDp8Ri7": {
    "type": "reference",
    "id": "mLCEW7vhJ",
    "providerId": "lE9Tzx31Y"
  },
  "$rect": {
    "x": -100,
    "y": -280,
    "width": 200,
    "height": 560
  }
}
```

### Work / Tablet / Page Content / Closing CTA

```json
{
  "id": "iw_jmORuKk_I5znMaQ",
  "type": "ComponentInstanceNode",
  "name": "Closing CTA",
  "$componentDisplayName": "CTA Banner",
  "$groundNodeId": "iw_jmORuK",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "k_I5znMaQ",
  "$replicaId": "iw_jmORuK",
  "$scopeId": "BcsFhGGiC",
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
  "$control__jKr7WpvHk": "Your project",
  "$control__UBDK3HkVN": "could be next.",
  "$control__JKd8wZGpM": "Good ideas start with a conversation. Tell me what you’re working on.",
  "$control__EeXbLrktU": "Let’s collaborate",
  "$control__BFG5MXwIg": "/contact",
  "$rect": {
    "x": -405,
    "y": -100,
    "width": 810,
    "height": 200
  }
}
```

### Work / Phone

```json
{
  "id": "N96AtwKZY",
  "type": "FrameNode",
  "name": "Phone",
  "$groundNodeId": "N96AtwKZY",
  "$isReplica": true,
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "EKaGSuYHv",
  "$scopeId": "BcsFhGGiC",
  "constraintsLocked": false,
  "fill": "#FFFFFF",
  "gap": "0px",
  "height": "5300px",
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
    "height": 5300
  }
}
```

Element order: 1. Page Content

### Work / Phone / Page Content

```json
{
  "id": "N96AtwKZYAT7JnCC9O",
  "type": "FrameNode",
  "name": "Page Content",
  "$groundNodeId": "N96AtwKZY",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "AT7JnCC9O",
  "$replicaId": "N96AtwKZY",
  "$scopeId": "BcsFhGGiC",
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

Element order: 1. Page Hero; 2. Portfolio; 3. Closing CTA

### Work / Phone / Page Content / Page Hero

```json
{
  "id": "N96AtwKZYqtdXki7UM",
  "type": "ComponentInstanceNode",
  "name": "Page Hero",
  "$componentDisplayName": "Page Hero",
  "$groundNodeId": "N96AtwKZY",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "qtdXki7UM",
  "$replicaId": "N96AtwKZY",
  "$scopeId": "BcsFhGGiC",
  "paginationVariants": null,
  "component": "UCwnLrzaO",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "100%",
  "$control__variant": "hpHGTCk4J",
  "$control__r9KF1QGnU": "Selected projects",
  "$control__naQZBO3HR": "I make things",
  "$control__hDoHgyUNJ": "worth looking at.",
  "$control__nxyACE3GJ": "Photography, films and creative collaborations — a selection of recent work, experiments and stories made with good people.",
  "$control__OWAAQQQ2f": "(A few things I’ve worked on)",
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

### Work / Phone / Page Content / Portfolio

```json
{
  "id": "N96AtwKZYTkXej9Ax5",
  "type": "FrameNode",
  "name": "Portfolio",
  "$groundNodeId": "N96AtwKZY",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "TkXej9Ax5",
  "$replicaId": "N96AtwKZY",
  "$scopeId": "BcsFhGGiC",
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

### Work / Phone / Page Content / Portfolio / Container

```json
{
  "id": "N96AtwKZYs6vDHdwrU",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "N96AtwKZY",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "s6vDHdwrU",
  "$replicaId": "N96AtwKZY",
  "$scopeId": "BcsFhGGiC",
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

Element order: 1. Project Grid

### Work / Phone / Page Content / Portfolio / Container / Project Grid

```json
{
  "id": "N96AtwKZYlE9Tzx31Y",
  "type": "FrameNode",
  "name": "Project Grid",
  "$groundNodeId": "N96AtwKZY",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "lE9Tzx31Y",
  "$replicaId": "N96AtwKZY",
  "$scopeId": "BcsFhGGiC",
  "collectionList": {
    "collection": "rQNH14Vb5",
    "repeatedDescendantId": "XOoAPyFCT"
  },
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
  "width": "100%",
  "$rect": {
    "x": -195,
    "y": -100,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Project Card

### Work / Phone / Page Content / Portfolio / Container / Project Grid / Project Card

```json
{
  "id": "N96AtwKZYXOoAPyFCT",
  "type": "ComponentInstanceNode",
  "name": "Project Card",
  "$componentDisplayName": "Project Card",
  "$groundNodeId": "N96AtwKZY",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "XOoAPyFCT",
  "$replicaId": "N96AtwKZY",
  "$scopeId": "BcsFhGGiC",
  "appearEffect": {
    "trigger": "onInView",
    "threshold": 0.12,
    "replay": false,
    "enter": {
      "opacity": 0,
      "x": 0,
      "y": 40,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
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
      "y": 40,
      "scale": 1,
      "rotate": 0,
      "rotateX": 0,
      "rotateY": 0,
      "skewX": 0,
      "skewY": 0,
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
  "component": "HfD4UTceF",
  "height": "560px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__variant": "IjKr3bg8a",
  "$control__l0Anr249N": {
    "type": "reference",
    "id": "B6cS9AHb_",
    "providerId": "lE9Tzx31Y"
  },
  "$control__DlS9yjX39": {
    "type": "reference",
    "id": "NqWce7cOX",
    "providerId": "lE9Tzx31Y"
  },
  "$control__Ex_k5jwHn": {
    "type": "reference",
    "id": "XUY07Hw_n",
    "providerId": "lE9Tzx31Y"
  },
  "$control__oCsXZKcNv": {
    "from": {
      "type": "reference",
      "id": "ZTHfrtvqW",
      "providerId": "lE9Tzx31Y"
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
      "providerId": "lE9Tzx31Y"
    }
  },
  "$control__D8kDp8Ri7": {
    "type": "reference",
    "id": "mLCEW7vhJ",
    "providerId": "lE9Tzx31Y"
  },
  "$rect": {
    "x": -100,
    "y": -280,
    "width": 200,
    "height": 560
  }
}
```

### Work / Phone / Page Content / Closing CTA

```json
{
  "id": "N96AtwKZYk_I5znMaQ",
  "type": "ComponentInstanceNode",
  "name": "Closing CTA",
  "$componentDisplayName": "CTA Banner",
  "$groundNodeId": "N96AtwKZY",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "k_I5znMaQ",
  "$replicaId": "N96AtwKZY",
  "$scopeId": "BcsFhGGiC",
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
  "$control__jKr7WpvHk": "Your project",
  "$control__UBDK3HkVN": "could be next.",
  "$control__JKd8wZGpM": "Good ideas start with a conversation. Tell me what you’re working on.",
  "$control__EeXbLrktU": "Let’s collaborate",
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
    "path": "Work / Desktop",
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
    "path": "Work / Desktop / Page Content / Portfolio / Container / Project Grid / Project Card",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 40,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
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
          "y": 40,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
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
    "path": "Work / Desktop / Page Content / Closing CTA",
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
    "path": "Work / Tablet",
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
    "path": "Work / Tablet / Page Content / Portfolio / Container / Project Grid / Project Card",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 40,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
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
          "y": 40,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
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
    "path": "Work / Tablet / Page Content / Closing CTA",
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
    "path": "Work / Phone",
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
    "path": "Work / Phone / Page Content / Portfolio / Container / Project Grid / Project Card",
    "values": {
      "appearEffect": {
        "trigger": "onInView",
        "threshold": 0.12,
        "replay": false,
        "enter": {
          "opacity": 0,
          "x": 0,
          "y": 40,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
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
          "y": 40,
          "scale": 1,
          "rotate": 0,
          "rotateX": 0,
          "rotateY": 0,
          "skewX": 0,
          "skewY": 0,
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
    "path": "Work / Phone / Page Content / Closing CTA",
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
    "path": "Work / Tablet",
    "original": "EKaGSuYHv",
    "comparison": "against serialized primary",
    "differences": {
      "height": "2868px",
      "left": "1300px",
      "width": "810px"
    }
  },
  {
    "path": "Work / Tablet / Page Content",
    "original": "AT7JnCC9O",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Work / Tablet / Page Content / Page Hero",
    "original": "qtdXki7UM",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Work / Tablet / Page Content / Portfolio",
    "original": "TkXej9Ax5",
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
    "path": "Work / Tablet / Page Content / Portfolio / Container",
    "original": "s6vDHdwrU",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px"
    }
  },
  {
    "path": "Work / Tablet / Page Content / Portfolio / Container / Project Grid",
    "original": "lE9Tzx31Y",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px 20px"
    }
  },
  {
    "path": "Work / Tablet / Page Content / Portfolio / Container / Project Grid / Project Card",
    "original": "XOoAPyFCT",
    "comparison": "against serialized primary",
    "differences": {
      "height": "560px"
    }
  },
  {
    "path": "Work / Tablet / Page Content / Closing CTA",
    "original": "k_I5znMaQ",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Work / Phone",
    "original": "EKaGSuYHv",
    "comparison": "against serialized primary",
    "differences": {
      "height": "5300px",
      "left": "2210px",
      "width": "390px"
    }
  },
  {
    "path": "Work / Phone / Page Content",
    "original": "AT7JnCC9O",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Work / Phone / Page Content / Page Hero",
    "original": "qtdXki7UM",
    "comparison": "against serialized primary",
    "differences": {}
  },
  {
    "path": "Work / Phone / Page Content / Portfolio",
    "original": "TkXej9Ax5",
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
    "path": "Work / Phone / Page Content / Portfolio / Container",
    "original": "s6vDHdwrU",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px"
    }
  },
  {
    "path": "Work / Phone / Page Content / Portfolio / Container / Project Grid",
    "original": "lE9Tzx31Y",
    "comparison": "against serialized primary",
    "differences": {
      "gap": "40px",
      "layout": "stack",
      "stackAlignment": "start",
      "stackDirection": "vertical",
      "stackDistribution": "start",
      "stackWrapEnabled": false
    }
  },
  {
    "path": "Work / Phone / Page Content / Portfolio / Container / Project Grid / Project Card",
    "original": "XOoAPyFCT",
    "comparison": "against serialized primary",
    "differences": {
      "height": "560px"
    }
  },
  {
    "path": "Work / Phone / Page Content / Closing CTA",
    "original": "k_I5znMaQ",
    "comparison": "against serialized primary",
    "differences": {}
  }
]
```

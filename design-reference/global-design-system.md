# Virelune — global design system

## Inspection scope and precision

All six pages were inspected: Home, Work, Contact, About, 404 and the CMS Project Detail page. Also included: the Main Layout, all 15 local canvas components, 25 project style presets and six CMS collections. No design changes were made.

This reference reports recorded values, not estimates. JSON blocks preserve exact project properties and references. Unstated browser defaults are not asserted as exact values.

## Limitations and special loading requirements

- Font loading URLs, actual font binaries, @font-face declarations, hosting provider and live network requests are not exposed by this project inspection. Inter and Inter Display catalog definitions are available; this does not establish their runtime loading source.
- LED Dot is referenced by the Number and Display Number typography presets, but its font definition is unavailable. Its file, license, loading source and runtime fallback cannot be confirmed.
- Asset references are preserved exactly. A project asset reference is not a public CDN URL; public delivery URLs are not exposed here. Original names and intrinsic dimensions are reported only when embedded in the reference.
- Image object-fit/background-size defaults and unstated focal positions are not exposed. No cover/contain or center defaults have been invented.
- Missing properties mean not exposed or not explicitly stored, not zero, none or browser default. Margins are not exposed as independent layout settings; spacing is documented through actual padding, gaps and positioning.
- Measured rectangles are editor measurements at design breakpoint widths, not guarantees of production height or dimensions at every viewport. Stored height and measured height are separately retained.
- Replica serialization includes inherited effective values. Differences against the primary are value comparisons, not proof of explicitly authored overrides. Identical explicit overrides cannot be distinguished.
- Spring motion is preserved as spring parameters; it cannot be converted exactly to a CSS cubic-bezier curve. Auto-fit typography cannot be represented as a single fixed font size.
- Form runtime validation messages, browser-native error UI, network submission results, external component internals, and live published behavior have not been tested.
- Observed spacing and radius inventories are used values, not declared global spacing or radius tokens. Repeated literals are not promoted to tokens.
- Raw project records are design data, not Framer's compiled production CSS. Component controls, bindings, variants, hierarchy and exact recorded properties are retained for implementation.

## Global color tokens

| Token | Light | Dark |
|---|---|---|
| Primary | #111111 | Not defined; light value fallback |
| Secondary | #A6A6A1 | Not defined; light value fallback |
| Tertiary | #5C5C57 | Not defined; light value fallback |
| Background | #F7F6F2 | Not defined; light value fallback |
| Surface | #FFFFFF | Not defined; light value fallback |
| Accent | #D8F05E | Not defined; light value fallback |
| Accent Soft | #EFF29B | Not defined; light value fallback |
| Accent Mint | #C8F0BE | Not defined; light value fallback |
| Border | #E3E2DC | Not defined; light value fallback |
| On Dark Muted | #8C8C87 | Not defined; light value fallback |

## Typography presets

| Preset | Family | Weight | Desktop | Tablet | Phone | Line height | Letter spacing |
|---|---|---|---|---|---|---|---|
| H1 | Inter Display | 700 | 96px | 72px | 48px | 1em | -0.045em |
| H2 | Inter Display | 700 | 64px | 56px | 42px | 1.02em | -0.04em |
| H3 | Inter Display | 600 | 36px | 32px | 26px | 1.12em | -0.03em |
| H4 | Inter Display | 600 | 24px | 22px | 21px | 1.2em | -0.02em |
| H5 | Inter Display | 600 | 18px | 18px | 18px | 1.3em | -0.015em |
| Body Large | Inter | 500 | 18px | 17px | 16px | 1.5em | -0.012em |
| Body | Inter | 400 | 15px | 15px | 15px | 1.55em | -0.005em |
| Small | Inter | 500 | 13px | 13px | 13px | 1.4em | 0em |
| Label | Inter | 500 | 12px | 12px | 12px | 1.3em | 0.02em |
| Button | Inter | 600 | 12px | 12px | 12px | 1em | 0.03em |
| Number | LED Dot | 400 | 15px | 15px | 15px | 1.2em | 0em |
| Display Number | LED Dot | 400 | 30px | 30px | 30px | 1.1em | 0em |

Full presets, responsive thresholds, link states and text feature settings:

```json
[
  {
    "id": "FwLjtCwYX",
    "type": "ColorStyleTokenNode",
    "name": "Primary",
    "$parentId": "colorStyles",
    "light": "#111111",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "lNMLIMWSS",
    "type": "ColorStyleTokenNode",
    "name": "Secondary",
    "$parentId": "colorStyles",
    "light": "#A6A6A1",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "QnXqcgprQ",
    "type": "ColorStyleTokenNode",
    "name": "Tertiary",
    "$parentId": "colorStyles",
    "light": "#5C5C57",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "bT_SS4uim",
    "type": "ColorStyleTokenNode",
    "name": "Background",
    "$parentId": "colorStyles",
    "light": "#F7F6F2",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "XsaisJQki",
    "type": "ColorStyleTokenNode",
    "name": "Surface",
    "$parentId": "colorStyles",
    "light": "#FFFFFF",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "l0y2v46aE",
    "type": "ColorStyleTokenNode",
    "name": "Accent",
    "$parentId": "colorStyles",
    "light": "#D8F05E",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "E3qwCAZjj",
    "type": "ColorStyleTokenNode",
    "name": "Accent Soft",
    "$parentId": "colorStyles",
    "light": "#EFF29B",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "AWk56l6fJ",
    "type": "ColorStyleTokenNode",
    "name": "Accent Mint",
    "$parentId": "colorStyles",
    "light": "#C8F0BE",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "hPXvCQU2Y",
    "type": "ColorStyleTokenNode",
    "name": "Border",
    "$parentId": "colorStyles",
    "light": "#E3E2DC",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "EHfXQpf8f",
    "type": "ColorStyleTokenNode",
    "name": "On Dark Muted",
    "$parentId": "colorStyles",
    "light": "#8C8C87",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "UiuQhRpIJ",
    "type": "TextStylePresetNode",
    "name": "H1",
    "$parentId": "presets",
    "breakpoint": {
      "default": {
        "minWidth": "1200px",
        "fontSize": "96px",
        "letterSpacing": "-0.045em",
        "lineHeight": "1em",
        "paragraphSpacing": "20px"
      },
      "medium": {
        "minWidth": "810px",
        "fontSize": "72px",
        "letterSpacing": "-0.045em",
        "lineHeight": "1em",
        "paragraphSpacing": "20px"
      },
      "small": {
        "minWidth": "0px",
        "fontSize": "48px",
        "letterSpacing": "-0.045em",
        "lineHeight": "1em",
        "paragraphSpacing": "20px"
      }
    },
    "fontName": "Inter Display",
    "fontSize": "96px",
    "fontStyle": "normal",
    "fontWeight": 700,
    "letterSpacing": "-0.045em",
    "lineHeight": "1em",
    "openTypeFontFeatures": {
      "blwf": "on",
      "cv03": "on",
      "cv04": "on",
      "cv09": "on",
      "cv11": "on"
    },
    "textAlignment": "start",
    "textColor": "var(--token-FwLjtCwYX)",
    "textDecoration": "none",
    "textStrokeColor": "initial",
    "textStrokeWidth": "initial",
    "textTransform": "none",
    "paragraphSpacing": 20,
    "tag": "h1",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "VhzBv8nYF",
    "type": "TextStylePresetNode",
    "name": "H2",
    "$parentId": "presets",
    "breakpoint": {
      "default": {
        "minWidth": "1200px",
        "fontSize": "64px",
        "letterSpacing": "-0.04em",
        "lineHeight": "1.02em",
        "paragraphSpacing": "20px"
      },
      "medium": {
        "minWidth": "810px",
        "fontSize": "56px",
        "letterSpacing": "-0.04em",
        "lineHeight": "1.02em",
        "paragraphSpacing": "20px"
      },
      "small": {
        "minWidth": "0px",
        "fontSize": "42px",
        "letterSpacing": "-0.04em",
        "lineHeight": "1.02em",
        "paragraphSpacing": "20px"
      }
    },
    "fontName": "Inter Display",
    "fontSize": "64px",
    "fontStyle": "normal",
    "fontWeight": 700,
    "letterSpacing": "-0.04em",
    "lineHeight": "1.02em",
    "openTypeFontFeatures": {
      "blwf": "on",
      "cv03": "on",
      "cv04": "on",
      "cv09": "on",
      "cv11": "on"
    },
    "textAlignment": "start",
    "textColor": "var(--token-FwLjtCwYX)",
    "textDecoration": "none",
    "textStrokeColor": "initial",
    "textStrokeWidth": "initial",
    "textTransform": "none",
    "paragraphSpacing": 20,
    "tag": "h2",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "R92fyTC96",
    "type": "TextStylePresetNode",
    "name": "H3",
    "$parentId": "presets",
    "breakpoint": {
      "default": {
        "minWidth": "1200px",
        "fontSize": "36px",
        "letterSpacing": "-0.03em",
        "lineHeight": "1.12em",
        "paragraphSpacing": "20px"
      },
      "medium": {
        "minWidth": "810px",
        "fontSize": "32px",
        "letterSpacing": "-0.03em",
        "lineHeight": "1.12em",
        "paragraphSpacing": "20px"
      },
      "small": {
        "minWidth": "0px",
        "fontSize": "26px",
        "letterSpacing": "-0.03em",
        "lineHeight": "1.12em",
        "paragraphSpacing": "20px"
      }
    },
    "fontName": "Inter Display",
    "fontSize": "36px",
    "fontStyle": "normal",
    "fontWeight": 600,
    "letterSpacing": "-0.03em",
    "lineHeight": "1.12em",
    "openTypeFontFeatures": {
      "blwf": "on",
      "cv03": "on",
      "cv04": "on",
      "cv09": "on",
      "cv11": "on"
    },
    "textAlignment": "start",
    "textColor": "var(--token-FwLjtCwYX)",
    "textDecoration": "none",
    "textStrokeColor": "initial",
    "textStrokeWidth": "initial",
    "textTransform": "none",
    "paragraphSpacing": 20,
    "tag": "h3",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "AfvC8zQ62",
    "type": "TextStylePresetNode",
    "name": "H4",
    "$parentId": "presets",
    "breakpoint": {
      "default": {
        "minWidth": "1200px",
        "fontSize": "24px",
        "letterSpacing": "-0.02em",
        "lineHeight": "1.2em",
        "paragraphSpacing": "20px"
      },
      "medium": {
        "minWidth": "810px",
        "fontSize": "22px",
        "letterSpacing": "-0.02em",
        "lineHeight": "1.2em",
        "paragraphSpacing": "20px"
      },
      "small": {
        "minWidth": "0px",
        "fontSize": "21px",
        "letterSpacing": "-0.02em",
        "lineHeight": "1.2em",
        "paragraphSpacing": "20px"
      }
    },
    "fontName": "Inter Display",
    "fontSize": "24px",
    "fontStyle": "normal",
    "fontWeight": 600,
    "letterSpacing": "-0.02em",
    "lineHeight": "1.2em",
    "openTypeFontFeatures": {
      "blwf": "on",
      "cv03": "on",
      "cv04": "on",
      "cv09": "on",
      "cv11": "on"
    },
    "textAlignment": "start",
    "textColor": "var(--token-FwLjtCwYX)",
    "textDecoration": "none",
    "textStrokeColor": "initial",
    "textStrokeWidth": "initial",
    "textTransform": "none",
    "paragraphSpacing": 20,
    "tag": "h4",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "Ydd_Xeav7",
    "type": "TextStylePresetNode",
    "name": "H5",
    "$parentId": "presets",
    "breakpoint": {
      "default": {
        "minWidth": "0px",
        "fontSize": "18px",
        "letterSpacing": "-0.015em",
        "lineHeight": "1.3em",
        "paragraphSpacing": "20px"
      }
    },
    "fontName": "Inter Display",
    "fontSize": "18px",
    "fontStyle": "normal",
    "fontWeight": 600,
    "letterSpacing": "-0.015em",
    "lineHeight": "1.3em",
    "openTypeFontFeatures": {
      "blwf": "on",
      "cv03": "on",
      "cv04": "on",
      "cv09": "on",
      "cv11": "on"
    },
    "textAlignment": "start",
    "textColor": "var(--token-FwLjtCwYX)",
    "textDecoration": "none",
    "textStrokeColor": "initial",
    "textStrokeWidth": "initial",
    "textTransform": "none",
    "paragraphSpacing": 20,
    "tag": "h5",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "DZaFt2eiv",
    "type": "TextStylePresetNode",
    "name": "Body Large",
    "$parentId": "presets",
    "breakpoint": {
      "default": {
        "minWidth": "1200px",
        "fontSize": "18px",
        "letterSpacing": "-0.012em",
        "lineHeight": "1.5em",
        "paragraphSpacing": "20px"
      },
      "medium": {
        "minWidth": "810px",
        "fontSize": "17px",
        "letterSpacing": "-0.012em",
        "lineHeight": "1.5em",
        "paragraphSpacing": "20px"
      },
      "small": {
        "minWidth": "0px",
        "fontSize": "16px",
        "letterSpacing": "-0.012em",
        "lineHeight": "1.5em",
        "paragraphSpacing": "20px"
      }
    },
    "fontName": "Inter",
    "fontSize": "18px",
    "fontStyle": "normal",
    "fontWeight": 500,
    "letterSpacing": "-0.012em",
    "lineHeight": "1.5em",
    "openTypeFontFeatures": {
      "blwf": "on",
      "cv03": "on",
      "cv04": "on",
      "cv09": "on",
      "cv11": "on"
    },
    "textAlignment": "start",
    "textColor": "var(--token-FwLjtCwYX)",
    "textDecoration": "none",
    "textStrokeColor": "initial",
    "textStrokeWidth": "initial",
    "textTransform": "none",
    "paragraphSpacing": 20,
    "tag": "p",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "hr8BsBI0X",
    "type": "TextStylePresetNode",
    "name": "Body",
    "$parentId": "presets",
    "breakpoint": {
      "default": {
        "minWidth": "0px",
        "fontSize": "15px",
        "letterSpacing": "-0.005em",
        "lineHeight": "1.55em",
        "paragraphSpacing": "20px"
      }
    },
    "fontName": "Inter",
    "fontSize": "15px",
    "fontStyle": "normal",
    "fontWeight": 400,
    "letterSpacing": "-0.005em",
    "lineHeight": "1.55em",
    "openTypeFontFeatures": {
      "blwf": "on",
      "cv03": "on",
      "cv04": "on",
      "cv09": "on",
      "cv11": "on"
    },
    "textAlignment": "start",
    "textColor": "var(--token-FwLjtCwYX)",
    "textDecoration": "none",
    "textStrokeColor": "initial",
    "textStrokeWidth": "initial",
    "textTransform": "none",
    "paragraphSpacing": 20,
    "tag": "p",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "M_mSuo3mG",
    "type": "TextStylePresetNode",
    "name": "Small",
    "$parentId": "presets",
    "breakpoint": {
      "default": {
        "minWidth": "0px",
        "fontSize": "13px",
        "letterSpacing": "0em",
        "lineHeight": "1.4em",
        "paragraphSpacing": "20px"
      }
    },
    "fontName": "Inter",
    "fontSize": "13px",
    "fontStyle": "normal",
    "fontWeight": 500,
    "letterSpacing": "0em",
    "lineHeight": "1.4em",
    "openTypeFontFeatures": {
      "blwf": "on",
      "cv03": "on",
      "cv04": "on",
      "cv09": "on",
      "cv11": "on"
    },
    "textAlignment": "start",
    "textColor": "var(--token-FwLjtCwYX)",
    "textDecoration": "none",
    "textStrokeColor": "initial",
    "textStrokeWidth": "initial",
    "textTransform": "none",
    "paragraphSpacing": 20,
    "tag": "p",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "NScA5mGYn",
    "type": "TextStylePresetNode",
    "name": "Label",
    "$parentId": "presets",
    "breakpoint": {
      "default": {
        "minWidth": "0px",
        "fontSize": "12px",
        "letterSpacing": "0.02em",
        "lineHeight": "1.3em",
        "paragraphSpacing": "20px"
      }
    },
    "fontName": "Inter",
    "fontSize": "12px",
    "fontStyle": "normal",
    "fontWeight": 500,
    "letterSpacing": "0.02em",
    "lineHeight": "1.3em",
    "openTypeFontFeatures": {
      "blwf": "on",
      "cv03": "on",
      "cv04": "on",
      "cv09": "on",
      "cv11": "on"
    },
    "textAlignment": "start",
    "textColor": "var(--token-FwLjtCwYX)",
    "textDecoration": "none",
    "textStrokeColor": "initial",
    "textStrokeWidth": "initial",
    "textTransform": "uppercase",
    "paragraphSpacing": 20,
    "tag": "p",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "ShmdEC83C",
    "type": "TextStylePresetNode",
    "name": "Button",
    "$parentId": "presets",
    "breakpoint": {
      "default": {
        "minWidth": "0px",
        "fontSize": "12px",
        "letterSpacing": "0.03em",
        "lineHeight": "1em",
        "paragraphSpacing": "20px"
      }
    },
    "fontName": "Inter",
    "fontSize": "12px",
    "fontStyle": "normal",
    "fontWeight": 600,
    "letterSpacing": "0.03em",
    "lineHeight": "1em",
    "openTypeFontFeatures": {
      "blwf": "on",
      "cv03": "on",
      "cv04": "on",
      "cv09": "on",
      "cv11": "on"
    },
    "textAlignment": "start",
    "textColor": "var(--token-FwLjtCwYX)",
    "textDecoration": "none",
    "textStrokeColor": "initial",
    "textStrokeWidth": "initial",
    "textTransform": "uppercase",
    "paragraphSpacing": 20,
    "tag": "p",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "pssFAFhQB",
    "type": "TextStylePresetNode",
    "name": "Number",
    "$parentId": "presets",
    "breakpoint": {
      "default": {
        "minWidth": "0px",
        "fontSize": "15px",
        "letterSpacing": "0em",
        "lineHeight": "1.2em",
        "paragraphSpacing": "20px"
      }
    },
    "fontName": "LED Dot",
    "fontSize": "15px",
    "fontStyle": "normal",
    "fontWeight": 400,
    "letterSpacing": "0em",
    "lineHeight": "1.2em",
    "openTypeFontFeatures": {
      "blwf": "on",
      "cv03": "on",
      "cv04": "on",
      "cv09": "on",
      "cv11": "on"
    },
    "textAlignment": "start",
    "textColor": "var(--token-FwLjtCwYX)",
    "textDecoration": "none",
    "textStrokeColor": "initial",
    "textStrokeWidth": "initial",
    "textTransform": "none",
    "paragraphSpacing": 20,
    "tag": "p",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "rN6sqvcKi",
    "type": "TextStylePresetNode",
    "name": "Display Number",
    "$parentId": "presets",
    "breakpoint": {
      "default": {
        "minWidth": "0px",
        "fontSize": "30px",
        "letterSpacing": "0em",
        "lineHeight": "1.1em",
        "paragraphSpacing": "20px"
      }
    },
    "fontName": "LED Dot",
    "fontSize": "30px",
    "fontStyle": "normal",
    "fontWeight": 400,
    "letterSpacing": "0em",
    "lineHeight": "1.1em",
    "openTypeFontFeatures": {
      "blwf": "on",
      "cv03": "on",
      "cv04": "on",
      "cv09": "on",
      "cv11": "on"
    },
    "textAlignment": "start",
    "textColor": "var(--token-FwLjtCwYX)",
    "textDecoration": "none",
    "textStrokeColor": "initial",
    "textStrokeWidth": "initial",
    "textTransform": "none",
    "paragraphSpacing": 20,
    "tag": "p",
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "ENmqUKf24",
    "type": "LinkStylePresetNode",
    "name": "Nav Link",
    "$parentId": "presets",
    "link": {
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
    },
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "ypi3oalPp",
    "type": "LinkStylePresetNode",
    "name": "Footer Link",
    "$parentId": "presets",
    "link": {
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
    },
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  },
  {
    "id": "eavfxTRPv",
    "type": "LinkStylePresetNode",
    "name": "Logo Link",
    "$parentId": "presets",
    "link": {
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
    },
    "visible": false,
    "$rect": {
      "x": 0,
      "y": 0,
      "width": 0,
      "height": 0
    }
  }
]
```

## Observed spacing, radii, shadows, fonts and widths

These are exact observed values, not a newly declared token scale. Usage paths and per-layer values are in the JSON and page references.

### gap

```json
[
  "0px",
  "56px",
  "20px",
  "48px",
  "24px",
  "12px",
  "64px",
  "28px",
  "40px",
  "32px",
  "10px",
  "64px 32px",
  "40px 20px",
  "14px",
  "16px",
  "8px",
  "6px",
  "72px"
]
```
### width

```json
[
  "1200px",
  "100%",
  "620px",
  "640px",
  "1fr",
  "auto",
  "810px",
  "390px",
  "300px",
  "220px",
  "6px",
  "400px",
  "28px",
  "22px",
  "1104px",
  "560px",
  "100px",
  "64px",
  "132px",
  "342px",
  "352px",
  "170px",
  "700px",
  "500px"
]
```
### padding

```json
[
  "0px",
  "120px 48px 96px 48px",
  "8px 0px 0px 0px",
  "120px 48px 120px 48px",
  "0px 96px 0px 0px",
  "140px 0px 0px 0px",
  "140px 96px 0px 0px",
  "96px 24px 64px 24px",
  "96px 24px 96px 24px",
  "72px 0px 0px 0px",
  "72px 24px 72px 24px",
  "12px 16px 12px 16px",
  "64px 48px 120px 48px",
  "36px",
  "12px",
  "48px 24px 96px 24px",
  "40px 24px 72px 24px",
  "24px 20px 24px 20px",
  "150px 48px 120px 48px",
  "112px 24px 72px 24px",
  "150px 48px 48px 48px",
  "0px 48px 0px 48px",
  "96px 48px 96px 48px",
  "0px 48px 96px 48px",
  "32px",
  "80px 48px 120px 48px",
  "112px 24px 32px 24px",
  "0px 24px 0px 24px",
  "0px 24px 72px 24px",
  "56px 24px 72px 24px",
  "24px",
  "16px 22px 16px 22px",
  "6px 0px 6px 0px",
  "18px 22px 18px 22px",
  "12px 0px 20px 0px",
  "0px 0px 24px 0px",
  "176px 48px 64px 48px",
  "128px 24px 40px 24px",
  "140px 48px 140px 48px",
  "80px 24px 80px 24px",
  "16px 0px 0px 0px",
  "0px 16px 0px 16px",
  "28px",
  "16px",
  "20px",
  "24px 48px 24px 48px"
]
```
### paddingBottom

```json
[
  "0px",
  "96px",
  "120px",
  "64px",
  "72px",
  "12px",
  "36px",
  "24px",
  "48px",
  "32px",
  "16px",
  "6px",
  "18px",
  "20px",
  "40px",
  "140px",
  "80px",
  "28px"
]
```
### paddingLeft

```json
[
  "0px",
  "48px",
  "24px",
  "16px",
  "36px",
  "12px",
  "20px",
  "32px",
  "22px",
  "28px"
]
```
### paddingRight

```json
[
  "0px",
  "48px",
  "96px",
  "24px",
  "16px",
  "36px",
  "12px",
  "20px",
  "32px",
  "22px",
  "28px"
]
```
### paddingTop

```json
[
  "0px",
  "120px",
  "8px",
  "140px",
  "96px",
  "72px",
  "12px",
  "64px",
  "36px",
  "48px",
  "40px",
  "24px",
  "150px",
  "112px",
  "32px",
  "80px",
  "56px",
  "16px",
  "6px",
  "18px",
  "176px",
  "128px",
  "28px",
  "20px"
]
```
### radius

```json
[
  "50%",
  "8px",
  "12px",
  "1px",
  "2px"
]
```
### radiusBottomLeft

```json
[
  "50%",
  "8px",
  "12px",
  "1px",
  "2px"
]
```
### radiusBottomRight

```json
[
  "50%",
  "8px",
  "12px",
  "1px",
  "2px"
]
```
### radiusTopLeft

```json
[
  "50%",
  "8px",
  "12px",
  "1px",
  "2px"
]
```
### radiusTopRight

```json
[
  "50%",
  "8px",
  "12px",
  "1px",
  "2px"
]
```
### maxWidth

```json
[
  "1320px",
  "460px",
  "340px",
  "500px",
  "720px",
  "100%",
  "640px",
  "420px"
]
```
### fontName

```json
[
  "Inter Display",
  "Inter"
]
```
### fontSize

```json
[
  "auto-fit",
  "200px",
  "14px",
  "20px"
]
```
### fontWeight

```json
[
  400,
  700
]
```

## Global tokens versus local values

Color token references point to the global color definitions above. Text and link preset references point to reusable styles. Component definitions supply shared defaults; instance controls customize content or variants. Literal values on page layers are page-local unless inherited through the shared layout or a component. Responsive difference records in the JSON compare effective values; they do not establish authorship of explicit overrides.

## Shared layout and responsive structure


### Main Layout

```json
{
  "id": "Vu0Ckq4_t",
  "type": "LayoutTemplateNode",
  "name": "Main Layout",
  "$breakpoints": [
    {
      "id": "P8i5GY1iw",
      "name": "Desktop",
      "mediaQueryRange": "(min-width: 1200px)"
    },
    {
      "id": "RqofwlLub",
      "name": "Tablet",
      "mediaQueryRange": "(min-width: 810px) and (max-width: 1199.98px)"
    },
    {
      "id": "v2uHWrMkM",
      "name": "Phone",
      "mediaQueryRange": "(max-width: 809.98px)"
    }
  ],
  "$parentId": "sn7IXw6X9",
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

### Main Layout / Desktop

```json
{
  "id": "P8i5GY1iw",
  "type": "FrameNode",
  "name": "Desktop",
  "$groundNodeId": "P8i5GY1iw",
  "$isPrimary": true,
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "Vu0Ckq4_t",
  "constraintsLocked": false,
  "fill": "var(--token-bT_SS4uim)",
  "gap": "0px",
  "height": "6000px",
  "layout": "stack",
  "left": "0px",
  "opacity": 1,
  "overflow": "clip",
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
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
    "height": 6000
  }
}
```

Element order: 1. Navigation; 2. PlaceholderNode; 3. Footer

### Main Layout / Desktop / Navigation

```json
{
  "id": "yGl3zN9pr",
  "type": "ComponentInstanceNode",
  "name": "Navigation",
  "$componentDisplayName": "Navigation",
  "$groundNodeId": "P8i5GY1iw",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "Vu0Ckq4_t",
  "paginationVariants": null,
  "component": "FjwKCX06k",
  "constraintsLocked": false,
  "height": "auto",
  "left": "0px",
  "opacity": 1,
  "position": "fixed",
  "right": "0px",
  "top": "0px",
  "visible": true,
  "width": "100%",
  "zIndex": 10,
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1200,
    "height": 200
  }
}
```

### Main Layout / Desktop / PlaceholderNode

```json
{
  "id": "ZspebregQ",
  "type": "PlaceholderNode",
  "$groundNodeId": "P8i5GY1iw",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "Vu0Ckq4_t",
  "name": null,
  "position": "relative",
  "visible": true,
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 0,
    "height": 0
  }
}
```

### Main Layout / Desktop / Footer

```json
{
  "id": "Cw5NHdTFO",
  "type": "ComponentInstanceNode",
  "name": "Footer",
  "$componentDisplayName": "Footer",
  "$groundNodeId": "P8i5GY1iw",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "Vu0Ckq4_t",
  "paginationVariants": null,
  "component": "br_V8s3Zi",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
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

### Main Layout / Tablet

```json
{
  "id": "RqofwlLub",
  "type": "FrameNode",
  "name": "Tablet",
  "$groundNodeId": "RqofwlLub",
  "$isReplica": true,
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "P8i5GY1iw",
  "$scopeId": "Vu0Ckq4_t",
  "constraintsLocked": false,
  "fill": "var(--token-bT_SS4uim)",
  "gap": "0px",
  "height": "6000px",
  "layout": "stack",
  "left": "1300px",
  "opacity": 1,
  "overflow": "clip",
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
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
    "height": 6000
  }
}
```

Element order: 1. Navigation; 2. PlaceholderNode; 3. Footer

### Main Layout / Tablet / Navigation

```json
{
  "id": "RqofwlLubyGl3zN9pr",
  "type": "ComponentInstanceNode",
  "name": "Navigation",
  "$componentDisplayName": "Navigation",
  "$groundNodeId": "RqofwlLub",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "yGl3zN9pr",
  "$replicaId": "RqofwlLub",
  "$scopeId": "Vu0Ckq4_t",
  "paginationVariants": null,
  "component": "FjwKCX06k",
  "constraintsLocked": false,
  "height": "auto",
  "left": "0px",
  "opacity": 1,
  "position": "fixed",
  "right": "0px",
  "top": "0px",
  "visible": true,
  "width": "100%",
  "zIndex": 10,
  "$control__variant": "Q2CkI03qB",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 810,
    "height": 200
  }
}
```

### Main Layout / Tablet / PlaceholderNode

```json
{
  "id": "RqofwlLubZspebregQ",
  "type": "PlaceholderNode",
  "$groundNodeId": "RqofwlLub",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "ZspebregQ",
  "$replicaId": "RqofwlLub",
  "$scopeId": "Vu0Ckq4_t",
  "name": null,
  "position": "relative",
  "visible": true,
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 0,
    "height": 0
  }
}
```

### Main Layout / Tablet / Footer

```json
{
  "id": "RqofwlLubCw5NHdTFO",
  "type": "ComponentInstanceNode",
  "name": "Footer",
  "$componentDisplayName": "Footer",
  "$groundNodeId": "RqofwlLub",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "Cw5NHdTFO",
  "$replicaId": "RqofwlLub",
  "$scopeId": "Vu0Ckq4_t",
  "paginationVariants": null,
  "component": "br_V8s3Zi",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__variant": "KNIKQpXsC",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### Main Layout / Phone

```json
{
  "id": "v2uHWrMkM",
  "type": "FrameNode",
  "name": "Phone",
  "$groundNodeId": "v2uHWrMkM",
  "$isReplica": true,
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "P8i5GY1iw",
  "$scopeId": "Vu0Ckq4_t",
  "constraintsLocked": false,
  "fill": "var(--token-bT_SS4uim)",
  "gap": "0px",
  "height": "6000px",
  "layout": "stack",
  "left": "2210px",
  "opacity": 1,
  "overflow": "clip",
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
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
    "height": 6000
  }
}
```

Element order: 1. Navigation; 2. PlaceholderNode; 3. Footer

### Main Layout / Phone / Navigation

```json
{
  "id": "v2uHWrMkMyGl3zN9pr",
  "type": "ComponentInstanceNode",
  "name": "Navigation",
  "$componentDisplayName": "Navigation",
  "$groundNodeId": "v2uHWrMkM",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "yGl3zN9pr",
  "$replicaId": "v2uHWrMkM",
  "$scopeId": "Vu0Ckq4_t",
  "paginationVariants": null,
  "component": "FjwKCX06k",
  "constraintsLocked": false,
  "height": "auto",
  "left": "0px",
  "opacity": 1,
  "position": "fixed",
  "right": "0px",
  "top": "0px",
  "visible": true,
  "width": "100%",
  "zIndex": 10,
  "$control__variant": "Q2CkI03qB",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 390,
    "height": 200
  }
}
```

### Main Layout / Phone / PlaceholderNode

```json
{
  "id": "v2uHWrMkMZspebregQ",
  "type": "PlaceholderNode",
  "$groundNodeId": "v2uHWrMkM",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "ZspebregQ",
  "$replicaId": "v2uHWrMkM",
  "$scopeId": "Vu0Ckq4_t",
  "name": null,
  "position": "relative",
  "visible": true,
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 0,
    "height": 0
  }
}
```

### Main Layout / Phone / Footer

```json
{
  "id": "v2uHWrMkMCw5NHdTFO",
  "type": "ComponentInstanceNode",
  "name": "Footer",
  "$componentDisplayName": "Footer",
  "$groundNodeId": "v2uHWrMkM",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "Cw5NHdTFO",
  "$replicaId": "v2uHWrMkM",
  "$scopeId": "Vu0Ckq4_t",
  "paginationVariants": null,
  "component": "br_V8s3Zi",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$control__variant": "KNIKQpXsC",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

## Shared components — every variant and layer

Includes navigation, logo text, footer, buttons, text links, project cards, service cards, contact cards, social rows, section headers and page heroes. Every variant is documented separately; child order is preserved. Refer to instance controls in page references for the selected variant.


### Button

```json
{
  "id": "ZZhVRYocK",
  "type": "ComponentNode",
  "name": "Button",
  "$parentId": "sn7IXw6X9",
  "$variants": [
    {
      "id": "COn2RPbZR",
      "name": "Dark"
    },
    {
      "id": "eQGeyVM3h",
      "name": "Dark Hover"
    },
    {
      "id": "TbG__NySp",
      "name": "Light"
    },
    {
      "id": "u42aQqnWu",
      "name": "Light Hover"
    }
  ],
  "variables": [
    {
      "id": "wMOZQ0Xc6",
      "initialValue": "Explore my work",
      "name": "Label",
      "type": "string"
    },
    {
      "id": "VKhHbPbmf",
      "name": "Link",
      "type": "link"
    }
  ],
  "visible": false,
  "$control__wMOZQ0Xc6": "Explore my work",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 0,
    "height": 0
  }
}
```

Element order: 1. Dark; 2. Dark Hover; 3. Light; 4. Light Hover

### Button / Dark

```json
{
  "id": "COn2RPbZR",
  "type": "FrameNode",
  "name": "Dark",
  "$groundNodeId": "COn2RPbZR",
  "$isPrimary": true,
  "$scopeId": "ZZhVRYocK",
  "constraintsLocked": false,
  "cursor": "pointer",
  "fill": "var(--token-FwLjtCwYX)",
  "gap": "10px",
  "height": "auto",
  "layout": "stack",
  "left": "0px",
  "link": {
    "href": {
      "type": "reference",
      "id": "VKhHbPbmf",
      "providerId": "ZZhVRYocK"
    }
  },
  "opacity": 1,
  "overflow": "clip",
  "padding": "16px 22px 16px 22px",
  "paddingBottom": "16px",
  "paddingLeft": "22px",
  "paddingRight": "22px",
  "paddingTop": "16px",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "center",
  "stackWrapEnabled": false,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.35s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Dot; 2. Label

### Button / Dark / Dot

```json
{
  "id": "GBtH1dgjp",
  "type": "FrameNode",
  "name": "Dot",
  "$groundNodeId": "COn2RPbZR",
  "$scopeId": "ZZhVRYocK",
  "fill": "var(--token-l0y2v46aE)",
  "height": "6px",
  "opacity": 1,
  "position": "relative",
  "radius": "1px",
  "radiusBottomLeft": "1px",
  "radiusBottomRight": "1px",
  "radiusTopLeft": "1px",
  "radiusTopRight": "1px",
  "visible": true,
  "width": "6px",
  "$rect": {
    "x": -3,
    "y": -3,
    "width": 6,
    "height": 6
  }
}
```

### Button / Dark / Label

```json
{
  "id": "c_ng8T1C0",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "COn2RPbZR",
  "$scopeId": "ZZhVRYocK",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "ShmdEC83C",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "wMOZQ0Xc6",
    "providerId": "ZZhVRYocK"
  },
  "userSelect": "none",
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

### Button / Dark Hover

```json
{
  "id": "eQGeyVM3h",
  "type": "FrameNode",
  "name": "Dark Hover",
  "gesture": "hover",
  "$groundNodeId": "eQGeyVM3h",
  "$inheritsFrom": "COn2RPbZR",
  "$isReplica": true,
  "$originalId": "COn2RPbZR",
  "$scopeId": "ZZhVRYocK",
  "constraintsLocked": false,
  "cursor": "pointer",
  "fill": "var(--token-l0y2v46aE)",
  "gap": "10px",
  "height": "auto",
  "layout": "stack",
  "left": "0px",
  "link": {
    "href": {
      "type": "reference",
      "id": "VKhHbPbmf",
      "providerId": "ZZhVRYocK"
    }
  },
  "opacity": 1,
  "overflow": "clip",
  "padding": "16px 22px 16px 22px",
  "paddingBottom": "16px",
  "paddingLeft": "22px",
  "paddingRight": "22px",
  "paddingTop": "16px",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "center",
  "stackWrapEnabled": false,
  "top": "120px",
  "transition": {
    "type": "spring",
    "duration": "0.35s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 0,
    "y": 120,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Dot; 2. Label

### Button / Dark Hover / Dot

```json
{
  "id": "eQGeyVM3hGBtH1dgjp",
  "type": "FrameNode",
  "name": "Dot",
  "$groundNodeId": "eQGeyVM3h",
  "$originalId": "GBtH1dgjp",
  "$replicaId": "eQGeyVM3h",
  "$scopeId": "ZZhVRYocK",
  "fill": "var(--token-FwLjtCwYX)",
  "height": "6px",
  "opacity": 1,
  "position": "relative",
  "radius": "1px",
  "radiusBottomLeft": "1px",
  "radiusBottomRight": "1px",
  "radiusTopLeft": "1px",
  "radiusTopRight": "1px",
  "visible": true,
  "width": "6px",
  "$rect": {
    "x": -3,
    "y": -3,
    "width": 6,
    "height": 6
  }
}
```

### Button / Dark Hover / Label

```json
{
  "id": "eQGeyVM3hc_ng8T1C0",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "eQGeyVM3h",
  "$originalId": "c_ng8T1C0",
  "$replicaId": "eQGeyVM3h",
  "$scopeId": "ZZhVRYocK",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "ShmdEC83C",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "wMOZQ0Xc6",
    "providerId": "ZZhVRYocK"
  },
  "userSelect": "none",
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

### Button / Light

```json
{
  "id": "TbG__NySp",
  "type": "FrameNode",
  "name": "Light",
  "$groundNodeId": "TbG__NySp",
  "$isReplica": true,
  "$originalId": "COn2RPbZR",
  "$scopeId": "ZZhVRYocK",
  "constraintsLocked": false,
  "cursor": "pointer",
  "fill": "var(--token-XsaisJQki)",
  "gap": "10px",
  "height": "auto",
  "layout": "stack",
  "left": "300px",
  "link": {
    "href": {
      "type": "reference",
      "id": "VKhHbPbmf",
      "providerId": "ZZhVRYocK"
    }
  },
  "opacity": 1,
  "overflow": "clip",
  "padding": "16px 22px 16px 22px",
  "paddingBottom": "16px",
  "paddingLeft": "22px",
  "paddingRight": "22px",
  "paddingTop": "16px",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "center",
  "stackWrapEnabled": false,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.35s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 300,
    "y": 0,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Dot; 2. Label

### Button / Light / Dot

```json
{
  "id": "TbG__NySpGBtH1dgjp",
  "type": "FrameNode",
  "name": "Dot",
  "$groundNodeId": "TbG__NySp",
  "$originalId": "GBtH1dgjp",
  "$replicaId": "TbG__NySp",
  "$scopeId": "ZZhVRYocK",
  "fill": "var(--token-FwLjtCwYX)",
  "height": "6px",
  "opacity": 1,
  "position": "relative",
  "radius": "1px",
  "radiusBottomLeft": "1px",
  "radiusBottomRight": "1px",
  "radiusTopLeft": "1px",
  "radiusTopRight": "1px",
  "visible": true,
  "width": "6px",
  "$rect": {
    "x": -3,
    "y": -3,
    "width": 6,
    "height": 6
  }
}
```

### Button / Light / Label

```json
{
  "id": "TbG__NySpc_ng8T1C0",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "TbG__NySp",
  "$originalId": "c_ng8T1C0",
  "$replicaId": "TbG__NySp",
  "$scopeId": "ZZhVRYocK",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "ShmdEC83C",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "wMOZQ0Xc6",
    "providerId": "ZZhVRYocK"
  },
  "userSelect": "none",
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

### Button / Light Hover

```json
{
  "id": "u42aQqnWu",
  "type": "FrameNode",
  "name": "Light Hover",
  "gesture": "hover",
  "$groundNodeId": "u42aQqnWu",
  "$inheritsFrom": "TbG__NySp",
  "$isReplica": true,
  "$originalId": "COn2RPbZR",
  "$scopeId": "ZZhVRYocK",
  "constraintsLocked": false,
  "cursor": "pointer",
  "fill": "var(--token-l0y2v46aE)",
  "gap": "10px",
  "height": "auto",
  "layout": "stack",
  "left": "300px",
  "link": {
    "href": {
      "type": "reference",
      "id": "VKhHbPbmf",
      "providerId": "ZZhVRYocK"
    }
  },
  "opacity": 1,
  "overflow": "clip",
  "padding": "16px 22px 16px 22px",
  "paddingBottom": "16px",
  "paddingLeft": "22px",
  "paddingRight": "22px",
  "paddingTop": "16px",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "center",
  "stackWrapEnabled": false,
  "top": "120px",
  "transition": {
    "type": "spring",
    "duration": "0.35s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 300,
    "y": 120,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Dot; 2. Label

### Button / Light Hover / Dot

```json
{
  "id": "u42aQqnWuGBtH1dgjp",
  "type": "FrameNode",
  "name": "Dot",
  "$groundNodeId": "u42aQqnWu",
  "$originalId": "GBtH1dgjp",
  "$replicaId": "u42aQqnWu",
  "$scopeId": "ZZhVRYocK",
  "fill": "var(--token-FwLjtCwYX)",
  "height": "6px",
  "opacity": 1,
  "position": "relative",
  "radius": "1px",
  "radiusBottomLeft": "1px",
  "radiusBottomRight": "1px",
  "radiusTopLeft": "1px",
  "radiusTopRight": "1px",
  "visible": true,
  "width": "6px",
  "$rect": {
    "x": -3,
    "y": -3,
    "width": 6,
    "height": 6
  }
}
```

### Button / Light Hover / Label

```json
{
  "id": "u42aQqnWuc_ng8T1C0",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "u42aQqnWu",
  "$originalId": "c_ng8T1C0",
  "$replicaId": "u42aQqnWu",
  "$scopeId": "ZZhVRYocK",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "ShmdEC83C",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "wMOZQ0Xc6",
    "providerId": "ZZhVRYocK"
  },
  "userSelect": "none",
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


### Text Link

```json
{
  "id": "BpRdBCBEl",
  "type": "ComponentNode",
  "name": "Text Link",
  "$parentId": "sn7IXw6X9",
  "$variants": [
    {
      "id": "MzArU0MRT",
      "name": "Dark"
    },
    {
      "id": "lEvVEnbZL",
      "name": "Dark Hover"
    },
    {
      "id": "jasOPLiwg",
      "name": "Light"
    },
    {
      "id": "KFLe_8_6j",
      "name": "Light Hover"
    }
  ],
  "variables": [
    {
      "id": "hG62Ntt6I",
      "initialValue": "More about me",
      "name": "Label",
      "type": "string"
    },
    {
      "id": "KDG_Go05K",
      "name": "Link",
      "type": "link"
    }
  ],
  "visible": false,
  "$control__hG62Ntt6I": "More about me",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 0,
    "height": 0
  }
}
```

Element order: 1. Dark; 2. Dark Hover; 3. Light; 4. Light Hover

### Text Link / Dark

```json
{
  "id": "MzArU0MRT",
  "type": "FrameNode",
  "name": "Dark",
  "$groundNodeId": "MzArU0MRT",
  "$isPrimary": true,
  "$scopeId": "BpRdBCBEl",
  "borderBottom": "1px",
  "borderColor": "var(--token-FwLjtCwYX)",
  "borderLeft": "0px",
  "borderRight": "0px",
  "borderStyle": "solid",
  "borderTop": "0px",
  "constraintsLocked": false,
  "cursor": "pointer",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "left": "0px",
  "link": {
    "href": {
      "type": "reference",
      "id": "KDG_Go05K",
      "providerId": "BpRdBCBEl"
    }
  },
  "opacity": 1,
  "padding": "6px 0px 6px 0px",
  "paddingBottom": "6px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "6px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "center",
  "stackWrapEnabled": false,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.35s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Label

### Text Link / Dark / Label

```json
{
  "id": "yVuQUY3_t",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "MzArU0MRT",
  "$scopeId": "BpRdBCBEl",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "ShmdEC83C",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "hG62Ntt6I",
    "providerId": "BpRdBCBEl"
  },
  "userSelect": "none",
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

### Text Link / Dark Hover

```json
{
  "id": "lEvVEnbZL",
  "type": "FrameNode",
  "name": "Dark Hover",
  "gesture": "hover",
  "$groundNodeId": "lEvVEnbZL",
  "$inheritsFrom": "MzArU0MRT",
  "$isReplica": true,
  "$originalId": "MzArU0MRT",
  "$scopeId": "BpRdBCBEl",
  "borderBottom": "1px",
  "borderColor": "var(--token-lNMLIMWSS)",
  "borderLeft": "0px",
  "borderRight": "0px",
  "borderStyle": "solid",
  "borderTop": "0px",
  "constraintsLocked": false,
  "cursor": "pointer",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "left": "0px",
  "link": {
    "href": {
      "type": "reference",
      "id": "KDG_Go05K",
      "providerId": "BpRdBCBEl"
    }
  },
  "opacity": 1,
  "padding": "6px 0px 6px 0px",
  "paddingBottom": "6px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "6px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "center",
  "stackWrapEnabled": false,
  "top": "120px",
  "transition": {
    "type": "spring",
    "duration": "0.35s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 0,
    "y": 120,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Label

### Text Link / Dark Hover / Label

```json
{
  "id": "lEvVEnbZLyVuQUY3_t",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "lEvVEnbZL",
  "$originalId": "yVuQUY3_t",
  "$replicaId": "lEvVEnbZL",
  "$scopeId": "BpRdBCBEl",
  "textColor": "var(--token-lNMLIMWSS)",
  "textStylePreset": "ShmdEC83C",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "hG62Ntt6I",
    "providerId": "BpRdBCBEl"
  },
  "userSelect": "none",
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

### Text Link / Light

```json
{
  "id": "jasOPLiwg",
  "type": "FrameNode",
  "name": "Light",
  "$groundNodeId": "jasOPLiwg",
  "$isReplica": true,
  "$originalId": "MzArU0MRT",
  "$scopeId": "BpRdBCBEl",
  "borderBottom": "1px",
  "borderColor": "var(--token-XsaisJQki)",
  "borderLeft": "0px",
  "borderRight": "0px",
  "borderStyle": "solid",
  "borderTop": "0px",
  "constraintsLocked": false,
  "cursor": "pointer",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "left": "300px",
  "link": {
    "href": {
      "type": "reference",
      "id": "KDG_Go05K",
      "providerId": "BpRdBCBEl"
    }
  },
  "opacity": 1,
  "padding": "6px 0px 6px 0px",
  "paddingBottom": "6px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "6px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "center",
  "stackWrapEnabled": false,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.35s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 300,
    "y": 0,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Label

### Text Link / Light / Label

```json
{
  "id": "jasOPLiwgyVuQUY3_t",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "jasOPLiwg",
  "$originalId": "yVuQUY3_t",
  "$replicaId": "jasOPLiwg",
  "$scopeId": "BpRdBCBEl",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "ShmdEC83C",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "hG62Ntt6I",
    "providerId": "BpRdBCBEl"
  },
  "userSelect": "none",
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

### Text Link / Light Hover

```json
{
  "id": "KFLe_8_6j",
  "type": "FrameNode",
  "name": "Light Hover",
  "gesture": "hover",
  "$groundNodeId": "KFLe_8_6j",
  "$inheritsFrom": "jasOPLiwg",
  "$isReplica": true,
  "$originalId": "MzArU0MRT",
  "$scopeId": "BpRdBCBEl",
  "borderBottom": "1px",
  "borderColor": "var(--token-l0y2v46aE)",
  "borderLeft": "0px",
  "borderRight": "0px",
  "borderStyle": "solid",
  "borderTop": "0px",
  "constraintsLocked": false,
  "cursor": "pointer",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "left": "300px",
  "link": {
    "href": {
      "type": "reference",
      "id": "KDG_Go05K",
      "providerId": "BpRdBCBEl"
    }
  },
  "opacity": 1,
  "padding": "6px 0px 6px 0px",
  "paddingBottom": "6px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "6px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "center",
  "stackWrapEnabled": false,
  "top": "120px",
  "transition": {
    "type": "spring",
    "duration": "0.35s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "auto",
  "$rect": {
    "x": 300,
    "y": 120,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Label

### Text Link / Light Hover / Label

```json
{
  "id": "KFLe_8_6jyVuQUY3_t",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "KFLe_8_6j",
  "$originalId": "yVuQUY3_t",
  "$replicaId": "KFLe_8_6j",
  "$scopeId": "BpRdBCBEl",
  "textColor": "var(--token-l0y2v46aE)",
  "textStylePreset": "ShmdEC83C",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "hG62Ntt6I",
    "providerId": "BpRdBCBEl"
  },
  "userSelect": "none",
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


### Submit Button

```json
{
  "id": "UTQ7nBdVw",
  "type": "ComponentNode",
  "name": "Submit Button",
  "$parentId": "sn7IXw6X9",
  "$variants": [
    {
      "id": "qsBbiwN3p",
      "name": "Default"
    },
    {
      "id": "H8n2cSLpf",
      "name": "Hover"
    },
    {
      "id": "DR5Q7csEi",
      "name": "Loading"
    },
    {
      "id": "s8Su4GoTz",
      "name": "Success"
    },
    {
      "id": "HUasPCe4w",
      "name": "Error"
    }
  ],
  "variables": [
    {
      "id": "AFNv33aBw",
      "initialValue": "Send your message",
      "name": "Label",
      "type": "string"
    }
  ],
  "visible": false,
  "$control__AFNv33aBw": "Send your message",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 0,
    "height": 0
  }
}
```

Element order: 1. Default; 2. Hover; 3. Loading; 4. Success; 5. Error

### Submit Button / Default

```json
{
  "id": "qsBbiwN3p",
  "type": "FrameNode",
  "name": "Default",
  "$groundNodeId": "qsBbiwN3p",
  "$isPrimary": true,
  "$scopeId": "UTQ7nBdVw",
  "constraintsLocked": false,
  "cursor": "pointer",
  "fill": "var(--token-FwLjtCwYX)",
  "gap": "10px",
  "height": "auto",
  "htmlTag": "button",
  "layout": "stack",
  "left": "0px",
  "opacity": 1,
  "padding": "18px 22px 18px 22px",
  "paddingBottom": "18px",
  "paddingLeft": "22px",
  "paddingRight": "22px",
  "paddingTop": "18px",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "center",
  "stackWrapEnabled": false,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.35s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "400px",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 400,
    "height": 200
  }
}
```

Element order: 1. Label

### Submit Button / Default / Label

```json
{
  "id": "IF2bm2fWI",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "qsBbiwN3p",
  "$scopeId": "UTQ7nBdVw",
  "textAlignment": "center",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "ShmdEC83C",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "AFNv33aBw",
    "providerId": "UTQ7nBdVw"
  },
  "userSelect": "none",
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

### Submit Button / Hover

```json
{
  "id": "H8n2cSLpf",
  "type": "FrameNode",
  "name": "Hover",
  "gesture": "hover",
  "$groundNodeId": "H8n2cSLpf",
  "$inheritsFrom": "qsBbiwN3p",
  "$isReplica": true,
  "$originalId": "qsBbiwN3p",
  "$scopeId": "UTQ7nBdVw",
  "constraintsLocked": false,
  "cursor": "pointer",
  "fill": "var(--token-l0y2v46aE)",
  "gap": "10px",
  "height": "auto",
  "htmlTag": "button",
  "layout": "stack",
  "left": "0px",
  "opacity": 1,
  "padding": "18px 22px 18px 22px",
  "paddingBottom": "18px",
  "paddingLeft": "22px",
  "paddingRight": "22px",
  "paddingTop": "18px",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "center",
  "stackWrapEnabled": false,
  "top": "120px",
  "transition": {
    "type": "spring",
    "duration": "0.35s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "400px",
  "$rect": {
    "x": 0,
    "y": 120,
    "width": 400,
    "height": 200
  }
}
```

Element order: 1. Label

### Submit Button / Hover / Label

```json
{
  "id": "H8n2cSLpfIF2bm2fWI",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "H8n2cSLpf",
  "$originalId": "IF2bm2fWI",
  "$replicaId": "H8n2cSLpf",
  "$scopeId": "UTQ7nBdVw",
  "textAlignment": "center",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "ShmdEC83C",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "AFNv33aBw",
    "providerId": "UTQ7nBdVw"
  },
  "userSelect": "none",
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

### Submit Button / Loading

```json
{
  "id": "DR5Q7csEi",
  "type": "FrameNode",
  "name": "Loading",
  "$groundNodeId": "DR5Q7csEi",
  "$isReplica": true,
  "$originalId": "qsBbiwN3p",
  "$scopeId": "UTQ7nBdVw",
  "constraintsLocked": false,
  "cursor": "pointer",
  "fill": "var(--token-FwLjtCwYX)",
  "gap": "10px",
  "height": "auto",
  "htmlTag": "button",
  "layout": "stack",
  "left": "500px",
  "opacity": 0.6,
  "padding": "18px 22px 18px 22px",
  "paddingBottom": "18px",
  "paddingLeft": "22px",
  "paddingRight": "22px",
  "paddingTop": "18px",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "center",
  "stackWrapEnabled": false,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.35s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "400px",
  "$rect": {
    "x": 500,
    "y": 0,
    "width": 400,
    "height": 200
  }
}
```

Element order: 1. Label

### Submit Button / Loading / Label

```json
{
  "id": "DR5Q7csEiIF2bm2fWI",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "DR5Q7csEi",
  "$originalId": "IF2bm2fWI",
  "$replicaId": "DR5Q7csEi",
  "$scopeId": "UTQ7nBdVw",
  "textAlignment": "center",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "ShmdEC83C",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Sending…",
  "userSelect": "none",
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

### Submit Button / Loading / Label / TextBlock

```json
{
  "id": "v:DR5Q7csEiIF2bm2fWI:0",
  "type": "TextBlock",
  "tag": "p",
  "textAlignment": "center",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "ShmdEC83C"
}
```

Element order: 1. TextRun

### Submit Button / Loading / Label / TextBlock / TextRun

```json
{
  "id": "v:DR5Q7csEiIF2bm2fWI:0:0",
  "type": "TextRun",
  "text": "Sending…",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-XsaisJQki)"
}
```

### Submit Button / Success

```json
{
  "id": "s8Su4GoTz",
  "type": "FrameNode",
  "name": "Success",
  "$groundNodeId": "s8Su4GoTz",
  "$isReplica": true,
  "$originalId": "qsBbiwN3p",
  "$scopeId": "UTQ7nBdVw",
  "constraintsLocked": false,
  "cursor": "pointer",
  "fill": "var(--token-l0y2v46aE)",
  "gap": "10px",
  "height": "auto",
  "htmlTag": "button",
  "layout": "stack",
  "left": "1000px",
  "opacity": 1,
  "padding": "18px 22px 18px 22px",
  "paddingBottom": "18px",
  "paddingLeft": "22px",
  "paddingRight": "22px",
  "paddingTop": "18px",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "center",
  "stackWrapEnabled": false,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.35s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "400px",
  "$rect": {
    "x": 1000,
    "y": 0,
    "width": 400,
    "height": 200
  }
}
```

Element order: 1. Label

### Submit Button / Success / Label

```json
{
  "id": "s8Su4GoTzIF2bm2fWI",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "s8Su4GoTz",
  "$originalId": "IF2bm2fWI",
  "$replicaId": "s8Su4GoTz",
  "$scopeId": "UTQ7nBdVw",
  "textAlignment": "center",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "ShmdEC83C",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Thanks for reaching out. Your message is on its way — I’ll be in touch soon.",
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

### Submit Button / Success / Label / TextBlock

```json
{
  "id": "v:s8Su4GoTzIF2bm2fWI:0",
  "type": "TextBlock",
  "tag": "p",
  "textAlignment": "center",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "ShmdEC83C"
}
```

Element order: 1. TextRun

### Submit Button / Success / Label / TextBlock / TextRun

```json
{
  "id": "v:s8Su4GoTzIF2bm2fWI:0:0",
  "type": "TextRun",
  "text": "Thanks for reaching out. Your message is on its way — I’ll be in touch soon.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Submit Button / Error

```json
{
  "id": "HUasPCe4w",
  "type": "FrameNode",
  "name": "Error",
  "$groundNodeId": "HUasPCe4w",
  "$isReplica": true,
  "$originalId": "qsBbiwN3p",
  "$scopeId": "UTQ7nBdVw",
  "constraintsLocked": false,
  "cursor": "pointer",
  "fill": "#C4331F",
  "gap": "10px",
  "height": "auto",
  "htmlTag": "button",
  "layout": "stack",
  "left": "1500px",
  "opacity": 1,
  "padding": "18px 22px 18px 22px",
  "paddingBottom": "18px",
  "paddingLeft": "22px",
  "paddingRight": "22px",
  "paddingTop": "18px",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "center",
  "stackWrapEnabled": false,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.35s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "400px",
  "$rect": {
    "x": 1500,
    "y": 0,
    "width": 400,
    "height": 200
  }
}
```

Element order: 1. Label

### Submit Button / Error / Label

```json
{
  "id": "HUasPCe4wIF2bm2fWI",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "HUasPCe4w",
  "$originalId": "IF2bm2fWI",
  "$replicaId": "HUasPCe4w",
  "$scopeId": "UTQ7nBdVw",
  "textAlignment": "center",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "ShmdEC83C",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Something went wrong. Please try again or email hello@virelune.studio.",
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

### Submit Button / Error / Label / TextBlock

```json
{
  "id": "v:HUasPCe4wIF2bm2fWI:0",
  "type": "TextBlock",
  "tag": "p",
  "textAlignment": "center",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "ShmdEC83C"
}
```

Element order: 1. TextRun

### Submit Button / Error / Label / TextBlock / TextRun

```json
{
  "id": "v:HUasPCe4wIF2bm2fWI:0:0",
  "type": "TextRun",
  "text": "Something went wrong. Please try again or email hello@virelune.studio.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-XsaisJQki)"
}
```


### Navigation

```json
{
  "id": "FjwKCX06k",
  "type": "ComponentNode",
  "name": "Navigation",
  "$parentId": "sn7IXw6X9",
  "$variants": [
    {
      "id": "mbi0g0teX",
      "name": "Desktop"
    },
    {
      "id": "Q2CkI03qB",
      "name": "Phone"
    },
    {
      "id": "rIuUjre3A",
      "name": "Phone Open"
    }
  ],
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

Element order: 1. Desktop; 2. Phone; 3. Phone Open

### Navigation / Desktop

```json
{
  "id": "mbi0g0teX",
  "type": "FrameNode",
  "name": "Desktop",
  "$groundNodeId": "mbi0g0teX",
  "$isPrimary": true,
  "$scopeId": "FjwKCX06k",
  "backgroundBlur": "20px",
  "constraintsLocked": false,
  "fill": "rgba(247,246,242,0.5)",
  "gap": "0px",
  "height": "72px",
  "htmlTag": "nav",
  "layout": "stack",
  "left": "0px",
  "opacity": 1,
  "overflow": "clip",
  "padding": "0px 48px 0px 48px",
  "paddingBottom": "0px",
  "paddingLeft": "48px",
  "paddingRight": "48px",
  "paddingTop": "0px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "space-between",
  "stackWrapEnabled": false,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.4s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "1200px",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1200,
    "height": 72
  }
}
```

Element order: 1. Logo, Menu; 2. Links; 3. Actions

### Navigation / Desktop / Logo, Menu

```json
{
  "id": "ESRPD6yKj",
  "type": "FrameNode",
  "name": "Logo, Menu",
  "$groundNodeId": "mbi0g0teX",
  "$scopeId": "FjwKCX06k",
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
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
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

Element order: 1. Logo; 2. Role; 3. Menu Icon

### Navigation / Desktop / Logo, Menu / Logo

```json
{
  "id": "tVtdlDMAv",
  "type": "RichTextNode",
  "name": "Logo",
  "$groundNodeId": "mbi0g0teX",
  "$scopeId": "FjwKCX06k",
  "fontName": "Inter Display",
  "fontSize": "20px",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.04em",
  "lineHeight": "1em",
  "textColor": "var(--token-FwLjtCwYX)",
  "height": "auto",
  "link": {
    "href": "/",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "eavfxTRPv",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "VIRELUNE",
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

### Navigation / Desktop / Logo, Menu / Logo / TextBlock

```json
{
  "id": "v:tVtdlDMAv:0",
  "type": "TextBlock",
  "tag": "p",
  "fontName": "Inter Display",
  "fontSize": "20px",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.04em",
  "lineHeight": "1em",
  "textColor": "var(--token-FwLjtCwYX)"
}
```

Element order: 1. TextRun

### Navigation / Desktop / Logo, Menu / Logo / TextBlock / TextRun

```json
{
  "id": "v:tVtdlDMAv:0:0",
  "type": "TextRun",
  "text": "VIRELUNE",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "eavfxTRPv",
  "fontName": "Inter Display",
  "fontSize": "20px",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.04em",
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Navigation / Desktop / Logo, Menu / Role

```json
{
  "id": "dPmPqQh2r",
  "type": "RichTextNode",
  "name": "Role",
  "$groundNodeId": "mbi0g0teX",
  "$scopeId": "FjwKCX06k",
  "textColor": "var(--token-QnXqcgprQ)",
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

### Navigation / Desktop / Logo, Menu / Role / TextBlock

```json
{
  "id": "v:dPmPqQh2r:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Navigation / Desktop / Logo, Menu / Role / TextBlock / TextRun

```json
{
  "id": "v:dPmPqQh2r:0:0",
  "type": "TextRun",
  "text": "Photographer & Filmmaker",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-QnXqcgprQ)"
}
```

### Navigation / Desktop / Logo, Menu / Menu Icon

```json
{
  "id": "FKonD6z5D",
  "type": "FrameNode",
  "name": "Menu Icon",
  "$groundNodeId": "mbi0g0teX",
  "$scopeId": "FjwKCX06k",
  "cursor": "pointer",
  "height": "28px",
  "opacity": 1,
  "position": "relative",
  "visible": false,
  "width": "28px",
  "$rect": {
    "x": -14,
    "y": -14,
    "width": 28,
    "height": 28
  }
}
```

Element order: 1. Top; 2. Bottom

### Navigation / Desktop / Logo, Menu / Menu Icon / Top

```json
{
  "id": "y7fqOxvFN",
  "type": "FrameNode",
  "name": "Top",
  "$groundNodeId": "mbi0g0teX",
  "$scopeId": "FjwKCX06k",
  "constraintsLocked": false,
  "fill": "var(--token-FwLjtCwYX)",
  "height": "2px",
  "left": "3px",
  "opacity": 1,
  "radius": "2px",
  "radiusBottomLeft": "2px",
  "radiusBottomRight": "2px",
  "radiusTopLeft": "2px",
  "radiusTopRight": "2px",
  "top": "9px",
  "visible": true,
  "width": "22px",
  "$rect": {
    "x": 3,
    "y": 9,
    "width": 22,
    "height": 2
  }
}
```

### Navigation / Desktop / Logo, Menu / Menu Icon / Bottom

```json
{
  "id": "O2iWxO6VU",
  "type": "FrameNode",
  "name": "Bottom",
  "$groundNodeId": "mbi0g0teX",
  "$scopeId": "FjwKCX06k",
  "constraintsLocked": false,
  "fill": "var(--token-FwLjtCwYX)",
  "height": "2px",
  "left": "3px",
  "opacity": 1,
  "radius": "2px",
  "radiusBottomLeft": "2px",
  "radiusBottomRight": "2px",
  "radiusTopLeft": "2px",
  "radiusTopRight": "2px",
  "top": "17px",
  "visible": true,
  "width": "22px",
  "$rect": {
    "x": 3,
    "y": 17,
    "width": 22,
    "height": 2
  }
}
```

### Navigation / Desktop / Links

```json
{
  "id": "fJL_VyHDc",
  "type": "FrameNode",
  "name": "Links",
  "$groundNodeId": "mbi0g0teX",
  "$scopeId": "FjwKCX06k",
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
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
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

Element order: 1. Home; 2. About; 3. Work; 4. Contact

### Navigation / Desktop / Links / Home

```json
{
  "id": "PMp9ODRTj",
  "type": "RichTextNode",
  "name": "Home",
  "$groundNodeId": "mbi0g0teX",
  "$scopeId": "FjwKCX06k",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "link": {
    "href": "/",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Home",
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

### Navigation / Desktop / Links / Home / TextBlock

```json
{
  "id": "v:PMp9ODRTj:0",
  "type": "TextBlock",
  "tag": "p",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Navigation / Desktop / Links / Home / TextBlock / TextRun

```json
{
  "id": "v:PMp9ODRTj:0:0",
  "type": "TextRun",
  "text": "Home",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24"
}
```

### Navigation / Desktop / Links / About

```json
{
  "id": "IRNoVpn6c",
  "type": "RichTextNode",
  "name": "About",
  "$groundNodeId": "mbi0g0teX",
  "$scopeId": "FjwKCX06k",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "link": {
    "href": "/about",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "About",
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

### Navigation / Desktop / Links / About / TextBlock

```json
{
  "id": "v:IRNoVpn6c:0",
  "type": "TextBlock",
  "tag": "p",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Navigation / Desktop / Links / About / TextBlock / TextRun

```json
{
  "id": "v:IRNoVpn6c:0:0",
  "type": "TextRun",
  "text": "About",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/about",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24"
}
```

### Navigation / Desktop / Links / Work

```json
{
  "id": "m_aHJ4Gna",
  "type": "RichTextNode",
  "name": "Work",
  "$groundNodeId": "mbi0g0teX",
  "$scopeId": "FjwKCX06k",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "link": {
    "href": "/work",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Work",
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

### Navigation / Desktop / Links / Work / TextBlock

```json
{
  "id": "v:m_aHJ4Gna:0",
  "type": "TextBlock",
  "tag": "p",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Navigation / Desktop / Links / Work / TextBlock / TextRun

```json
{
  "id": "v:m_aHJ4Gna:0:0",
  "type": "TextRun",
  "text": "Work",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/work",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24"
}
```

### Navigation / Desktop / Links / Contact

```json
{
  "id": "NYyh46sJJ",
  "type": "RichTextNode",
  "name": "Contact",
  "$groundNodeId": "mbi0g0teX",
  "$scopeId": "FjwKCX06k",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "link": {
    "href": "/contact",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Contact",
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

### Navigation / Desktop / Links / Contact / TextBlock

```json
{
  "id": "v:NYyh46sJJ:0",
  "type": "TextBlock",
  "tag": "p",
  "textStylePreset": "M_mSuo3mG"
}
```

Element order: 1. TextRun

### Navigation / Desktop / Links / Contact / TextBlock / TextRun

```json
{
  "id": "v:NYyh46sJJ:0:0",
  "type": "TextRun",
  "text": "Contact",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/contact",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24"
}
```

### Navigation / Desktop / Actions

```json
{
  "id": "zpRjxpMlZ",
  "type": "FrameNode",
  "name": "Actions",
  "$groundNodeId": "mbi0g0teX",
  "$scopeId": "FjwKCX06k",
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
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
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

Element order: 1. CTA Button

### Navigation / Desktop / Actions / CTA Button

```json
{
  "id": "NJ1g9XP5O",
  "type": "ComponentInstanceNode",
  "name": "CTA Button",
  "$componentDisplayName": "Button",
  "$groundNodeId": "mbi0g0teX",
  "$scopeId": "FjwKCX06k",
  "paginationVariants": null,
  "component": "ZZhVRYocK",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__wMOZQ0Xc6": "Book a call",
  "$control__VKhHbPbmf": "/contact",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### Navigation / Phone

```json
{
  "id": "Q2CkI03qB",
  "type": "FrameNode",
  "name": "Phone",
  "$groundNodeId": "Q2CkI03qB",
  "$isReplica": true,
  "$originalId": "mbi0g0teX",
  "$scopeId": "FjwKCX06k",
  "backgroundBlur": "20px",
  "constraintsLocked": false,
  "fill": "rgba(247,246,242,0.72)",
  "gap": "0px",
  "height": "64px",
  "htmlTag": "nav",
  "layout": "stack",
  "left": "1300px",
  "opacity": 1,
  "overflow": "clip",
  "padding": "0px 24px 0px 24px",
  "paddingBottom": "0px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "0px",
  "rotation": "0deg",
  "rotateZ": "0deg",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.4s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "390px",
  "$rect": {
    "x": 1300,
    "y": 0,
    "width": 390,
    "height": 64
  }
}
```

Element order: 1. Logo, Menu; 2. Links; 3. Actions

### Navigation / Phone / Logo, Menu

```json
{
  "id": "Q2CkI03qBESRPD6yKj",
  "type": "FrameNode",
  "name": "Logo, Menu",
  "$groundNodeId": "Q2CkI03qB",
  "$originalId": "ESRPD6yKj",
  "$replicaId": "Q2CkI03qB",
  "$scopeId": "FjwKCX06k",
  "gap": "24px",
  "height": "64px",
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
    "y": -32,
    "width": 200,
    "height": 64
  }
}
```

Element order: 1. Logo; 2. Role; 3. Menu Icon

### Navigation / Phone / Logo, Menu / Logo

```json
{
  "id": "Q2CkI03qBtVtdlDMAv",
  "type": "RichTextNode",
  "name": "Logo",
  "$groundNodeId": "Q2CkI03qB",
  "$originalId": "tVtdlDMAv",
  "$replicaId": "Q2CkI03qB",
  "$scopeId": "FjwKCX06k",
  "fontName": "Inter Display",
  "fontSize": "20px",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.04em",
  "lineHeight": "1em",
  "textColor": "var(--token-FwLjtCwYX)",
  "height": "auto",
  "link": {
    "href": "/",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "eavfxTRPv",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "VIRELUNE",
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

### Navigation / Phone / Logo, Menu / Logo / TextBlock

```json
{
  "id": "v:Q2CkI03qBtVtdlDMAv:0",
  "type": "TextBlock",
  "tag": "p",
  "fontName": "Inter Display",
  "fontSize": "20px",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.04em",
  "lineHeight": "1em",
  "textColor": "var(--token-FwLjtCwYX)"
}
```

Element order: 1. TextRun

### Navigation / Phone / Logo, Menu / Logo / TextBlock / TextRun

```json
{
  "id": "v:Q2CkI03qBtVtdlDMAv:0:0",
  "type": "TextRun",
  "text": "VIRELUNE",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "eavfxTRPv",
  "fontName": "Inter Display",
  "fontSize": "20px",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.04em",
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Navigation / Phone / Logo, Menu / Role

```json
{
  "id": "Q2CkI03qBdPmPqQh2r",
  "type": "RichTextNode",
  "name": "Role",
  "$groundNodeId": "Q2CkI03qB",
  "$originalId": "dPmPqQh2r",
  "$replicaId": "Q2CkI03qB",
  "$scopeId": "FjwKCX06k",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Photographer & Filmmaker",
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

### Navigation / Phone / Logo, Menu / Role / TextBlock

```json
{
  "id": "v:Q2CkI03qBdPmPqQh2r:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Navigation / Phone / Logo, Menu / Role / TextBlock / TextRun

```json
{
  "id": "v:Q2CkI03qBdPmPqQh2r:0:0",
  "type": "TextRun",
  "text": "Photographer & Filmmaker",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-QnXqcgprQ)"
}
```

### Navigation / Phone / Logo, Menu / Menu Icon

```json
{
  "id": "Q2CkI03qBFKonD6z5D",
  "type": "FrameNode",
  "name": "Menu Icon",
  "$groundNodeId": "Q2CkI03qB",
  "$originalId": "FKonD6z5D",
  "$replicaId": "Q2CkI03qB",
  "$scopeId": "FjwKCX06k",
  "cursor": "pointer",
  "height": "28px",
  "onTap": [
    {
      "action": "SET_VARIANT",
      "controls": {
        "variant": "rIuUjre3A"
      }
    }
  ],
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "28px",
  "$rect": {
    "x": -14,
    "y": -14,
    "width": 28,
    "height": 28
  }
}
```

Element order: 1. Top; 2. Bottom

### Navigation / Phone / Logo, Menu / Menu Icon / Top

```json
{
  "id": "Q2CkI03qBy7fqOxvFN",
  "type": "FrameNode",
  "name": "Top",
  "$groundNodeId": "Q2CkI03qB",
  "$originalId": "y7fqOxvFN",
  "$replicaId": "Q2CkI03qB",
  "$scopeId": "FjwKCX06k",
  "constraintsLocked": false,
  "fill": "var(--token-FwLjtCwYX)",
  "height": "2px",
  "left": "3px",
  "opacity": 1,
  "radius": "2px",
  "radiusBottomLeft": "2px",
  "radiusBottomRight": "2px",
  "radiusTopLeft": "2px",
  "radiusTopRight": "2px",
  "top": "9px",
  "visible": true,
  "width": "22px",
  "$rect": {
    "x": 3,
    "y": 9,
    "width": 22,
    "height": 2
  }
}
```

### Navigation / Phone / Logo, Menu / Menu Icon / Bottom

```json
{
  "id": "Q2CkI03qBO2iWxO6VU",
  "type": "FrameNode",
  "name": "Bottom",
  "$groundNodeId": "Q2CkI03qB",
  "$originalId": "O2iWxO6VU",
  "$replicaId": "Q2CkI03qB",
  "$scopeId": "FjwKCX06k",
  "constraintsLocked": false,
  "fill": "var(--token-FwLjtCwYX)",
  "height": "2px",
  "left": "3px",
  "opacity": 1,
  "radius": "2px",
  "radiusBottomLeft": "2px",
  "radiusBottomRight": "2px",
  "radiusTopLeft": "2px",
  "radiusTopRight": "2px",
  "top": "17px",
  "visible": true,
  "width": "22px",
  "$rect": {
    "x": 3,
    "y": 17,
    "width": 22,
    "height": 2
  }
}
```

### Navigation / Phone / Links

```json
{
  "id": "Q2CkI03qBfJL_VyHDc",
  "type": "FrameNode",
  "name": "Links",
  "$groundNodeId": "Q2CkI03qB",
  "$originalId": "fJL_VyHDc",
  "$replicaId": "Q2CkI03qB",
  "$scopeId": "FjwKCX06k",
  "gap": "14px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "12px 0px 20px 0px",
  "paddingBottom": "20px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "12px",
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

Element order: 1. Home; 2. About; 3. Work; 4. Contact

### Navigation / Phone / Links / Home

```json
{
  "id": "Q2CkI03qBPMp9ODRTj",
  "type": "RichTextNode",
  "name": "Home",
  "$groundNodeId": "Q2CkI03qB",
  "$originalId": "PMp9ODRTj",
  "$replicaId": "Q2CkI03qB",
  "$scopeId": "FjwKCX06k",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "link": {
    "href": "/",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24",
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": "Home",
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

### Navigation / Phone / Links / Home / TextBlock

```json
{
  "id": "v:Q2CkI03qBPMp9ODRTj:0",
  "type": "TextBlock",
  "tag": "h3",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextRun

### Navigation / Phone / Links / Home / TextBlock / TextRun

```json
{
  "id": "v:Q2CkI03qBPMp9ODRTj:0:0",
  "type": "TextRun",
  "text": "Home",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24"
}
```

### Navigation / Phone / Links / About

```json
{
  "id": "Q2CkI03qBIRNoVpn6c",
  "type": "RichTextNode",
  "name": "About",
  "$groundNodeId": "Q2CkI03qB",
  "$originalId": "IRNoVpn6c",
  "$replicaId": "Q2CkI03qB",
  "$scopeId": "FjwKCX06k",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "link": {
    "href": "/about",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24",
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": "About",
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

### Navigation / Phone / Links / About / TextBlock

```json
{
  "id": "v:Q2CkI03qBIRNoVpn6c:0",
  "type": "TextBlock",
  "tag": "h3",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextRun

### Navigation / Phone / Links / About / TextBlock / TextRun

```json
{
  "id": "v:Q2CkI03qBIRNoVpn6c:0:0",
  "type": "TextRun",
  "text": "About",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/about",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24"
}
```

### Navigation / Phone / Links / Work

```json
{
  "id": "Q2CkI03qBm_aHJ4Gna",
  "type": "RichTextNode",
  "name": "Work",
  "$groundNodeId": "Q2CkI03qB",
  "$originalId": "m_aHJ4Gna",
  "$replicaId": "Q2CkI03qB",
  "$scopeId": "FjwKCX06k",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "link": {
    "href": "/work",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24",
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": "Work",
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

### Navigation / Phone / Links / Work / TextBlock

```json
{
  "id": "v:Q2CkI03qBm_aHJ4Gna:0",
  "type": "TextBlock",
  "tag": "h3",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextRun

### Navigation / Phone / Links / Work / TextBlock / TextRun

```json
{
  "id": "v:Q2CkI03qBm_aHJ4Gna:0:0",
  "type": "TextRun",
  "text": "Work",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/work",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24"
}
```

### Navigation / Phone / Links / Contact

```json
{
  "id": "Q2CkI03qBNYyh46sJJ",
  "type": "RichTextNode",
  "name": "Contact",
  "$groundNodeId": "Q2CkI03qB",
  "$originalId": "NYyh46sJJ",
  "$replicaId": "Q2CkI03qB",
  "$scopeId": "FjwKCX06k",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "link": {
    "href": "/contact",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24",
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": "Contact",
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

### Navigation / Phone / Links / Contact / TextBlock

```json
{
  "id": "v:Q2CkI03qBNYyh46sJJ:0",
  "type": "TextBlock",
  "tag": "h3",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextRun

### Navigation / Phone / Links / Contact / TextBlock / TextRun

```json
{
  "id": "v:Q2CkI03qBNYyh46sJJ:0:0",
  "type": "TextRun",
  "text": "Contact",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/contact",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24"
}
```

### Navigation / Phone / Actions

```json
{
  "id": "Q2CkI03qBzpRjxpMlZ",
  "type": "FrameNode",
  "name": "Actions",
  "$groundNodeId": "Q2CkI03qB",
  "$originalId": "zpRjxpMlZ",
  "$replicaId": "Q2CkI03qB",
  "$scopeId": "FjwKCX06k",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px 0px 24px 0px",
  "paddingBottom": "24px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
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

Element order: 1. CTA Button

### Navigation / Phone / Actions / CTA Button

```json
{
  "id": "Q2CkI03qBNJ1g9XP5O",
  "type": "ComponentInstanceNode",
  "name": "CTA Button",
  "$componentDisplayName": "Button",
  "$groundNodeId": "Q2CkI03qB",
  "$originalId": "NJ1g9XP5O",
  "$replicaId": "Q2CkI03qB",
  "$scopeId": "FjwKCX06k",
  "paginationVariants": null,
  "component": "ZZhVRYocK",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__wMOZQ0Xc6": "Book a call",
  "$control__VKhHbPbmf": "/contact",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### Navigation / Phone Open

```json
{
  "id": "rIuUjre3A",
  "type": "FrameNode",
  "name": "Phone Open",
  "$groundNodeId": "rIuUjre3A",
  "$isReplica": true,
  "$originalId": "mbi0g0teX",
  "$scopeId": "FjwKCX06k",
  "backgroundBlur": "20px",
  "constraintsLocked": false,
  "fill": "var(--token-bT_SS4uim)",
  "gap": "0px",
  "height": "auto",
  "htmlTag": "nav",
  "layout": "stack",
  "left": "1800px",
  "opacity": 1,
  "overflow": "clip",
  "padding": "0px 24px 0px 24px",
  "paddingBottom": "0px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "0px",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.4s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "390px",
  "$rect": {
    "x": 1800,
    "y": 0,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Logo, Menu; 2. Links; 3. Actions

### Navigation / Phone Open / Logo, Menu

```json
{
  "id": "rIuUjre3AESRPD6yKj",
  "type": "FrameNode",
  "name": "Logo, Menu",
  "$groundNodeId": "rIuUjre3A",
  "$originalId": "ESRPD6yKj",
  "$replicaId": "rIuUjre3A",
  "$scopeId": "FjwKCX06k",
  "gap": "24px",
  "height": "64px",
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
    "y": -32,
    "width": 200,
    "height": 64
  }
}
```

Element order: 1. Logo; 2. Role; 3. Menu Icon

### Navigation / Phone Open / Logo, Menu / Logo

```json
{
  "id": "rIuUjre3AtVtdlDMAv",
  "type": "RichTextNode",
  "name": "Logo",
  "$groundNodeId": "rIuUjre3A",
  "$originalId": "tVtdlDMAv",
  "$replicaId": "rIuUjre3A",
  "$scopeId": "FjwKCX06k",
  "fontName": "Inter Display",
  "fontSize": "20px",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.04em",
  "lineHeight": "1em",
  "textColor": "var(--token-FwLjtCwYX)",
  "height": "auto",
  "link": {
    "href": "/",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "eavfxTRPv",
  "onTap": [
    {
      "action": "SET_VARIANT",
      "controls": {
        "variant": "Q2CkI03qB"
      }
    }
  ],
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "VIRELUNE",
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

### Navigation / Phone Open / Logo, Menu / Logo / TextBlock

```json
{
  "id": "v:rIuUjre3AtVtdlDMAv:0",
  "type": "TextBlock",
  "tag": "p",
  "fontName": "Inter Display",
  "fontSize": "20px",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.04em",
  "lineHeight": "1em",
  "textColor": "var(--token-FwLjtCwYX)"
}
```

Element order: 1. TextRun

### Navigation / Phone Open / Logo, Menu / Logo / TextBlock / TextRun

```json
{
  "id": "v:rIuUjre3AtVtdlDMAv:0:0",
  "type": "TextRun",
  "text": "VIRELUNE",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "eavfxTRPv",
  "fontName": "Inter Display",
  "fontSize": "20px",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.04em",
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Navigation / Phone Open / Logo, Menu / Role

```json
{
  "id": "rIuUjre3AdPmPqQh2r",
  "type": "RichTextNode",
  "name": "Role",
  "$groundNodeId": "rIuUjre3A",
  "$originalId": "dPmPqQh2r",
  "$replicaId": "rIuUjre3A",
  "$scopeId": "FjwKCX06k",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Photographer & Filmmaker",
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

### Navigation / Phone Open / Logo, Menu / Role / TextBlock

```json
{
  "id": "v:rIuUjre3AdPmPqQh2r:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Navigation / Phone Open / Logo, Menu / Role / TextBlock / TextRun

```json
{
  "id": "v:rIuUjre3AdPmPqQh2r:0:0",
  "type": "TextRun",
  "text": "Photographer & Filmmaker",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-QnXqcgprQ)"
}
```

### Navigation / Phone Open / Logo, Menu / Menu Icon

```json
{
  "id": "rIuUjre3AFKonD6z5D",
  "type": "FrameNode",
  "name": "Menu Icon",
  "$groundNodeId": "rIuUjre3A",
  "$originalId": "FKonD6z5D",
  "$replicaId": "rIuUjre3A",
  "$scopeId": "FjwKCX06k",
  "cursor": "pointer",
  "height": "28px",
  "onTap": [
    {
      "action": "SET_VARIANT",
      "controls": {
        "variant": "Q2CkI03qB"
      }
    }
  ],
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "28px",
  "$rect": {
    "x": -14,
    "y": -14,
    "width": 28,
    "height": 28
  }
}
```

Element order: 1. Top; 2. Bottom

### Navigation / Phone Open / Logo, Menu / Menu Icon / Top

```json
{
  "id": "rIuUjre3Ay7fqOxvFN",
  "type": "FrameNode",
  "name": "Top",
  "$groundNodeId": "rIuUjre3A",
  "$originalId": "y7fqOxvFN",
  "$replicaId": "rIuUjre3A",
  "$scopeId": "FjwKCX06k",
  "constraintsLocked": false,
  "fill": "var(--token-FwLjtCwYX)",
  "height": "2px",
  "left": "3px",
  "opacity": 1,
  "radius": "2px",
  "radiusBottomLeft": "2px",
  "radiusBottomRight": "2px",
  "radiusTopLeft": "2px",
  "radiusTopRight": "2px",
  "rotation": "45deg",
  "rotateZ": "45deg",
  "top": "13px",
  "visible": true,
  "width": "22px",
  "$rect": {
    "x": 3,
    "y": 13,
    "width": 22,
    "height": 2
  }
}
```

### Navigation / Phone Open / Logo, Menu / Menu Icon / Bottom

```json
{
  "id": "rIuUjre3AO2iWxO6VU",
  "type": "FrameNode",
  "name": "Bottom",
  "$groundNodeId": "rIuUjre3A",
  "$originalId": "O2iWxO6VU",
  "$replicaId": "rIuUjre3A",
  "$scopeId": "FjwKCX06k",
  "constraintsLocked": false,
  "fill": "var(--token-FwLjtCwYX)",
  "height": "2px",
  "left": "3px",
  "opacity": 1,
  "radius": "2px",
  "radiusBottomLeft": "2px",
  "radiusBottomRight": "2px",
  "radiusTopLeft": "2px",
  "radiusTopRight": "2px",
  "rotation": "-45deg",
  "rotateZ": "-45deg",
  "top": "13px",
  "visible": true,
  "width": "22px",
  "$rect": {
    "x": 3,
    "y": 13,
    "width": 22,
    "height": 2
  }
}
```

### Navigation / Phone Open / Links

```json
{
  "id": "rIuUjre3AfJL_VyHDc",
  "type": "FrameNode",
  "name": "Links",
  "$groundNodeId": "rIuUjre3A",
  "$originalId": "fJL_VyHDc",
  "$replicaId": "rIuUjre3A",
  "$scopeId": "FjwKCX06k",
  "gap": "14px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "12px 0px 20px 0px",
  "paddingBottom": "20px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "12px",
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

Element order: 1. Home; 2. About; 3. Work; 4. Contact

### Navigation / Phone Open / Links / Home

```json
{
  "id": "rIuUjre3APMp9ODRTj",
  "type": "RichTextNode",
  "name": "Home",
  "$groundNodeId": "rIuUjre3A",
  "$originalId": "PMp9ODRTj",
  "$replicaId": "rIuUjre3A",
  "$scopeId": "FjwKCX06k",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "link": {
    "href": "/",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24",
  "onTap": [
    {
      "action": "SET_VARIANT",
      "controls": {
        "variant": "Q2CkI03qB"
      }
    }
  ],
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": "Home",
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

### Navigation / Phone Open / Links / Home / TextBlock

```json
{
  "id": "v:rIuUjre3APMp9ODRTj:0",
  "type": "TextBlock",
  "tag": "h3",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextRun

### Navigation / Phone Open / Links / Home / TextBlock / TextRun

```json
{
  "id": "v:rIuUjre3APMp9ODRTj:0:0",
  "type": "TextRun",
  "text": "Home",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24"
}
```

### Navigation / Phone Open / Links / About

```json
{
  "id": "rIuUjre3AIRNoVpn6c",
  "type": "RichTextNode",
  "name": "About",
  "$groundNodeId": "rIuUjre3A",
  "$originalId": "IRNoVpn6c",
  "$replicaId": "rIuUjre3A",
  "$scopeId": "FjwKCX06k",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "link": {
    "href": "/about",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24",
  "onTap": [
    {
      "action": "SET_VARIANT",
      "controls": {
        "variant": "Q2CkI03qB"
      }
    }
  ],
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": "About",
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

### Navigation / Phone Open / Links / About / TextBlock

```json
{
  "id": "v:rIuUjre3AIRNoVpn6c:0",
  "type": "TextBlock",
  "tag": "h3",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextRun

### Navigation / Phone Open / Links / About / TextBlock / TextRun

```json
{
  "id": "v:rIuUjre3AIRNoVpn6c:0:0",
  "type": "TextRun",
  "text": "About",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/about",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24"
}
```

### Navigation / Phone Open / Links / Work

```json
{
  "id": "rIuUjre3Am_aHJ4Gna",
  "type": "RichTextNode",
  "name": "Work",
  "$groundNodeId": "rIuUjre3A",
  "$originalId": "m_aHJ4Gna",
  "$replicaId": "rIuUjre3A",
  "$scopeId": "FjwKCX06k",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "link": {
    "href": "/work",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24",
  "onTap": [
    {
      "action": "SET_VARIANT",
      "controls": {
        "variant": "Q2CkI03qB"
      }
    }
  ],
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": "Work",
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

### Navigation / Phone Open / Links / Work / TextBlock

```json
{
  "id": "v:rIuUjre3Am_aHJ4Gna:0",
  "type": "TextBlock",
  "tag": "h3",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextRun

### Navigation / Phone Open / Links / Work / TextBlock / TextRun

```json
{
  "id": "v:rIuUjre3Am_aHJ4Gna:0:0",
  "type": "TextRun",
  "text": "Work",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/work",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24"
}
```

### Navigation / Phone Open / Links / Contact

```json
{
  "id": "rIuUjre3ANYyh46sJJ",
  "type": "RichTextNode",
  "name": "Contact",
  "$groundNodeId": "rIuUjre3A",
  "$originalId": "NYyh46sJJ",
  "$replicaId": "rIuUjre3A",
  "$scopeId": "FjwKCX06k",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "link": {
    "href": "/contact",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24",
  "onTap": [
    {
      "action": "SET_VARIANT",
      "controls": {
        "variant": "Q2CkI03qB"
      }
    }
  ],
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": "Contact",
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

### Navigation / Phone Open / Links / Contact / TextBlock

```json
{
  "id": "v:rIuUjre3ANYyh46sJJ:0",
  "type": "TextBlock",
  "tag": "h3",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextRun

### Navigation / Phone Open / Links / Contact / TextBlock / TextRun

```json
{
  "id": "v:rIuUjre3ANYyh46sJJ:0:0",
  "type": "TextRun",
  "text": "Contact",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/contact",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ENmqUKf24"
}
```

### Navigation / Phone Open / Actions

```json
{
  "id": "rIuUjre3AzpRjxpMlZ",
  "type": "FrameNode",
  "name": "Actions",
  "$groundNodeId": "rIuUjre3A",
  "$originalId": "zpRjxpMlZ",
  "$replicaId": "rIuUjre3A",
  "$scopeId": "FjwKCX06k",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px 0px 24px 0px",
  "paddingBottom": "24px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": false,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. CTA Button

### Navigation / Phone Open / Actions / CTA Button

```json
{
  "id": "rIuUjre3ANJ1g9XP5O",
  "type": "ComponentInstanceNode",
  "name": "CTA Button",
  "$componentDisplayName": "Button",
  "$groundNodeId": "rIuUjre3A",
  "$originalId": "NJ1g9XP5O",
  "$replicaId": "rIuUjre3A",
  "$scopeId": "FjwKCX06k",
  "paginationVariants": null,
  "component": "ZZhVRYocK",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__wMOZQ0Xc6": "Book a call",
  "$control__VKhHbPbmf": "/contact",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```


### Section Header

```json
{
  "id": "YrPliQgkY",
  "type": "ComponentNode",
  "name": "Section Header",
  "$parentId": "sn7IXw6X9",
  "$variants": [
    {
      "id": "YPI17yaUm",
      "name": "Desktop"
    },
    {
      "id": "o3mi7Qkik",
      "name": "Stacked"
    }
  ],
  "variables": [
    {
      "id": "PiE0ctXOa",
      "initialValue": "A point of view,",
      "name": "Line One",
      "type": "string"
    },
    {
      "id": "rvR3JwTID",
      "initialValue": "told through pictures.",
      "name": "Line Two",
      "type": "string"
    },
    {
      "id": "qxJl5JG4i",
      "initialValue": "A little about me",
      "name": "Label",
      "type": "string"
    },
    {
      "id": "V3SqWp64N",
      "options": {
        "displayTextArea": true
      },
      "initialValue": "",
      "name": "Description",
      "type": "string"
    }
  ],
  "visible": false,
  "$control__PiE0ctXOa": "A point of view,",
  "$control__rvR3JwTID": "told through pictures.",
  "$control__qxJl5JG4i": "A little about me",
  "$control__V3SqWp64N": "",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 0,
    "height": 0
  }
}
```

Element order: 1. Desktop; 2. Stacked

### Section Header / Desktop

```json
{
  "id": "YPI17yaUm",
  "type": "FrameNode",
  "name": "Desktop",
  "$groundNodeId": "YPI17yaUm",
  "$isPrimary": true,
  "$scopeId": "YrPliQgkY",
  "constraintsLocked": false,
  "fill": "var(--token-bT_SS4uim)",
  "gap": "48px",
  "height": "auto",
  "layout": "stack",
  "left": "0px",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "stackAlignment": "end",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.4s",
    "bounce": 0.2,
    "delay": "0s"
  },
  "visible": true,
  "width": "1104px",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1104,
    "height": 200
  }
}
```

Element order: 1. Heading; 2. Details

### Section Header / Desktop / Heading

```json
{
  "id": "SZgxiTChH",
  "type": "FrameNode",
  "name": "Heading",
  "$groundNodeId": "YPI17yaUm",
  "$scopeId": "YrPliQgkY",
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

Element order: 1. Line One; 2. Line Two

### Section Header / Desktop / Heading / Line One

```json
{
  "id": "KGjeRLiNZ",
  "type": "RichTextNode",
  "name": "Line One",
  "$groundNodeId": "YPI17yaUm",
  "$scopeId": "YrPliQgkY",
  "textColor": "var(--token-lNMLIMWSS)",
  "textStylePreset": "VhzBv8nYF",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h2",
  "text": {
    "type": "reference",
    "id": "PiE0ctXOa",
    "providerId": "YrPliQgkY"
  },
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

### Section Header / Desktop / Heading / Line Two

```json
{
  "id": "o0ZQtAtJS",
  "type": "RichTextNode",
  "name": "Line Two",
  "$groundNodeId": "YPI17yaUm",
  "$scopeId": "YrPliQgkY",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "VhzBv8nYF",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h2",
  "text": {
    "type": "reference",
    "id": "rvR3JwTID",
    "providerId": "YrPliQgkY"
  },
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

### Section Header / Desktop / Details

```json
{
  "id": "SHzgAQQ4D",
  "type": "FrameNode",
  "name": "Details",
  "$groundNodeId": "YPI17yaUm",
  "$scopeId": "YrPliQgkY",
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
  "width": "300px",
  "$rect": {
    "x": -150,
    "y": -100,
    "width": 300,
    "height": 200
  }
}
```

Element order: 1. Label; 2. Description

### Section Header / Desktop / Details / Label

```json
{
  "id": "rZKSa3PoW",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "YPI17yaUm",
  "$scopeId": "YrPliQgkY",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "qxJl5JG4i",
    "providerId": "YrPliQgkY"
  },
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

### Section Header / Desktop / Details / Description

```json
{
  "id": "dw2gJEwxF",
  "type": "RichTextNode",
  "name": "Description",
  "$groundNodeId": "YPI17yaUm",
  "$scopeId": "YrPliQgkY",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "hr8BsBI0X",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "V3SqWp64N",
    "providerId": "YrPliQgkY"
  },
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

### Section Header / Stacked

```json
{
  "id": "o3mi7Qkik",
  "type": "FrameNode",
  "name": "Stacked",
  "$groundNodeId": "o3mi7Qkik",
  "$isReplica": true,
  "$originalId": "YPI17yaUm",
  "$scopeId": "YrPliQgkY",
  "constraintsLocked": false,
  "fill": "var(--token-bT_SS4uim)",
  "gap": "24px",
  "height": "auto",
  "layout": "stack",
  "left": "1200px",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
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
    "x": 1200,
    "y": 0,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Heading; 2. Details

### Section Header / Stacked / Heading

```json
{
  "id": "o3mi7QkikSZgxiTChH",
  "type": "FrameNode",
  "name": "Heading",
  "$groundNodeId": "o3mi7Qkik",
  "$originalId": "SZgxiTChH",
  "$replicaId": "o3mi7Qkik",
  "$scopeId": "YrPliQgkY",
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

Element order: 1. Line One; 2. Line Two

### Section Header / Stacked / Heading / Line One

```json
{
  "id": "o3mi7QkikKGjeRLiNZ",
  "type": "RichTextNode",
  "name": "Line One",
  "$groundNodeId": "o3mi7Qkik",
  "$originalId": "KGjeRLiNZ",
  "$replicaId": "o3mi7Qkik",
  "$scopeId": "YrPliQgkY",
  "textColor": "var(--token-lNMLIMWSS)",
  "textStylePreset": "VhzBv8nYF",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h2",
  "text": {
    "type": "reference",
    "id": "PiE0ctXOa",
    "providerId": "YrPliQgkY"
  },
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

### Section Header / Stacked / Heading / Line Two

```json
{
  "id": "o3mi7Qkiko0ZQtAtJS",
  "type": "RichTextNode",
  "name": "Line Two",
  "$groundNodeId": "o3mi7Qkik",
  "$originalId": "o0ZQtAtJS",
  "$replicaId": "o3mi7Qkik",
  "$scopeId": "YrPliQgkY",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "VhzBv8nYF",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h2",
  "text": {
    "type": "reference",
    "id": "rvR3JwTID",
    "providerId": "YrPliQgkY"
  },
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

### Section Header / Stacked / Details

```json
{
  "id": "o3mi7QkikSHzgAQQ4D",
  "type": "FrameNode",
  "name": "Details",
  "$groundNodeId": "o3mi7Qkik",
  "$originalId": "SHzgAQQ4D",
  "$replicaId": "o3mi7Qkik",
  "$scopeId": "YrPliQgkY",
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

Element order: 1. Label; 2. Description

### Section Header / Stacked / Details / Label

```json
{
  "id": "o3mi7QkikrZKSa3PoW",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "o3mi7Qkik",
  "$originalId": "rZKSa3PoW",
  "$replicaId": "o3mi7Qkik",
  "$scopeId": "YrPliQgkY",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "qxJl5JG4i",
    "providerId": "YrPliQgkY"
  },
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

### Section Header / Stacked / Details / Description

```json
{
  "id": "o3mi7Qkikdw2gJEwxF",
  "type": "RichTextNode",
  "name": "Description",
  "$groundNodeId": "o3mi7Qkik",
  "$originalId": "dw2gJEwxF",
  "$replicaId": "o3mi7Qkik",
  "$scopeId": "YrPliQgkY",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "hr8BsBI0X",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "V3SqWp64N",
    "providerId": "YrPliQgkY"
  },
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


### Page Hero

```json
{
  "id": "UCwnLrzaO",
  "type": "ComponentNode",
  "name": "Page Hero",
  "$parentId": "sn7IXw6X9",
  "$variants": [
    {
      "id": "g6YdBbCih",
      "name": "Desktop"
    },
    {
      "id": "hpHGTCk4J",
      "name": "Stacked"
    }
  ],
  "variables": [
    {
      "id": "r9KF1QGnU",
      "initialValue": "Selected projects",
      "name": "Eyebrow",
      "type": "string"
    },
    {
      "id": "naQZBO3HR",
      "initialValue": "I make things",
      "name": "Line One",
      "type": "string"
    },
    {
      "id": "hDoHgyUNJ",
      "initialValue": "worth looking at.",
      "name": "Line Two",
      "type": "string"
    },
    {
      "id": "nxyACE3GJ",
      "options": {
        "displayTextArea": true
      },
      "initialValue": "",
      "name": "Copy",
      "type": "string"
    },
    {
      "id": "OWAAQQQ2f",
      "initialValue": "",
      "name": "Caption",
      "type": "string"
    }
  ],
  "visible": false,
  "$control__r9KF1QGnU": "Selected projects",
  "$control__naQZBO3HR": "I make things",
  "$control__hDoHgyUNJ": "worth looking at.",
  "$control__nxyACE3GJ": "",
  "$control__OWAAQQQ2f": "",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 0,
    "height": 0
  }
}
```

Element order: 1. Desktop; 2. Stacked

### Page Hero / Desktop

```json
{
  "id": "g6YdBbCih",
  "type": "FrameNode",
  "name": "Desktop",
  "$groundNodeId": "g6YdBbCih",
  "$isPrimary": true,
  "$scopeId": "UCwnLrzaO",
  "constraintsLocked": false,
  "fill": "var(--token-bT_SS4uim)",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "left": "0px",
  "opacity": 1,
  "overflow": "clip",
  "padding": "176px 48px 64px 48px",
  "paddingBottom": "64px",
  "paddingLeft": "48px",
  "paddingRight": "48px",
  "paddingTop": "176px",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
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
    "height": 200
  }
}
```

Element order: 1. Glow Mint; 2. Glow Yellow; 3. Content

### Page Hero / Desktop / Glow Mint

```json
{
  "id": "oFtZQgPXm",
  "type": "FrameNode",
  "name": "Glow Mint",
  "$groundNodeId": "g6YdBbCih",
  "$scopeId": "UCwnLrzaO",
  "blur": "90px",
  "constraintsLocked": false,
  "fill": "var(--token-AWk56l6fJ)",
  "height": "520px",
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
    "height": 520
  }
}
```

### Page Hero / Desktop / Glow Yellow

```json
{
  "id": "Ro29nUNyc",
  "type": "FrameNode",
  "name": "Glow Yellow",
  "$groundNodeId": "g6YdBbCih",
  "$scopeId": "UCwnLrzaO",
  "blur": "90px",
  "constraintsLocked": false,
  "fill": "var(--token-E3qwCAZjj)",
  "height": "460px",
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
  "width": "620px",
  "zIndex": 0,
  "$rect": {
    "x": 240,
    "y": -260,
    "width": 620,
    "height": 460
  }
}
```

### Page Hero / Desktop / Content

```json
{
  "id": "X6rzOZimK",
  "type": "FrameNode",
  "name": "Content",
  "$groundNodeId": "g6YdBbCih",
  "$scopeId": "UCwnLrzaO",
  "gap": "32px",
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
    "x": -600,
    "y": -100,
    "width": 1200,
    "height": 200
  }
}
```

Element order: 1. Eyebrow; 2. Heading; 3. Details

### Page Hero / Desktop / Content / Eyebrow

```json
{
  "id": "ZmayvLrLp",
  "type": "RichTextNode",
  "name": "Eyebrow",
  "$groundNodeId": "g6YdBbCih",
  "$scopeId": "UCwnLrzaO",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "r9KF1QGnU",
    "providerId": "UCwnLrzaO"
  },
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

### Page Hero / Desktop / Content / Heading

```json
{
  "id": "AFtFm_AuV",
  "type": "FrameNode",
  "name": "Heading",
  "$groundNodeId": "g6YdBbCih",
  "$scopeId": "UCwnLrzaO",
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

Element order: 1. Line One; 2. Line Two

### Page Hero / Desktop / Content / Heading / Line One

```json
{
  "id": "bTBiLBhkG",
  "type": "RichTextNode",
  "name": "Line One",
  "$groundNodeId": "g6YdBbCih",
  "$scopeId": "UCwnLrzaO",
  "textColor": "var(--token-lNMLIMWSS)",
  "textStylePreset": "UiuQhRpIJ",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h1",
  "text": {
    "type": "reference",
    "id": "naQZBO3HR",
    "providerId": "UCwnLrzaO"
  },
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

### Page Hero / Desktop / Content / Heading / Line Two

```json
{
  "id": "CWDsNQpLU",
  "type": "RichTextNode",
  "name": "Line Two",
  "$groundNodeId": "g6YdBbCih",
  "$scopeId": "UCwnLrzaO",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "UiuQhRpIJ",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h1",
  "text": {
    "type": "reference",
    "id": "hDoHgyUNJ",
    "providerId": "UCwnLrzaO"
  },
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

### Page Hero / Desktop / Content / Details

```json
{
  "id": "b70LTalHE",
  "type": "FrameNode",
  "name": "Details",
  "$groundNodeId": "g6YdBbCih",
  "$scopeId": "UCwnLrzaO",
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

Element order: 1. Copy; 2. Caption

### Page Hero / Desktop / Content / Details / Copy

```json
{
  "id": "zZsC_2GhO",
  "type": "RichTextNode",
  "name": "Copy",
  "$groundNodeId": "g6YdBbCih",
  "$scopeId": "UCwnLrzaO",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "maxWidth": "100%",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "nxyACE3GJ",
    "providerId": "UCwnLrzaO"
  },
  "textWrap": "pretty",
  "visible": true,
  "width": "620px",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### Page Hero / Desktop / Content / Details / Caption

```json
{
  "id": "zpWbTOHLr",
  "type": "RichTextNode",
  "name": "Caption",
  "$groundNodeId": "g6YdBbCih",
  "$scopeId": "UCwnLrzaO",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "OWAAQQQ2f",
    "providerId": "UCwnLrzaO"
  },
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

### Page Hero / Stacked

```json
{
  "id": "hpHGTCk4J",
  "type": "FrameNode",
  "name": "Stacked",
  "$groundNodeId": "hpHGTCk4J",
  "$isReplica": true,
  "$originalId": "g6YdBbCih",
  "$scopeId": "UCwnLrzaO",
  "constraintsLocked": false,
  "fill": "var(--token-bT_SS4uim)",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "left": "1300px",
  "opacity": 1,
  "overflow": "clip",
  "padding": "128px 24px 40px 24px",
  "paddingBottom": "40px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "128px",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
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
    "x": 1300,
    "y": 0,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Glow Mint; 2. Glow Yellow; 3. Content

### Page Hero / Stacked / Glow Mint

```json
{
  "id": "hpHGTCk4JoFtZQgPXm",
  "type": "FrameNode",
  "name": "Glow Mint",
  "$groundNodeId": "hpHGTCk4J",
  "$originalId": "oFtZQgPXm",
  "$replicaId": "hpHGTCk4J",
  "$scopeId": "UCwnLrzaO",
  "blur": "90px",
  "constraintsLocked": false,
  "fill": "var(--token-AWk56l6fJ)",
  "height": "520px",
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
    "height": 520
  }
}
```

### Page Hero / Stacked / Glow Yellow

```json
{
  "id": "hpHGTCk4JRo29nUNyc",
  "type": "FrameNode",
  "name": "Glow Yellow",
  "$groundNodeId": "hpHGTCk4J",
  "$originalId": "Ro29nUNyc",
  "$replicaId": "hpHGTCk4J",
  "$scopeId": "UCwnLrzaO",
  "blur": "90px",
  "constraintsLocked": false,
  "fill": "var(--token-E3qwCAZjj)",
  "height": "460px",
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
  "width": "620px",
  "zIndex": 0,
  "$rect": {
    "x": 240,
    "y": -260,
    "width": 620,
    "height": 460
  }
}
```

### Page Hero / Stacked / Content

```json
{
  "id": "hpHGTCk4JX6rzOZimK",
  "type": "FrameNode",
  "name": "Content",
  "$groundNodeId": "hpHGTCk4J",
  "$originalId": "X6rzOZimK",
  "$replicaId": "hpHGTCk4J",
  "$scopeId": "UCwnLrzaO",
  "gap": "32px",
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

Element order: 1. Eyebrow; 2. Heading; 3. Details

### Page Hero / Stacked / Content / Eyebrow

```json
{
  "id": "hpHGTCk4JZmayvLrLp",
  "type": "RichTextNode",
  "name": "Eyebrow",
  "$groundNodeId": "hpHGTCk4J",
  "$originalId": "ZmayvLrLp",
  "$replicaId": "hpHGTCk4J",
  "$scopeId": "UCwnLrzaO",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "r9KF1QGnU",
    "providerId": "UCwnLrzaO"
  },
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

### Page Hero / Stacked / Content / Heading

```json
{
  "id": "hpHGTCk4JAFtFm_AuV",
  "type": "FrameNode",
  "name": "Heading",
  "$groundNodeId": "hpHGTCk4J",
  "$originalId": "AFtFm_AuV",
  "$replicaId": "hpHGTCk4J",
  "$scopeId": "UCwnLrzaO",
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

Element order: 1. Line One; 2. Line Two

### Page Hero / Stacked / Content / Heading / Line One

```json
{
  "id": "hpHGTCk4JbTBiLBhkG",
  "type": "RichTextNode",
  "name": "Line One",
  "$groundNodeId": "hpHGTCk4J",
  "$originalId": "bTBiLBhkG",
  "$replicaId": "hpHGTCk4J",
  "$scopeId": "UCwnLrzaO",
  "textColor": "var(--token-lNMLIMWSS)",
  "textStylePreset": "UiuQhRpIJ",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h1",
  "text": {
    "type": "reference",
    "id": "naQZBO3HR",
    "providerId": "UCwnLrzaO"
  },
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

### Page Hero / Stacked / Content / Heading / Line Two

```json
{
  "id": "hpHGTCk4JCWDsNQpLU",
  "type": "RichTextNode",
  "name": "Line Two",
  "$groundNodeId": "hpHGTCk4J",
  "$originalId": "CWDsNQpLU",
  "$replicaId": "hpHGTCk4J",
  "$scopeId": "UCwnLrzaO",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "UiuQhRpIJ",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h1",
  "text": {
    "type": "reference",
    "id": "hDoHgyUNJ",
    "providerId": "UCwnLrzaO"
  },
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

### Page Hero / Stacked / Content / Details

```json
{
  "id": "hpHGTCk4Jb70LTalHE",
  "type": "FrameNode",
  "name": "Details",
  "$groundNodeId": "hpHGTCk4J",
  "$originalId": "b70LTalHE",
  "$replicaId": "hpHGTCk4J",
  "$scopeId": "UCwnLrzaO",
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

Element order: 1. Copy; 2. Caption

### Page Hero / Stacked / Content / Details / Copy

```json
{
  "id": "hpHGTCk4JzZsC_2GhO",
  "type": "RichTextNode",
  "name": "Copy",
  "$groundNodeId": "hpHGTCk4J",
  "$originalId": "zZsC_2GhO",
  "$replicaId": "hpHGTCk4J",
  "$scopeId": "UCwnLrzaO",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "maxWidth": "100%",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "nxyACE3GJ",
    "providerId": "UCwnLrzaO"
  },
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

### Page Hero / Stacked / Content / Details / Caption

```json
{
  "id": "hpHGTCk4JzpWbTOHLr",
  "type": "RichTextNode",
  "name": "Caption",
  "$groundNodeId": "hpHGTCk4J",
  "$originalId": "zpWbTOHLr",
  "$replicaId": "hpHGTCk4J",
  "$scopeId": "UCwnLrzaO",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "OWAAQQQ2f",
    "providerId": "UCwnLrzaO"
  },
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


### CTA Banner

```json
{
  "id": "xnqnLto1r",
  "type": "ComponentNode",
  "name": "CTA Banner",
  "$parentId": "sn7IXw6X9",
  "$variants": [
    {
      "id": "TkJ8n9HE3",
      "name": "Desktop"
    },
    {
      "id": "Bx2GxBQ_g",
      "name": "Stacked"
    }
  ],
  "variables": [
    {
      "id": "jKr7WpvHk",
      "initialValue": "Have a story",
      "name": "Line One",
      "type": "string"
    },
    {
      "id": "UBDK3HkVN",
      "initialValue": "worth telling?",
      "name": "Line Two",
      "type": "string"
    },
    {
      "id": "JKd8wZGpM",
      "options": {
        "displayTextArea": true
      },
      "initialValue": "",
      "name": "Copy",
      "type": "string"
    },
    {
      "id": "EeXbLrktU",
      "initialValue": "Let’s talk",
      "name": "Button Label",
      "type": "string"
    },
    {
      "id": "BFG5MXwIg",
      "name": "Button Link",
      "type": "link"
    }
  ],
  "visible": false,
  "$control__jKr7WpvHk": "Have a story",
  "$control__UBDK3HkVN": "worth telling?",
  "$control__JKd8wZGpM": "",
  "$control__EeXbLrktU": "Let’s talk",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 0,
    "height": 0
  }
}
```

Element order: 1. Desktop; 2. Stacked

### CTA Banner / Desktop

```json
{
  "id": "TkJ8n9HE3",
  "type": "FrameNode",
  "name": "Desktop",
  "$groundNodeId": "TkJ8n9HE3",
  "$isPrimary": true,
  "$scopeId": "xnqnLto1r",
  "constraintsLocked": false,
  "fill": "var(--token-bT_SS4uim)",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "left": "0px",
  "opacity": 1,
  "overflow": "clip",
  "padding": "140px 48px 140px 48px",
  "paddingBottom": "140px",
  "paddingLeft": "48px",
  "paddingRight": "48px",
  "paddingTop": "140px",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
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
    "height": 200
  }
}
```

Element order: 1. Content

### CTA Banner / Desktop / Content

```json
{
  "id": "uCfYq5UPt",
  "type": "FrameNode",
  "name": "Content",
  "$groundNodeId": "TkJ8n9HE3",
  "$scopeId": "xnqnLto1r",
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
    "x": -600,
    "y": -100,
    "width": 1200,
    "height": 200
  }
}
```

Element order: 1. Heading; 2. Details

### CTA Banner / Desktop / Content / Heading

```json
{
  "id": "oviU_1cls",
  "type": "FrameNode",
  "name": "Heading",
  "$groundNodeId": "TkJ8n9HE3",
  "$scopeId": "xnqnLto1r",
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

Element order: 1. Line One; 2. Line Two

### CTA Banner / Desktop / Content / Heading / Line One

```json
{
  "id": "RUVDUVv1Q",
  "type": "RichTextNode",
  "name": "Line One",
  "$groundNodeId": "TkJ8n9HE3",
  "$scopeId": "xnqnLto1r",
  "textColor": "var(--token-lNMLIMWSS)",
  "textStylePreset": "UiuQhRpIJ",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h1",
  "text": {
    "type": "reference",
    "id": "jKr7WpvHk",
    "providerId": "xnqnLto1r"
  },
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

### CTA Banner / Desktop / Content / Heading / Line Two

```json
{
  "id": "FCzwVUKxI",
  "type": "RichTextNode",
  "name": "Line Two",
  "$groundNodeId": "TkJ8n9HE3",
  "$scopeId": "xnqnLto1r",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "UiuQhRpIJ",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h1",
  "text": {
    "type": "reference",
    "id": "UBDK3HkVN",
    "providerId": "xnqnLto1r"
  },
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

### CTA Banner / Desktop / Content / Details

```json
{
  "id": "YLEA7sfL4",
  "type": "FrameNode",
  "name": "Details",
  "$groundNodeId": "TkJ8n9HE3",
  "$scopeId": "xnqnLto1r",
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

Element order: 1. Copy; 2. Button

### CTA Banner / Desktop / Content / Details / Copy

```json
{
  "id": "jFscrIzut",
  "type": "RichTextNode",
  "name": "Copy",
  "$groundNodeId": "TkJ8n9HE3",
  "$scopeId": "xnqnLto1r",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "maxWidth": "100%",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "JKd8wZGpM",
    "providerId": "xnqnLto1r"
  },
  "textWrap": "pretty",
  "visible": true,
  "width": "560px",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### CTA Banner / Desktop / Content / Details / Button

```json
{
  "id": "n_5RZtsV3",
  "type": "ComponentInstanceNode",
  "name": "Button",
  "$componentDisplayName": "Button",
  "$groundNodeId": "TkJ8n9HE3",
  "$scopeId": "xnqnLto1r",
  "paginationVariants": null,
  "component": "ZZhVRYocK",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__wMOZQ0Xc6": {
    "type": "reference",
    "id": "EeXbLrktU",
    "providerId": "xnqnLto1r"
  },
  "$control__VKhHbPbmf": {
    "type": "reference",
    "id": "BFG5MXwIg",
    "providerId": "xnqnLto1r"
  },
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### CTA Banner / Stacked

```json
{
  "id": "Bx2GxBQ_g",
  "type": "FrameNode",
  "name": "Stacked",
  "$groundNodeId": "Bx2GxBQ_g",
  "$isReplica": true,
  "$originalId": "TkJ8n9HE3",
  "$scopeId": "xnqnLto1r",
  "constraintsLocked": false,
  "fill": "var(--token-bT_SS4uim)",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "left": "1300px",
  "opacity": 1,
  "overflow": "clip",
  "padding": "80px 24px 80px 24px",
  "paddingBottom": "80px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "80px",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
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
    "x": 1300,
    "y": 0,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Content

### CTA Banner / Stacked / Content

```json
{
  "id": "Bx2GxBQ_guCfYq5UPt",
  "type": "FrameNode",
  "name": "Content",
  "$groundNodeId": "Bx2GxBQ_g",
  "$originalId": "uCfYq5UPt",
  "$replicaId": "Bx2GxBQ_g",
  "$scopeId": "xnqnLto1r",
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

Element order: 1. Heading; 2. Details

### CTA Banner / Stacked / Content / Heading

```json
{
  "id": "Bx2GxBQ_goviU_1cls",
  "type": "FrameNode",
  "name": "Heading",
  "$groundNodeId": "Bx2GxBQ_g",
  "$originalId": "oviU_1cls",
  "$replicaId": "Bx2GxBQ_g",
  "$scopeId": "xnqnLto1r",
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

Element order: 1. Line One; 2. Line Two

### CTA Banner / Stacked / Content / Heading / Line One

```json
{
  "id": "Bx2GxBQ_gRUVDUVv1Q",
  "type": "RichTextNode",
  "name": "Line One",
  "$groundNodeId": "Bx2GxBQ_g",
  "$originalId": "RUVDUVv1Q",
  "$replicaId": "Bx2GxBQ_g",
  "$scopeId": "xnqnLto1r",
  "textColor": "var(--token-lNMLIMWSS)",
  "textStylePreset": "UiuQhRpIJ",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h1",
  "text": {
    "type": "reference",
    "id": "jKr7WpvHk",
    "providerId": "xnqnLto1r"
  },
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

### CTA Banner / Stacked / Content / Heading / Line Two

```json
{
  "id": "Bx2GxBQ_gFCzwVUKxI",
  "type": "RichTextNode",
  "name": "Line Two",
  "$groundNodeId": "Bx2GxBQ_g",
  "$originalId": "FCzwVUKxI",
  "$replicaId": "Bx2GxBQ_g",
  "$scopeId": "xnqnLto1r",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "UiuQhRpIJ",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h1",
  "text": {
    "type": "reference",
    "id": "UBDK3HkVN",
    "providerId": "xnqnLto1r"
  },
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

### CTA Banner / Stacked / Content / Details

```json
{
  "id": "Bx2GxBQ_gYLEA7sfL4",
  "type": "FrameNode",
  "name": "Details",
  "$groundNodeId": "Bx2GxBQ_g",
  "$originalId": "YLEA7sfL4",
  "$replicaId": "Bx2GxBQ_g",
  "$scopeId": "xnqnLto1r",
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

Element order: 1. Copy; 2. Button

### CTA Banner / Stacked / Content / Details / Copy

```json
{
  "id": "Bx2GxBQ_gjFscrIzut",
  "type": "RichTextNode",
  "name": "Copy",
  "$groundNodeId": "Bx2GxBQ_g",
  "$originalId": "jFscrIzut",
  "$replicaId": "Bx2GxBQ_g",
  "$scopeId": "xnqnLto1r",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "maxWidth": "100%",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "JKd8wZGpM",
    "providerId": "xnqnLto1r"
  },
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

### CTA Banner / Stacked / Content / Details / Button

```json
{
  "id": "Bx2GxBQ_gn_5RZtsV3",
  "type": "ComponentInstanceNode",
  "name": "Button",
  "$componentDisplayName": "Button",
  "$groundNodeId": "Bx2GxBQ_g",
  "$originalId": "n_5RZtsV3",
  "$replicaId": "Bx2GxBQ_g",
  "$scopeId": "xnqnLto1r",
  "paginationVariants": null,
  "component": "ZZhVRYocK",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__wMOZQ0Xc6": {
    "type": "reference",
    "id": "EeXbLrktU",
    "providerId": "xnqnLto1r"
  },
  "$control__VKhHbPbmf": {
    "type": "reference",
    "id": "BFG5MXwIg",
    "providerId": "xnqnLto1r"
  },
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```


### Project Card

```json
{
  "id": "HfD4UTceF",
  "type": "ComponentNode",
  "name": "Project Card",
  "$parentId": "sn7IXw6X9",
  "$variants": [
    {
      "id": "tLz8EyvPk",
      "name": "Default"
    },
    {
      "id": "flxoKn9PW",
      "name": "Hover"
    },
    {
      "id": "IjKr3bg8a",
      "name": "Detailed"
    },
    {
      "id": "MgTr8bAzk",
      "name": "Detailed Hover"
    }
  ],
  "variables": [
    {
      "id": "l0Anr249N",
      "name": "Image",
      "type": "image"
    },
    {
      "id": "DlS9yjX39",
      "initialValue": "The Quiet Form",
      "name": "Title",
      "type": "string"
    },
    {
      "id": "Ex_k5jwHn",
      "initialValue": "Photography • Editorial",
      "name": "Category",
      "type": "string"
    },
    {
      "id": "oCsXZKcNv",
      "initialValue": "2026",
      "name": "Year",
      "type": "string"
    },
    {
      "id": "RngPjhebG",
      "name": "Link",
      "type": "link"
    },
    {
      "id": "D8kDp8Ri7",
      "options": {
        "displayTextArea": true
      },
      "initialValue": "",
      "name": "Description",
      "type": "string"
    }
  ],
  "visible": false,
  "$control__DlS9yjX39": "The Quiet Form",
  "$control__Ex_k5jwHn": "Photography • Editorial",
  "$control__oCsXZKcNv": "2026",
  "$control__D8kDp8Ri7": "",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 0,
    "height": 0
  }
}
```

Element order: 1. Default; 2. Hover; 3. Detailed; 4. Detailed Hover

### Project Card / Default

```json
{
  "id": "tLz8EyvPk",
  "type": "FrameNode",
  "name": "Default",
  "$groundNodeId": "tLz8EyvPk",
  "$isPrimary": true,
  "$scopeId": "HfD4UTceF",
  "constraintsLocked": false,
  "cursor": "pointer",
  "fill": "var(--token-bT_SS4uim)",
  "gap": "0px",
  "height": "600px",
  "layout": "stack",
  "left": "0px",
  "link": {
    "href": {
      "type": "reference",
      "id": "RngPjhebG",
      "providerId": "HfD4UTceF"
    }
  },
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.45s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "560px",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 560,
    "height": 600
  }
}
```

Element order: 1. Image Mask; 2. Meta

### Project Card / Default / Image Mask

```json
{
  "id": "Rhbipm5KB",
  "type": "FrameNode",
  "name": "Image Mask",
  "$groundNodeId": "tLz8EyvPk",
  "$scopeId": "HfD4UTceF",
  "fill": "var(--token-hPXvCQU2Y)",
  "height": "1fr",
  "opacity": 1,
  "overflow": "clip",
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
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Image

### Project Card / Default / Image Mask / Image

```json
{
  "id": "gKNjArMYG",
  "type": "FrameNode",
  "name": "Image",
  "$groundNodeId": "tLz8EyvPk",
  "$scopeId": "HfD4UTceF",
  "bottom": "0px",
  "constraintsLocked": false,
  "fill": {
    "type": "reference",
    "id": "l0Anr249N",
    "providerId": "HfD4UTceF"
  },
  "height": "100px",
  "left": "0px",
  "opacity": 1,
  "right": "0px",
  "top": "0px",
  "visible": true,
  "width": "100px",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 200,
    "height": 200
  }
}
```

### Project Card / Default / Meta

```json
{
  "id": "LHrAHZkvs",
  "type": "FrameNode",
  "name": "Meta",
  "$groundNodeId": "tLz8EyvPk",
  "$scopeId": "HfD4UTceF",
  "gap": "6px",
  "height": "78px",
  "layout": "stack",
  "opacity": 1,
  "padding": "16px 0px 0px 0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "16px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -39,
    "width": 200,
    "height": 78
  }
}
```

Element order: 1. Title Row; 2. Category; 3. Description

### Project Card / Default / Meta / Title Row

```json
{
  "id": "cTS2AMAeK",
  "type": "FrameNode",
  "name": "Title Row",
  "$groundNodeId": "tLz8EyvPk",
  "$scopeId": "HfD4UTceF",
  "gap": "16px",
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

Element order: 1. Title; 2. Year

### Project Card / Default / Meta / Title Row / Title

```json
{
  "id": "D7nu28Fw5",
  "type": "RichTextNode",
  "name": "Title",
  "$groundNodeId": "tLz8EyvPk",
  "$scopeId": "HfD4UTceF",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "AfvC8zQ62",
  "height": "auto",
  "opacity": 1,
  "overflow": "clip",
  "position": "relative",
  "tag": "h4",
  "text": {
    "type": "reference",
    "id": "DlS9yjX39",
    "providerId": "HfD4UTceF"
  },
  "textTruncation": 1,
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

### Project Card / Default / Meta / Title Row / Year

```json
{
  "id": "zJDZ9xCgX",
  "type": "RichTextNode",
  "name": "Year",
  "$groundNodeId": "tLz8EyvPk",
  "$scopeId": "HfD4UTceF",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "pssFAFhQB",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "oCsXZKcNv",
    "providerId": "HfD4UTceF"
  },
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

### Project Card / Default / Meta / Category

```json
{
  "id": "u7SCO3SO5",
  "type": "RichTextNode",
  "name": "Category",
  "$groundNodeId": "tLz8EyvPk",
  "$scopeId": "HfD4UTceF",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "overflow": "clip",
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "Ex_k5jwHn",
    "providerId": "HfD4UTceF"
  },
  "textTruncation": 1,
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

### Project Card / Default / Meta / Description

```json
{
  "id": "DWTcZ6nYf",
  "type": "RichTextNode",
  "name": "Description",
  "$groundNodeId": "tLz8EyvPk",
  "$scopeId": "HfD4UTceF",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "hr8BsBI0X",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "D8kDp8Ri7",
    "providerId": "HfD4UTceF"
  },
  "visible": false,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### Project Card / Hover

```json
{
  "id": "flxoKn9PW",
  "type": "FrameNode",
  "name": "Hover",
  "gesture": "hover",
  "$groundNodeId": "flxoKn9PW",
  "$inheritsFrom": "tLz8EyvPk",
  "$isReplica": true,
  "$originalId": "tLz8EyvPk",
  "$scopeId": "HfD4UTceF",
  "constraintsLocked": false,
  "cursor": "pointer",
  "fill": "var(--token-bT_SS4uim)",
  "gap": "0px",
  "height": "600px",
  "layout": "stack",
  "left": "0px",
  "link": {
    "href": {
      "type": "reference",
      "id": "RngPjhebG",
      "providerId": "HfD4UTceF"
    }
  },
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "top": "700px",
  "transition": {
    "type": "spring",
    "duration": "0.45s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "560px",
  "$rect": {
    "x": 0,
    "y": 700,
    "width": 560,
    "height": 600
  }
}
```

Element order: 1. Image Mask; 2. Meta

### Project Card / Hover / Image Mask

```json
{
  "id": "flxoKn9PWRhbipm5KB",
  "type": "FrameNode",
  "name": "Image Mask",
  "$groundNodeId": "flxoKn9PW",
  "$originalId": "Rhbipm5KB",
  "$replicaId": "flxoKn9PW",
  "$scopeId": "HfD4UTceF",
  "fill": "var(--token-hPXvCQU2Y)",
  "height": "1fr",
  "opacity": 1,
  "overflow": "clip",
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
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Image

### Project Card / Hover / Image Mask / Image

```json
{
  "id": "flxoKn9PWgKNjArMYG",
  "type": "FrameNode",
  "name": "Image",
  "$groundNodeId": "flxoKn9PW",
  "$originalId": "gKNjArMYG",
  "$replicaId": "flxoKn9PW",
  "$scopeId": "HfD4UTceF",
  "bottom": "0px",
  "constraintsLocked": false,
  "fill": {
    "type": "reference",
    "id": "l0Anr249N",
    "providerId": "HfD4UTceF"
  },
  "height": "100px",
  "left": "0px",
  "opacity": 1,
  "right": "0px",
  "scale": 1.04,
  "top": "0px",
  "visible": true,
  "width": "100px",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 200,
    "height": 200
  }
}
```

### Project Card / Hover / Meta

```json
{
  "id": "flxoKn9PWLHrAHZkvs",
  "type": "FrameNode",
  "name": "Meta",
  "$groundNodeId": "flxoKn9PW",
  "$originalId": "LHrAHZkvs",
  "$replicaId": "flxoKn9PW",
  "$scopeId": "HfD4UTceF",
  "gap": "6px",
  "height": "78px",
  "layout": "stack",
  "opacity": 1,
  "padding": "16px 0px 0px 0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "16px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -39,
    "width": 200,
    "height": 78
  }
}
```

Element order: 1. Title Row; 2. Category; 3. Description

### Project Card / Hover / Meta / Title Row

```json
{
  "id": "flxoKn9PWcTS2AMAeK",
  "type": "FrameNode",
  "name": "Title Row",
  "$groundNodeId": "flxoKn9PW",
  "$originalId": "cTS2AMAeK",
  "$replicaId": "flxoKn9PW",
  "$scopeId": "HfD4UTceF",
  "gap": "16px",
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

Element order: 1. Title; 2. Year

### Project Card / Hover / Meta / Title Row / Title

```json
{
  "id": "flxoKn9PWD7nu28Fw5",
  "type": "RichTextNode",
  "name": "Title",
  "$groundNodeId": "flxoKn9PW",
  "$originalId": "D7nu28Fw5",
  "$replicaId": "flxoKn9PW",
  "$scopeId": "HfD4UTceF",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "AfvC8zQ62",
  "height": "auto",
  "opacity": 1,
  "overflow": "clip",
  "position": "relative",
  "tag": "h4",
  "text": {
    "type": "reference",
    "id": "DlS9yjX39",
    "providerId": "HfD4UTceF"
  },
  "textTruncation": 1,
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

### Project Card / Hover / Meta / Title Row / Year

```json
{
  "id": "flxoKn9PWzJDZ9xCgX",
  "type": "RichTextNode",
  "name": "Year",
  "$groundNodeId": "flxoKn9PW",
  "$originalId": "zJDZ9xCgX",
  "$replicaId": "flxoKn9PW",
  "$scopeId": "HfD4UTceF",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "pssFAFhQB",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "oCsXZKcNv",
    "providerId": "HfD4UTceF"
  },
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

### Project Card / Hover / Meta / Category

```json
{
  "id": "flxoKn9PWu7SCO3SO5",
  "type": "RichTextNode",
  "name": "Category",
  "$groundNodeId": "flxoKn9PW",
  "$originalId": "u7SCO3SO5",
  "$replicaId": "flxoKn9PW",
  "$scopeId": "HfD4UTceF",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "overflow": "clip",
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "Ex_k5jwHn",
    "providerId": "HfD4UTceF"
  },
  "textTruncation": 1,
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

### Project Card / Hover / Meta / Description

```json
{
  "id": "flxoKn9PWDWTcZ6nYf",
  "type": "RichTextNode",
  "name": "Description",
  "$groundNodeId": "flxoKn9PW",
  "$originalId": "DWTcZ6nYf",
  "$replicaId": "flxoKn9PW",
  "$scopeId": "HfD4UTceF",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "hr8BsBI0X",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "D8kDp8Ri7",
    "providerId": "HfD4UTceF"
  },
  "visible": false,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### Project Card / Detailed

```json
{
  "id": "IjKr3bg8a",
  "type": "FrameNode",
  "name": "Detailed",
  "$groundNodeId": "IjKr3bg8a",
  "$isReplica": true,
  "$originalId": "tLz8EyvPk",
  "$scopeId": "HfD4UTceF",
  "constraintsLocked": false,
  "cursor": "pointer",
  "fill": "var(--token-bT_SS4uim)",
  "gap": "0px",
  "height": "680px",
  "layout": "stack",
  "left": "700px",
  "link": {
    "href": {
      "type": "reference",
      "id": "RngPjhebG",
      "providerId": "HfD4UTceF"
    }
  },
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.45s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "560px",
  "$rect": {
    "x": 700,
    "y": 0,
    "width": 560,
    "height": 680
  }
}
```

Element order: 1. Image Mask; 2. Meta

### Project Card / Detailed / Image Mask

```json
{
  "id": "IjKr3bg8aRhbipm5KB",
  "type": "FrameNode",
  "name": "Image Mask",
  "$groundNodeId": "IjKr3bg8a",
  "$originalId": "Rhbipm5KB",
  "$replicaId": "IjKr3bg8a",
  "$scopeId": "HfD4UTceF",
  "fill": "var(--token-hPXvCQU2Y)",
  "height": "1fr",
  "opacity": 1,
  "overflow": "clip",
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
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Image

### Project Card / Detailed / Image Mask / Image

```json
{
  "id": "IjKr3bg8agKNjArMYG",
  "type": "FrameNode",
  "name": "Image",
  "$groundNodeId": "IjKr3bg8a",
  "$originalId": "gKNjArMYG",
  "$replicaId": "IjKr3bg8a",
  "$scopeId": "HfD4UTceF",
  "bottom": "0px",
  "constraintsLocked": false,
  "fill": {
    "type": "reference",
    "id": "l0Anr249N",
    "providerId": "HfD4UTceF"
  },
  "height": "100px",
  "left": "0px",
  "opacity": 1,
  "right": "0px",
  "top": "0px",
  "visible": true,
  "width": "100px",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 200,
    "height": 200
  }
}
```

### Project Card / Detailed / Meta

```json
{
  "id": "IjKr3bg8aLHrAHZkvs",
  "type": "FrameNode",
  "name": "Meta",
  "$groundNodeId": "IjKr3bg8a",
  "$originalId": "LHrAHZkvs",
  "$replicaId": "IjKr3bg8a",
  "$scopeId": "HfD4UTceF",
  "gap": "6px",
  "height": "146px",
  "layout": "stack",
  "opacity": 1,
  "padding": "16px 0px 0px 0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "16px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -73,
    "width": 200,
    "height": 146
  }
}
```

Element order: 1. Title Row; 2. Category; 3. Description

### Project Card / Detailed / Meta / Title Row

```json
{
  "id": "IjKr3bg8acTS2AMAeK",
  "type": "FrameNode",
  "name": "Title Row",
  "$groundNodeId": "IjKr3bg8a",
  "$originalId": "cTS2AMAeK",
  "$replicaId": "IjKr3bg8a",
  "$scopeId": "HfD4UTceF",
  "gap": "16px",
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

Element order: 1. Title; 2. Year

### Project Card / Detailed / Meta / Title Row / Title

```json
{
  "id": "IjKr3bg8aD7nu28Fw5",
  "type": "RichTextNode",
  "name": "Title",
  "$groundNodeId": "IjKr3bg8a",
  "$originalId": "D7nu28Fw5",
  "$replicaId": "IjKr3bg8a",
  "$scopeId": "HfD4UTceF",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "AfvC8zQ62",
  "height": "auto",
  "opacity": 1,
  "overflow": "clip",
  "position": "relative",
  "tag": "h4",
  "text": {
    "type": "reference",
    "id": "DlS9yjX39",
    "providerId": "HfD4UTceF"
  },
  "textTruncation": 1,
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

### Project Card / Detailed / Meta / Title Row / Year

```json
{
  "id": "IjKr3bg8azJDZ9xCgX",
  "type": "RichTextNode",
  "name": "Year",
  "$groundNodeId": "IjKr3bg8a",
  "$originalId": "zJDZ9xCgX",
  "$replicaId": "IjKr3bg8a",
  "$scopeId": "HfD4UTceF",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "pssFAFhQB",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "oCsXZKcNv",
    "providerId": "HfD4UTceF"
  },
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

### Project Card / Detailed / Meta / Category

```json
{
  "id": "IjKr3bg8au7SCO3SO5",
  "type": "RichTextNode",
  "name": "Category",
  "$groundNodeId": "IjKr3bg8a",
  "$originalId": "u7SCO3SO5",
  "$replicaId": "IjKr3bg8a",
  "$scopeId": "HfD4UTceF",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "overflow": "clip",
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "Ex_k5jwHn",
    "providerId": "HfD4UTceF"
  },
  "textTruncation": 1,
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

### Project Card / Detailed / Meta / Description

```json
{
  "id": "IjKr3bg8aDWTcZ6nYf",
  "type": "RichTextNode",
  "name": "Description",
  "$groundNodeId": "IjKr3bg8a",
  "$originalId": "DWTcZ6nYf",
  "$replicaId": "IjKr3bg8a",
  "$scopeId": "HfD4UTceF",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "hr8BsBI0X",
  "height": "auto",
  "opacity": 1,
  "overflow": "clip",
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "D8kDp8Ri7",
    "providerId": "HfD4UTceF"
  },
  "textTruncation": 3,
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

### Project Card / Detailed Hover

```json
{
  "id": "MgTr8bAzk",
  "type": "FrameNode",
  "name": "Detailed Hover",
  "gesture": "hover",
  "$groundNodeId": "MgTr8bAzk",
  "$inheritsFrom": "IjKr3bg8a",
  "$isReplica": true,
  "$originalId": "tLz8EyvPk",
  "$scopeId": "HfD4UTceF",
  "constraintsLocked": false,
  "cursor": "pointer",
  "fill": "var(--token-bT_SS4uim)",
  "gap": "0px",
  "height": "680px",
  "layout": "stack",
  "left": "700px",
  "link": {
    "href": {
      "type": "reference",
      "id": "RngPjhebG",
      "providerId": "HfD4UTceF"
    }
  },
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "top": "780px",
  "transition": {
    "type": "spring",
    "duration": "0.45s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "560px",
  "$rect": {
    "x": 700,
    "y": 780,
    "width": 560,
    "height": 680
  }
}
```

Element order: 1. Image Mask; 2. Meta

### Project Card / Detailed Hover / Image Mask

```json
{
  "id": "MgTr8bAzkRhbipm5KB",
  "type": "FrameNode",
  "name": "Image Mask",
  "$groundNodeId": "MgTr8bAzk",
  "$originalId": "Rhbipm5KB",
  "$replicaId": "MgTr8bAzk",
  "$scopeId": "HfD4UTceF",
  "fill": "var(--token-hPXvCQU2Y)",
  "height": "1fr",
  "opacity": 1,
  "overflow": "clip",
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
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Image

### Project Card / Detailed Hover / Image Mask / Image

```json
{
  "id": "MgTr8bAzkgKNjArMYG",
  "type": "FrameNode",
  "name": "Image",
  "$groundNodeId": "MgTr8bAzk",
  "$originalId": "gKNjArMYG",
  "$replicaId": "MgTr8bAzk",
  "$scopeId": "HfD4UTceF",
  "bottom": "0px",
  "constraintsLocked": false,
  "fill": {
    "type": "reference",
    "id": "l0Anr249N",
    "providerId": "HfD4UTceF"
  },
  "height": "100px",
  "left": "0px",
  "opacity": 1,
  "right": "0px",
  "scale": 1.04,
  "top": "0px",
  "visible": true,
  "width": "100px",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 200,
    "height": 200
  }
}
```

### Project Card / Detailed Hover / Meta

```json
{
  "id": "MgTr8bAzkLHrAHZkvs",
  "type": "FrameNode",
  "name": "Meta",
  "$groundNodeId": "MgTr8bAzk",
  "$originalId": "LHrAHZkvs",
  "$replicaId": "MgTr8bAzk",
  "$scopeId": "HfD4UTceF",
  "gap": "6px",
  "height": "146px",
  "layout": "stack",
  "opacity": 1,
  "padding": "16px 0px 0px 0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "16px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -73,
    "width": 200,
    "height": 146
  }
}
```

Element order: 1. Title Row; 2. Category; 3. Description

### Project Card / Detailed Hover / Meta / Title Row

```json
{
  "id": "MgTr8bAzkcTS2AMAeK",
  "type": "FrameNode",
  "name": "Title Row",
  "$groundNodeId": "MgTr8bAzk",
  "$originalId": "cTS2AMAeK",
  "$replicaId": "MgTr8bAzk",
  "$scopeId": "HfD4UTceF",
  "gap": "16px",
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

Element order: 1. Title; 2. Year

### Project Card / Detailed Hover / Meta / Title Row / Title

```json
{
  "id": "MgTr8bAzkD7nu28Fw5",
  "type": "RichTextNode",
  "name": "Title",
  "$groundNodeId": "MgTr8bAzk",
  "$originalId": "D7nu28Fw5",
  "$replicaId": "MgTr8bAzk",
  "$scopeId": "HfD4UTceF",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "AfvC8zQ62",
  "height": "auto",
  "opacity": 1,
  "overflow": "clip",
  "position": "relative",
  "tag": "h4",
  "text": {
    "type": "reference",
    "id": "DlS9yjX39",
    "providerId": "HfD4UTceF"
  },
  "textTruncation": 1,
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

### Project Card / Detailed Hover / Meta / Title Row / Year

```json
{
  "id": "MgTr8bAzkzJDZ9xCgX",
  "type": "RichTextNode",
  "name": "Year",
  "$groundNodeId": "MgTr8bAzk",
  "$originalId": "zJDZ9xCgX",
  "$replicaId": "MgTr8bAzk",
  "$scopeId": "HfD4UTceF",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "pssFAFhQB",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "oCsXZKcNv",
    "providerId": "HfD4UTceF"
  },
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

### Project Card / Detailed Hover / Meta / Category

```json
{
  "id": "MgTr8bAzku7SCO3SO5",
  "type": "RichTextNode",
  "name": "Category",
  "$groundNodeId": "MgTr8bAzk",
  "$originalId": "u7SCO3SO5",
  "$replicaId": "MgTr8bAzk",
  "$scopeId": "HfD4UTceF",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "overflow": "clip",
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "Ex_k5jwHn",
    "providerId": "HfD4UTceF"
  },
  "textTruncation": 1,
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

### Project Card / Detailed Hover / Meta / Description

```json
{
  "id": "MgTr8bAzkDWTcZ6nYf",
  "type": "RichTextNode",
  "name": "Description",
  "$groundNodeId": "MgTr8bAzk",
  "$originalId": "DWTcZ6nYf",
  "$replicaId": "MgTr8bAzk",
  "$scopeId": "HfD4UTceF",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "hr8BsBI0X",
  "height": "auto",
  "opacity": 1,
  "overflow": "clip",
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "D8kDp8Ri7",
    "providerId": "HfD4UTceF"
  },
  "textTruncation": 3,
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


### Service Row

```json
{
  "id": "zGB6uzYXv",
  "type": "ComponentNode",
  "name": "Service Row",
  "$parentId": "sn7IXw6X9",
  "$variants": [
    {
      "id": "GUB96I1Vm",
      "name": "Desktop"
    },
    {
      "id": "wOYglEFIA",
      "name": "Hover"
    },
    {
      "id": "sXQzrdbwm",
      "name": "Stacked"
    }
  ],
  "variables": [
    {
      "id": "iDv91YLBn",
      "initialValue": "01",
      "name": "Number",
      "type": "string"
    },
    {
      "id": "QTzCJ3KxF",
      "initialValue": "Photography",
      "name": "Title",
      "type": "string"
    },
    {
      "id": "RjMNh2w0N",
      "options": {
        "displayTextArea": true
      },
      "initialValue": "",
      "name": "Description",
      "type": "string"
    },
    {
      "id": "LBBX7F_63",
      "name": "Image",
      "type": "image"
    }
  ],
  "visible": false,
  "$control__iDv91YLBn": "01",
  "$control__QTzCJ3KxF": "Photography",
  "$control__RjMNh2w0N": "",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 0,
    "height": 0
  }
}
```

Element order: 1. Desktop; 2. Hover; 3. Stacked

### Service Row / Desktop

```json
{
  "id": "GUB96I1Vm",
  "type": "FrameNode",
  "name": "Desktop",
  "$groundNodeId": "GUB96I1Vm",
  "$isPrimary": true,
  "$scopeId": "zGB6uzYXv",
  "borderBottom": "0px",
  "borderColor": "var(--token-hPXvCQU2Y)",
  "borderLeft": "0px",
  "borderRight": "0px",
  "borderStyle": "solid",
  "borderTop": "1px",
  "constraintsLocked": false,
  "cursor": "default",
  "fill": "var(--token-bT_SS4uim)",
  "gap": "24px",
  "height": "168px",
  "layout": "stack",
  "left": "0px",
  "opacity": 1,
  "padding": "0px 16px 0px 16px",
  "paddingBottom": "0px",
  "paddingLeft": "16px",
  "paddingRight": "16px",
  "paddingTop": "0px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.45s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "1104px",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 1104,
    "height": 168
  }
}
```

Element order: 1. Number; 2. Text; 3. Thumbnail

### Service Row / Desktop / Number

```json
{
  "id": "JStvmlQi7",
  "type": "RichTextNode",
  "name": "Number",
  "$groundNodeId": "GUB96I1Vm",
  "$scopeId": "zGB6uzYXv",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "pssFAFhQB",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "iDv91YLBn",
    "providerId": "zGB6uzYXv"
  },
  "visible": true,
  "width": "64px",
  "$rect": {
    "x": -32,
    "y": -100,
    "width": 64,
    "height": 200
  }
}
```

### Service Row / Desktop / Text

```json
{
  "id": "bWXJ5r8kr",
  "type": "FrameNode",
  "name": "Text",
  "$groundNodeId": "GUB96I1Vm",
  "$scopeId": "zGB6uzYXv",
  "gap": "6px",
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

Element order: 1. Title; 2. Description

### Service Row / Desktop / Text / Title

```json
{
  "id": "ADYpb6s6R",
  "type": "RichTextNode",
  "name": "Title",
  "$groundNodeId": "GUB96I1Vm",
  "$scopeId": "zGB6uzYXv",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "AfvC8zQ62",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h4",
  "text": {
    "type": "reference",
    "id": "QTzCJ3KxF",
    "providerId": "zGB6uzYXv"
  },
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

### Service Row / Desktop / Text / Description

```json
{
  "id": "KUmzF60aR",
  "type": "RichTextNode",
  "name": "Description",
  "$groundNodeId": "GUB96I1Vm",
  "$scopeId": "zGB6uzYXv",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "hr8BsBI0X",
  "height": "auto",
  "maxWidth": "640px",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "RjMNh2w0N",
    "providerId": "zGB6uzYXv"
  },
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

### Service Row / Desktop / Thumbnail

```json
{
  "id": "FoSp1orx4",
  "type": "FrameNode",
  "name": "Thumbnail",
  "$groundNodeId": "GUB96I1Vm",
  "$scopeId": "zGB6uzYXv",
  "fill": {
    "type": "reference",
    "id": "LBBX7F_63",
    "providerId": "zGB6uzYXv"
  },
  "height": "104px",
  "opacity": 1,
  "position": "relative",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "transition": {
    "type": "spring",
    "duration": "0.45s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "132px",
  "$rect": {
    "x": -66,
    "y": -52,
    "width": 132,
    "height": 104
  }
}
```

### Service Row / Hover

```json
{
  "id": "wOYglEFIA",
  "type": "FrameNode",
  "name": "Hover",
  "gesture": "hover",
  "$groundNodeId": "wOYglEFIA",
  "$inheritsFrom": "GUB96I1Vm",
  "$isReplica": true,
  "$originalId": "GUB96I1Vm",
  "$scopeId": "zGB6uzYXv",
  "borderBottom": "0px",
  "borderColor": "var(--token-hPXvCQU2Y)",
  "borderLeft": "0px",
  "borderRight": "0px",
  "borderStyle": "solid",
  "borderTop": "1px",
  "constraintsLocked": false,
  "cursor": "default",
  "fill": "var(--token-XsaisJQki)",
  "gap": "24px",
  "height": "168px",
  "layout": "stack",
  "left": "0px",
  "opacity": 1,
  "padding": "0px 16px 0px 16px",
  "paddingBottom": "0px",
  "paddingLeft": "16px",
  "paddingRight": "16px",
  "paddingTop": "0px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "top": "268px",
  "transition": {
    "type": "spring",
    "duration": "0.45s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "1104px",
  "$rect": {
    "x": 0,
    "y": 268,
    "width": 1104,
    "height": 168
  }
}
```

Element order: 1. Number; 2. Text; 3. Thumbnail

### Service Row / Hover / Number

```json
{
  "id": "wOYglEFIAJStvmlQi7",
  "type": "RichTextNode",
  "name": "Number",
  "$groundNodeId": "wOYglEFIA",
  "$originalId": "JStvmlQi7",
  "$replicaId": "wOYglEFIA",
  "$scopeId": "zGB6uzYXv",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "pssFAFhQB",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "iDv91YLBn",
    "providerId": "zGB6uzYXv"
  },
  "visible": true,
  "width": "64px",
  "$rect": {
    "x": -32,
    "y": -100,
    "width": 64,
    "height": 200
  }
}
```

### Service Row / Hover / Text

```json
{
  "id": "wOYglEFIAbWXJ5r8kr",
  "type": "FrameNode",
  "name": "Text",
  "$groundNodeId": "wOYglEFIA",
  "$originalId": "bWXJ5r8kr",
  "$replicaId": "wOYglEFIA",
  "$scopeId": "zGB6uzYXv",
  "gap": "6px",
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

Element order: 1. Title; 2. Description

### Service Row / Hover / Text / Title

```json
{
  "id": "wOYglEFIAADYpb6s6R",
  "type": "RichTextNode",
  "name": "Title",
  "$groundNodeId": "wOYglEFIA",
  "$originalId": "ADYpb6s6R",
  "$replicaId": "wOYglEFIA",
  "$scopeId": "zGB6uzYXv",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "AfvC8zQ62",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h4",
  "text": {
    "type": "reference",
    "id": "QTzCJ3KxF",
    "providerId": "zGB6uzYXv"
  },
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

### Service Row / Hover / Text / Description

```json
{
  "id": "wOYglEFIAKUmzF60aR",
  "type": "RichTextNode",
  "name": "Description",
  "$groundNodeId": "wOYglEFIA",
  "$originalId": "KUmzF60aR",
  "$replicaId": "wOYglEFIA",
  "$scopeId": "zGB6uzYXv",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "hr8BsBI0X",
  "height": "auto",
  "maxWidth": "640px",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "RjMNh2w0N",
    "providerId": "zGB6uzYXv"
  },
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

### Service Row / Hover / Thumbnail

```json
{
  "id": "wOYglEFIAFoSp1orx4",
  "type": "FrameNode",
  "name": "Thumbnail",
  "$groundNodeId": "wOYglEFIA",
  "$originalId": "FoSp1orx4",
  "$replicaId": "wOYglEFIA",
  "$scopeId": "zGB6uzYXv",
  "fill": {
    "type": "reference",
    "id": "LBBX7F_63",
    "providerId": "zGB6uzYXv"
  },
  "height": "104px",
  "opacity": 1,
  "position": "relative",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "rotation": "-3deg",
  "rotateZ": "-3deg",
  "scale": 1.06,
  "transition": {
    "type": "spring",
    "duration": "0.45s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "132px",
  "$rect": {
    "x": -66,
    "y": -52,
    "width": 132,
    "height": 104
  }
}
```

### Service Row / Stacked

```json
{
  "id": "sXQzrdbwm",
  "type": "FrameNode",
  "name": "Stacked",
  "$groundNodeId": "sXQzrdbwm",
  "$isReplica": true,
  "$originalId": "GUB96I1Vm",
  "$scopeId": "zGB6uzYXv",
  "borderBottom": "0px",
  "borderColor": "var(--token-hPXvCQU2Y)",
  "borderLeft": "0px",
  "borderRight": "0px",
  "borderStyle": "solid",
  "borderTop": "1px",
  "constraintsLocked": false,
  "cursor": "default",
  "fill": "var(--token-bT_SS4uim)",
  "gap": "10px",
  "height": "252px",
  "layout": "stack",
  "left": "1250px",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "center",
  "stackWrapEnabled": false,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.45s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "342px",
  "$rect": {
    "x": 1250,
    "y": 0,
    "width": 342,
    "height": 252
  }
}
```

Element order: 1. Number; 2. Text; 3. Thumbnail

### Service Row / Stacked / Number

```json
{
  "id": "sXQzrdbwmJStvmlQi7",
  "type": "RichTextNode",
  "name": "Number",
  "$groundNodeId": "sXQzrdbwm",
  "$originalId": "JStvmlQi7",
  "$replicaId": "sXQzrdbwm",
  "$scopeId": "zGB6uzYXv",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "pssFAFhQB",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "iDv91YLBn",
    "providerId": "zGB6uzYXv"
  },
  "visible": true,
  "width": "64px",
  "$rect": {
    "x": -32,
    "y": -100,
    "width": 64,
    "height": 200
  }
}
```

### Service Row / Stacked / Text

```json
{
  "id": "sXQzrdbwmbWXJ5r8kr",
  "type": "FrameNode",
  "name": "Text",
  "$groundNodeId": "sXQzrdbwm",
  "$originalId": "bWXJ5r8kr",
  "$replicaId": "sXQzrdbwm",
  "$scopeId": "zGB6uzYXv",
  "gap": "6px",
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

Element order: 1. Title; 2. Description

### Service Row / Stacked / Text / Title

```json
{
  "id": "sXQzrdbwmADYpb6s6R",
  "type": "RichTextNode",
  "name": "Title",
  "$groundNodeId": "sXQzrdbwm",
  "$originalId": "ADYpb6s6R",
  "$replicaId": "sXQzrdbwm",
  "$scopeId": "zGB6uzYXv",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "AfvC8zQ62",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h4",
  "text": {
    "type": "reference",
    "id": "QTzCJ3KxF",
    "providerId": "zGB6uzYXv"
  },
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

### Service Row / Stacked / Text / Description

```json
{
  "id": "sXQzrdbwmKUmzF60aR",
  "type": "RichTextNode",
  "name": "Description",
  "$groundNodeId": "sXQzrdbwm",
  "$originalId": "KUmzF60aR",
  "$replicaId": "sXQzrdbwm",
  "$scopeId": "zGB6uzYXv",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "hr8BsBI0X",
  "height": "auto",
  "maxWidth": "640px",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "RjMNh2w0N",
    "providerId": "zGB6uzYXv"
  },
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

### Service Row / Stacked / Thumbnail

```json
{
  "id": "sXQzrdbwmFoSp1orx4",
  "type": "FrameNode",
  "name": "Thumbnail",
  "$groundNodeId": "sXQzrdbwm",
  "$originalId": "FoSp1orx4",
  "$replicaId": "sXQzrdbwm",
  "$scopeId": "zGB6uzYXv",
  "fill": {
    "type": "reference",
    "id": "LBBX7F_63",
    "providerId": "zGB6uzYXv"
  },
  "height": "104px",
  "opacity": 1,
  "position": "relative",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "transition": {
    "type": "spring",
    "duration": "0.45s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": false,
  "width": "132px",
  "$rect": {
    "x": -66,
    "y": -52,
    "width": 132,
    "height": 104
  }
}
```


### Service Card

```json
{
  "id": "IrTdWVumM",
  "type": "ComponentNode",
  "name": "Service Card",
  "$parentId": "sn7IXw6X9",
  "$variants": [
    {
      "id": "lsxMkeJA5",
      "name": "Default"
    },
    {
      "id": "v10OV2Ubk",
      "name": "Hover"
    }
  ],
  "variables": [
    {
      "id": "OnKHDoiY6",
      "initialValue": "01",
      "name": "Number",
      "type": "string"
    },
    {
      "id": "uz9nLU8bY",
      "initialValue": "Photography",
      "name": "Title",
      "type": "string"
    },
    {
      "id": "dwkYnNWPv",
      "options": {
        "displayTextArea": true
      },
      "initialValue": "",
      "name": "Description",
      "type": "string"
    }
  ],
  "visible": false,
  "$control__OnKHDoiY6": "01",
  "$control__uz9nLU8bY": "Photography",
  "$control__dwkYnNWPv": "",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 0,
    "height": 0
  }
}
```

Element order: 1. Default; 2. Hover

### Service Card / Default

```json
{
  "id": "lsxMkeJA5",
  "type": "FrameNode",
  "name": "Default",
  "$groundNodeId": "lsxMkeJA5",
  "$isPrimary": true,
  "$scopeId": "IrTdWVumM",
  "constraintsLocked": false,
  "cursor": "default",
  "fill": "var(--token-XsaisJQki)",
  "gap": "56px",
  "height": "auto",
  "layout": "stack",
  "left": "0px",
  "opacity": 1,
  "padding": "28px",
  "paddingBottom": "28px",
  "paddingLeft": "28px",
  "paddingRight": "28px",
  "paddingTop": "28px",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.45s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "352px",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 352,
    "height": 200
  }
}
```

Element order: 1. Number; 2. Text

### Service Card / Default / Number

```json
{
  "id": "e_vlE4Hyw",
  "type": "RichTextNode",
  "name": "Number",
  "$groundNodeId": "lsxMkeJA5",
  "$scopeId": "IrTdWVumM",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "rN6sqvcKi",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "OnKHDoiY6",
    "providerId": "IrTdWVumM"
  },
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

### Service Card / Default / Text

```json
{
  "id": "oaE1CIMHp",
  "type": "FrameNode",
  "name": "Text",
  "$groundNodeId": "lsxMkeJA5",
  "$scopeId": "IrTdWVumM",
  "gap": "10px",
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

Element order: 1. Title; 2. Description

### Service Card / Default / Text / Title

```json
{
  "id": "QoxNbPu7_",
  "type": "RichTextNode",
  "name": "Title",
  "$groundNodeId": "lsxMkeJA5",
  "$scopeId": "IrTdWVumM",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "AfvC8zQ62",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h4",
  "text": {
    "type": "reference",
    "id": "uz9nLU8bY",
    "providerId": "IrTdWVumM"
  },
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

### Service Card / Default / Text / Description

```json
{
  "id": "D6vRYJu61",
  "type": "RichTextNode",
  "name": "Description",
  "$groundNodeId": "lsxMkeJA5",
  "$scopeId": "IrTdWVumM",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "hr8BsBI0X",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "dwkYnNWPv",
    "providerId": "IrTdWVumM"
  },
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

### Service Card / Hover

```json
{
  "id": "v10OV2Ubk",
  "type": "FrameNode",
  "name": "Hover",
  "gesture": "hover",
  "$groundNodeId": "v10OV2Ubk",
  "$inheritsFrom": "lsxMkeJA5",
  "$isReplica": true,
  "$originalId": "lsxMkeJA5",
  "$scopeId": "IrTdWVumM",
  "constraintsLocked": false,
  "cursor": "default",
  "fill": "var(--token-E3qwCAZjj)",
  "gap": "56px",
  "height": "auto",
  "layout": "stack",
  "left": "0px",
  "opacity": 1,
  "padding": "28px",
  "paddingBottom": "28px",
  "paddingLeft": "28px",
  "paddingRight": "28px",
  "paddingTop": "28px",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "top": "400px",
  "transition": {
    "type": "spring",
    "duration": "0.45s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "352px",
  "$rect": {
    "x": 0,
    "y": 400,
    "width": 352,
    "height": 200
  }
}
```

Element order: 1. Number; 2. Text

### Service Card / Hover / Number

```json
{
  "id": "v10OV2Ubke_vlE4Hyw",
  "type": "RichTextNode",
  "name": "Number",
  "$groundNodeId": "v10OV2Ubk",
  "$originalId": "e_vlE4Hyw",
  "$replicaId": "v10OV2Ubk",
  "$scopeId": "IrTdWVumM",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "rN6sqvcKi",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "OnKHDoiY6",
    "providerId": "IrTdWVumM"
  },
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

### Service Card / Hover / Text

```json
{
  "id": "v10OV2UbkoaE1CIMHp",
  "type": "FrameNode",
  "name": "Text",
  "$groundNodeId": "v10OV2Ubk",
  "$originalId": "oaE1CIMHp",
  "$replicaId": "v10OV2Ubk",
  "$scopeId": "IrTdWVumM",
  "gap": "10px",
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

Element order: 1. Title; 2. Description

### Service Card / Hover / Text / Title

```json
{
  "id": "v10OV2UbkQoxNbPu7_",
  "type": "RichTextNode",
  "name": "Title",
  "$groundNodeId": "v10OV2Ubk",
  "$originalId": "QoxNbPu7_",
  "$replicaId": "v10OV2Ubk",
  "$scopeId": "IrTdWVumM",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "AfvC8zQ62",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h4",
  "text": {
    "type": "reference",
    "id": "uz9nLU8bY",
    "providerId": "IrTdWVumM"
  },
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

### Service Card / Hover / Text / Description

```json
{
  "id": "v10OV2UbkD6vRYJu61",
  "type": "RichTextNode",
  "name": "Description",
  "$groundNodeId": "v10OV2Ubk",
  "$originalId": "D6vRYJu61",
  "$replicaId": "v10OV2Ubk",
  "$scopeId": "IrTdWVumM",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "hr8BsBI0X",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "dwkYnNWPv",
    "providerId": "IrTdWVumM"
  },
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


### Client Card

```json
{
  "id": "zXJGAY5w5",
  "type": "ComponentNode",
  "name": "Client Card",
  "$parentId": "sn7IXw6X9",
  "$variants": [
    {
      "id": "deStx5Eyb",
      "name": "Default"
    },
    {
      "id": "CaW5KBvjQ",
      "name": "Hover"
    },
    {
      "id": "hO3Yr2VbE",
      "name": "Compact"
    }
  ],
  "variables": [
    {
      "id": "rp1schxgp",
      "initialValue": "NS",
      "name": "Monogram",
      "type": "string"
    },
    {
      "id": "ma78q1njT",
      "initialValue": "Northline Studio",
      "name": "Name",
      "type": "string"
    }
  ],
  "visible": false,
  "$control__rp1schxgp": "NS",
  "$control__ma78q1njT": "Northline Studio",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 0,
    "height": 0
  }
}
```

Element order: 1. Default; 2. Hover; 3. Compact

### Client Card / Default

```json
{
  "id": "deStx5Eyb",
  "type": "FrameNode",
  "name": "Default",
  "$groundNodeId": "deStx5Eyb",
  "$isPrimary": true,
  "$scopeId": "zXJGAY5w5",
  "constraintsLocked": false,
  "cursor": "default",
  "fill": "var(--token-XsaisJQki)",
  "gap": "12px",
  "height": "168px",
  "layout": "stack",
  "left": "0px",
  "opacity": 1,
  "padding": "16px",
  "paddingBottom": "16px",
  "paddingLeft": "16px",
  "paddingRight": "16px",
  "paddingTop": "16px",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "center",
  "stackWrapEnabled": false,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.45s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "352px",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 352,
    "height": 168
  }
}
```

Element order: 1. Monogram; 2. Name

### Client Card / Default / Monogram

```json
{
  "id": "aSF2YtA_B",
  "type": "RichTextNode",
  "name": "Monogram",
  "$groundNodeId": "deStx5Eyb",
  "$scopeId": "zXJGAY5w5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "rN6sqvcKi",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "rp1schxgp",
    "providerId": "zXJGAY5w5"
  },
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

### Client Card / Default / Name

```json
{
  "id": "SL1G3xNPV",
  "type": "RichTextNode",
  "name": "Name",
  "$groundNodeId": "deStx5Eyb",
  "$scopeId": "zXJGAY5w5",
  "textAlignment": "left",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "Ydd_Xeav7",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h5",
  "text": {
    "type": "reference",
    "id": "ma78q1njT",
    "providerId": "zXJGAY5w5"
  },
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

### Client Card / Hover

```json
{
  "id": "CaW5KBvjQ",
  "type": "FrameNode",
  "name": "Hover",
  "gesture": "hover",
  "$groundNodeId": "CaW5KBvjQ",
  "$inheritsFrom": "deStx5Eyb",
  "$isReplica": true,
  "$originalId": "deStx5Eyb",
  "$scopeId": "zXJGAY5w5",
  "constraintsLocked": false,
  "cursor": "default",
  "fill": "var(--token-E3qwCAZjj)",
  "gap": "12px",
  "height": "168px",
  "layout": "stack",
  "left": "0px",
  "opacity": 1,
  "padding": "16px",
  "paddingBottom": "16px",
  "paddingLeft": "16px",
  "paddingRight": "16px",
  "paddingTop": "16px",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "center",
  "stackWrapEnabled": false,
  "top": "268px",
  "transition": {
    "type": "spring",
    "duration": "0.45s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "352px",
  "$rect": {
    "x": 0,
    "y": 268,
    "width": 352,
    "height": 168
  }
}
```

Element order: 1. Monogram; 2. Name

### Client Card / Hover / Monogram

```json
{
  "id": "CaW5KBvjQaSF2YtA_B",
  "type": "RichTextNode",
  "name": "Monogram",
  "$groundNodeId": "CaW5KBvjQ",
  "$originalId": "aSF2YtA_B",
  "$replicaId": "CaW5KBvjQ",
  "$scopeId": "zXJGAY5w5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "rN6sqvcKi",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "rp1schxgp",
    "providerId": "zXJGAY5w5"
  },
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

### Client Card / Hover / Name

```json
{
  "id": "CaW5KBvjQSL1G3xNPV",
  "type": "RichTextNode",
  "name": "Name",
  "$groundNodeId": "CaW5KBvjQ",
  "$originalId": "SL1G3xNPV",
  "$replicaId": "CaW5KBvjQ",
  "$scopeId": "zXJGAY5w5",
  "textAlignment": "left",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "Ydd_Xeav7",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h5",
  "text": {
    "type": "reference",
    "id": "ma78q1njT",
    "providerId": "zXJGAY5w5"
  },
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

### Client Card / Compact

```json
{
  "id": "hO3Yr2VbE",
  "type": "FrameNode",
  "name": "Compact",
  "$groundNodeId": "hO3Yr2VbE",
  "$isReplica": true,
  "$originalId": "deStx5Eyb",
  "$scopeId": "zXJGAY5w5",
  "constraintsLocked": false,
  "cursor": "default",
  "fill": "var(--token-XsaisJQki)",
  "gap": "6px",
  "height": "128px",
  "layout": "stack",
  "left": "500px",
  "opacity": 1,
  "padding": "16px",
  "paddingBottom": "16px",
  "paddingLeft": "16px",
  "paddingRight": "16px",
  "paddingTop": "16px",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "center",
  "stackWrapEnabled": false,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.45s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "170px",
  "$rect": {
    "x": 500,
    "y": 0,
    "width": 170,
    "height": 128
  }
}
```

Element order: 1. Monogram; 2. Name

### Client Card / Compact / Monogram

```json
{
  "id": "hO3Yr2VbEaSF2YtA_B",
  "type": "RichTextNode",
  "name": "Monogram",
  "$groundNodeId": "hO3Yr2VbE",
  "$originalId": "aSF2YtA_B",
  "$replicaId": "hO3Yr2VbE",
  "$scopeId": "zXJGAY5w5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "rN6sqvcKi",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "rp1schxgp",
    "providerId": "zXJGAY5w5"
  },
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

### Client Card / Compact / Name

```json
{
  "id": "hO3Yr2VbESL1G3xNPV",
  "type": "RichTextNode",
  "name": "Name",
  "$groundNodeId": "hO3Yr2VbE",
  "$originalId": "SL1G3xNPV",
  "$replicaId": "hO3Yr2VbE",
  "$scopeId": "zXJGAY5w5",
  "textAlignment": "center",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "Ydd_Xeav7",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h5",
  "text": {
    "type": "reference",
    "id": "ma78q1njT",
    "providerId": "zXJGAY5w5"
  },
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


### Award Row

```json
{
  "id": "iArcxVwBp",
  "type": "ComponentNode",
  "name": "Award Row",
  "$parentId": "sn7IXw6X9",
  "$variants": [
    {
      "id": "M8iUamVBo",
      "name": "Default"
    }
  ],
  "variables": [
    {
      "id": "o29Ti2O5N",
      "initialValue": "2024",
      "name": "Year",
      "type": "string"
    },
    {
      "id": "mHAVAUnUK",
      "initialValue": "Independent Photography Selection",
      "name": "Title",
      "type": "string"
    }
  ],
  "visible": false,
  "$control__o29Ti2O5N": "2024",
  "$control__mHAVAUnUK": "Independent Photography Selection",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 0,
    "height": 0
  }
}
```

Element order: 1. Default

### Award Row / Default

```json
{
  "id": "M8iUamVBo",
  "type": "FrameNode",
  "name": "Default",
  "$groundNodeId": "M8iUamVBo",
  "$isPrimary": true,
  "$scopeId": "iArcxVwBp",
  "borderBottom": "0px",
  "borderColor": "var(--token-hPXvCQU2Y)",
  "borderLeft": "0px",
  "borderRight": "0px",
  "borderStyle": "solid",
  "borderTop": "1px",
  "constraintsLocked": false,
  "fill": "var(--token-bT_SS4uim)",
  "gap": "24px",
  "height": "88px",
  "layout": "stack",
  "left": "0px",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.4s",
    "bounce": 0.2,
    "delay": "0s"
  },
  "visible": true,
  "width": "700px",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 700,
    "height": 88
  }
}
```

Element order: 1. Year; 2. Title

### Award Row / Default / Year

```json
{
  "id": "Kg5b6nk32",
  "type": "RichTextNode",
  "name": "Year",
  "$groundNodeId": "M8iUamVBo",
  "$scopeId": "iArcxVwBp",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "pssFAFhQB",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "o29Ti2O5N",
    "providerId": "iArcxVwBp"
  },
  "visible": true,
  "width": "64px",
  "$rect": {
    "x": -32,
    "y": -100,
    "width": 64,
    "height": 200
  }
}
```

### Award Row / Default / Title

```json
{
  "id": "gvfcLrGKX",
  "type": "RichTextNode",
  "name": "Title",
  "$groundNodeId": "M8iUamVBo",
  "$scopeId": "iArcxVwBp",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "AfvC8zQ62",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h4",
  "text": {
    "type": "reference",
    "id": "mHAVAUnUK",
    "providerId": "iArcxVwBp"
  },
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


### Contact Card

```json
{
  "id": "cQ1Gxf_Lz",
  "type": "ComponentNode",
  "name": "Contact Card",
  "$parentId": "sn7IXw6X9",
  "$variants": [
    {
      "id": "RX7KFYGHf",
      "name": "Default"
    },
    {
      "id": "kB5kN0ioP",
      "name": "Hover"
    }
  ],
  "variables": [
    {
      "id": "fKj0mJ1jB",
      "name": "Icon",
      "type": "vectorsetitem",
      "initialValue": "",
      "set": "omX0gWFPqDwhaiWwf6ab"
    },
    {
      "id": "eMZtkE6zL",
      "initialValue": "Email",
      "name": "Label",
      "type": "string"
    },
    {
      "id": "ePV4GEvwu",
      "initialValue": "hello@virelune.studio",
      "name": "Value",
      "type": "string"
    },
    {
      "id": "kYDRMtRFv",
      "name": "Link",
      "type": "link"
    }
  ],
  "visible": false,
  "$control__fKj0mJ1jB": {
    "moduleId": "PHnaEKMsCFmquemlCSxJ",
    "identifier": "module:PHnaEKMsCFmquemlCSxJ/MIdBdxZFJhImvZLivnwC/lHPjf9ulG.js:default"
  },
  "$control__eMZtkE6zL": "Email",
  "$control__ePV4GEvwu": "hello@virelune.studio",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 0,
    "height": 0
  }
}
```

Element order: 1. Default; 2. Hover

### Contact Card / Default

```json
{
  "id": "RX7KFYGHf",
  "type": "FrameNode",
  "name": "Default",
  "$groundNodeId": "RX7KFYGHf",
  "$isPrimary": true,
  "$scopeId": "cQ1Gxf_Lz",
  "constraintsLocked": false,
  "fill": "var(--token-XsaisJQki)",
  "gap": "0px",
  "height": "160px",
  "layout": "stack",
  "left": "0px",
  "link": {
    "href": {
      "type": "reference",
      "id": "kYDRMtRFv",
      "providerId": "cQ1Gxf_Lz"
    }
  },
  "opacity": 1,
  "padding": "20px",
  "paddingBottom": "20px",
  "paddingLeft": "20px",
  "paddingRight": "20px",
  "paddingTop": "20px",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "space-between",
  "stackWrapEnabled": false,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.45s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "300px",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 300,
    "height": 160
  }
}
```

Element order: 1. Icon; 2. Text

### Contact Card / Default / Icon

```json
{
  "id": "VDviOC_5m",
  "type": "IconNode",
  "name": "Icon",
  "icon": {
    "type": "reference",
    "id": "fKj0mJ1jB",
    "providerId": "cQ1Gxf_Lz"
  },
  "$groundNodeId": "RX7KFYGHf",
  "$scopeId": "cQ1Gxf_Lz",
  "paginationVariants": null,
  "height": "22px",
  "opacity": 1,
  "position": "relative",
  "set": "omX0gWFPqDwhaiWwf6ab",
  "visible": true,
  "width": "22px",
  "$control__ezTt3ayMo": "rgb(0, 0, 0)",
  "$control__lschgej4H": 1.5,
  "$control__qxTvv_EBh": 0,
  "$rect": {
    "x": -11,
    "y": -11,
    "width": 22,
    "height": 22
  }
}
```

### Contact Card / Default / Text

```json
{
  "id": "OCbijVl1j",
  "type": "FrameNode",
  "name": "Text",
  "$groundNodeId": "RX7KFYGHf",
  "$scopeId": "cQ1Gxf_Lz",
  "gap": "6px",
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

Element order: 1. Label; 2. Value

### Contact Card / Default / Text / Label

```json
{
  "id": "WhFnihkdv",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "RX7KFYGHf",
  "$scopeId": "cQ1Gxf_Lz",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "eMZtkE6zL",
    "providerId": "cQ1Gxf_Lz"
  },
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

### Contact Card / Default / Text / Value

```json
{
  "id": "xCAyTVJH1",
  "type": "RichTextNode",
  "name": "Value",
  "$groundNodeId": "RX7KFYGHf",
  "$scopeId": "cQ1Gxf_Lz",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "Ydd_Xeav7",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h5",
  "text": {
    "type": "reference",
    "id": "ePV4GEvwu",
    "providerId": "cQ1Gxf_Lz"
  },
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

### Contact Card / Hover

```json
{
  "id": "kB5kN0ioP",
  "type": "FrameNode",
  "name": "Hover",
  "gesture": "hover",
  "$groundNodeId": "kB5kN0ioP",
  "$inheritsFrom": "RX7KFYGHf",
  "$isReplica": true,
  "$originalId": "RX7KFYGHf",
  "$scopeId": "cQ1Gxf_Lz",
  "constraintsLocked": false,
  "fill": "var(--token-E3qwCAZjj)",
  "gap": "0px",
  "height": "160px",
  "layout": "stack",
  "left": "0px",
  "link": {
    "href": {
      "type": "reference",
      "id": "kYDRMtRFv",
      "providerId": "cQ1Gxf_Lz"
    }
  },
  "opacity": 1,
  "padding": "20px",
  "paddingBottom": "20px",
  "paddingLeft": "20px",
  "paddingRight": "20px",
  "paddingTop": "20px",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "stackAlignment": "start",
  "stackDirection": "vertical",
  "stackDistribution": "space-between",
  "stackWrapEnabled": false,
  "top": "260px",
  "transition": {
    "type": "spring",
    "duration": "0.45s",
    "bounce": 0.1,
    "delay": "0s"
  },
  "visible": true,
  "width": "300px",
  "$rect": {
    "x": 0,
    "y": 260,
    "width": 300,
    "height": 160
  }
}
```

Element order: 1. Icon; 2. Text

### Contact Card / Hover / Icon

```json
{
  "id": "kB5kN0ioPVDviOC_5m",
  "type": "IconNode",
  "name": "Icon",
  "icon": {
    "type": "reference",
    "id": "fKj0mJ1jB",
    "providerId": "cQ1Gxf_Lz"
  },
  "$groundNodeId": "kB5kN0ioP",
  "$originalId": "VDviOC_5m",
  "$replicaId": "kB5kN0ioP",
  "$scopeId": "cQ1Gxf_Lz",
  "paginationVariants": null,
  "height": "22px",
  "opacity": 1,
  "position": "relative",
  "set": "omX0gWFPqDwhaiWwf6ab",
  "visible": true,
  "width": "22px",
  "$control__ezTt3ayMo": "rgb(0, 0, 0)",
  "$control__lschgej4H": 1.5,
  "$control__qxTvv_EBh": 0,
  "$rect": {
    "x": -11,
    "y": -11,
    "width": 22,
    "height": 22
  }
}
```

### Contact Card / Hover / Text

```json
{
  "id": "kB5kN0ioPOCbijVl1j",
  "type": "FrameNode",
  "name": "Text",
  "$groundNodeId": "kB5kN0ioP",
  "$originalId": "OCbijVl1j",
  "$replicaId": "kB5kN0ioP",
  "$scopeId": "cQ1Gxf_Lz",
  "gap": "6px",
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

Element order: 1. Label; 2. Value

### Contact Card / Hover / Text / Label

```json
{
  "id": "kB5kN0ioPWhFnihkdv",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "kB5kN0ioP",
  "$originalId": "WhFnihkdv",
  "$replicaId": "kB5kN0ioP",
  "$scopeId": "cQ1Gxf_Lz",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "eMZtkE6zL",
    "providerId": "cQ1Gxf_Lz"
  },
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

### Contact Card / Hover / Text / Value

```json
{
  "id": "kB5kN0ioPxCAyTVJH1",
  "type": "RichTextNode",
  "name": "Value",
  "$groundNodeId": "kB5kN0ioP",
  "$originalId": "xCAyTVJH1",
  "$replicaId": "kB5kN0ioP",
  "$scopeId": "cQ1Gxf_Lz",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "Ydd_Xeav7",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h5",
  "text": {
    "type": "reference",
    "id": "ePV4GEvwu",
    "providerId": "cQ1Gxf_Lz"
  },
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


### Social Row

```json
{
  "id": "Ze2J_mqGP",
  "type": "ComponentNode",
  "name": "Social Row",
  "$parentId": "sn7IXw6X9",
  "$variants": [
    {
      "id": "tMcNneHiu",
      "name": "Default"
    },
    {
      "id": "lUf7wwvsW",
      "name": "Hover"
    }
  ],
  "variables": [
    {
      "id": "o29dAR2Wn",
      "initialValue": "Instagram",
      "name": "Network",
      "type": "string"
    },
    {
      "id": "PAoVjaO0_",
      "initialValue": "@virelune.studio",
      "name": "Handle",
      "type": "string"
    },
    {
      "id": "i3cQeId0E",
      "name": "Link",
      "type": "link"
    }
  ],
  "visible": false,
  "$control__o29dAR2Wn": "Instagram",
  "$control__PAoVjaO0_": "@virelune.studio",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 0,
    "height": 0
  }
}
```

Element order: 1. Default; 2. Hover

### Social Row / Default

```json
{
  "id": "tMcNneHiu",
  "type": "FrameNode",
  "name": "Default",
  "$groundNodeId": "tMcNneHiu",
  "$isPrimary": true,
  "$scopeId": "Ze2J_mqGP",
  "borderBottom": "0px",
  "borderColor": "var(--token-hPXvCQU2Y)",
  "borderLeft": "0px",
  "borderRight": "0px",
  "borderStyle": "solid",
  "borderTop": "1px",
  "constraintsLocked": false,
  "cursor": "pointer",
  "fill": "var(--token-bT_SS4uim)",
  "gap": "0px",
  "height": "64px",
  "layout": "stack",
  "left": "0px",
  "link": {
    "href": {
      "type": "reference",
      "id": "i3cQeId0E",
      "providerId": "Ze2J_mqGP"
    },
    "openInNewTab": true
  },
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "space-between",
  "stackWrapEnabled": true,
  "top": "0px",
  "transition": {
    "type": "spring",
    "duration": "0.4s",
    "bounce": 0.2,
    "delay": "0s"
  },
  "visible": true,
  "width": "500px",
  "$rect": {
    "x": 0,
    "y": 0,
    "width": 500,
    "height": 64
  }
}
```

Element order: 1. Network; 2. Handle

### Social Row / Default / Network

```json
{
  "id": "uwVWmMYVD",
  "type": "RichTextNode",
  "name": "Network",
  "$groundNodeId": "tMcNneHiu",
  "$scopeId": "Ze2J_mqGP",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "Ydd_Xeav7",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h5",
  "text": {
    "type": "reference",
    "id": "o29dAR2Wn",
    "providerId": "Ze2J_mqGP"
  },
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

### Social Row / Default / Handle

```json
{
  "id": "Fe2Uy5UAs",
  "type": "RichTextNode",
  "name": "Handle",
  "$groundNodeId": "tMcNneHiu",
  "$scopeId": "Ze2J_mqGP",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "PAoVjaO0_",
    "providerId": "Ze2J_mqGP"
  },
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

### Social Row / Hover

```json
{
  "id": "lUf7wwvsW",
  "type": "FrameNode",
  "name": "Hover",
  "gesture": "hover",
  "$groundNodeId": "lUf7wwvsW",
  "$inheritsFrom": "tMcNneHiu",
  "$isReplica": true,
  "$originalId": "tMcNneHiu",
  "$scopeId": "Ze2J_mqGP",
  "borderBottom": "0px",
  "borderColor": "var(--token-hPXvCQU2Y)",
  "borderLeft": "0px",
  "borderRight": "0px",
  "borderStyle": "solid",
  "borderTop": "1px",
  "constraintsLocked": false,
  "cursor": "pointer",
  "fill": "var(--token-bT_SS4uim)",
  "gap": "0px",
  "height": "64px",
  "layout": "stack",
  "left": "0px",
  "link": {
    "href": {
      "type": "reference",
      "id": "i3cQeId0E",
      "providerId": "Ze2J_mqGP"
    },
    "openInNewTab": true
  },
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "space-between",
  "stackWrapEnabled": true,
  "top": "164px",
  "transition": {
    "type": "spring",
    "duration": "0.4s",
    "bounce": 0.2,
    "delay": "0s"
  },
  "visible": true,
  "width": "500px",
  "$rect": {
    "x": 0,
    "y": 164,
    "width": 500,
    "height": 64
  }
}
```

Element order: 1. Network; 2. Handle

### Social Row / Hover / Network

```json
{
  "id": "lUf7wwvsWuwVWmMYVD",
  "type": "RichTextNode",
  "name": "Network",
  "$groundNodeId": "lUf7wwvsW",
  "$originalId": "uwVWmMYVD",
  "$replicaId": "lUf7wwvsW",
  "$scopeId": "Ze2J_mqGP",
  "textColor": "var(--token-lNMLIMWSS)",
  "textStylePreset": "Ydd_Xeav7",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h5",
  "text": {
    "type": "reference",
    "id": "o29dAR2Wn",
    "providerId": "Ze2J_mqGP"
  },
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

### Social Row / Hover / Handle

```json
{
  "id": "lUf7wwvsWFe2Uy5UAs",
  "type": "RichTextNode",
  "name": "Handle",
  "$groundNodeId": "lUf7wwvsW",
  "$originalId": "Fe2Uy5UAs",
  "$replicaId": "lUf7wwvsW",
  "$scopeId": "Ze2J_mqGP",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "PAoVjaO0_",
    "providerId": "Ze2J_mqGP"
  },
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


### Footer

```json
{
  "id": "br_V8s3Zi",
  "type": "ComponentNode",
  "name": "Footer",
  "$parentId": "sn7IXw6X9",
  "$variants": [
    {
      "id": "QN9YIEKk3",
      "name": "Desktop"
    },
    {
      "id": "KNIKQpXsC",
      "name": "Stacked"
    }
  ],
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

Element order: 1. Desktop; 2. Stacked

### Footer / Desktop

```json
{
  "id": "QN9YIEKk3",
  "type": "FrameNode",
  "name": "Desktop",
  "$groundNodeId": "QN9YIEKk3",
  "$isPrimary": true,
  "$scopeId": "br_V8s3Zi",
  "constraintsLocked": false,
  "fill": "var(--token-FwLjtCwYX)",
  "gap": "0px",
  "height": "auto",
  "htmlTag": "footer",
  "layout": "stack",
  "left": "0px",
  "opacity": 1,
  "overflow": "clip",
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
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
    "height": 200
  }
}
```

Element order: 1. Gradient Strip; 2. Body

### Footer / Desktop / Gradient Strip

```json
{
  "id": "X8xqqk1gs",
  "type": "FrameNode",
  "name": "Gradient Strip",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "fill": "linear-gradient(90deg, #C8F0BE 0%, #D8F05E 55.00000000000001%, #EFF29B 100%)",
  "height": "36px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -18,
    "width": 200,
    "height": 36
  }
}
```

### Footer / Desktop / Body

```json
{
  "id": "mlmLwXTAR",
  "type": "FrameNode",
  "name": "Body",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "gap": "72px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "24px 48px 24px 48px",
  "paddingBottom": "24px",
  "paddingLeft": "48px",
  "paddingRight": "48px",
  "paddingTop": "24px",
  "position": "relative",
  "stackAlignment": "center",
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

Element order: 1. Top Row; 2. Main Row; 3. Wordmark; 4. Bottom Row

### Footer / Desktop / Body / Top Row

```json
{
  "id": "Ow55X19gi",
  "type": "FrameNode",
  "name": "Top Row",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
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
  "stackDistribution": "space-between",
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

Element order: 1. Availability; 2. Location; 3. Reach

### Footer / Desktop / Body / Top Row / Availability

```json
{
  "id": "zmgt_cUkD",
  "type": "RichTextNode",
  "name": "Availability",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Open for selected projects",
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

### Footer / Desktop / Body / Top Row / Availability / TextBlock

```json
{
  "id": "v:zmgt_cUkD:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Desktop / Body / Top Row / Availability / TextBlock / TextRun

```json
{
  "id": "v:zmgt_cUkD:0:0",
  "type": "TextRun",
  "text": "Open for selected projects",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-EHfXQpf8f)"
}
```

### Footer / Desktop / Body / Top Row / Location

```json
{
  "id": "ouq1rN7We",
  "type": "RichTextNode",
  "name": "Location",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Los Angeles, California",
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

### Footer / Desktop / Body / Top Row / Location / TextBlock

```json
{
  "id": "v:ouq1rN7We:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Desktop / Body / Top Row / Location / TextBlock / TextRun

```json
{
  "id": "v:ouq1rN7We:0:0",
  "type": "TextRun",
  "text": "Los Angeles, California",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-EHfXQpf8f)"
}
```

### Footer / Desktop / Body / Top Row / Reach

```json
{
  "id": "nEstc2XjZ",
  "type": "RichTextNode",
  "name": "Reach",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Available worldwide",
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

### Footer / Desktop / Body / Top Row / Reach / TextBlock

```json
{
  "id": "v:nEstc2XjZ:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Desktop / Body / Top Row / Reach / TextBlock / TextRun

```json
{
  "id": "v:nEstc2XjZ:0:0",
  "type": "TextRun",
  "text": "Available worldwide",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-EHfXQpf8f)"
}
```

### Footer / Desktop / Body / Main Row

```json
{
  "id": "yS8_z6x5E",
  "type": "FrameNode",
  "name": "Main Row",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "gap": "48px",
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
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. CTA; 2. Links

### Footer / Desktop / Body / Main Row / CTA

```json
{
  "id": "S7Q9h2djR",
  "type": "FrameNode",
  "name": "CTA",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "gap": "16px",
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

Element order: 1. CTA Heading; 2. Supporting Line; 3. Button Wrap

### Footer / Desktop / Body / Main Row / CTA / CTA Heading

```json
{
  "id": "Bq3fy8cYP",
  "type": "RichTextNode",
  "name": "CTA Heading",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "maxWidth": "460px",
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": "Love what you see? Let’s create.",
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

### Footer / Desktop / Body / Main Row / CTA / CTA Heading / TextBlock

```json
{
  "id": "v:Bq3fy8cYP:0",
  "type": "TextBlock",
  "tag": "h3",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextRun

### Footer / Desktop / Body / Main Row / CTA / CTA Heading / TextBlock / TextRun

```json
{
  "id": "v:Bq3fy8cYP:0:0",
  "type": "TextRun",
  "text": "Love what you see? Let’s create.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-XsaisJQki)"
}
```

### Footer / Desktop / Body / Main Row / CTA / Supporting Line

```json
{
  "id": "NGOuOyGax",
  "type": "RichTextNode",
  "name": "Supporting Line",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "hr8BsBI0X",
  "height": "auto",
  "maxWidth": "420px",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Good ideas start with a conversation. Tell me what you’re working on.",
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

### Footer / Desktop / Body / Main Row / CTA / Supporting Line / TextBlock

```json
{
  "id": "v:NGOuOyGax:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "hr8BsBI0X"
}
```

Element order: 1. TextRun

### Footer / Desktop / Body / Main Row / CTA / Supporting Line / TextBlock / TextRun

```json
{
  "id": "v:NGOuOyGax:0:0",
  "type": "TextRun",
  "text": "Good ideas start with a conversation. Tell me what you’re working on.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-EHfXQpf8f)"
}
```

### Footer / Desktop / Body / Main Row / CTA / Button Wrap

```json
{
  "id": "Mn4mtpwB5",
  "type": "FrameNode",
  "name": "Button Wrap",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "8px 0px 0px 0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "8px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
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

Element order: 1. Button

### Footer / Desktop / Body / Main Row / CTA / Button Wrap / Button

```json
{
  "id": "Krk40E8Zg",
  "type": "ComponentInstanceNode",
  "name": "Button",
  "$componentDisplayName": "Button",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "paginationVariants": null,
  "component": "ZZhVRYocK",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__variant": "TbG__NySp",
  "$control__wMOZQ0Xc6": "Book a call",
  "$control__VKhHbPbmf": "/contact",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### Footer / Desktop / Body / Main Row / Links

```json
{
  "id": "bI88EvmzX",
  "type": "FrameNode",
  "name": "Links",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "gap": "72px",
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
  "width": "auto",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Navigation; 2. Socials

### Footer / Desktop / Body / Main Row / Links / Navigation

```json
{
  "id": "Ia0AtNO5k",
  "type": "FrameNode",
  "name": "Navigation",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "gap": "10px",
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
  "width": "auto",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Home; 2. About; 3. Work; 4. Contact

### Footer / Desktop / Body / Main Row / Links / Navigation / Home

```json
{
  "id": "GJXA0mrSb",
  "type": "RichTextNode",
  "name": "Home",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "link": {
    "href": "/",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Home",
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

### Footer / Desktop / Body / Main Row / Links / Navigation / Home / TextBlock

```json
{
  "id": "v:GJXA0mrSb:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Desktop / Body / Main Row / Links / Navigation / Home / TextBlock / TextRun

```json
{
  "id": "v:GJXA0mrSb:0:0",
  "type": "TextRun",
  "text": "Home",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "textColor": "var(--token-XsaisJQki)"
}
```

### Footer / Desktop / Body / Main Row / Links / Navigation / About

```json
{
  "id": "YMZs2RHJi",
  "type": "RichTextNode",
  "name": "About",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "link": {
    "href": "/about",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "About",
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

### Footer / Desktop / Body / Main Row / Links / Navigation / About / TextBlock

```json
{
  "id": "v:YMZs2RHJi:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Desktop / Body / Main Row / Links / Navigation / About / TextBlock / TextRun

```json
{
  "id": "v:YMZs2RHJi:0:0",
  "type": "TextRun",
  "text": "About",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/about",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "textColor": "var(--token-XsaisJQki)"
}
```

### Footer / Desktop / Body / Main Row / Links / Navigation / Work

```json
{
  "id": "IA1d46Kt0",
  "type": "RichTextNode",
  "name": "Work",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "link": {
    "href": "/work",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Work",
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

### Footer / Desktop / Body / Main Row / Links / Navigation / Work / TextBlock

```json
{
  "id": "v:IA1d46Kt0:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Desktop / Body / Main Row / Links / Navigation / Work / TextBlock / TextRun

```json
{
  "id": "v:IA1d46Kt0:0:0",
  "type": "TextRun",
  "text": "Work",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/work",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "textColor": "var(--token-XsaisJQki)"
}
```

### Footer / Desktop / Body / Main Row / Links / Navigation / Contact

```json
{
  "id": "IvqHXtJ1R",
  "type": "RichTextNode",
  "name": "Contact",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "link": {
    "href": "/contact",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Contact",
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

### Footer / Desktop / Body / Main Row / Links / Navigation / Contact / TextBlock

```json
{
  "id": "v:IvqHXtJ1R:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Desktop / Body / Main Row / Links / Navigation / Contact / TextBlock / TextRun

```json
{
  "id": "v:IvqHXtJ1R:0:0",
  "type": "TextRun",
  "text": "Contact",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/contact",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "textColor": "var(--token-XsaisJQki)"
}
```

### Footer / Desktop / Body / Main Row / Links / Socials

```json
{
  "id": "TTuC9LzqE",
  "type": "FrameNode",
  "name": "Socials",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "gap": "10px",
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
  "width": "auto",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Instagram; 2. Vimeo; 3. TikTok; 4. Threads

### Footer / Desktop / Body / Main Row / Links / Socials / Instagram

```json
{
  "id": "J9CZecxY7",
  "type": "RichTextNode",
  "name": "Instagram",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "link": {
    "href": "https://instagram.com/virelune.studio",
    "openInNewTab": true,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Instagram",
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

### Footer / Desktop / Body / Main Row / Links / Socials / Instagram / TextBlock

```json
{
  "id": "v:J9CZecxY7:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Desktop / Body / Main Row / Links / Socials / Instagram / TextBlock / TextRun

```json
{
  "id": "v:J9CZecxY7:0:0",
  "type": "TextRun",
  "text": "Instagram",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "https://instagram.com/virelune.studio",
    "openInNewTab": true,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "textColor": "var(--token-XsaisJQki)"
}
```

### Footer / Desktop / Body / Main Row / Links / Socials / Vimeo

```json
{
  "id": "VHcIN03K8",
  "type": "RichTextNode",
  "name": "Vimeo",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "link": {
    "href": "https://vimeo.com/virelunestudio",
    "openInNewTab": true,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Vimeo",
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

### Footer / Desktop / Body / Main Row / Links / Socials / Vimeo / TextBlock

```json
{
  "id": "v:VHcIN03K8:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Desktop / Body / Main Row / Links / Socials / Vimeo / TextBlock / TextRun

```json
{
  "id": "v:VHcIN03K8:0:0",
  "type": "TextRun",
  "text": "Vimeo",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "https://vimeo.com/virelunestudio",
    "openInNewTab": true,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "textColor": "var(--token-XsaisJQki)"
}
```

### Footer / Desktop / Body / Main Row / Links / Socials / TikTok

```json
{
  "id": "XwyeiTay1",
  "type": "RichTextNode",
  "name": "TikTok",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "link": {
    "href": "https://tiktok.com/@virelune.studio",
    "openInNewTab": true,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "TikTok",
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

### Footer / Desktop / Body / Main Row / Links / Socials / TikTok / TextBlock

```json
{
  "id": "v:XwyeiTay1:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Desktop / Body / Main Row / Links / Socials / TikTok / TextBlock / TextRun

```json
{
  "id": "v:XwyeiTay1:0:0",
  "type": "TextRun",
  "text": "TikTok",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "https://tiktok.com/@virelune.studio",
    "openInNewTab": true,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "textColor": "var(--token-XsaisJQki)"
}
```

### Footer / Desktop / Body / Main Row / Links / Socials / Threads

```json
{
  "id": "IQWWI1PoH",
  "type": "RichTextNode",
  "name": "Threads",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "link": {
    "href": "https://threads.net/@virelune.studio",
    "openInNewTab": true,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Threads",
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

### Footer / Desktop / Body / Main Row / Links / Socials / Threads / TextBlock

```json
{
  "id": "v:IQWWI1PoH:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Desktop / Body / Main Row / Links / Socials / Threads / TextBlock / TextRun

```json
{
  "id": "v:IQWWI1PoH:0:0",
  "type": "TextRun",
  "text": "Threads",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "https://threads.net/@virelune.studio",
    "openInNewTab": true,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "textColor": "var(--token-XsaisJQki)"
}
```

### Footer / Desktop / Body / Wordmark

```json
{
  "id": "IytHIgmel",
  "type": "RichTextNode",
  "name": "Wordmark",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "fontName": "Inter Display",
  "fontSize": "auto-fit",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.05em",
  "lineHeight": "1em",
  "textColor": "var(--token-XsaisJQki)",
  "fontSizeScale": "100%",
  "height": "auto",
  "maxWidth": "1320px",
  "opacity": 1,
  "overflow": "visible",
  "position": "relative",
  "tag": "p",
  "text": "VIRELUNE",
  "userSelect": "none",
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

### Footer / Desktop / Body / Wordmark / TextBlock

```json
{
  "id": "v:IytHIgmel:0",
  "type": "TextBlock",
  "tag": "p",
  "fontName": "Inter Display",
  "fontSize": "200px",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.05em",
  "lineHeight": "1em",
  "textColor": "var(--token-XsaisJQki)"
}
```

Element order: 1. TextRun

### Footer / Desktop / Body / Wordmark / TextBlock / TextRun

```json
{
  "id": "v:IytHIgmel:0:0",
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
  "textColor": "var(--token-XsaisJQki)"
}
```

### Footer / Desktop / Body / Bottom Row

```json
{
  "id": "bMLfBncXX",
  "type": "FrameNode",
  "name": "Bottom Row",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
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
  "stackDistribution": "space-between",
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

Element order: 1. Copyright; 2. Footer Note

### Footer / Desktop / Body / Bottom Row / Copyright

```json
{
  "id": "dKpFtbX5Z",
  "type": "RichTextNode",
  "name": "Copyright",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "© 2026 Virelune. All rights reserved.",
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

### Footer / Desktop / Body / Bottom Row / Copyright / TextBlock

```json
{
  "id": "v:dKpFtbX5Z:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Desktop / Body / Bottom Row / Copyright / TextBlock / TextRun

```json
{
  "id": "v:dKpFtbX5Z:0:0",
  "type": "TextRun",
  "text": "© 2026 Virelune. All rights reserved.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-EHfXQpf8f)"
}
```

### Footer / Desktop / Body / Bottom Row / Footer Note

```json
{
  "id": "GZ1OUZmSB",
  "type": "RichTextNode",
  "name": "Footer Note",
  "$groundNodeId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Independent photographer & filmmaker",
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

### Footer / Desktop / Body / Bottom Row / Footer Note / TextBlock

```json
{
  "id": "v:GZ1OUZmSB:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Desktop / Body / Bottom Row / Footer Note / TextBlock / TextRun

```json
{
  "id": "v:GZ1OUZmSB:0:0",
  "type": "TextRun",
  "text": "Independent photographer & filmmaker",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-EHfXQpf8f)"
}
```

### Footer / Stacked

```json
{
  "id": "KNIKQpXsC",
  "type": "FrameNode",
  "name": "Stacked",
  "$groundNodeId": "KNIKQpXsC",
  "$isReplica": true,
  "$originalId": "QN9YIEKk3",
  "$scopeId": "br_V8s3Zi",
  "constraintsLocked": false,
  "fill": "var(--token-FwLjtCwYX)",
  "gap": "0px",
  "height": "auto",
  "htmlTag": "footer",
  "layout": "stack",
  "left": "1300px",
  "opacity": 1,
  "overflow": "clip",
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "stackAlignment": "center",
  "stackDirection": "vertical",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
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
    "x": 1300,
    "y": 0,
    "width": 390,
    "height": 200
  }
}
```

Element order: 1. Gradient Strip; 2. Body

### Footer / Stacked / Gradient Strip

```json
{
  "id": "KNIKQpXsCX8xqqk1gs",
  "type": "FrameNode",
  "name": "Gradient Strip",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "X8xqqk1gs",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "fill": "linear-gradient(90deg, #C8F0BE 0%, #D8F05E 55.00000000000001%, #EFF29B 100%)",
  "height": "36px",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -18,
    "width": 200,
    "height": 36
  }
}
```

### Footer / Stacked / Body

```json
{
  "id": "KNIKQpXsCmlmLwXTAR",
  "type": "FrameNode",
  "name": "Body",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "mlmLwXTAR",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "gap": "48px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "24px",
  "paddingBottom": "24px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "24px",
  "position": "relative",
  "stackAlignment": "center",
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

Element order: 1. Top Row; 2. Main Row; 3. Wordmark; 4. Bottom Row

### Footer / Stacked / Body / Top Row

```json
{
  "id": "KNIKQpXsCOw55X19gi",
  "type": "FrameNode",
  "name": "Top Row",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "Ow55X19gi",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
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
  "stackDistribution": "space-between",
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

Element order: 1. Availability; 2. Location; 3. Reach

### Footer / Stacked / Body / Top Row / Availability

```json
{
  "id": "KNIKQpXsCzmgt_cUkD",
  "type": "RichTextNode",
  "name": "Availability",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "zmgt_cUkD",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Open for selected projects",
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

### Footer / Stacked / Body / Top Row / Availability / TextBlock

```json
{
  "id": "v:KNIKQpXsCzmgt_cUkD:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Stacked / Body / Top Row / Availability / TextBlock / TextRun

```json
{
  "id": "v:KNIKQpXsCzmgt_cUkD:0:0",
  "type": "TextRun",
  "text": "Open for selected projects",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-EHfXQpf8f)"
}
```

### Footer / Stacked / Body / Top Row / Location

```json
{
  "id": "KNIKQpXsCouq1rN7We",
  "type": "RichTextNode",
  "name": "Location",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "ouq1rN7We",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Los Angeles, California",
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

### Footer / Stacked / Body / Top Row / Location / TextBlock

```json
{
  "id": "v:KNIKQpXsCouq1rN7We:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Stacked / Body / Top Row / Location / TextBlock / TextRun

```json
{
  "id": "v:KNIKQpXsCouq1rN7We:0:0",
  "type": "TextRun",
  "text": "Los Angeles, California",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-EHfXQpf8f)"
}
```

### Footer / Stacked / Body / Top Row / Reach

```json
{
  "id": "KNIKQpXsCnEstc2XjZ",
  "type": "RichTextNode",
  "name": "Reach",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "nEstc2XjZ",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Available worldwide",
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

### Footer / Stacked / Body / Top Row / Reach / TextBlock

```json
{
  "id": "v:KNIKQpXsCnEstc2XjZ:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Stacked / Body / Top Row / Reach / TextBlock / TextRun

```json
{
  "id": "v:KNIKQpXsCnEstc2XjZ:0:0",
  "type": "TextRun",
  "text": "Available worldwide",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-EHfXQpf8f)"
}
```

### Footer / Stacked / Body / Main Row

```json
{
  "id": "KNIKQpXsCyS8_z6x5E",
  "type": "FrameNode",
  "name": "Main Row",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "yS8_z6x5E",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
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
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. CTA; 2. Links

### Footer / Stacked / Body / Main Row / CTA

```json
{
  "id": "KNIKQpXsCS7Q9h2djR",
  "type": "FrameNode",
  "name": "CTA",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "S7Q9h2djR",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "gap": "16px",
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

Element order: 1. CTA Heading; 2. Supporting Line; 3. Button Wrap

### Footer / Stacked / Body / Main Row / CTA / CTA Heading

```json
{
  "id": "KNIKQpXsCBq3fy8cYP",
  "type": "RichTextNode",
  "name": "CTA Heading",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "Bq3fy8cYP",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "maxWidth": "460px",
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": "Love what you see? Let’s create.",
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

### Footer / Stacked / Body / Main Row / CTA / CTA Heading / TextBlock

```json
{
  "id": "v:KNIKQpXsCBq3fy8cYP:0",
  "type": "TextBlock",
  "tag": "h3",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "R92fyTC96"
}
```

Element order: 1. TextRun

### Footer / Stacked / Body / Main Row / CTA / CTA Heading / TextBlock / TextRun

```json
{
  "id": "v:KNIKQpXsCBq3fy8cYP:0:0",
  "type": "TextRun",
  "text": "Love what you see? Let’s create.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-XsaisJQki)"
}
```

### Footer / Stacked / Body / Main Row / CTA / Supporting Line

```json
{
  "id": "KNIKQpXsCNGOuOyGax",
  "type": "RichTextNode",
  "name": "Supporting Line",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "NGOuOyGax",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "hr8BsBI0X",
  "height": "auto",
  "maxWidth": "420px",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Good ideas start with a conversation. Tell me what you’re working on.",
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

### Footer / Stacked / Body / Main Row / CTA / Supporting Line / TextBlock

```json
{
  "id": "v:KNIKQpXsCNGOuOyGax:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "hr8BsBI0X"
}
```

Element order: 1. TextRun

### Footer / Stacked / Body / Main Row / CTA / Supporting Line / TextBlock / TextRun

```json
{
  "id": "v:KNIKQpXsCNGOuOyGax:0:0",
  "type": "TextRun",
  "text": "Good ideas start with a conversation. Tell me what you’re working on.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-EHfXQpf8f)"
}
```

### Footer / Stacked / Body / Main Row / CTA / Button Wrap

```json
{
  "id": "KNIKQpXsCMn4mtpwB5",
  "type": "FrameNode",
  "name": "Button Wrap",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "Mn4mtpwB5",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "8px 0px 0px 0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "8px",
  "position": "relative",
  "stackAlignment": "start",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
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

Element order: 1. Button

### Footer / Stacked / Body / Main Row / CTA / Button Wrap / Button

```json
{
  "id": "KNIKQpXsCKrk40E8Zg",
  "type": "ComponentInstanceNode",
  "name": "Button",
  "$componentDisplayName": "Button",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "Krk40E8Zg",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "paginationVariants": null,
  "component": "ZZhVRYocK",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__variant": "TbG__NySp",
  "$control__wMOZQ0Xc6": "Book a call",
  "$control__VKhHbPbmf": "/contact",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### Footer / Stacked / Body / Main Row / Links

```json
{
  "id": "KNIKQpXsCbI88EvmzX",
  "type": "FrameNode",
  "name": "Links",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "bI88EvmzX",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "gap": "72px",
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
  "width": "auto",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Navigation; 2. Socials

### Footer / Stacked / Body / Main Row / Links / Navigation

```json
{
  "id": "KNIKQpXsCIa0AtNO5k",
  "type": "FrameNode",
  "name": "Navigation",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "Ia0AtNO5k",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "gap": "10px",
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
  "width": "auto",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Home; 2. About; 3. Work; 4. Contact

### Footer / Stacked / Body / Main Row / Links / Navigation / Home

```json
{
  "id": "KNIKQpXsCGJXA0mrSb",
  "type": "RichTextNode",
  "name": "Home",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "GJXA0mrSb",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "link": {
    "href": "/",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Home",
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

### Footer / Stacked / Body / Main Row / Links / Navigation / Home / TextBlock

```json
{
  "id": "v:KNIKQpXsCGJXA0mrSb:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Stacked / Body / Main Row / Links / Navigation / Home / TextBlock / TextRun

```json
{
  "id": "v:KNIKQpXsCGJXA0mrSb:0:0",
  "type": "TextRun",
  "text": "Home",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "textColor": "var(--token-XsaisJQki)"
}
```

### Footer / Stacked / Body / Main Row / Links / Navigation / About

```json
{
  "id": "KNIKQpXsCYMZs2RHJi",
  "type": "RichTextNode",
  "name": "About",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "YMZs2RHJi",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "link": {
    "href": "/about",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "About",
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

### Footer / Stacked / Body / Main Row / Links / Navigation / About / TextBlock

```json
{
  "id": "v:KNIKQpXsCYMZs2RHJi:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Stacked / Body / Main Row / Links / Navigation / About / TextBlock / TextRun

```json
{
  "id": "v:KNIKQpXsCYMZs2RHJi:0:0",
  "type": "TextRun",
  "text": "About",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/about",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "textColor": "var(--token-XsaisJQki)"
}
```

### Footer / Stacked / Body / Main Row / Links / Navigation / Work

```json
{
  "id": "KNIKQpXsCIA1d46Kt0",
  "type": "RichTextNode",
  "name": "Work",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "IA1d46Kt0",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "link": {
    "href": "/work",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Work",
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

### Footer / Stacked / Body / Main Row / Links / Navigation / Work / TextBlock

```json
{
  "id": "v:KNIKQpXsCIA1d46Kt0:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Stacked / Body / Main Row / Links / Navigation / Work / TextBlock / TextRun

```json
{
  "id": "v:KNIKQpXsCIA1d46Kt0:0:0",
  "type": "TextRun",
  "text": "Work",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/work",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "textColor": "var(--token-XsaisJQki)"
}
```

### Footer / Stacked / Body / Main Row / Links / Navigation / Contact

```json
{
  "id": "KNIKQpXsCIvqHXtJ1R",
  "type": "RichTextNode",
  "name": "Contact",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "IvqHXtJ1R",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "link": {
    "href": "/contact",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Contact",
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

### Footer / Stacked / Body / Main Row / Links / Navigation / Contact / TextBlock

```json
{
  "id": "v:KNIKQpXsCIvqHXtJ1R:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Stacked / Body / Main Row / Links / Navigation / Contact / TextBlock / TextRun

```json
{
  "id": "v:KNIKQpXsCIvqHXtJ1R:0:0",
  "type": "TextRun",
  "text": "Contact",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "/contact",
    "openInNewTab": false,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "textColor": "var(--token-XsaisJQki)"
}
```

### Footer / Stacked / Body / Main Row / Links / Socials

```json
{
  "id": "KNIKQpXsCTTuC9LzqE",
  "type": "FrameNode",
  "name": "Socials",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "TTuC9LzqE",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "gap": "10px",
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
  "width": "auto",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Instagram; 2. Vimeo; 3. TikTok; 4. Threads

### Footer / Stacked / Body / Main Row / Links / Socials / Instagram

```json
{
  "id": "KNIKQpXsCJ9CZecxY7",
  "type": "RichTextNode",
  "name": "Instagram",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "J9CZecxY7",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "link": {
    "href": "https://instagram.com/virelune.studio",
    "openInNewTab": true,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Instagram",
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

### Footer / Stacked / Body / Main Row / Links / Socials / Instagram / TextBlock

```json
{
  "id": "v:KNIKQpXsCJ9CZecxY7:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Stacked / Body / Main Row / Links / Socials / Instagram / TextBlock / TextRun

```json
{
  "id": "v:KNIKQpXsCJ9CZecxY7:0:0",
  "type": "TextRun",
  "text": "Instagram",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "https://instagram.com/virelune.studio",
    "openInNewTab": true,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "textColor": "var(--token-XsaisJQki)"
}
```

### Footer / Stacked / Body / Main Row / Links / Socials / Vimeo

```json
{
  "id": "KNIKQpXsCVHcIN03K8",
  "type": "RichTextNode",
  "name": "Vimeo",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "VHcIN03K8",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "link": {
    "href": "https://vimeo.com/virelunestudio",
    "openInNewTab": true,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Vimeo",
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

### Footer / Stacked / Body / Main Row / Links / Socials / Vimeo / TextBlock

```json
{
  "id": "v:KNIKQpXsCVHcIN03K8:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Stacked / Body / Main Row / Links / Socials / Vimeo / TextBlock / TextRun

```json
{
  "id": "v:KNIKQpXsCVHcIN03K8:0:0",
  "type": "TextRun",
  "text": "Vimeo",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "https://vimeo.com/virelunestudio",
    "openInNewTab": true,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "textColor": "var(--token-XsaisJQki)"
}
```

### Footer / Stacked / Body / Main Row / Links / Socials / TikTok

```json
{
  "id": "KNIKQpXsCXwyeiTay1",
  "type": "RichTextNode",
  "name": "TikTok",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "XwyeiTay1",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "link": {
    "href": "https://tiktok.com/@virelune.studio",
    "openInNewTab": true,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "TikTok",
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

### Footer / Stacked / Body / Main Row / Links / Socials / TikTok / TextBlock

```json
{
  "id": "v:KNIKQpXsCXwyeiTay1:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Stacked / Body / Main Row / Links / Socials / TikTok / TextBlock / TextRun

```json
{
  "id": "v:KNIKQpXsCXwyeiTay1:0:0",
  "type": "TextRun",
  "text": "TikTok",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "https://tiktok.com/@virelune.studio",
    "openInNewTab": true,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "textColor": "var(--token-XsaisJQki)"
}
```

### Footer / Stacked / Body / Main Row / Links / Socials / Threads

```json
{
  "id": "KNIKQpXsCIQWWI1PoH",
  "type": "RichTextNode",
  "name": "Threads",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "IQWWI1PoH",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "link": {
    "href": "https://threads.net/@virelune.studio",
    "openInNewTab": true,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Threads",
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

### Footer / Stacked / Body / Main Row / Links / Socials / Threads / TextBlock

```json
{
  "id": "v:KNIKQpXsCIQWWI1PoH:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-XsaisJQki)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Stacked / Body / Main Row / Links / Socials / Threads / TextBlock / TextRun

```json
{
  "id": "v:KNIKQpXsCIQWWI1PoH:0:0",
  "type": "TextRun",
  "text": "Threads",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "link": {
    "href": "https://threads.net/@virelune.studio",
    "openInNewTab": true,
    "smoothScroll": false,
    "rel": ""
  },
  "linkStylePreset": "ypi3oalPp",
  "textColor": "var(--token-XsaisJQki)"
}
```

### Footer / Stacked / Body / Wordmark

```json
{
  "id": "KNIKQpXsCIytHIgmel",
  "type": "RichTextNode",
  "name": "Wordmark",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "IytHIgmel",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "fontName": "Inter Display",
  "fontSize": "auto-fit",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.05em",
  "lineHeight": "1em",
  "textColor": "var(--token-XsaisJQki)",
  "fontSizeScale": "100%",
  "height": "auto",
  "maxWidth": "1320px",
  "opacity": 1,
  "overflow": "visible",
  "position": "relative",
  "tag": "p",
  "text": "VIRELUNE",
  "userSelect": "none",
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

### Footer / Stacked / Body / Wordmark / TextBlock

```json
{
  "id": "v:KNIKQpXsCIytHIgmel:0",
  "type": "TextBlock",
  "tag": "p",
  "fontName": "Inter Display",
  "fontSize": "200px",
  "fontStyle": "normal",
  "fontWeight": 700,
  "letterSpacing": "-0.05em",
  "lineHeight": "1em",
  "textColor": "var(--token-XsaisJQki)"
}
```

Element order: 1. TextRun

### Footer / Stacked / Body / Wordmark / TextBlock / TextRun

```json
{
  "id": "v:KNIKQpXsCIytHIgmel:0:0",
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
  "textColor": "var(--token-XsaisJQki)"
}
```

### Footer / Stacked / Body / Bottom Row

```json
{
  "id": "KNIKQpXsCbMLfBncXX",
  "type": "FrameNode",
  "name": "Bottom Row",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "bMLfBncXX",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "gap": "8px",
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
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Copyright; 2. Footer Note

### Footer / Stacked / Body / Bottom Row / Copyright

```json
{
  "id": "KNIKQpXsCdKpFtbX5Z",
  "type": "RichTextNode",
  "name": "Copyright",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "dKpFtbX5Z",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "© 2026 Virelune. All rights reserved.",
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

### Footer / Stacked / Body / Bottom Row / Copyright / TextBlock

```json
{
  "id": "v:KNIKQpXsCdKpFtbX5Z:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Stacked / Body / Bottom Row / Copyright / TextBlock / TextRun

```json
{
  "id": "v:KNIKQpXsCdKpFtbX5Z:0:0",
  "type": "TextRun",
  "text": "© 2026 Virelune. All rights reserved.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-EHfXQpf8f)"
}
```

### Footer / Stacked / Body / Bottom Row / Footer Note

```json
{
  "id": "KNIKQpXsCGZ1OUZmSB",
  "type": "RichTextNode",
  "name": "Footer Note",
  "$groundNodeId": "KNIKQpXsC",
  "$originalId": "GZ1OUZmSB",
  "$replicaId": "KNIKQpXsC",
  "$scopeId": "br_V8s3Zi",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Independent photographer & filmmaker",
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

### Footer / Stacked / Body / Bottom Row / Footer Note / TextBlock

```json
{
  "id": "v:KNIKQpXsCGZ1OUZmSB:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-EHfXQpf8f)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Footer / Stacked / Body / Bottom Row / Footer Note / TextBlock / TextRun

```json
{
  "id": "v:KNIKQpXsCGZ1OUZmSB:0:0",
  "type": "TextRun",
  "text": "Independent photographer & filmmaker",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-EHfXQpf8f)"
}
```

## Images and CMS assets

```json
{
  "assets": [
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
    },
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
    },
    {
      "location": "404 / children / 0 / children / 0 / children / 2 / children / 1 / fill",
      "reference": "data:framer/asset-reference,p7etps9OlhajRQ5ZtLWwulUeI.jpg?originalFilename=photo-1590486803833-1c5dc8ddd4c8%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
      "originalFilename": "photo-1590486803833-1c5dc8ddd4c8?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 2400,
      "intrinsicAspectRatio": "1600 / 2400"
    },
    {
      "location": "404 / children / 1 / children / 0 / children / 2 / children / 1 / fill",
      "reference": "data:framer/asset-reference,p7etps9OlhajRQ5ZtLWwulUeI.jpg?originalFilename=photo-1590486803833-1c5dc8ddd4c8%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
      "originalFilename": "photo-1590486803833-1c5dc8ddd4c8?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 2400,
      "intrinsicAspectRatio": "1600 / 2400"
    },
    {
      "location": "404 / children / 2 / children / 0 / children / 2 / children / 1 / fill",
      "reference": "data:framer/asset-reference,p7etps9OlhajRQ5ZtLWwulUeI.jpg?originalFilename=photo-1590486803833-1c5dc8ddd4c8%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
      "originalFilename": "photo-1590486803833-1c5dc8ddd4c8?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 2400,
      "intrinsicAspectRatio": "1600 / 2400"
    },
    {
      "location": "Projects / children / 0 / $control__B6cS9AHb_ / src",
      "reference": "data:framer/asset-reference,uPt1xcKFGWrqw7I1cf88gA3ViBY.jpg?originalFilename=photo-1557053910-d9eadeed1c58%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
      "originalFilename": "photo-1557053910-d9eadeed1c58?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 2400,
      "intrinsicAspectRatio": "1600 / 2400"
    },
    {
      "location": "Projects / children / 0 / $control__Z889dZKIA / 0 / src",
      "reference": "data:framer/asset-reference,Zf4Faa1NJW3KH9iMSh6OvfCa58c.jpg?originalFilename=photo-1788648011202-6d90c8f70511%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
      "originalFilename": "photo-1788648011202-6d90c8f70511?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 2400,
      "intrinsicAspectRatio": "1600 / 2400"
    },
    {
      "location": "Projects / children / 0 / $control__Z889dZKIA / 1 / src",
      "reference": "data:framer/asset-reference,SIIhJsYkmBYfQzjGUrpadbbr98.jpg?originalFilename=photo-1787001703164-8a0f21298a71%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2844",
      "originalFilename": "photo-1787001703164-8a0f21298a71?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 2844,
      "intrinsicAspectRatio": "1600 / 2844"
    },
    {
      "location": "Projects / children / 0 / $control__Z889dZKIA / 2 / src",
      "reference": "data:framer/asset-reference,zRL2NgmW4jYo2AOgGhUmWNfkyO0.jpg?originalFilename=photo-1629511565591-a1d494ad6c58%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
      "originalFilename": "photo-1629511565591-a1d494ad6c58?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 2400,
      "intrinsicAspectRatio": "1600 / 2400"
    },
    {
      "location": "Projects / children / 1 / $control__B6cS9AHb_ / src",
      "reference": "data:framer/asset-reference,cvHIZlHQPiU4zzrCXyLnsTtA7Q.jpg?originalFilename=photo-1475656106224-d72c2ab53e8d%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1067",
      "originalFilename": "photo-1475656106224-d72c2ab53e8d?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 1067,
      "intrinsicAspectRatio": "1600 / 1067"
    },
    {
      "location": "Projects / children / 1 / $control__Z889dZKIA / 0 / src",
      "reference": "data:framer/asset-reference,TSXODDSuAfpOPeUO4m0wUkmeAM.jpg?originalFilename=photo-1633804324856-6ede90ab7549%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
      "originalFilename": "photo-1633804324856-6ede90ab7549?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 2400,
      "intrinsicAspectRatio": "1600 / 2400"
    },
    {
      "location": "Projects / children / 1 / $control__Z889dZKIA / 1 / src",
      "reference": "data:framer/asset-reference,WzkTesCnJjf2BHCveAG3IfjJAA.jpg?originalFilename=photo-1604511482975-49278f591bf4%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
      "originalFilename": "photo-1604511482975-49278f591bf4?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 2400,
      "intrinsicAspectRatio": "1600 / 2400"
    },
    {
      "location": "Projects / children / 1 / $control__Z889dZKIA / 2 / src",
      "reference": "data:framer/asset-reference,iMEXkO9Dnix5QHRGvVIQjg0eUg.jpg?originalFilename=photo-1632187989763-c9c620420b4d%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1067",
      "originalFilename": "photo-1632187989763-c9c620420b4d?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 1067,
      "intrinsicAspectRatio": "1600 / 1067"
    },
    {
      "location": "Projects / children / 2 / $control__B6cS9AHb_ / src",
      "reference": "data:framer/asset-reference,UQXfXRk5jKTU8mv1T9mrTNm3s.jpg?originalFilename=photo-1563775957449-d52dbc9aac1d%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
      "originalFilename": "photo-1563775957449-d52dbc9aac1d?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 2400,
      "intrinsicAspectRatio": "1600 / 2400"
    },
    {
      "location": "Projects / children / 2 / $control__Z889dZKIA / 0 / src",
      "reference": "data:framer/asset-reference,bciHPtQOqIE8Cs0OMOgYKKuPnkM.jpg?originalFilename=photo-1578920567217-494c895e1ece%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1067",
      "originalFilename": "photo-1578920567217-494c895e1ece?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 1067,
      "intrinsicAspectRatio": "1600 / 1067"
    },
    {
      "location": "Projects / children / 2 / $control__Z889dZKIA / 1 / src",
      "reference": "data:framer/asset-reference,zTxr1w4TVDzTJt1zERmbdZa5PU.jpg?originalFilename=photo-1578920568769-3c1b145bc9ea%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
      "originalFilename": "photo-1578920568769-3c1b145bc9ea?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 2400,
      "intrinsicAspectRatio": "1600 / 2400"
    },
    {
      "location": "Projects / children / 2 / $control__Z889dZKIA / 2 / src",
      "reference": "data:framer/asset-reference,Q73vUfPKzGxX4eAYesRfBlLxho.jpg?originalFilename=photo-1612544409025-e1f6a56c1152%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1067",
      "originalFilename": "photo-1612544409025-e1f6a56c1152?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 1067,
      "intrinsicAspectRatio": "1600 / 1067"
    },
    {
      "location": "Projects / children / 3 / $control__B6cS9AHb_ / src",
      "reference": "data:framer/asset-reference,MQhqjtpSsR3BywpyO5pwnXB35M.jpg?originalFilename=photo-1494783367193-149034c05e8f%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1067",
      "originalFilename": "photo-1494783367193-149034c05e8f?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 1067,
      "intrinsicAspectRatio": "1600 / 1067"
    },
    {
      "location": "Projects / children / 3 / $control__Z889dZKIA / 0 / src",
      "reference": "data:framer/asset-reference,znCOogubiSQ532ceurYUw8gRc.jpg?originalFilename=photo-1619268599762-8877ad993728%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2000",
      "originalFilename": "photo-1619268599762-8877ad993728?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 2000,
      "intrinsicAspectRatio": "1600 / 2000"
    },
    {
      "location": "Projects / children / 3 / $control__Z889dZKIA / 1 / src",
      "reference": "data:framer/asset-reference,6BfJEMP44otn9ZYqGGx3PJ7fw.jpg?originalFilename=photo-1730988388358-05a976ecb3a9%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1067",
      "originalFilename": "photo-1730988388358-05a976ecb3a9?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 1067,
      "intrinsicAspectRatio": "1600 / 1067"
    },
    {
      "location": "Projects / children / 3 / $control__Z889dZKIA / 2 / src",
      "reference": "data:framer/asset-reference,thgmupO6BZuBmgBHPZp34Z9ri5Q.jpg?originalFilename=photo-1591681354784-c684e483dae0%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2315",
      "originalFilename": "photo-1591681354784-c684e483dae0?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 2315,
      "intrinsicAspectRatio": "1600 / 2315"
    },
    {
      "location": "Projects / children / 4 / $control__B6cS9AHb_ / src",
      "reference": "data:framer/asset-reference,1oeNg8toUWtiQir9ozoRm5zbdjg.jpg?originalFilename=photo-1560831340-b9679dc9e9f0%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1200",
      "originalFilename": "photo-1560831340-b9679dc9e9f0?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 1200,
      "intrinsicAspectRatio": "1600 / 1200"
    },
    {
      "location": "Projects / children / 4 / $control__Z889dZKIA / 0 / src",
      "reference": "data:framer/asset-reference,HatPMFXofADkkaTHLmlQGbplRy4.jpg?originalFilename=photo-1506806732259-39c2d0268443%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1065",
      "originalFilename": "photo-1506806732259-39c2d0268443?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 1065,
      "intrinsicAspectRatio": "1600 / 1065"
    },
    {
      "location": "Projects / children / 4 / $control__Z889dZKIA / 1 / src",
      "reference": "data:framer/asset-reference,MnI9Z5i6lBiOG9KhPNCkpBn0hY.jpg?originalFilename=photo-1522065893269-6fd20f6d7438%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1067",
      "originalFilename": "photo-1522065893269-6fd20f6d7438?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 1067,
      "intrinsicAspectRatio": "1600 / 1067"
    },
    {
      "location": "Projects / children / 4 / $control__Z889dZKIA / 2 / src",
      "reference": "data:framer/asset-reference,S15L0JgmOQzjw3gVsu54McPHCQ.jpg?originalFilename=photo-1632187981988-40f3cbaeef5e%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1067",
      "originalFilename": "photo-1632187981988-40f3cbaeef5e?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 1067,
      "intrinsicAspectRatio": "1600 / 1067"
    },
    {
      "location": "Projects / children / 5 / $control__B6cS9AHb_ / src",
      "reference": "data:framer/asset-reference,DG2YmaEY0N78VXUZ6qbsL9r1I.jpg?originalFilename=photo-1581466046946-06ea1cdcda9a%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1067",
      "originalFilename": "photo-1581466046946-06ea1cdcda9a?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 1067,
      "intrinsicAspectRatio": "1600 / 1067"
    },
    {
      "location": "Projects / children / 5 / $control__Z889dZKIA / 0 / src",
      "reference": "data:framer/asset-reference,PkRs9vpN3x7tKT45Mfxkn40mBn8.jpg?originalFilename=photo-1758600588113-c4861529a9a6%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=900",
      "originalFilename": "photo-1758600588113-c4861529a9a6?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 900,
      "intrinsicAspectRatio": "1600 / 900"
    },
    {
      "location": "Projects / children / 5 / $control__Z889dZKIA / 1 / src",
      "reference": "data:framer/asset-reference,4rk0JGMdzB1SnGB9Vk5OdOyBP4E.jpg?originalFilename=photo-1758600588149-70e102bd5503%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=900",
      "originalFilename": "photo-1758600588149-70e102bd5503?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 900,
      "intrinsicAspectRatio": "1600 / 900"
    },
    {
      "location": "Projects / children / 5 / $control__Z889dZKIA / 2 / src",
      "reference": "data:framer/asset-reference,jsZuQOWEXm1rm92XG2qIHtBtaLM.jpg?originalFilename=photo-1653152707179-125e4e184a0b%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2133",
      "originalFilename": "photo-1653152707179-125e4e184a0b?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 2133,
      "intrinsicAspectRatio": "1600 / 2133"
    },
    {
      "location": "Services / children / 0 / $control__TKxVyWPT4 / src",
      "reference": "data:framer/asset-reference,8bjt8TJNEfhE9QdyZa09ifx26a8.jpg?originalFilename=photo-1662532577856-e8ee8b138a8b%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1085",
      "originalFilename": "photo-1662532577856-e8ee8b138a8b?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 1085,
      "intrinsicAspectRatio": "1600 / 1085"
    },
    {
      "location": "Services / children / 1 / $control__TKxVyWPT4 / src",
      "reference": "data:framer/asset-reference,1oeNg8toUWtiQir9ozoRm5zbdjg.jpg?originalFilename=photo-1560831340-b9679dc9e9f0%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1200",
      "originalFilename": "photo-1560831340-b9679dc9e9f0?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 1200,
      "intrinsicAspectRatio": "1600 / 1200"
    },
    {
      "location": "Services / children / 2 / $control__TKxVyWPT4 / src",
      "reference": "data:framer/asset-reference,MnI9Z5i6lBiOG9KhPNCkpBn0hY.jpg?originalFilename=photo-1522065893269-6fd20f6d7438%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1067",
      "originalFilename": "photo-1522065893269-6fd20f6d7438?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 1067,
      "intrinsicAspectRatio": "1600 / 1067"
    },
    {
      "location": "Services / children / 3 / $control__TKxVyWPT4 / src",
      "reference": "data:framer/asset-reference,yy9XREMmFU30I0Eu82HRLj4ww4g.jpg?originalFilename=photo-1612548403247-aa2873e9422d%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
      "originalFilename": "photo-1612548403247-aa2873e9422d?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 2400,
      "intrinsicAspectRatio": "1600 / 2400"
    },
    {
      "location": "Services / children / 4 / $control__TKxVyWPT4 / src",
      "reference": "data:framer/asset-reference,S15L0JgmOQzjw3gVsu54McPHCQ.jpg?originalFilename=photo-1632187981988-40f3cbaeef5e%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1067",
      "originalFilename": "photo-1632187981988-40f3cbaeef5e?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 1067,
      "intrinsicAspectRatio": "1600 / 1067"
    },
    {
      "location": "Services / children / 5 / $control__TKxVyWPT4 / src",
      "reference": "data:framer/asset-reference,DG2YmaEY0N78VXUZ6qbsL9r1I.jpg?originalFilename=photo-1581466046946-06ea1cdcda9a%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=1067",
      "originalFilename": "photo-1581466046946-06ea1cdcda9a?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.jpg",
      "intrinsicWidth": 1600,
      "intrinsicHeight": 1067,
      "intrinsicAspectRatio": "1600 / 1067"
    }
  ],
  "imageContainers": [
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
    },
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
    },
    {
      "path": "404 / Desktop / Page Content / Row / Out Of Focus Image",
      "reference": "data:framer/asset-reference,p7etps9OlhajRQ5ZtLWwulUeI.jpg?originalFilename=photo-1590486803833-1c5dc8ddd4c8%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
      "declaredAspectRatio": "not exposed",
      "width": "1fr",
      "height": "560px",
      "measuredRectangle": {
        "x": -100,
        "y": -280,
        "width": 200,
        "height": 560
      },
      "positionX": "not explicitly exposed",
      "positionY": "not explicitly exposed",
      "objectFit": "not exposed; no inferred CSS object-fit value",
      "overflow": "clip",
      "radius": "8px"
    },
    {
      "path": "404 / Tablet / Page Content / Row / Out Of Focus Image",
      "reference": "data:framer/asset-reference,p7etps9OlhajRQ5ZtLWwulUeI.jpg?originalFilename=photo-1590486803833-1c5dc8ddd4c8%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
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
      "overflow": "clip",
      "radius": "8px"
    },
    {
      "path": "404 / Phone / Page Content / Row / Out Of Focus Image",
      "reference": "data:framer/asset-reference,p7etps9OlhajRQ5ZtLWwulUeI.jpg?originalFilename=photo-1590486803833-1c5dc8ddd4c8%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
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
      "overflow": "clip",
      "radius": "8px"
    }
  ]
}
```

## Hover, transitions, scroll, entrance and navigation interactions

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
  },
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
  },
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
  },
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
  },
  {
    "path": "404 / Desktop",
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
    "path": "404 / Tablet",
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
    "path": "404 / Phone",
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
    "path": "Project Detail / Desktop",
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
    "path": "Project Detail / Desktop / Page Content / Hero Image / Container / Cover Image",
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
    "path": "Project Detail / Desktop / Page Content / Project Overview / Container / Overview Row",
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
    "path": "Project Detail / Desktop / Page Content / Brief & Approach / Container / Brief Grid / Creative brief",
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
    "path": "Project Detail / Desktop / Page Content / Brief & Approach / Container / Brief Grid / Approach",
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
    "path": "Project Detail / Desktop / Page Content / Gallery / Container / Gallery Grid / Gallery Image",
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
    "path": "Project Detail / Desktop / Page Content / Next Project / Container / Next Link",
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
      },
      "link": {
        "href": "/work/:rQNH14Vb5",
        "collectionItem": {
          "type": "reference",
          "id": "nextItemId.DvpLT5dm4",
          "providerId": "d6eXKaCb5"
        }
      }
    }
  },
  {
    "path": "Project Detail / Tablet",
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
    "path": "Project Detail / Tablet / Page Content / Hero Image / Container / Cover Image",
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
    "path": "Project Detail / Tablet / Page Content / Project Overview / Container / Overview Row",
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
    "path": "Project Detail / Tablet / Page Content / Brief & Approach / Container / Brief Grid / Creative brief",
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
    "path": "Project Detail / Tablet / Page Content / Brief & Approach / Container / Brief Grid / Approach",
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
    "path": "Project Detail / Tablet / Page Content / Gallery / Container / Gallery Grid / Gallery Image",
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
    "path": "Project Detail / Tablet / Page Content / Next Project / Container / Next Link",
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
      },
      "link": {
        "href": "/work/:rQNH14Vb5",
        "collectionItem": {
          "type": "reference",
          "id": "nextItemId.DvpLT5dm4",
          "providerId": "d6eXKaCb5"
        }
      }
    }
  },
  {
    "path": "Project Detail / Phone",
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
    "path": "Project Detail / Phone / Page Content / Hero Image / Container / Cover Image",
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
    "path": "Project Detail / Phone / Page Content / Project Overview / Container / Overview Row",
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
    "path": "Project Detail / Phone / Page Content / Brief & Approach / Container / Brief Grid / Creative brief",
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
    "path": "Project Detail / Phone / Page Content / Brief & Approach / Container / Brief Grid / Approach",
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
    "path": "Project Detail / Phone / Page Content / Gallery / Container / Gallery Grid / Gallery Image",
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
    "path": "Project Detail / Phone / Page Content / Next Project / Container / Next Link",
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
      },
      "link": {
        "href": "/work/:rQNH14Vb5",
        "collectionItem": {
          "type": "reference",
          "id": "nextItemId.DvpLT5dm4",
          "providerId": "d6eXKaCb5"
        }
      }
    }
  },
  {
    "path": "Main Layout / Desktop",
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
    "path": "Main Layout / Tablet",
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
    "path": "Main Layout / Phone",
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
    "path": "Button / Dark",
    "values": {
      "link": {
        "href": {
          "type": "reference",
          "id": "VKhHbPbmf",
          "providerId": "ZZhVRYocK"
        }
      },
      "transition": {
        "type": "spring",
        "duration": "0.35s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Button / Dark Hover",
    "values": {
      "link": {
        "href": {
          "type": "reference",
          "id": "VKhHbPbmf",
          "providerId": "ZZhVRYocK"
        }
      },
      "transition": {
        "type": "spring",
        "duration": "0.35s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Button / Light",
    "values": {
      "link": {
        "href": {
          "type": "reference",
          "id": "VKhHbPbmf",
          "providerId": "ZZhVRYocK"
        }
      },
      "transition": {
        "type": "spring",
        "duration": "0.35s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Button / Light Hover",
    "values": {
      "link": {
        "href": {
          "type": "reference",
          "id": "VKhHbPbmf",
          "providerId": "ZZhVRYocK"
        }
      },
      "transition": {
        "type": "spring",
        "duration": "0.35s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Text Link / Dark",
    "values": {
      "link": {
        "href": {
          "type": "reference",
          "id": "KDG_Go05K",
          "providerId": "BpRdBCBEl"
        }
      },
      "transition": {
        "type": "spring",
        "duration": "0.35s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Text Link / Dark Hover",
    "values": {
      "link": {
        "href": {
          "type": "reference",
          "id": "KDG_Go05K",
          "providerId": "BpRdBCBEl"
        }
      },
      "transition": {
        "type": "spring",
        "duration": "0.35s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Text Link / Light",
    "values": {
      "link": {
        "href": {
          "type": "reference",
          "id": "KDG_Go05K",
          "providerId": "BpRdBCBEl"
        }
      },
      "transition": {
        "type": "spring",
        "duration": "0.35s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Text Link / Light Hover",
    "values": {
      "link": {
        "href": {
          "type": "reference",
          "id": "KDG_Go05K",
          "providerId": "BpRdBCBEl"
        }
      },
      "transition": {
        "type": "spring",
        "duration": "0.35s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Submit Button / Default",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.35s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Submit Button / Hover",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.35s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Submit Button / Loading",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.35s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Submit Button / Success",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.35s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Submit Button / Error",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.35s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Navigation / Desktop",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.4s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Navigation / Desktop / Logo, Menu / Logo",
    "values": {
      "link": {
        "href": "/",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Desktop / Logo, Menu / Logo / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Desktop / Links / Home",
    "values": {
      "link": {
        "href": "/",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Desktop / Links / Home / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Desktop / Links / About",
    "values": {
      "link": {
        "href": "/about",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Desktop / Links / About / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/about",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Desktop / Links / Work",
    "values": {
      "link": {
        "href": "/work",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Desktop / Links / Work / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/work",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Desktop / Links / Contact",
    "values": {
      "link": {
        "href": "/contact",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Desktop / Links / Contact / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/contact",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Phone",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.4s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Navigation / Phone / Logo, Menu / Logo",
    "values": {
      "link": {
        "href": "/",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Phone / Logo, Menu / Logo / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Phone / Logo, Menu / Menu Icon",
    "values": {
      "onTap": [
        {
          "action": "SET_VARIANT",
          "controls": {
            "variant": "rIuUjre3A"
          }
        }
      ]
    }
  },
  {
    "path": "Navigation / Phone / Links / Home",
    "values": {
      "link": {
        "href": "/",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Phone / Links / Home / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Phone / Links / About",
    "values": {
      "link": {
        "href": "/about",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Phone / Links / About / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/about",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Phone / Links / Work",
    "values": {
      "link": {
        "href": "/work",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Phone / Links / Work / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/work",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Phone / Links / Contact",
    "values": {
      "link": {
        "href": "/contact",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Phone / Links / Contact / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/contact",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Phone Open",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.4s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Navigation / Phone Open / Logo, Menu / Logo",
    "values": {
      "link": {
        "href": "/",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      },
      "onTap": [
        {
          "action": "SET_VARIANT",
          "controls": {
            "variant": "Q2CkI03qB"
          }
        }
      ]
    }
  },
  {
    "path": "Navigation / Phone Open / Logo, Menu / Logo / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Phone Open / Logo, Menu / Menu Icon",
    "values": {
      "onTap": [
        {
          "action": "SET_VARIANT",
          "controls": {
            "variant": "Q2CkI03qB"
          }
        }
      ]
    }
  },
  {
    "path": "Navigation / Phone Open / Links / Home",
    "values": {
      "link": {
        "href": "/",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      },
      "onTap": [
        {
          "action": "SET_VARIANT",
          "controls": {
            "variant": "Q2CkI03qB"
          }
        }
      ]
    }
  },
  {
    "path": "Navigation / Phone Open / Links / Home / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Phone Open / Links / About",
    "values": {
      "link": {
        "href": "/about",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      },
      "onTap": [
        {
          "action": "SET_VARIANT",
          "controls": {
            "variant": "Q2CkI03qB"
          }
        }
      ]
    }
  },
  {
    "path": "Navigation / Phone Open / Links / About / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/about",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Phone Open / Links / Work",
    "values": {
      "link": {
        "href": "/work",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      },
      "onTap": [
        {
          "action": "SET_VARIANT",
          "controls": {
            "variant": "Q2CkI03qB"
          }
        }
      ]
    }
  },
  {
    "path": "Navigation / Phone Open / Links / Work / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/work",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Navigation / Phone Open / Links / Contact",
    "values": {
      "link": {
        "href": "/contact",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      },
      "onTap": [
        {
          "action": "SET_VARIANT",
          "controls": {
            "variant": "Q2CkI03qB"
          }
        }
      ]
    }
  },
  {
    "path": "Navigation / Phone Open / Links / Contact / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/contact",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Section Header / Desktop",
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
    "path": "Section Header / Stacked",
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
    "path": "Page Hero / Desktop",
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
    "path": "Page Hero / Stacked",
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
    "path": "CTA Banner / Desktop",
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
    "path": "CTA Banner / Stacked",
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
    "path": "Project Card / Default",
    "values": {
      "link": {
        "href": {
          "type": "reference",
          "id": "RngPjhebG",
          "providerId": "HfD4UTceF"
        }
      },
      "transition": {
        "type": "spring",
        "duration": "0.45s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Project Card / Hover",
    "values": {
      "link": {
        "href": {
          "type": "reference",
          "id": "RngPjhebG",
          "providerId": "HfD4UTceF"
        }
      },
      "transition": {
        "type": "spring",
        "duration": "0.45s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Project Card / Detailed",
    "values": {
      "link": {
        "href": {
          "type": "reference",
          "id": "RngPjhebG",
          "providerId": "HfD4UTceF"
        }
      },
      "transition": {
        "type": "spring",
        "duration": "0.45s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Project Card / Detailed Hover",
    "values": {
      "link": {
        "href": {
          "type": "reference",
          "id": "RngPjhebG",
          "providerId": "HfD4UTceF"
        }
      },
      "transition": {
        "type": "spring",
        "duration": "0.45s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Service Row / Desktop",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.45s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Service Row / Desktop / Thumbnail",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.45s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Service Row / Hover",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.45s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Service Row / Hover / Thumbnail",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.45s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Service Row / Stacked",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.45s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Service Row / Stacked / Thumbnail",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.45s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Service Card / Default",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.45s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Service Card / Hover",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.45s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Client Card / Default",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.45s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Client Card / Hover",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.45s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Client Card / Compact",
    "values": {
      "transition": {
        "type": "spring",
        "duration": "0.45s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Award Row / Default",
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
    "path": "Contact Card / Default",
    "values": {
      "link": {
        "href": {
          "type": "reference",
          "id": "kYDRMtRFv",
          "providerId": "cQ1Gxf_Lz"
        }
      },
      "transition": {
        "type": "spring",
        "duration": "0.45s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Contact Card / Hover",
    "values": {
      "link": {
        "href": {
          "type": "reference",
          "id": "kYDRMtRFv",
          "providerId": "cQ1Gxf_Lz"
        }
      },
      "transition": {
        "type": "spring",
        "duration": "0.45s",
        "bounce": 0.1,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Social Row / Default",
    "values": {
      "link": {
        "href": {
          "type": "reference",
          "id": "i3cQeId0E",
          "providerId": "Ze2J_mqGP"
        },
        "openInNewTab": true
      },
      "transition": {
        "type": "spring",
        "duration": "0.4s",
        "bounce": 0.2,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Social Row / Hover",
    "values": {
      "link": {
        "href": {
          "type": "reference",
          "id": "i3cQeId0E",
          "providerId": "Ze2J_mqGP"
        },
        "openInNewTab": true
      },
      "transition": {
        "type": "spring",
        "duration": "0.4s",
        "bounce": 0.2,
        "delay": "0s"
      }
    }
  },
  {
    "path": "Footer / Desktop",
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
    "path": "Footer / Desktop / Body / Main Row / Links / Navigation / Home",
    "values": {
      "link": {
        "href": "/",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Desktop / Body / Main Row / Links / Navigation / Home / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Desktop / Body / Main Row / Links / Navigation / About",
    "values": {
      "link": {
        "href": "/about",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Desktop / Body / Main Row / Links / Navigation / About / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/about",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Desktop / Body / Main Row / Links / Navigation / Work",
    "values": {
      "link": {
        "href": "/work",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Desktop / Body / Main Row / Links / Navigation / Work / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/work",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Desktop / Body / Main Row / Links / Navigation / Contact",
    "values": {
      "link": {
        "href": "/contact",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Desktop / Body / Main Row / Links / Navigation / Contact / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/contact",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Desktop / Body / Main Row / Links / Socials / Instagram",
    "values": {
      "link": {
        "href": "https://instagram.com/virelune.studio",
        "openInNewTab": true,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Desktop / Body / Main Row / Links / Socials / Instagram / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "https://instagram.com/virelune.studio",
        "openInNewTab": true,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Desktop / Body / Main Row / Links / Socials / Vimeo",
    "values": {
      "link": {
        "href": "https://vimeo.com/virelunestudio",
        "openInNewTab": true,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Desktop / Body / Main Row / Links / Socials / Vimeo / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "https://vimeo.com/virelunestudio",
        "openInNewTab": true,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Desktop / Body / Main Row / Links / Socials / TikTok",
    "values": {
      "link": {
        "href": "https://tiktok.com/@virelune.studio",
        "openInNewTab": true,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Desktop / Body / Main Row / Links / Socials / TikTok / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "https://tiktok.com/@virelune.studio",
        "openInNewTab": true,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Desktop / Body / Main Row / Links / Socials / Threads",
    "values": {
      "link": {
        "href": "https://threads.net/@virelune.studio",
        "openInNewTab": true,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Desktop / Body / Main Row / Links / Socials / Threads / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "https://threads.net/@virelune.studio",
        "openInNewTab": true,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Stacked",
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
    "path": "Footer / Stacked / Body / Main Row / Links / Navigation / Home",
    "values": {
      "link": {
        "href": "/",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Stacked / Body / Main Row / Links / Navigation / Home / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Stacked / Body / Main Row / Links / Navigation / About",
    "values": {
      "link": {
        "href": "/about",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Stacked / Body / Main Row / Links / Navigation / About / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/about",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Stacked / Body / Main Row / Links / Navigation / Work",
    "values": {
      "link": {
        "href": "/work",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Stacked / Body / Main Row / Links / Navigation / Work / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/work",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Stacked / Body / Main Row / Links / Navigation / Contact",
    "values": {
      "link": {
        "href": "/contact",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Stacked / Body / Main Row / Links / Navigation / Contact / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "/contact",
        "openInNewTab": false,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Stacked / Body / Main Row / Links / Socials / Instagram",
    "values": {
      "link": {
        "href": "https://instagram.com/virelune.studio",
        "openInNewTab": true,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Stacked / Body / Main Row / Links / Socials / Instagram / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "https://instagram.com/virelune.studio",
        "openInNewTab": true,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Stacked / Body / Main Row / Links / Socials / Vimeo",
    "values": {
      "link": {
        "href": "https://vimeo.com/virelunestudio",
        "openInNewTab": true,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Stacked / Body / Main Row / Links / Socials / Vimeo / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "https://vimeo.com/virelunestudio",
        "openInNewTab": true,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Stacked / Body / Main Row / Links / Socials / TikTok",
    "values": {
      "link": {
        "href": "https://tiktok.com/@virelune.studio",
        "openInNewTab": true,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Stacked / Body / Main Row / Links / Socials / TikTok / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "https://tiktok.com/@virelune.studio",
        "openInNewTab": true,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Stacked / Body / Main Row / Links / Socials / Threads",
    "values": {
      "link": {
        "href": "https://threads.net/@virelune.studio",
        "openInNewTab": true,
        "smoothScroll": false,
        "rel": ""
      }
    }
  },
  {
    "path": "Footer / Stacked / Body / Main Row / Links / Socials / Threads / TextBlock / TextRun",
    "values": {
      "link": {
        "href": "https://threads.net/@virelune.studio",
        "openInNewTab": true,
        "smoothScroll": false,
        "rel": ""
      }
    }
  }
]
```

## Contact form configuration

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

Complete Contact field labels, dimensions, required flags, focus styling, validation wiring and submit variants are recorded in the Contact reference and Submit Button component above. Absence of configured destinations is not evidence of a working submission endpoint.

## Additional pages


### 404

```json
{
  "id": "gar6dtxLa",
  "type": "WebPageNode",
  "name": "404",
  "$breakpoints": [
    {
      "id": "A__Th4rHd",
      "name": "Desktop",
      "mediaQueryRange": "(min-width: 1200px)"
    },
    {
      "id": "mapACJs04",
      "name": "Tablet",
      "mediaQueryRange": "(min-width: 810px) and (max-width: 1199.98px)"
    },
    {
      "id": "pCirLtaiT",
      "name": "Phone",
      "mediaQueryRange": "(max-width: 809.98px)"
    }
  ],
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$parentId": "sn7IXw6X9",
  "layoutTemplate": "Vu0Ckq4_t",
  "metadata": {
    "title": "Page Not Found — Virelune",
    "description": "This page is out of focus. Head back to the Virelune home page or explore selected work."
  },
  "path": "/404",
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

### 404 / Desktop

```json
{
  "id": "A__Th4rHd",
  "type": "FrameNode",
  "name": "Desktop",
  "$groundNodeId": "A__Th4rHd",
  "$isPrimary": true,
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "gar6dtxLa",
  "constraintsLocked": false,
  "fill": "#FFFFFF",
  "gap": "0px",
  "height": "830px",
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
    "height": 830
  }
}
```

Element order: 1. Page Content

### 404 / Desktop / Page Content

```json
{
  "id": "cRs6Yf4rQ",
  "type": "FrameNode",
  "name": "Page Content",
  "$groundNodeId": "A__Th4rHd",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "gar6dtxLa",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "overflow": "clip",
  "padding": "150px 48px 120px 48px",
  "paddingBottom": "120px",
  "paddingLeft": "48px",
  "paddingRight": "48px",
  "paddingTop": "150px",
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

Element order: 1. Glow Mint; 2. Glow Yellow; 3. Row

### 404 / Desktop / Page Content / Glow Mint

```json
{
  "id": "Po1C6ZGZd",
  "type": "FrameNode",
  "name": "Glow Mint",
  "$groundNodeId": "A__Th4rHd",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "gar6dtxLa",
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

### 404 / Desktop / Page Content / Glow Yellow

```json
{
  "id": "p9rFZd7Yu",
  "type": "FrameNode",
  "name": "Glow Yellow",
  "$groundNodeId": "A__Th4rHd",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "gar6dtxLa",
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

### 404 / Desktop / Page Content / Row

```json
{
  "id": "DFuIIe4I4",
  "type": "FrameNode",
  "name": "Row",
  "$groundNodeId": "A__Th4rHd",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "gar6dtxLa",
  "gap": "48px",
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
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "100%",
  "zIndex": 1,
  "$rect": {
    "x": -600,
    "y": -100,
    "width": 1200,
    "height": 200
  }
}
```

Element order: 1. Message; 2. Out Of Focus Image

### 404 / Desktop / Page Content / Row / Message

```json
{
  "id": "r3kHy1mTJ",
  "type": "FrameNode",
  "name": "Message",
  "$groundNodeId": "A__Th4rHd",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "gar6dtxLa",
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

Element order: 1. Eyebrow; 2. Heading; 3. Copy; 4. CTAs; 5. Error Stamp

### 404 / Desktop / Page Content / Row / Message / Eyebrow

```json
{
  "id": "xYCJWsv4C",
  "type": "RichTextNode",
  "name": "Eyebrow",
  "$groundNodeId": "A__Th4rHd",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "gar6dtxLa",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Oops — wrong frame",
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

### 404 / Desktop / Page Content / Row / Message / Eyebrow / TextBlock

```json
{
  "id": "v:xYCJWsv4C:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### 404 / Desktop / Page Content / Row / Message / Eyebrow / TextBlock / TextRun

```json
{
  "id": "v:xYCJWsv4C:0:0",
  "type": "TextRun",
  "text": "Oops — wrong frame",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### 404 / Desktop / Page Content / Row / Message / Heading

```json
{
  "id": "JWhN49vg4",
  "type": "FrameNode",
  "name": "Heading",
  "$groundNodeId": "A__Th4rHd",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "gar6dtxLa",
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

Element order: 1. Line One; 2. Line Two

### 404 / Desktop / Page Content / Row / Message / Heading / Line One

```json
{
  "id": "KK3piyLT3",
  "type": "RichTextNode",
  "name": "Line One",
  "$groundNodeId": "A__Th4rHd",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "gar6dtxLa",
  "textColor": "var(--token-lNMLIMWSS)",
  "textStylePreset": "VhzBv8nYF",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h2",
  "text": "THIS PAGE IS",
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

### 404 / Desktop / Page Content / Row / Message / Heading / Line One / TextBlock

```json
{
  "id": "v:KK3piyLT3:0",
  "type": "TextBlock",
  "tag": "h2",
  "textColor": "var(--token-lNMLIMWSS)",
  "textStylePreset": "VhzBv8nYF"
}
```

Element order: 1. TextRun

### 404 / Desktop / Page Content / Row / Message / Heading / Line One / TextBlock / TextRun

```json
{
  "id": "v:KK3piyLT3:0:0",
  "type": "TextRun",
  "text": "THIS PAGE IS",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-lNMLIMWSS)"
}
```

### 404 / Desktop / Page Content / Row / Message / Heading / Line Two

```json
{
  "id": "A3xyOGsWM",
  "type": "RichTextNode",
  "name": "Line Two",
  "$groundNodeId": "A__Th4rHd",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "gar6dtxLa",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "VhzBv8nYF",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h2",
  "text": "OUT OF FOCUS.",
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

### 404 / Desktop / Page Content / Row / Message / Heading / Line Two / TextBlock

```json
{
  "id": "v:A3xyOGsWM:0",
  "type": "TextBlock",
  "tag": "h2",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "VhzBv8nYF"
}
```

Element order: 1. TextRun

### 404 / Desktop / Page Content / Row / Message / Heading / Line Two / TextBlock / TextRun

```json
{
  "id": "v:A3xyOGsWM:0:0",
  "type": "TextRun",
  "text": "OUT OF FOCUS.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### 404 / Desktop / Page Content / Row / Message / Copy

```json
{
  "id": "ZP_Kuu8GU",
  "type": "RichTextNode",
  "name": "Copy",
  "$groundNodeId": "A__Th4rHd",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "gar6dtxLa",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "maxWidth": "500px",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Looks like this page wandered off the contact sheet. The link may be broken, or the page may have moved. Let’s get you back to something worth seeing.",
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

### 404 / Desktop / Page Content / Row / Message / Copy / TextBlock

```json
{
  "id": "v:ZP_Kuu8GU:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv"
}
```

Element order: 1. TextRun

### 404 / Desktop / Page Content / Row / Message / Copy / TextBlock / TextRun

```json
{
  "id": "v:ZP_Kuu8GU:0:0",
  "type": "TextRun",
  "text": "Looks like this page wandered off the contact sheet. The link may be broken, or the page may have moved. Let’s get you back to something worth seeing.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### 404 / Desktop / Page Content / Row / Message / CTAs

```json
{
  "id": "uCTM95PCM",
  "type": "FrameNode",
  "name": "CTAs",
  "$groundNodeId": "A__Th4rHd",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "gar6dtxLa",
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
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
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

Element order: 1. Primary Button; 2. Secondary Link

### 404 / Desktop / Page Content / Row / Message / CTAs / Primary Button

```json
{
  "id": "u9PFTAwoa",
  "type": "ComponentInstanceNode",
  "name": "Primary Button",
  "$componentDisplayName": "Button",
  "$groundNodeId": "A__Th4rHd",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "gar6dtxLa",
  "paginationVariants": null,
  "component": "ZZhVRYocK",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__wMOZQ0Xc6": "Back to home",
  "$control__VKhHbPbmf": "/",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### 404 / Desktop / Page Content / Row / Message / CTAs / Secondary Link

```json
{
  "id": "wAX7hk5Pl",
  "type": "ComponentInstanceNode",
  "name": "Secondary Link",
  "$componentDisplayName": "Text Link",
  "$groundNodeId": "A__Th4rHd",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "gar6dtxLa",
  "paginationVariants": null,
  "component": "BpRdBCBEl",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__hG62Ntt6I": "Explore my work",
  "$control__KDG_Go05K": "/work",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### 404 / Desktop / Page Content / Row / Message / Error Stamp

```json
{
  "id": "idIFA1byW",
  "type": "RichTextNode",
  "name": "Error Stamp",
  "$groundNodeId": "A__Th4rHd",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "gar6dtxLa",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "pssFAFhQB",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Error 404 • Page not found",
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

### 404 / Desktop / Page Content / Row / Message / Error Stamp / TextBlock

```json
{
  "id": "v:idIFA1byW:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "pssFAFhQB"
}
```

Element order: 1. TextRun

### 404 / Desktop / Page Content / Row / Message / Error Stamp / TextBlock / TextRun

```json
{
  "id": "v:idIFA1byW:0:0",
  "type": "TextRun",
  "text": "Error 404 • Page not found",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-QnXqcgprQ)"
}
```

### 404 / Desktop / Page Content / Row / Out Of Focus Image

```json
{
  "id": "TktU7Q5qv",
  "type": "FrameNode",
  "name": "Out Of Focus Image",
  "$groundNodeId": "A__Th4rHd",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "gar6dtxLa",
  "altText": "Hands framing a sunset on a camera screen",
  "fill": "data:framer/asset-reference,p7etps9OlhajRQ5ZtLWwulUeI.jpg?originalFilename=photo-1590486803833-1c5dc8ddd4c8%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
  "height": "560px",
  "opacity": 1,
  "overflow": "clip",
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
    "y": -280,
    "width": 200,
    "height": 560
  }
}
```

### 404 / Tablet

```json
{
  "id": "mapACJs04",
  "type": "FrameNode",
  "name": "Tablet",
  "$groundNodeId": "mapACJs04",
  "$isReplica": true,
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "A__Th4rHd",
  "$scopeId": "gar6dtxLa",
  "constraintsLocked": false,
  "fill": "#FFFFFF",
  "gap": "0px",
  "height": "1400px",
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
    "height": 1400
  }
}
```

Element order: 1. Page Content

### 404 / Tablet / Page Content

```json
{
  "id": "mapACJs04cRs6Yf4rQ",
  "type": "FrameNode",
  "name": "Page Content",
  "$groundNodeId": "mapACJs04",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "cRs6Yf4rQ",
  "$replicaId": "mapACJs04",
  "$scopeId": "gar6dtxLa",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "overflow": "clip",
  "padding": "112px 24px 72px 24px",
  "paddingBottom": "72px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "112px",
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

Element order: 1. Glow Mint; 2. Glow Yellow; 3. Row

### 404 / Tablet / Page Content / Glow Mint

```json
{
  "id": "mapACJs04Po1C6ZGZd",
  "type": "FrameNode",
  "name": "Glow Mint",
  "$groundNodeId": "mapACJs04",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "Po1C6ZGZd",
  "$replicaId": "mapACJs04",
  "$scopeId": "gar6dtxLa",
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

### 404 / Tablet / Page Content / Glow Yellow

```json
{
  "id": "mapACJs04p9rFZd7Yu",
  "type": "FrameNode",
  "name": "Glow Yellow",
  "$groundNodeId": "mapACJs04",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "p9rFZd7Yu",
  "$replicaId": "mapACJs04",
  "$scopeId": "gar6dtxLa",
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

### 404 / Tablet / Page Content / Row

```json
{
  "id": "mapACJs04DFuIIe4I4",
  "type": "FrameNode",
  "name": "Row",
  "$groundNodeId": "mapACJs04",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "DFuIIe4I4",
  "$replicaId": "mapACJs04",
  "$scopeId": "gar6dtxLa",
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
    "x": -405,
    "y": -100,
    "width": 810,
    "height": 200
  }
}
```

Element order: 1. Message; 2. Out Of Focus Image

### 404 / Tablet / Page Content / Row / Message

```json
{
  "id": "mapACJs04r3kHy1mTJ",
  "type": "FrameNode",
  "name": "Message",
  "$groundNodeId": "mapACJs04",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "r3kHy1mTJ",
  "$replicaId": "mapACJs04",
  "$scopeId": "gar6dtxLa",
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

Element order: 1. Eyebrow; 2. Heading; 3. Copy; 4. CTAs; 5. Error Stamp

### 404 / Tablet / Page Content / Row / Message / Eyebrow

```json
{
  "id": "mapACJs04xYCJWsv4C",
  "type": "RichTextNode",
  "name": "Eyebrow",
  "$groundNodeId": "mapACJs04",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "xYCJWsv4C",
  "$replicaId": "mapACJs04",
  "$scopeId": "gar6dtxLa",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Oops — wrong frame",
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

### 404 / Tablet / Page Content / Row / Message / Eyebrow / TextBlock

```json
{
  "id": "v:mapACJs04xYCJWsv4C:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### 404 / Tablet / Page Content / Row / Message / Eyebrow / TextBlock / TextRun

```json
{
  "id": "v:mapACJs04xYCJWsv4C:0:0",
  "type": "TextRun",
  "text": "Oops — wrong frame",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### 404 / Tablet / Page Content / Row / Message / Heading

```json
{
  "id": "mapACJs04JWhN49vg4",
  "type": "FrameNode",
  "name": "Heading",
  "$groundNodeId": "mapACJs04",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "JWhN49vg4",
  "$replicaId": "mapACJs04",
  "$scopeId": "gar6dtxLa",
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

Element order: 1. Line One; 2. Line Two

### 404 / Tablet / Page Content / Row / Message / Heading / Line One

```json
{
  "id": "mapACJs04KK3piyLT3",
  "type": "RichTextNode",
  "name": "Line One",
  "$groundNodeId": "mapACJs04",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "KK3piyLT3",
  "$replicaId": "mapACJs04",
  "$scopeId": "gar6dtxLa",
  "textColor": "var(--token-lNMLIMWSS)",
  "textStylePreset": "VhzBv8nYF",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h2",
  "text": "THIS PAGE IS",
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

### 404 / Tablet / Page Content / Row / Message / Heading / Line One / TextBlock

```json
{
  "id": "v:mapACJs04KK3piyLT3:0",
  "type": "TextBlock",
  "tag": "h2",
  "textColor": "var(--token-lNMLIMWSS)",
  "textStylePreset": "VhzBv8nYF"
}
```

Element order: 1. TextRun

### 404 / Tablet / Page Content / Row / Message / Heading / Line One / TextBlock / TextRun

```json
{
  "id": "v:mapACJs04KK3piyLT3:0:0",
  "type": "TextRun",
  "text": "THIS PAGE IS",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-lNMLIMWSS)"
}
```

### 404 / Tablet / Page Content / Row / Message / Heading / Line Two

```json
{
  "id": "mapACJs04A3xyOGsWM",
  "type": "RichTextNode",
  "name": "Line Two",
  "$groundNodeId": "mapACJs04",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "A3xyOGsWM",
  "$replicaId": "mapACJs04",
  "$scopeId": "gar6dtxLa",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "VhzBv8nYF",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h2",
  "text": "OUT OF FOCUS.",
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

### 404 / Tablet / Page Content / Row / Message / Heading / Line Two / TextBlock

```json
{
  "id": "v:mapACJs04A3xyOGsWM:0",
  "type": "TextBlock",
  "tag": "h2",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "VhzBv8nYF"
}
```

Element order: 1. TextRun

### 404 / Tablet / Page Content / Row / Message / Heading / Line Two / TextBlock / TextRun

```json
{
  "id": "v:mapACJs04A3xyOGsWM:0:0",
  "type": "TextRun",
  "text": "OUT OF FOCUS.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### 404 / Tablet / Page Content / Row / Message / Copy

```json
{
  "id": "mapACJs04ZP_Kuu8GU",
  "type": "RichTextNode",
  "name": "Copy",
  "$groundNodeId": "mapACJs04",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "ZP_Kuu8GU",
  "$replicaId": "mapACJs04",
  "$scopeId": "gar6dtxLa",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "maxWidth": "500px",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Looks like this page wandered off the contact sheet. The link may be broken, or the page may have moved. Let’s get you back to something worth seeing.",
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

### 404 / Tablet / Page Content / Row / Message / Copy / TextBlock

```json
{
  "id": "v:mapACJs04ZP_Kuu8GU:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv"
}
```

Element order: 1. TextRun

### 404 / Tablet / Page Content / Row / Message / Copy / TextBlock / TextRun

```json
{
  "id": "v:mapACJs04ZP_Kuu8GU:0:0",
  "type": "TextRun",
  "text": "Looks like this page wandered off the contact sheet. The link may be broken, or the page may have moved. Let’s get you back to something worth seeing.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### 404 / Tablet / Page Content / Row / Message / CTAs

```json
{
  "id": "mapACJs04uCTM95PCM",
  "type": "FrameNode",
  "name": "CTAs",
  "$groundNodeId": "mapACJs04",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "uCTM95PCM",
  "$replicaId": "mapACJs04",
  "$scopeId": "gar6dtxLa",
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
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "start",
  "stackWrapEnabled": false,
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

Element order: 1. Primary Button; 2. Secondary Link

### 404 / Tablet / Page Content / Row / Message / CTAs / Primary Button

```json
{
  "id": "mapACJs04u9PFTAwoa",
  "type": "ComponentInstanceNode",
  "name": "Primary Button",
  "$componentDisplayName": "Button",
  "$groundNodeId": "mapACJs04",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "u9PFTAwoa",
  "$replicaId": "mapACJs04",
  "$scopeId": "gar6dtxLa",
  "paginationVariants": null,
  "component": "ZZhVRYocK",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__wMOZQ0Xc6": "Back to home",
  "$control__VKhHbPbmf": "/",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### 404 / Tablet / Page Content / Row / Message / CTAs / Secondary Link

```json
{
  "id": "mapACJs04wAX7hk5Pl",
  "type": "ComponentInstanceNode",
  "name": "Secondary Link",
  "$componentDisplayName": "Text Link",
  "$groundNodeId": "mapACJs04",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "wAX7hk5Pl",
  "$replicaId": "mapACJs04",
  "$scopeId": "gar6dtxLa",
  "paginationVariants": null,
  "component": "BpRdBCBEl",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__hG62Ntt6I": "Explore my work",
  "$control__KDG_Go05K": "/work",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### 404 / Tablet / Page Content / Row / Message / Error Stamp

```json
{
  "id": "mapACJs04idIFA1byW",
  "type": "RichTextNode",
  "name": "Error Stamp",
  "$groundNodeId": "mapACJs04",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "idIFA1byW",
  "$replicaId": "mapACJs04",
  "$scopeId": "gar6dtxLa",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "pssFAFhQB",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Error 404 • Page not found",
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

### 404 / Tablet / Page Content / Row / Message / Error Stamp / TextBlock

```json
{
  "id": "v:mapACJs04idIFA1byW:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "pssFAFhQB"
}
```

Element order: 1. TextRun

### 404 / Tablet / Page Content / Row / Message / Error Stamp / TextBlock / TextRun

```json
{
  "id": "v:mapACJs04idIFA1byW:0:0",
  "type": "TextRun",
  "text": "Error 404 • Page not found",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-QnXqcgprQ)"
}
```

### 404 / Tablet / Page Content / Row / Out Of Focus Image

```json
{
  "id": "mapACJs04TktU7Q5qv",
  "type": "FrameNode",
  "name": "Out Of Focus Image",
  "$groundNodeId": "mapACJs04",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "TktU7Q5qv",
  "$replicaId": "mapACJs04",
  "$scopeId": "gar6dtxLa",
  "altText": "Hands framing a sunset on a camera screen",
  "fill": "data:framer/asset-reference,p7etps9OlhajRQ5ZtLWwulUeI.jpg?originalFilename=photo-1590486803833-1c5dc8ddd4c8%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
  "height": "400px",
  "opacity": 1,
  "overflow": "clip",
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

### 404 / Phone

```json
{
  "id": "pCirLtaiT",
  "type": "FrameNode",
  "name": "Phone",
  "$groundNodeId": "pCirLtaiT",
  "$isReplica": true,
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "A__Th4rHd",
  "$scopeId": "gar6dtxLa",
  "constraintsLocked": false,
  "fill": "#FFFFFF",
  "gap": "0px",
  "height": "979px",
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
    "height": 979
  }
}
```

Element order: 1. Page Content

### 404 / Phone / Page Content

```json
{
  "id": "pCirLtaiTcRs6Yf4rQ",
  "type": "FrameNode",
  "name": "Page Content",
  "$groundNodeId": "pCirLtaiT",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "cRs6Yf4rQ",
  "$replicaId": "pCirLtaiT",
  "$scopeId": "gar6dtxLa",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "overflow": "clip",
  "padding": "112px 24px 72px 24px",
  "paddingBottom": "72px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "112px",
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

Element order: 1. Glow Mint; 2. Glow Yellow; 3. Row

### 404 / Phone / Page Content / Glow Mint

```json
{
  "id": "pCirLtaiTPo1C6ZGZd",
  "type": "FrameNode",
  "name": "Glow Mint",
  "$groundNodeId": "pCirLtaiT",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "Po1C6ZGZd",
  "$replicaId": "pCirLtaiT",
  "$scopeId": "gar6dtxLa",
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

### 404 / Phone / Page Content / Glow Yellow

```json
{
  "id": "pCirLtaiTp9rFZd7Yu",
  "type": "FrameNode",
  "name": "Glow Yellow",
  "$groundNodeId": "pCirLtaiT",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "p9rFZd7Yu",
  "$replicaId": "pCirLtaiT",
  "$scopeId": "gar6dtxLa",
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

### 404 / Phone / Page Content / Row

```json
{
  "id": "pCirLtaiTDFuIIe4I4",
  "type": "FrameNode",
  "name": "Row",
  "$groundNodeId": "pCirLtaiT",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "DFuIIe4I4",
  "$replicaId": "pCirLtaiT",
  "$scopeId": "gar6dtxLa",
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

Element order: 1. Message; 2. Out Of Focus Image

### 404 / Phone / Page Content / Row / Message

```json
{
  "id": "pCirLtaiTr3kHy1mTJ",
  "type": "FrameNode",
  "name": "Message",
  "$groundNodeId": "pCirLtaiT",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "r3kHy1mTJ",
  "$replicaId": "pCirLtaiT",
  "$scopeId": "gar6dtxLa",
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

Element order: 1. Eyebrow; 2. Heading; 3. Copy; 4. CTAs; 5. Error Stamp

### 404 / Phone / Page Content / Row / Message / Eyebrow

```json
{
  "id": "pCirLtaiTxYCJWsv4C",
  "type": "RichTextNode",
  "name": "Eyebrow",
  "$groundNodeId": "pCirLtaiT",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "xYCJWsv4C",
  "$replicaId": "pCirLtaiT",
  "$scopeId": "gar6dtxLa",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Oops — wrong frame",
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

### 404 / Phone / Page Content / Row / Message / Eyebrow / TextBlock

```json
{
  "id": "v:pCirLtaiTxYCJWsv4C:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### 404 / Phone / Page Content / Row / Message / Eyebrow / TextBlock / TextRun

```json
{
  "id": "v:pCirLtaiTxYCJWsv4C:0:0",
  "type": "TextRun",
  "text": "Oops — wrong frame",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### 404 / Phone / Page Content / Row / Message / Heading

```json
{
  "id": "pCirLtaiTJWhN49vg4",
  "type": "FrameNode",
  "name": "Heading",
  "$groundNodeId": "pCirLtaiT",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "JWhN49vg4",
  "$replicaId": "pCirLtaiT",
  "$scopeId": "gar6dtxLa",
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

Element order: 1. Line One; 2. Line Two

### 404 / Phone / Page Content / Row / Message / Heading / Line One

```json
{
  "id": "pCirLtaiTKK3piyLT3",
  "type": "RichTextNode",
  "name": "Line One",
  "$groundNodeId": "pCirLtaiT",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "KK3piyLT3",
  "$replicaId": "pCirLtaiT",
  "$scopeId": "gar6dtxLa",
  "textColor": "var(--token-lNMLIMWSS)",
  "textStylePreset": "VhzBv8nYF",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h2",
  "text": "THIS PAGE IS",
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

### 404 / Phone / Page Content / Row / Message / Heading / Line One / TextBlock

```json
{
  "id": "v:pCirLtaiTKK3piyLT3:0",
  "type": "TextBlock",
  "tag": "h2",
  "textColor": "var(--token-lNMLIMWSS)",
  "textStylePreset": "VhzBv8nYF"
}
```

Element order: 1. TextRun

### 404 / Phone / Page Content / Row / Message / Heading / Line One / TextBlock / TextRun

```json
{
  "id": "v:pCirLtaiTKK3piyLT3:0:0",
  "type": "TextRun",
  "text": "THIS PAGE IS",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-lNMLIMWSS)"
}
```

### 404 / Phone / Page Content / Row / Message / Heading / Line Two

```json
{
  "id": "pCirLtaiTA3xyOGsWM",
  "type": "RichTextNode",
  "name": "Line Two",
  "$groundNodeId": "pCirLtaiT",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "A3xyOGsWM",
  "$replicaId": "pCirLtaiT",
  "$scopeId": "gar6dtxLa",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "VhzBv8nYF",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h2",
  "text": "OUT OF FOCUS.",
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

### 404 / Phone / Page Content / Row / Message / Heading / Line Two / TextBlock

```json
{
  "id": "v:pCirLtaiTA3xyOGsWM:0",
  "type": "TextBlock",
  "tag": "h2",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "VhzBv8nYF"
}
```

Element order: 1. TextRun

### 404 / Phone / Page Content / Row / Message / Heading / Line Two / TextBlock / TextRun

```json
{
  "id": "v:pCirLtaiTA3xyOGsWM:0:0",
  "type": "TextRun",
  "text": "OUT OF FOCUS.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### 404 / Phone / Page Content / Row / Message / Copy

```json
{
  "id": "pCirLtaiTZP_Kuu8GU",
  "type": "RichTextNode",
  "name": "Copy",
  "$groundNodeId": "pCirLtaiT",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "ZP_Kuu8GU",
  "$replicaId": "pCirLtaiT",
  "$scopeId": "gar6dtxLa",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "maxWidth": "500px",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Looks like this page wandered off the contact sheet. The link may be broken, or the page may have moved. Let’s get you back to something worth seeing.",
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

### 404 / Phone / Page Content / Row / Message / Copy / TextBlock

```json
{
  "id": "v:pCirLtaiTZP_Kuu8GU:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv"
}
```

Element order: 1. TextRun

### 404 / Phone / Page Content / Row / Message / Copy / TextBlock / TextRun

```json
{
  "id": "v:pCirLtaiTZP_Kuu8GU:0:0",
  "type": "TextRun",
  "text": "Looks like this page wandered off the contact sheet. The link may be broken, or the page may have moved. Let’s get you back to something worth seeing.",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### 404 / Phone / Page Content / Row / Message / CTAs

```json
{
  "id": "pCirLtaiTuCTM95PCM",
  "type": "FrameNode",
  "name": "CTAs",
  "$groundNodeId": "pCirLtaiT",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "uCTM95PCM",
  "$replicaId": "pCirLtaiT",
  "$scopeId": "gar6dtxLa",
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

Element order: 1. Primary Button; 2. Secondary Link

### 404 / Phone / Page Content / Row / Message / CTAs / Primary Button

```json
{
  "id": "pCirLtaiTu9PFTAwoa",
  "type": "ComponentInstanceNode",
  "name": "Primary Button",
  "$componentDisplayName": "Button",
  "$groundNodeId": "pCirLtaiT",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "u9PFTAwoa",
  "$replicaId": "pCirLtaiT",
  "$scopeId": "gar6dtxLa",
  "paginationVariants": null,
  "component": "ZZhVRYocK",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__wMOZQ0Xc6": "Back to home",
  "$control__VKhHbPbmf": "/",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### 404 / Phone / Page Content / Row / Message / CTAs / Secondary Link

```json
{
  "id": "pCirLtaiTwAX7hk5Pl",
  "type": "ComponentInstanceNode",
  "name": "Secondary Link",
  "$componentDisplayName": "Text Link",
  "$groundNodeId": "pCirLtaiT",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "wAX7hk5Pl",
  "$replicaId": "pCirLtaiT",
  "$scopeId": "gar6dtxLa",
  "paginationVariants": null,
  "component": "BpRdBCBEl",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__hG62Ntt6I": "Explore my work",
  "$control__KDG_Go05K": "/work",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### 404 / Phone / Page Content / Row / Message / Error Stamp

```json
{
  "id": "pCirLtaiTidIFA1byW",
  "type": "RichTextNode",
  "name": "Error Stamp",
  "$groundNodeId": "pCirLtaiT",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "idIFA1byW",
  "$replicaId": "pCirLtaiT",
  "$scopeId": "gar6dtxLa",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "pssFAFhQB",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Error 404 • Page not found",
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

### 404 / Phone / Page Content / Row / Message / Error Stamp / TextBlock

```json
{
  "id": "v:pCirLtaiTidIFA1byW:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "pssFAFhQB"
}
```

Element order: 1. TextRun

### 404 / Phone / Page Content / Row / Message / Error Stamp / TextBlock / TextRun

```json
{
  "id": "v:pCirLtaiTidIFA1byW:0:0",
  "type": "TextRun",
  "text": "Error 404 • Page not found",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-QnXqcgprQ)"
}
```

### 404 / Phone / Page Content / Row / Out Of Focus Image

```json
{
  "id": "pCirLtaiTTktU7Q5qv",
  "type": "FrameNode",
  "name": "Out Of Focus Image",
  "$groundNodeId": "pCirLtaiT",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "TktU7Q5qv",
  "$replicaId": "pCirLtaiT",
  "$scopeId": "gar6dtxLa",
  "altText": "Hands framing a sunset on a camera screen",
  "fill": "data:framer/asset-reference,p7etps9OlhajRQ5ZtLWwulUeI.jpg?originalFilename=photo-1590486803833-1c5dc8ddd4c8%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=1600&height=2400",
  "height": "400px",
  "opacity": 1,
  "overflow": "clip",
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


### Project Detail

```json
{
  "id": "d6eXKaCb5",
  "type": "WebPageNode",
  "name": "Project Detail",
  "$breakpoints": [
    {
      "id": "OTcPFrJQC",
      "name": "Desktop",
      "mediaQueryRange": "(min-width: 1200px)"
    },
    {
      "id": "nZ0Hu_02V",
      "name": "Tablet",
      "mediaQueryRange": "(min-width: 810px) and (max-width: 1199.98px)"
    },
    {
      "id": "vkdewxKt5",
      "name": "Phone",
      "mediaQueryRange": "(max-width: 809.98px)"
    }
  ],
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$parentId": "sn7IXw6X9",
  "layoutTemplate": "Vu0Ckq4_t",
  "metadata": {
    "title": "{{Title}}",
    "description": "{{Card Description}}",
    "socialImage": {
      "type": "reference",
      "id": "B6cS9AHb_",
      "providerId": "d6eXKaCb5"
    }
  },
  "path": "/work/:rQNH14Vb5",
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

### Project Detail / Desktop

```json
{
  "id": "OTcPFrJQC",
  "type": "FrameNode",
  "name": "Desktop",
  "$groundNodeId": "OTcPFrJQC",
  "$isPrimary": true,
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "constraintsLocked": false,
  "fill": "#FFFFFF",
  "gap": "0px",
  "height": "3337px",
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
    "height": 3337
  }
}
```

Element order: 1. Page Content

### Project Detail / Desktop / Page Content

```json
{
  "id": "ctFgSLadJ",
  "type": "FrameNode",
  "name": "Page Content",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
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

Element order: 1. Project Hero; 2. Hero Image; 3. Project Overview; 4. Brief & Approach; 5. Gallery; 6. Credits; 7. Next Project

### Project Detail / Desktop / Page Content / Project Hero

```json
{
  "id": "H2PJq54Zr",
  "type": "FrameNode",
  "name": "Project Hero",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "overflow": "clip",
  "padding": "150px 48px 48px 48px",
  "paddingBottom": "48px",
  "paddingLeft": "48px",
  "paddingRight": "48px",
  "paddingTop": "150px",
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

Element order: 1. Container; 2. Glow Mint; 3. Glow Yellow

### Project Detail / Desktop / Page Content / Project Hero / Container

```json
{
  "id": "eAcH4tr19",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "gap": "48px",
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
    "x": -600,
    "y": -100,
    "width": 1200,
    "height": 200
  }
}
```

Element order: 1. Meta; 2. Title; 3. Project Intro

### Project Detail / Desktop / Page Content / Project Hero / Container / Meta

```json
{
  "id": "xTsXA4041",
  "type": "FrameNode",
  "name": "Meta",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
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

Element order: 1. Category; 2. Year

### Project Detail / Desktop / Page Content / Project Hero / Container / Meta / Category

```json
{
  "id": "BMMIaTolP",
  "type": "RichTextNode",
  "name": "Category",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "XUY07Hw_n",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Desktop / Page Content / Project Hero / Container / Meta / Year

```json
{
  "id": "uAMCS8qMy",
  "type": "RichTextNode",
  "name": "Year",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "pssFAFhQB",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "from": {
      "type": "reference",
      "id": "ZTHfrtvqW",
      "providerId": "d6eXKaCb5"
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

### Project Detail / Desktop / Page Content / Project Hero / Container / Title

```json
{
  "id": "cQ5MYunT4",
  "type": "RichTextNode",
  "name": "Title",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "UiuQhRpIJ",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h1",
  "text": {
    "type": "reference",
    "id": "NqWce7cOX",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Desktop / Page Content / Project Hero / Container / Project Intro

```json
{
  "id": "PfrBWVRlt",
  "type": "RichTextNode",
  "name": "Project Intro",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "maxWidth": "720px",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "vjNvyF6sN",
    "providerId": "d6eXKaCb5"
  },
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": -360,
    "y": -100,
    "width": 720,
    "height": 200
  }
}
```

### Project Detail / Desktop / Page Content / Project Hero / Glow Mint

```json
{
  "id": "id1uHYN_e",
  "type": "FrameNode",
  "name": "Glow Mint",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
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

### Project Detail / Desktop / Page Content / Project Hero / Glow Yellow

```json
{
  "id": "vFwSlYtn1",
  "type": "FrameNode",
  "name": "Glow Yellow",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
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

### Project Detail / Desktop / Page Content / Hero Image

```json
{
  "id": "xV_pRvHMu",
  "type": "FrameNode",
  "name": "Hero Image",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px 48px 0px 48px",
  "paddingBottom": "0px",
  "paddingLeft": "48px",
  "paddingRight": "48px",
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

Element order: 1. Container

### Project Detail / Desktop / Page Content / Hero Image / Container

```json
{
  "id": "evMPf1mct",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "gap": "48px",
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
    "x": -600,
    "y": -100,
    "width": 1200,
    "height": 200
  }
}
```

Element order: 1. Cover Image

### Project Detail / Desktop / Page Content / Hero Image / Container / Cover Image

```json
{
  "id": "MCGub7otw",
  "type": "FrameNode",
  "name": "Cover Image",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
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
  "fill": {
    "type": "reference",
    "id": "B6cS9AHb_",
    "providerId": "d6eXKaCb5"
  },
  "height": "680px",
  "opacity": 1,
  "position": "relative",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": -600,
    "y": -340,
    "width": 1200,
    "height": 680
  }
}
```

### Project Detail / Desktop / Page Content / Project Overview

```json
{
  "id": "I6ursU3T4",
  "type": "FrameNode",
  "name": "Project Overview",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "96px 48px 96px 48px",
  "paddingBottom": "96px",
  "paddingLeft": "48px",
  "paddingRight": "48px",
  "paddingTop": "96px",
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

### Project Detail / Desktop / Page Content / Project Overview / Container

```json
{
  "id": "UHCR6cHMO",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "gap": "48px",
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
    "x": -600,
    "y": -100,
    "width": 1200,
    "height": 200
  }
}
```

Element order: 1. Overview Row

### Project Detail / Desktop / Page Content / Project Overview / Container / Overview Row

```json
{
  "id": "JImyKUv26",
  "type": "FrameNode",
  "name": "Overview Row",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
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

Element order: 1. Facts; 2. Overview

### Project Detail / Desktop / Page Content / Project Overview / Container / Overview Row / Facts

```json
{
  "id": "f68h9XLIw",
  "type": "FrameNode",
  "name": "Facts",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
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
  "width": "300px",
  "$rect": {
    "x": -150,
    "y": -100,
    "width": 300,
    "height": 200
  }
}
```

Element order: 1. Client; 2. Discipline

### Project Detail / Desktop / Page Content / Project Overview / Container / Overview Row / Facts / Client

```json
{
  "id": "iyvI6ujJk",
  "type": "FrameNode",
  "name": "Client",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "gap": "6px",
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

Element order: 1. Label; 2. Value

### Project Detail / Desktop / Page Content / Project Overview / Container / Overview Row / Facts / Client / Label

```json
{
  "id": "yj7g6gNpY",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Client",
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

### Project Detail / Desktop / Page Content / Project Overview / Container / Overview Row / Facts / Client / Label / TextBlock

```json
{
  "id": "v:yj7g6gNpY:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Project Detail / Desktop / Page Content / Project Overview / Container / Overview Row / Facts / Client / Label / TextBlock / TextRun

```json
{
  "id": "v:yj7g6gNpY:0:0",
  "type": "TextRun",
  "text": "Client",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-QnXqcgprQ)"
}
```

### Project Detail / Desktop / Page Content / Project Overview / Container / Overview Row / Facts / Client / Value

```json
{
  "id": "JCyDO8Oeb",
  "type": "RichTextNode",
  "name": "Value",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "Ydd_Xeav7",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h5",
  "text": {
    "type": "reference",
    "id": "sn4RvI9RJ",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Desktop / Page Content / Project Overview / Container / Overview Row / Facts / Discipline

```json
{
  "id": "NpQTmJ2Jb",
  "type": "FrameNode",
  "name": "Discipline",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "gap": "6px",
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

Element order: 1. Label; 2. Value

### Project Detail / Desktop / Page Content / Project Overview / Container / Overview Row / Facts / Discipline / Label

```json
{
  "id": "HqYJp0Xu5",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Discipline",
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

### Project Detail / Desktop / Page Content / Project Overview / Container / Overview Row / Facts / Discipline / Label / TextBlock

```json
{
  "id": "v:HqYJp0Xu5:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Project Detail / Desktop / Page Content / Project Overview / Container / Overview Row / Facts / Discipline / Label / TextBlock / TextRun

```json
{
  "id": "v:HqYJp0Xu5:0:0",
  "type": "TextRun",
  "text": "Discipline",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-QnXqcgprQ)"
}
```

### Project Detail / Desktop / Page Content / Project Overview / Container / Overview Row / Facts / Discipline / Value

```json
{
  "id": "hD96I8z2N",
  "type": "RichTextNode",
  "name": "Value",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "Ydd_Xeav7",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h5",
  "text": {
    "type": "reference",
    "id": "XUY07Hw_n",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Desktop / Page Content / Project Overview / Container / Overview Row / Overview

```json
{
  "id": "bTPdJ4ujU",
  "type": "FrameNode",
  "name": "Overview",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "gap": "16px",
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

Element order: 1. Overview Label; 2. Overview Text

### Project Detail / Desktop / Page Content / Project Overview / Container / Overview Row / Overview / Overview Label

```json
{
  "id": "Yab4dkQAL",
  "type": "RichTextNode",
  "name": "Overview Label",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Project overview",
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

### Project Detail / Desktop / Page Content / Project Overview / Container / Overview Row / Overview / Overview Label / TextBlock

```json
{
  "id": "v:Yab4dkQAL:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Project Detail / Desktop / Page Content / Project Overview / Container / Overview Row / Overview / Overview Label / TextBlock / TextRun

```json
{
  "id": "v:Yab4dkQAL:0:0",
  "type": "TextRun",
  "text": "Project overview",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Project Detail / Desktop / Page Content / Project Overview / Container / Overview Row / Overview / Overview Text

```json
{
  "id": "wzpwxwjV9",
  "type": "RichTextNode",
  "name": "Overview Text",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": {
    "type": "reference",
    "id": "GjiNj0QCn",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Desktop / Page Content / Brief & Approach

```json
{
  "id": "DZm8vrwhb",
  "type": "FrameNode",
  "name": "Brief & Approach",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px 48px 96px 48px",
  "paddingBottom": "96px",
  "paddingLeft": "48px",
  "paddingRight": "48px",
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

Element order: 1. Container

### Project Detail / Desktop / Page Content / Brief & Approach / Container

```json
{
  "id": "L9boMD7HJ",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "gap": "48px",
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
    "x": -600,
    "y": -100,
    "width": 1200,
    "height": 200
  }
}
```

Element order: 1. Brief Grid

### Project Detail / Desktop / Page Content / Brief & Approach / Container / Brief Grid

```json
{
  "id": "QKpKeV5AI",
  "type": "FrameNode",
  "name": "Brief Grid",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "gap": "12px",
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
    "x": -600,
    "y": -100,
    "width": 1200,
    "height": 200
  }
}
```

Element order: 1. Creative brief; 2. Approach

### Project Detail / Desktop / Page Content / Brief & Approach / Container / Brief Grid / Creative brief

```json
{
  "id": "s1AHOc6KQ",
  "type": "FrameNode",
  "name": "Creative brief",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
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
  "fill": "var(--token-XsaisJQki)",
  "gap": "16px",
  "height": "320px",
  "layout": "stack",
  "opacity": 1,
  "padding": "32px",
  "paddingBottom": "32px",
  "paddingLeft": "32px",
  "paddingRight": "32px",
  "paddingTop": "32px",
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
    "y": -160,
    "width": 200,
    "height": 320
  }
}
```

Element order: 1. Label; 2. Text

### Project Detail / Desktop / Page Content / Brief & Approach / Container / Brief Grid / Creative brief / Label

```json
{
  "id": "yshFD1dSQ",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Creative brief",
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

### Project Detail / Desktop / Page Content / Brief & Approach / Container / Brief Grid / Creative brief / Label / TextBlock

```json
{
  "id": "v:yshFD1dSQ:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Project Detail / Desktop / Page Content / Brief & Approach / Container / Brief Grid / Creative brief / Label / TextBlock / TextRun

```json
{
  "id": "v:yshFD1dSQ:0:0",
  "type": "TextRun",
  "text": "Creative brief",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Project Detail / Desktop / Page Content / Brief & Approach / Container / Brief Grid / Creative brief / Text

```json
{
  "id": "kH9yOootj",
  "type": "RichTextNode",
  "name": "Text",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "n2rgFHX0n",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Desktop / Page Content / Brief & Approach / Container / Brief Grid / Approach

```json
{
  "id": "SCc1eWxYd",
  "type": "FrameNode",
  "name": "Approach",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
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
  "fill": "var(--token-E3qwCAZjj)",
  "gap": "16px",
  "height": "320px",
  "layout": "stack",
  "opacity": 1,
  "padding": "32px",
  "paddingBottom": "32px",
  "paddingLeft": "32px",
  "paddingRight": "32px",
  "paddingTop": "32px",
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
    "y": -160,
    "width": 200,
    "height": 320
  }
}
```

Element order: 1. Label; 2. Text

### Project Detail / Desktop / Page Content / Brief & Approach / Container / Brief Grid / Approach / Label

```json
{
  "id": "erSe7fDVc",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Approach",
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

### Project Detail / Desktop / Page Content / Brief & Approach / Container / Brief Grid / Approach / Label / TextBlock

```json
{
  "id": "v:erSe7fDVc:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Project Detail / Desktop / Page Content / Brief & Approach / Container / Brief Grid / Approach / Label / TextBlock / TextRun

```json
{
  "id": "v:erSe7fDVc:0:0",
  "type": "TextRun",
  "text": "Approach",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Project Detail / Desktop / Page Content / Brief & Approach / Container / Brief Grid / Approach / Text

```json
{
  "id": "UT7H9RlTc",
  "type": "RichTextNode",
  "name": "Text",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "JnvxPe5DL",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Desktop / Page Content / Gallery

```json
{
  "id": "OIdBrtbE7",
  "type": "FrameNode",
  "name": "Gallery",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px 48px 96px 48px",
  "paddingBottom": "96px",
  "paddingLeft": "48px",
  "paddingRight": "48px",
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

Element order: 1. Container

### Project Detail / Desktop / Page Content / Gallery / Container

```json
{
  "id": "XypROs5RE",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "gap": "48px",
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
    "x": -600,
    "y": -100,
    "width": 1200,
    "height": 200
  }
}
```

Element order: 1. Gallery Grid

### Project Detail / Desktop / Page Content / Gallery / Container / Gallery Grid

```json
{
  "id": "qM73RJYvl",
  "type": "FrameNode",
  "name": "Gallery Grid",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "gap": "12px",
  "gridAlignment": "center",
  "gridColumnCount": 3,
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
    "x": -600,
    "y": -100,
    "width": 1200,
    "height": 200
  }
}
```

Element order: 1. Gallery Image

### Project Detail / Desktop / Page Content / Gallery / Container / Gallery Grid / Gallery Image

```json
{
  "id": "mgPSsVhpr",
  "type": "FrameNode",
  "name": "Gallery Image",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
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
  "fill": {
    "type": "reference",
    "id": "XCOjJrh80",
    "providerId": "mgPSsVhpr"
  },
  "height": "480px",
  "opacity": 1,
  "position": "relative",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "repeat": {
    "type": "reference",
    "id": "Z889dZKIA",
    "providerId": "d6eXKaCb5"
  },
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -240,
    "width": 200,
    "height": 480
  }
}
```

### Project Detail / Desktop / Page Content / Credits

```json
{
  "id": "RuhpcyQE7",
  "type": "FrameNode",
  "name": "Credits",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px 48px 96px 48px",
  "paddingBottom": "96px",
  "paddingLeft": "48px",
  "paddingRight": "48px",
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

Element order: 1. Container

### Project Detail / Desktop / Page Content / Credits / Container

```json
{
  "id": "LfYfK09Jj",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "gap": "16px",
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
    "x": -600,
    "y": -100,
    "width": 1200,
    "height": 200
  }
}
```

Element order: 1. Credits Label; 2. Credit List

### Project Detail / Desktop / Page Content / Credits / Container / Credits Label

```json
{
  "id": "BrhC36ruJ",
  "type": "RichTextNode",
  "name": "Credits Label",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Credits",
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

### Project Detail / Desktop / Page Content / Credits / Container / Credits Label / TextBlock

```json
{
  "id": "v:BrhC36ruJ:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Project Detail / Desktop / Page Content / Credits / Container / Credits Label / TextBlock / TextRun

```json
{
  "id": "v:BrhC36ruJ:0:0",
  "type": "TextRun",
  "text": "Credits",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Project Detail / Desktop / Page Content / Credits / Container / Credit List

```json
{
  "id": "TARJozHyR",
  "type": "FrameNode",
  "name": "Credit List",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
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

Element order: 1. Credit

### Project Detail / Desktop / Page Content / Credits / Container / Credit List / Credit

```json
{
  "id": "dVc9S9n3r",
  "type": "FrameNode",
  "name": "Credit",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "borderBottom": "0px",
  "borderColor": "var(--token-hPXvCQU2Y)",
  "borderLeft": "0px",
  "borderRight": "0px",
  "borderStyle": "solid",
  "borderTop": "1px",
  "height": "64px",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "repeat": {
    "type": "reference",
    "id": "EYWOAYJZn",
    "providerId": "d6eXKaCb5"
  },
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "space-between",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -32,
    "width": 200,
    "height": 64
  }
}
```

Element order: 1. Role; 2. Name

### Project Detail / Desktop / Page Content / Credits / Container / Credit List / Credit / Role

```json
{
  "id": "fZYFxtD47",
  "type": "RichTextNode",
  "name": "Role",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "DNLpQyQ_y",
    "providerId": "dVc9S9n3r"
  },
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

### Project Detail / Desktop / Page Content / Credits / Container / Credit List / Credit / Name

```json
{
  "id": "TDNDy3J3u",
  "type": "RichTextNode",
  "name": "Name",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "Ydd_Xeav7",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h5",
  "text": {
    "type": "reference",
    "id": "hOyMhs2dt",
    "providerId": "dVc9S9n3r"
  },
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

### Project Detail / Desktop / Page Content / Next Project

```json
{
  "id": "ExDVydAbR",
  "type": "FrameNode",
  "name": "Next Project",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "80px 48px 120px 48px",
  "paddingBottom": "120px",
  "paddingLeft": "48px",
  "paddingRight": "48px",
  "paddingTop": "80px",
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

### Project Detail / Desktop / Page Content / Next Project / Container

```json
{
  "id": "zUZnO31uR",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "gap": "48px",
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
    "x": -600,
    "y": -100,
    "width": 1200,
    "height": 200
  }
}
```

Element order: 1. Next Link; 2. Back To Work

### Project Detail / Desktop / Page Content / Next Project / Container / Next Link

```json
{
  "id": "wC6RpJzgi",
  "type": "FrameNode",
  "name": "Next Link",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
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
  "cursor": "pointer",
  "gap": "8px",
  "height": "auto",
  "layout": "stack",
  "link": {
    "href": "/work/:rQNH14Vb5",
    "collectionItem": {
      "type": "reference",
      "id": "nextItemId.DvpLT5dm4",
      "providerId": "d6eXKaCb5"
    }
  },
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
  "visible": {
    "from": {
      "type": "reference",
      "id": "nextItemId",
      "providerId": "d6eXKaCb5"
    },
    "transforms": [
      {
        "name": "isSet"
      }
    ]
  },
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Next Label; 2. Next Title

### Project Detail / Desktop / Page Content / Next Project / Container / Next Link / Next Label

```json
{
  "id": "jAdoDzHyU",
  "type": "RichTextNode",
  "name": "Next Label",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-lNMLIMWSS)",
  "textStylePreset": "UiuQhRpIJ",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h1",
  "text": "Next project",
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

### Project Detail / Desktop / Page Content / Next Project / Container / Next Link / Next Label / TextBlock

```json
{
  "id": "v:jAdoDzHyU:0",
  "type": "TextBlock",
  "tag": "h1",
  "textColor": "var(--token-lNMLIMWSS)",
  "textStylePreset": "UiuQhRpIJ"
}
```

Element order: 1. TextRun

### Project Detail / Desktop / Page Content / Next Project / Container / Next Link / Next Label / TextBlock / TextRun

```json
{
  "id": "v:jAdoDzHyU:0:0",
  "type": "TextRun",
  "text": "Next project",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-lNMLIMWSS)"
}
```

### Project Detail / Desktop / Page Content / Next Project / Container / Next Link / Next Title

```json
{
  "id": "oEr5VRodQ",
  "type": "RichTextNode",
  "name": "Next Title",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "UiuQhRpIJ",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h1",
  "text": {
    "type": "reference",
    "id": "nextItemId.NqWce7cOX",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Desktop / Page Content / Next Project / Container / Back To Work

```json
{
  "id": "A3kw5u36r",
  "type": "ComponentInstanceNode",
  "name": "Back To Work",
  "$componentDisplayName": "Text Link",
  "$groundNodeId": "OTcPFrJQC",
  "$mediaQuery": {
    "range": "(min-width: 1200px)",
    "name": "Desktop"
  },
  "$scopeId": "d6eXKaCb5",
  "paginationVariants": null,
  "component": "BpRdBCBEl",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__hG62Ntt6I": "View all projects",
  "$control__KDG_Go05K": "/work",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### Project Detail / Tablet

```json
{
  "id": "nZ0Hu_02V",
  "type": "FrameNode",
  "name": "Tablet",
  "$groundNodeId": "nZ0Hu_02V",
  "$isReplica": true,
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "OTcPFrJQC",
  "$scopeId": "d6eXKaCb5",
  "constraintsLocked": false,
  "fill": "#FFFFFF",
  "gap": "0px",
  "height": "3500px",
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
    "height": 3500
  }
}
```

Element order: 1. Page Content

### Project Detail / Tablet / Page Content

```json
{
  "id": "nZ0Hu_02VctFgSLadJ",
  "type": "FrameNode",
  "name": "Page Content",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "ctFgSLadJ",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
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

Element order: 1. Project Hero; 2. Hero Image; 3. Project Overview; 4. Brief & Approach; 5. Gallery; 6. Credits; 7. Next Project

### Project Detail / Tablet / Page Content / Project Hero

```json
{
  "id": "nZ0Hu_02VH2PJq54Zr",
  "type": "FrameNode",
  "name": "Project Hero",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "H2PJq54Zr",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "overflow": "clip",
  "padding": "112px 24px 32px 24px",
  "paddingBottom": "32px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "112px",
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

Element order: 1. Container; 2. Glow Mint; 3. Glow Yellow

### Project Detail / Tablet / Page Content / Project Hero / Container

```json
{
  "id": "nZ0Hu_02VeAcH4tr19",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "eAcH4tr19",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "gap": "48px",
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
    "x": -405,
    "y": -100,
    "width": 810,
    "height": 200
  }
}
```

Element order: 1. Meta; 2. Title; 3. Project Intro

### Project Detail / Tablet / Page Content / Project Hero / Container / Meta

```json
{
  "id": "nZ0Hu_02VxTsXA4041",
  "type": "FrameNode",
  "name": "Meta",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "xTsXA4041",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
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

Element order: 1. Category; 2. Year

### Project Detail / Tablet / Page Content / Project Hero / Container / Meta / Category

```json
{
  "id": "nZ0Hu_02VBMMIaTolP",
  "type": "RichTextNode",
  "name": "Category",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "BMMIaTolP",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "XUY07Hw_n",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Tablet / Page Content / Project Hero / Container / Meta / Year

```json
{
  "id": "nZ0Hu_02VuAMCS8qMy",
  "type": "RichTextNode",
  "name": "Year",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "uAMCS8qMy",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "pssFAFhQB",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "from": {
      "type": "reference",
      "id": "ZTHfrtvqW",
      "providerId": "d6eXKaCb5"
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

### Project Detail / Tablet / Page Content / Project Hero / Container / Title

```json
{
  "id": "nZ0Hu_02VcQ5MYunT4",
  "type": "RichTextNode",
  "name": "Title",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "cQ5MYunT4",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "UiuQhRpIJ",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h1",
  "text": {
    "type": "reference",
    "id": "NqWce7cOX",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Tablet / Page Content / Project Hero / Container / Project Intro

```json
{
  "id": "nZ0Hu_02VPfrBWVRlt",
  "type": "RichTextNode",
  "name": "Project Intro",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "PfrBWVRlt",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "maxWidth": "720px",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "vjNvyF6sN",
    "providerId": "d6eXKaCb5"
  },
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": -360,
    "y": -100,
    "width": 720,
    "height": 200
  }
}
```

### Project Detail / Tablet / Page Content / Project Hero / Glow Mint

```json
{
  "id": "nZ0Hu_02Vid1uHYN_e",
  "type": "FrameNode",
  "name": "Glow Mint",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "id1uHYN_e",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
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

### Project Detail / Tablet / Page Content / Project Hero / Glow Yellow

```json
{
  "id": "nZ0Hu_02VvFwSlYtn1",
  "type": "FrameNode",
  "name": "Glow Yellow",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "vFwSlYtn1",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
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

### Project Detail / Tablet / Page Content / Hero Image

```json
{
  "id": "nZ0Hu_02VxV_pRvHMu",
  "type": "FrameNode",
  "name": "Hero Image",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "xV_pRvHMu",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px 24px 0px 24px",
  "paddingBottom": "0px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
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

Element order: 1. Container

### Project Detail / Tablet / Page Content / Hero Image / Container

```json
{
  "id": "nZ0Hu_02VevMPf1mct",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "evMPf1mct",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "gap": "48px",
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
    "x": -405,
    "y": -100,
    "width": 810,
    "height": 200
  }
}
```

Element order: 1. Cover Image

### Project Detail / Tablet / Page Content / Hero Image / Container / Cover Image

```json
{
  "id": "nZ0Hu_02VMCGub7otw",
  "type": "FrameNode",
  "name": "Cover Image",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "MCGub7otw",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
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
  "fill": {
    "type": "reference",
    "id": "B6cS9AHb_",
    "providerId": "d6eXKaCb5"
  },
  "height": "520px",
  "opacity": 1,
  "position": "relative",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": -405,
    "y": -260,
    "width": 810,
    "height": 520
  }
}
```

### Project Detail / Tablet / Page Content / Project Overview

```json
{
  "id": "nZ0Hu_02VI6ursU3T4",
  "type": "FrameNode",
  "name": "Project Overview",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "I6ursU3T4",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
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
    "x": -405,
    "y": -100,
    "width": 810,
    "height": 200
  }
}
```

Element order: 1. Container

### Project Detail / Tablet / Page Content / Project Overview / Container

```json
{
  "id": "nZ0Hu_02VUHCR6cHMO",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "UHCR6cHMO",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "gap": "48px",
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
    "x": -405,
    "y": -100,
    "width": 810,
    "height": 200
  }
}
```

Element order: 1. Overview Row

### Project Detail / Tablet / Page Content / Project Overview / Container / Overview Row

```json
{
  "id": "nZ0Hu_02VJImyKUv26",
  "type": "FrameNode",
  "name": "Overview Row",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "JImyKUv26",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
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

Element order: 1. Facts; 2. Overview

### Project Detail / Tablet / Page Content / Project Overview / Container / Overview Row / Facts

```json
{
  "id": "nZ0Hu_02Vf68h9XLIw",
  "type": "FrameNode",
  "name": "Facts",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "f68h9XLIw",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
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
  "width": "220px",
  "$rect": {
    "x": -110,
    "y": -100,
    "width": 220,
    "height": 200
  }
}
```

Element order: 1. Client; 2. Discipline

### Project Detail / Tablet / Page Content / Project Overview / Container / Overview Row / Facts / Client

```json
{
  "id": "nZ0Hu_02ViyvI6ujJk",
  "type": "FrameNode",
  "name": "Client",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "iyvI6ujJk",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "gap": "6px",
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

Element order: 1. Label; 2. Value

### Project Detail / Tablet / Page Content / Project Overview / Container / Overview Row / Facts / Client / Label

```json
{
  "id": "nZ0Hu_02Vyj7g6gNpY",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "yj7g6gNpY",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Client",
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

### Project Detail / Tablet / Page Content / Project Overview / Container / Overview Row / Facts / Client / Label / TextBlock

```json
{
  "id": "v:nZ0Hu_02Vyj7g6gNpY:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Project Detail / Tablet / Page Content / Project Overview / Container / Overview Row / Facts / Client / Label / TextBlock / TextRun

```json
{
  "id": "v:nZ0Hu_02Vyj7g6gNpY:0:0",
  "type": "TextRun",
  "text": "Client",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-QnXqcgprQ)"
}
```

### Project Detail / Tablet / Page Content / Project Overview / Container / Overview Row / Facts / Client / Value

```json
{
  "id": "nZ0Hu_02VJCyDO8Oeb",
  "type": "RichTextNode",
  "name": "Value",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "JCyDO8Oeb",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "Ydd_Xeav7",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h5",
  "text": {
    "type": "reference",
    "id": "sn4RvI9RJ",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Tablet / Page Content / Project Overview / Container / Overview Row / Facts / Discipline

```json
{
  "id": "nZ0Hu_02VNpQTmJ2Jb",
  "type": "FrameNode",
  "name": "Discipline",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "NpQTmJ2Jb",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "gap": "6px",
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

Element order: 1. Label; 2. Value

### Project Detail / Tablet / Page Content / Project Overview / Container / Overview Row / Facts / Discipline / Label

```json
{
  "id": "nZ0Hu_02VHqYJp0Xu5",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "HqYJp0Xu5",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Discipline",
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

### Project Detail / Tablet / Page Content / Project Overview / Container / Overview Row / Facts / Discipline / Label / TextBlock

```json
{
  "id": "v:nZ0Hu_02VHqYJp0Xu5:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Project Detail / Tablet / Page Content / Project Overview / Container / Overview Row / Facts / Discipline / Label / TextBlock / TextRun

```json
{
  "id": "v:nZ0Hu_02VHqYJp0Xu5:0:0",
  "type": "TextRun",
  "text": "Discipline",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-QnXqcgprQ)"
}
```

### Project Detail / Tablet / Page Content / Project Overview / Container / Overview Row / Facts / Discipline / Value

```json
{
  "id": "nZ0Hu_02VhD96I8z2N",
  "type": "RichTextNode",
  "name": "Value",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "hD96I8z2N",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "Ydd_Xeav7",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h5",
  "text": {
    "type": "reference",
    "id": "XUY07Hw_n",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Tablet / Page Content / Project Overview / Container / Overview Row / Overview

```json
{
  "id": "nZ0Hu_02VbTPdJ4ujU",
  "type": "FrameNode",
  "name": "Overview",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "bTPdJ4ujU",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "gap": "16px",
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

Element order: 1. Overview Label; 2. Overview Text

### Project Detail / Tablet / Page Content / Project Overview / Container / Overview Row / Overview / Overview Label

```json
{
  "id": "nZ0Hu_02VYab4dkQAL",
  "type": "RichTextNode",
  "name": "Overview Label",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "Yab4dkQAL",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Project overview",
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

### Project Detail / Tablet / Page Content / Project Overview / Container / Overview Row / Overview / Overview Label / TextBlock

```json
{
  "id": "v:nZ0Hu_02VYab4dkQAL:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Project Detail / Tablet / Page Content / Project Overview / Container / Overview Row / Overview / Overview Label / TextBlock / TextRun

```json
{
  "id": "v:nZ0Hu_02VYab4dkQAL:0:0",
  "type": "TextRun",
  "text": "Project overview",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Project Detail / Tablet / Page Content / Project Overview / Container / Overview Row / Overview / Overview Text

```json
{
  "id": "nZ0Hu_02VwzpwxwjV9",
  "type": "RichTextNode",
  "name": "Overview Text",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "wzpwxwjV9",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": {
    "type": "reference",
    "id": "GjiNj0QCn",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Tablet / Page Content / Brief & Approach

```json
{
  "id": "nZ0Hu_02VDZm8vrwhb",
  "type": "FrameNode",
  "name": "Brief & Approach",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "DZm8vrwhb",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px 24px 72px 24px",
  "paddingBottom": "72px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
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

Element order: 1. Container

### Project Detail / Tablet / Page Content / Brief & Approach / Container

```json
{
  "id": "nZ0Hu_02VL9boMD7HJ",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "L9boMD7HJ",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "gap": "48px",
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
    "x": -405,
    "y": -100,
    "width": 810,
    "height": 200
  }
}
```

Element order: 1. Brief Grid

### Project Detail / Tablet / Page Content / Brief & Approach / Container / Brief Grid

```json
{
  "id": "nZ0Hu_02VQKpKeV5AI",
  "type": "FrameNode",
  "name": "Brief Grid",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "QKpKeV5AI",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "gap": "12px",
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
    "x": -405,
    "y": -100,
    "width": 810,
    "height": 200
  }
}
```

Element order: 1. Creative brief; 2. Approach

### Project Detail / Tablet / Page Content / Brief & Approach / Container / Brief Grid / Creative brief

```json
{
  "id": "nZ0Hu_02Vs1AHOc6KQ",
  "type": "FrameNode",
  "name": "Creative brief",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "s1AHOc6KQ",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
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
  "fill": "var(--token-XsaisJQki)",
  "gap": "16px",
  "height": "320px",
  "layout": "stack",
  "opacity": 1,
  "padding": "32px",
  "paddingBottom": "32px",
  "paddingLeft": "32px",
  "paddingRight": "32px",
  "paddingTop": "32px",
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
    "y": -160,
    "width": 200,
    "height": 320
  }
}
```

Element order: 1. Label; 2. Text

### Project Detail / Tablet / Page Content / Brief & Approach / Container / Brief Grid / Creative brief / Label

```json
{
  "id": "nZ0Hu_02VyshFD1dSQ",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "yshFD1dSQ",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Creative brief",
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

### Project Detail / Tablet / Page Content / Brief & Approach / Container / Brief Grid / Creative brief / Label / TextBlock

```json
{
  "id": "v:nZ0Hu_02VyshFD1dSQ:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Project Detail / Tablet / Page Content / Brief & Approach / Container / Brief Grid / Creative brief / Label / TextBlock / TextRun

```json
{
  "id": "v:nZ0Hu_02VyshFD1dSQ:0:0",
  "type": "TextRun",
  "text": "Creative brief",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Project Detail / Tablet / Page Content / Brief & Approach / Container / Brief Grid / Creative brief / Text

```json
{
  "id": "nZ0Hu_02VkH9yOootj",
  "type": "RichTextNode",
  "name": "Text",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "kH9yOootj",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "n2rgFHX0n",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Tablet / Page Content / Brief & Approach / Container / Brief Grid / Approach

```json
{
  "id": "nZ0Hu_02VSCc1eWxYd",
  "type": "FrameNode",
  "name": "Approach",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "SCc1eWxYd",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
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
  "fill": "var(--token-E3qwCAZjj)",
  "gap": "16px",
  "height": "320px",
  "layout": "stack",
  "opacity": 1,
  "padding": "32px",
  "paddingBottom": "32px",
  "paddingLeft": "32px",
  "paddingRight": "32px",
  "paddingTop": "32px",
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
    "y": -160,
    "width": 200,
    "height": 320
  }
}
```

Element order: 1. Label; 2. Text

### Project Detail / Tablet / Page Content / Brief & Approach / Container / Brief Grid / Approach / Label

```json
{
  "id": "nZ0Hu_02VerSe7fDVc",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "erSe7fDVc",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Approach",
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

### Project Detail / Tablet / Page Content / Brief & Approach / Container / Brief Grid / Approach / Label / TextBlock

```json
{
  "id": "v:nZ0Hu_02VerSe7fDVc:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Project Detail / Tablet / Page Content / Brief & Approach / Container / Brief Grid / Approach / Label / TextBlock / TextRun

```json
{
  "id": "v:nZ0Hu_02VerSe7fDVc:0:0",
  "type": "TextRun",
  "text": "Approach",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Project Detail / Tablet / Page Content / Brief & Approach / Container / Brief Grid / Approach / Text

```json
{
  "id": "nZ0Hu_02VUT7H9RlTc",
  "type": "RichTextNode",
  "name": "Text",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "UT7H9RlTc",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "JnvxPe5DL",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Tablet / Page Content / Gallery

```json
{
  "id": "nZ0Hu_02VOIdBrtbE7",
  "type": "FrameNode",
  "name": "Gallery",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "OIdBrtbE7",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px 24px 72px 24px",
  "paddingBottom": "72px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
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

Element order: 1. Container

### Project Detail / Tablet / Page Content / Gallery / Container

```json
{
  "id": "nZ0Hu_02VXypROs5RE",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "XypROs5RE",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "gap": "48px",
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
    "x": -405,
    "y": -100,
    "width": 810,
    "height": 200
  }
}
```

Element order: 1. Gallery Grid

### Project Detail / Tablet / Page Content / Gallery / Container / Gallery Grid

```json
{
  "id": "nZ0Hu_02VqM73RJYvl",
  "type": "FrameNode",
  "name": "Gallery Grid",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "qM73RJYvl",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "gap": "12px",
  "gridAlignment": "center",
  "gridColumnCount": 3,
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
    "x": -405,
    "y": -100,
    "width": 810,
    "height": 200
  }
}
```

Element order: 1. Gallery Image

### Project Detail / Tablet / Page Content / Gallery / Container / Gallery Grid / Gallery Image

```json
{
  "id": "nZ0Hu_02VmgPSsVhpr",
  "type": "FrameNode",
  "name": "Gallery Image",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "mgPSsVhpr",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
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
  "fill": {
    "type": "reference",
    "id": "XCOjJrh80",
    "providerId": "mgPSsVhpr"
  },
  "height": "340px",
  "opacity": 1,
  "position": "relative",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "repeat": {
    "type": "reference",
    "id": "Z889dZKIA",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Tablet / Page Content / Credits

```json
{
  "id": "nZ0Hu_02VRuhpcyQE7",
  "type": "FrameNode",
  "name": "Credits",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "RuhpcyQE7",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px 24px 72px 24px",
  "paddingBottom": "72px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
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

Element order: 1. Container

### Project Detail / Tablet / Page Content / Credits / Container

```json
{
  "id": "nZ0Hu_02VLfYfK09Jj",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "LfYfK09Jj",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "gap": "16px",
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
    "x": -405,
    "y": -100,
    "width": 810,
    "height": 200
  }
}
```

Element order: 1. Credits Label; 2. Credit List

### Project Detail / Tablet / Page Content / Credits / Container / Credits Label

```json
{
  "id": "nZ0Hu_02VBrhC36ruJ",
  "type": "RichTextNode",
  "name": "Credits Label",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "BrhC36ruJ",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Credits",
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

### Project Detail / Tablet / Page Content / Credits / Container / Credits Label / TextBlock

```json
{
  "id": "v:nZ0Hu_02VBrhC36ruJ:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Project Detail / Tablet / Page Content / Credits / Container / Credits Label / TextBlock / TextRun

```json
{
  "id": "v:nZ0Hu_02VBrhC36ruJ:0:0",
  "type": "TextRun",
  "text": "Credits",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Project Detail / Tablet / Page Content / Credits / Container / Credit List

```json
{
  "id": "nZ0Hu_02VTARJozHyR",
  "type": "FrameNode",
  "name": "Credit List",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "TARJozHyR",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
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

Element order: 1. Credit

### Project Detail / Tablet / Page Content / Credits / Container / Credit List / Credit

```json
{
  "id": "nZ0Hu_02VdVc9S9n3r",
  "type": "FrameNode",
  "name": "Credit",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "dVc9S9n3r",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "borderBottom": "0px",
  "borderColor": "var(--token-hPXvCQU2Y)",
  "borderLeft": "0px",
  "borderRight": "0px",
  "borderStyle": "solid",
  "borderTop": "1px",
  "height": "64px",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "repeat": {
    "type": "reference",
    "id": "EYWOAYJZn",
    "providerId": "d6eXKaCb5"
  },
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "space-between",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -32,
    "width": 200,
    "height": 64
  }
}
```

Element order: 1. Role; 2. Name

### Project Detail / Tablet / Page Content / Credits / Container / Credit List / Credit / Role

```json
{
  "id": "nZ0Hu_02VfZYFxtD47",
  "type": "RichTextNode",
  "name": "Role",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "fZYFxtD47",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "DNLpQyQ_y",
    "providerId": "dVc9S9n3r"
  },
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

### Project Detail / Tablet / Page Content / Credits / Container / Credit List / Credit / Name

```json
{
  "id": "nZ0Hu_02VTDNDy3J3u",
  "type": "RichTextNode",
  "name": "Name",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "TDNDy3J3u",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "Ydd_Xeav7",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h5",
  "text": {
    "type": "reference",
    "id": "hOyMhs2dt",
    "providerId": "dVc9S9n3r"
  },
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

### Project Detail / Tablet / Page Content / Next Project

```json
{
  "id": "nZ0Hu_02VExDVydAbR",
  "type": "FrameNode",
  "name": "Next Project",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "ExDVydAbR",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "56px 24px 72px 24px",
  "paddingBottom": "72px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "56px",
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

### Project Detail / Tablet / Page Content / Next Project / Container

```json
{
  "id": "nZ0Hu_02VzUZnO31uR",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "zUZnO31uR",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "gap": "48px",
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
    "x": -405,
    "y": -100,
    "width": 810,
    "height": 200
  }
}
```

Element order: 1. Next Link; 2. Back To Work

### Project Detail / Tablet / Page Content / Next Project / Container / Next Link

```json
{
  "id": "nZ0Hu_02VwC6RpJzgi",
  "type": "FrameNode",
  "name": "Next Link",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "wC6RpJzgi",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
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
  "cursor": "pointer",
  "gap": "8px",
  "height": "auto",
  "layout": "stack",
  "link": {
    "href": "/work/:rQNH14Vb5",
    "collectionItem": {
      "type": "reference",
      "id": "nextItemId.DvpLT5dm4",
      "providerId": "d6eXKaCb5"
    }
  },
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
  "visible": {
    "from": {
      "type": "reference",
      "id": "nextItemId",
      "providerId": "d6eXKaCb5"
    },
    "transforms": [
      {
        "name": "isSet"
      }
    ]
  },
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Next Label; 2. Next Title

### Project Detail / Tablet / Page Content / Next Project / Container / Next Link / Next Label

```json
{
  "id": "nZ0Hu_02VjAdoDzHyU",
  "type": "RichTextNode",
  "name": "Next Label",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "jAdoDzHyU",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-lNMLIMWSS)",
  "textStylePreset": "UiuQhRpIJ",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h1",
  "text": "Next project",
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

### Project Detail / Tablet / Page Content / Next Project / Container / Next Link / Next Label / TextBlock

```json
{
  "id": "v:nZ0Hu_02VjAdoDzHyU:0",
  "type": "TextBlock",
  "tag": "h1",
  "textColor": "var(--token-lNMLIMWSS)",
  "textStylePreset": "UiuQhRpIJ"
}
```

Element order: 1. TextRun

### Project Detail / Tablet / Page Content / Next Project / Container / Next Link / Next Label / TextBlock / TextRun

```json
{
  "id": "v:nZ0Hu_02VjAdoDzHyU:0:0",
  "type": "TextRun",
  "text": "Next project",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-lNMLIMWSS)"
}
```

### Project Detail / Tablet / Page Content / Next Project / Container / Next Link / Next Title

```json
{
  "id": "nZ0Hu_02VoEr5VRodQ",
  "type": "RichTextNode",
  "name": "Next Title",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "oEr5VRodQ",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "UiuQhRpIJ",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h1",
  "text": {
    "type": "reference",
    "id": "nextItemId.NqWce7cOX",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Tablet / Page Content / Next Project / Container / Back To Work

```json
{
  "id": "nZ0Hu_02VA3kw5u36r",
  "type": "ComponentInstanceNode",
  "name": "Back To Work",
  "$componentDisplayName": "Text Link",
  "$groundNodeId": "nZ0Hu_02V",
  "$mediaQuery": {
    "range": "(min-width: 810px) and (max-width: 1199.98px)",
    "name": "Tablet"
  },
  "$originalId": "A3kw5u36r",
  "$replicaId": "nZ0Hu_02V",
  "$scopeId": "d6eXKaCb5",
  "paginationVariants": null,
  "component": "BpRdBCBEl",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__hG62Ntt6I": "View all projects",
  "$control__KDG_Go05K": "/work",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

### Project Detail / Phone

```json
{
  "id": "vkdewxKt5",
  "type": "FrameNode",
  "name": "Phone",
  "$groundNodeId": "vkdewxKt5",
  "$isReplica": true,
  "$layoutTemplateDisplayName": "Main Layout",
  "$layoutTemplateId": "Vu0Ckq4_t",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "OTcPFrJQC",
  "$scopeId": "d6eXKaCb5",
  "constraintsLocked": false,
  "fill": "#FFFFFF",
  "gap": "0px",
  "height": "4007px",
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
    "height": 4007
  }
}
```

Element order: 1. Page Content

### Project Detail / Phone / Page Content

```json
{
  "id": "vkdewxKt5ctFgSLadJ",
  "type": "FrameNode",
  "name": "Page Content",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "ctFgSLadJ",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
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

Element order: 1. Project Hero; 2. Hero Image; 3. Project Overview; 4. Brief & Approach; 5. Gallery; 6. Credits; 7. Next Project

### Project Detail / Phone / Page Content / Project Hero

```json
{
  "id": "vkdewxKt5H2PJq54Zr",
  "type": "FrameNode",
  "name": "Project Hero",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "H2PJq54Zr",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "overflow": "clip",
  "padding": "112px 24px 32px 24px",
  "paddingBottom": "32px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "112px",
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

Element order: 1. Container; 2. Glow Mint; 3. Glow Yellow

### Project Detail / Phone / Page Content / Project Hero / Container

```json
{
  "id": "vkdewxKt5eAcH4tr19",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "eAcH4tr19",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "gap": "48px",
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

Element order: 1. Meta; 2. Title; 3. Project Intro

### Project Detail / Phone / Page Content / Project Hero / Container / Meta

```json
{
  "id": "vkdewxKt5xTsXA4041",
  "type": "FrameNode",
  "name": "Meta",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "xTsXA4041",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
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

Element order: 1. Category; 2. Year

### Project Detail / Phone / Page Content / Project Hero / Container / Meta / Category

```json
{
  "id": "vkdewxKt5BMMIaTolP",
  "type": "RichTextNode",
  "name": "Category",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "BMMIaTolP",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "XUY07Hw_n",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Phone / Page Content / Project Hero / Container / Meta / Year

```json
{
  "id": "vkdewxKt5uAMCS8qMy",
  "type": "RichTextNode",
  "name": "Year",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "uAMCS8qMy",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "pssFAFhQB",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "from": {
      "type": "reference",
      "id": "ZTHfrtvqW",
      "providerId": "d6eXKaCb5"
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

### Project Detail / Phone / Page Content / Project Hero / Container / Title

```json
{
  "id": "vkdewxKt5cQ5MYunT4",
  "type": "RichTextNode",
  "name": "Title",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "cQ5MYunT4",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "UiuQhRpIJ",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h1",
  "text": {
    "type": "reference",
    "id": "NqWce7cOX",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Phone / Page Content / Project Hero / Container / Project Intro

```json
{
  "id": "vkdewxKt5PfrBWVRlt",
  "type": "RichTextNode",
  "name": "Project Intro",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "PfrBWVRlt",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "maxWidth": "720px",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "vjNvyF6sN",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Phone / Page Content / Project Hero / Glow Mint

```json
{
  "id": "vkdewxKt5id1uHYN_e",
  "type": "FrameNode",
  "name": "Glow Mint",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "id1uHYN_e",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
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

### Project Detail / Phone / Page Content / Project Hero / Glow Yellow

```json
{
  "id": "vkdewxKt5vFwSlYtn1",
  "type": "FrameNode",
  "name": "Glow Yellow",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "vFwSlYtn1",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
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

### Project Detail / Phone / Page Content / Hero Image

```json
{
  "id": "vkdewxKt5xV_pRvHMu",
  "type": "FrameNode",
  "name": "Hero Image",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "xV_pRvHMu",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px 24px 0px 24px",
  "paddingBottom": "0px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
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

Element order: 1. Container

### Project Detail / Phone / Page Content / Hero Image / Container

```json
{
  "id": "vkdewxKt5evMPf1mct",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "evMPf1mct",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "gap": "48px",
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

Element order: 1. Cover Image

### Project Detail / Phone / Page Content / Hero Image / Container / Cover Image

```json
{
  "id": "vkdewxKt5MCGub7otw",
  "type": "FrameNode",
  "name": "Cover Image",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "MCGub7otw",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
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
  "fill": {
    "type": "reference",
    "id": "B6cS9AHb_",
    "providerId": "d6eXKaCb5"
  },
  "height": "420px",
  "opacity": 1,
  "position": "relative",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "visible": true,
  "width": "100%",
  "$rect": {
    "x": -195,
    "y": -210,
    "width": 390,
    "height": 420
  }
}
```

### Project Detail / Phone / Page Content / Project Overview

```json
{
  "id": "vkdewxKt5I6ursU3T4",
  "type": "FrameNode",
  "name": "Project Overview",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "I6ursU3T4",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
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

### Project Detail / Phone / Page Content / Project Overview / Container

```json
{
  "id": "vkdewxKt5UHCR6cHMO",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "UHCR6cHMO",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "gap": "48px",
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

Element order: 1. Overview Row

### Project Detail / Phone / Page Content / Project Overview / Container / Overview Row

```json
{
  "id": "vkdewxKt5JImyKUv26",
  "type": "FrameNode",
  "name": "Overview Row",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "JImyKUv26",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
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

Element order: 1. Facts; 2. Overview

### Project Detail / Phone / Page Content / Project Overview / Container / Overview Row / Facts

```json
{
  "id": "vkdewxKt5f68h9XLIw",
  "type": "FrameNode",
  "name": "Facts",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "f68h9XLIw",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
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

Element order: 1. Client; 2. Discipline

### Project Detail / Phone / Page Content / Project Overview / Container / Overview Row / Facts / Client

```json
{
  "id": "vkdewxKt5iyvI6ujJk",
  "type": "FrameNode",
  "name": "Client",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "iyvI6ujJk",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "gap": "6px",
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

Element order: 1. Label; 2. Value

### Project Detail / Phone / Page Content / Project Overview / Container / Overview Row / Facts / Client / Label

```json
{
  "id": "vkdewxKt5yj7g6gNpY",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "yj7g6gNpY",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Client",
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

### Project Detail / Phone / Page Content / Project Overview / Container / Overview Row / Facts / Client / Label / TextBlock

```json
{
  "id": "v:vkdewxKt5yj7g6gNpY:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Project Detail / Phone / Page Content / Project Overview / Container / Overview Row / Facts / Client / Label / TextBlock / TextRun

```json
{
  "id": "v:vkdewxKt5yj7g6gNpY:0:0",
  "type": "TextRun",
  "text": "Client",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-QnXqcgprQ)"
}
```

### Project Detail / Phone / Page Content / Project Overview / Container / Overview Row / Facts / Client / Value

```json
{
  "id": "vkdewxKt5JCyDO8Oeb",
  "type": "RichTextNode",
  "name": "Value",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "JCyDO8Oeb",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "Ydd_Xeav7",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h5",
  "text": {
    "type": "reference",
    "id": "sn4RvI9RJ",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Phone / Page Content / Project Overview / Container / Overview Row / Facts / Discipline

```json
{
  "id": "vkdewxKt5NpQTmJ2Jb",
  "type": "FrameNode",
  "name": "Discipline",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "NpQTmJ2Jb",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "gap": "6px",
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

Element order: 1. Label; 2. Value

### Project Detail / Phone / Page Content / Project Overview / Container / Overview Row / Facts / Discipline / Label

```json
{
  "id": "vkdewxKt5HqYJp0Xu5",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "HqYJp0Xu5",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Discipline",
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

### Project Detail / Phone / Page Content / Project Overview / Container / Overview Row / Facts / Discipline / Label / TextBlock

```json
{
  "id": "v:vkdewxKt5HqYJp0Xu5:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Project Detail / Phone / Page Content / Project Overview / Container / Overview Row / Facts / Discipline / Label / TextBlock / TextRun

```json
{
  "id": "v:vkdewxKt5HqYJp0Xu5:0:0",
  "type": "TextRun",
  "text": "Discipline",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-QnXqcgprQ)"
}
```

### Project Detail / Phone / Page Content / Project Overview / Container / Overview Row / Facts / Discipline / Value

```json
{
  "id": "vkdewxKt5hD96I8z2N",
  "type": "RichTextNode",
  "name": "Value",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "hD96I8z2N",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "Ydd_Xeav7",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h5",
  "text": {
    "type": "reference",
    "id": "XUY07Hw_n",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Phone / Page Content / Project Overview / Container / Overview Row / Overview

```json
{
  "id": "vkdewxKt5bTPdJ4ujU",
  "type": "FrameNode",
  "name": "Overview",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "bTPdJ4ujU",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "gap": "16px",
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

Element order: 1. Overview Label; 2. Overview Text

### Project Detail / Phone / Page Content / Project Overview / Container / Overview Row / Overview / Overview Label

```json
{
  "id": "vkdewxKt5Yab4dkQAL",
  "type": "RichTextNode",
  "name": "Overview Label",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "Yab4dkQAL",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Project overview",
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

### Project Detail / Phone / Page Content / Project Overview / Container / Overview Row / Overview / Overview Label / TextBlock

```json
{
  "id": "v:vkdewxKt5Yab4dkQAL:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Project Detail / Phone / Page Content / Project Overview / Container / Overview Row / Overview / Overview Label / TextBlock / TextRun

```json
{
  "id": "v:vkdewxKt5Yab4dkQAL:0:0",
  "type": "TextRun",
  "text": "Project overview",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Project Detail / Phone / Page Content / Project Overview / Container / Overview Row / Overview / Overview Text

```json
{
  "id": "vkdewxKt5wzpwxwjV9",
  "type": "RichTextNode",
  "name": "Overview Text",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "wzpwxwjV9",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "R92fyTC96",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h3",
  "text": {
    "type": "reference",
    "id": "GjiNj0QCn",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Phone / Page Content / Brief & Approach

```json
{
  "id": "vkdewxKt5DZm8vrwhb",
  "type": "FrameNode",
  "name": "Brief & Approach",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "DZm8vrwhb",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px 24px 72px 24px",
  "paddingBottom": "72px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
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

Element order: 1. Container

### Project Detail / Phone / Page Content / Brief & Approach / Container

```json
{
  "id": "vkdewxKt5L9boMD7HJ",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "L9boMD7HJ",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "gap": "48px",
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

Element order: 1. Brief Grid

### Project Detail / Phone / Page Content / Brief & Approach / Container / Brief Grid

```json
{
  "id": "vkdewxKt5QKpKeV5AI",
  "type": "FrameNode",
  "name": "Brief Grid",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "QKpKeV5AI",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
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

Element order: 1. Creative brief; 2. Approach

### Project Detail / Phone / Page Content / Brief & Approach / Container / Brief Grid / Creative brief

```json
{
  "id": "vkdewxKt5s1AHOc6KQ",
  "type": "FrameNode",
  "name": "Creative brief",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "s1AHOc6KQ",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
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
  "fill": "var(--token-XsaisJQki)",
  "gap": "16px",
  "height": "300px",
  "layout": "stack",
  "opacity": 1,
  "padding": "24px",
  "paddingBottom": "24px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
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
    "y": -150,
    "width": 200,
    "height": 300
  }
}
```

Element order: 1. Label; 2. Text

### Project Detail / Phone / Page Content / Brief & Approach / Container / Brief Grid / Creative brief / Label

```json
{
  "id": "vkdewxKt5yshFD1dSQ",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "yshFD1dSQ",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Creative brief",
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

### Project Detail / Phone / Page Content / Brief & Approach / Container / Brief Grid / Creative brief / Label / TextBlock

```json
{
  "id": "v:vkdewxKt5yshFD1dSQ:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Project Detail / Phone / Page Content / Brief & Approach / Container / Brief Grid / Creative brief / Label / TextBlock / TextRun

```json
{
  "id": "v:vkdewxKt5yshFD1dSQ:0:0",
  "type": "TextRun",
  "text": "Creative brief",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Project Detail / Phone / Page Content / Brief & Approach / Container / Brief Grid / Creative brief / Text

```json
{
  "id": "vkdewxKt5kH9yOootj",
  "type": "RichTextNode",
  "name": "Text",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "kH9yOootj",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "n2rgFHX0n",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Phone / Page Content / Brief & Approach / Container / Brief Grid / Approach

```json
{
  "id": "vkdewxKt5SCc1eWxYd",
  "type": "FrameNode",
  "name": "Approach",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "SCc1eWxYd",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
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
  "fill": "var(--token-E3qwCAZjj)",
  "gap": "16px",
  "height": "300px",
  "layout": "stack",
  "opacity": 1,
  "padding": "24px",
  "paddingBottom": "24px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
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
    "y": -150,
    "width": 200,
    "height": 300
  }
}
```

Element order: 1. Label; 2. Text

### Project Detail / Phone / Page Content / Brief & Approach / Container / Brief Grid / Approach / Label

```json
{
  "id": "vkdewxKt5erSe7fDVc",
  "type": "RichTextNode",
  "name": "Label",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "erSe7fDVc",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Approach",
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

### Project Detail / Phone / Page Content / Brief & Approach / Container / Brief Grid / Approach / Label / TextBlock

```json
{
  "id": "v:vkdewxKt5erSe7fDVc:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Project Detail / Phone / Page Content / Brief & Approach / Container / Brief Grid / Approach / Label / TextBlock / TextRun

```json
{
  "id": "v:vkdewxKt5erSe7fDVc:0:0",
  "type": "TextRun",
  "text": "Approach",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Project Detail / Phone / Page Content / Brief & Approach / Container / Brief Grid / Approach / Text

```json
{
  "id": "vkdewxKt5UT7H9RlTc",
  "type": "RichTextNode",
  "name": "Text",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "UT7H9RlTc",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "DZaFt2eiv",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "JnvxPe5DL",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Phone / Page Content / Gallery

```json
{
  "id": "vkdewxKt5OIdBrtbE7",
  "type": "FrameNode",
  "name": "Gallery",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "OIdBrtbE7",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px 24px 72px 24px",
  "paddingBottom": "72px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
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

Element order: 1. Container

### Project Detail / Phone / Page Content / Gallery / Container

```json
{
  "id": "vkdewxKt5XypROs5RE",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "XypROs5RE",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "gap": "48px",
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

Element order: 1. Gallery Grid

### Project Detail / Phone / Page Content / Gallery / Container / Gallery Grid

```json
{
  "id": "vkdewxKt5qM73RJYvl",
  "type": "FrameNode",
  "name": "Gallery Grid",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "qM73RJYvl",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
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

Element order: 1. Gallery Image

### Project Detail / Phone / Page Content / Gallery / Container / Gallery Grid / Gallery Image

```json
{
  "id": "vkdewxKt5mgPSsVhpr",
  "type": "FrameNode",
  "name": "Gallery Image",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "mgPSsVhpr",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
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
  "fill": {
    "type": "reference",
    "id": "XCOjJrh80",
    "providerId": "mgPSsVhpr"
  },
  "height": "420px",
  "opacity": 1,
  "position": "relative",
  "radius": "8px",
  "radiusBottomLeft": "8px",
  "radiusBottomRight": "8px",
  "radiusTopLeft": "8px",
  "radiusTopRight": "8px",
  "repeat": {
    "type": "reference",
    "id": "Z889dZKIA",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Phone / Page Content / Credits

```json
{
  "id": "vkdewxKt5RuhpcyQE7",
  "type": "FrameNode",
  "name": "Credits",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "RuhpcyQE7",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px 24px 72px 24px",
  "paddingBottom": "72px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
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

Element order: 1. Container

### Project Detail / Phone / Page Content / Credits / Container

```json
{
  "id": "vkdewxKt5LfYfK09Jj",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "LfYfK09Jj",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "gap": "16px",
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

Element order: 1. Credits Label; 2. Credit List

### Project Detail / Phone / Page Content / Credits / Container / Credits Label

```json
{
  "id": "vkdewxKt5BrhC36ruJ",
  "type": "RichTextNode",
  "name": "Credits Label",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "BrhC36ruJ",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": "Credits",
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

### Project Detail / Phone / Page Content / Credits / Container / Credits Label / TextBlock

```json
{
  "id": "v:vkdewxKt5BrhC36ruJ:0",
  "type": "TextBlock",
  "tag": "p",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "NScA5mGYn"
}
```

Element order: 1. TextRun

### Project Detail / Phone / Page Content / Credits / Container / Credits Label / TextBlock / TextRun

```json
{
  "id": "v:vkdewxKt5BrhC36ruJ:0:0",
  "type": "TextRun",
  "text": "Credits",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-FwLjtCwYX)"
}
```

### Project Detail / Phone / Page Content / Credits / Container / Credit List

```json
{
  "id": "vkdewxKt5TARJozHyR",
  "type": "FrameNode",
  "name": "Credit List",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "TARJozHyR",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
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

Element order: 1. Credit

### Project Detail / Phone / Page Content / Credits / Container / Credit List / Credit

```json
{
  "id": "vkdewxKt5dVc9S9n3r",
  "type": "FrameNode",
  "name": "Credit",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "dVc9S9n3r",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "borderBottom": "0px",
  "borderColor": "var(--token-hPXvCQU2Y)",
  "borderLeft": "0px",
  "borderRight": "0px",
  "borderStyle": "solid",
  "borderTop": "1px",
  "height": "64px",
  "layout": "stack",
  "opacity": 1,
  "padding": "0px",
  "paddingBottom": "0px",
  "paddingLeft": "0px",
  "paddingRight": "0px",
  "paddingTop": "0px",
  "position": "relative",
  "repeat": {
    "type": "reference",
    "id": "EYWOAYJZn",
    "providerId": "d6eXKaCb5"
  },
  "stackAlignment": "center",
  "stackDirection": "horizontal",
  "stackDistribution": "space-between",
  "stackWrapEnabled": false,
  "visible": true,
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -32,
    "width": 200,
    "height": 64
  }
}
```

Element order: 1. Role; 2. Name

### Project Detail / Phone / Page Content / Credits / Container / Credit List / Credit / Role

```json
{
  "id": "vkdewxKt5fZYFxtD47",
  "type": "RichTextNode",
  "name": "Role",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "fZYFxtD47",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-QnXqcgprQ)",
  "textStylePreset": "M_mSuo3mG",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "p",
  "text": {
    "type": "reference",
    "id": "DNLpQyQ_y",
    "providerId": "dVc9S9n3r"
  },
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

### Project Detail / Phone / Page Content / Credits / Container / Credit List / Credit / Name

```json
{
  "id": "vkdewxKt5TDNDy3J3u",
  "type": "RichTextNode",
  "name": "Name",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "TDNDy3J3u",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "Ydd_Xeav7",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h5",
  "text": {
    "type": "reference",
    "id": "hOyMhs2dt",
    "providerId": "dVc9S9n3r"
  },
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

### Project Detail / Phone / Page Content / Next Project

```json
{
  "id": "vkdewxKt5ExDVydAbR",
  "type": "FrameNode",
  "name": "Next Project",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "ExDVydAbR",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "gap": "0px",
  "height": "auto",
  "layout": "stack",
  "opacity": 1,
  "padding": "56px 24px 72px 24px",
  "paddingBottom": "72px",
  "paddingLeft": "24px",
  "paddingRight": "24px",
  "paddingTop": "56px",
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

### Project Detail / Phone / Page Content / Next Project / Container

```json
{
  "id": "vkdewxKt5zUZnO31uR",
  "type": "FrameNode",
  "name": "Container",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "zUZnO31uR",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "gap": "48px",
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

Element order: 1. Next Link; 2. Back To Work

### Project Detail / Phone / Page Content / Next Project / Container / Next Link

```json
{
  "id": "vkdewxKt5wC6RpJzgi",
  "type": "FrameNode",
  "name": "Next Link",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "wC6RpJzgi",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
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
  "cursor": "pointer",
  "gap": "8px",
  "height": "auto",
  "layout": "stack",
  "link": {
    "href": "/work/:rQNH14Vb5",
    "collectionItem": {
      "type": "reference",
      "id": "nextItemId.DvpLT5dm4",
      "providerId": "d6eXKaCb5"
    }
  },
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
  "visible": {
    "from": {
      "type": "reference",
      "id": "nextItemId",
      "providerId": "d6eXKaCb5"
    },
    "transforms": [
      {
        "name": "isSet"
      }
    ]
  },
  "width": "1fr",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

Element order: 1. Next Label; 2. Next Title

### Project Detail / Phone / Page Content / Next Project / Container / Next Link / Next Label

```json
{
  "id": "vkdewxKt5jAdoDzHyU",
  "type": "RichTextNode",
  "name": "Next Label",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "jAdoDzHyU",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-lNMLIMWSS)",
  "textStylePreset": "UiuQhRpIJ",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h1",
  "text": "Next project",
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

### Project Detail / Phone / Page Content / Next Project / Container / Next Link / Next Label / TextBlock

```json
{
  "id": "v:vkdewxKt5jAdoDzHyU:0",
  "type": "TextBlock",
  "tag": "h1",
  "textColor": "var(--token-lNMLIMWSS)",
  "textStylePreset": "UiuQhRpIJ"
}
```

Element order: 1. TextRun

### Project Detail / Phone / Page Content / Next Project / Container / Next Link / Next Label / TextBlock / TextRun

```json
{
  "id": "v:vkdewxKt5jAdoDzHyU:0:0",
  "type": "TextRun",
  "text": "Next project",
  "bold": false,
  "italic": false,
  "inlineCode": false,
  "textColor": "var(--token-lNMLIMWSS)"
}
```

### Project Detail / Phone / Page Content / Next Project / Container / Next Link / Next Title

```json
{
  "id": "vkdewxKt5oEr5VRodQ",
  "type": "RichTextNode",
  "name": "Next Title",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "oEr5VRodQ",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "textColor": "var(--token-FwLjtCwYX)",
  "textStylePreset": "UiuQhRpIJ",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "tag": "h1",
  "text": {
    "type": "reference",
    "id": "nextItemId.NqWce7cOX",
    "providerId": "d6eXKaCb5"
  },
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

### Project Detail / Phone / Page Content / Next Project / Container / Back To Work

```json
{
  "id": "vkdewxKt5A3kw5u36r",
  "type": "ComponentInstanceNode",
  "name": "Back To Work",
  "$componentDisplayName": "Text Link",
  "$groundNodeId": "vkdewxKt5",
  "$mediaQuery": {
    "range": "(max-width: 809.98px)",
    "name": "Phone"
  },
  "$originalId": "A3kw5u36r",
  "$replicaId": "vkdewxKt5",
  "$scopeId": "d6eXKaCb5",
  "paginationVariants": null,
  "component": "BpRdBCBEl",
  "height": "auto",
  "opacity": 1,
  "position": "relative",
  "visible": true,
  "width": "auto",
  "$control__hG62Ntt6I": "View all projects",
  "$control__KDG_Go05K": "/work",
  "$rect": {
    "x": -100,
    "y": -100,
    "width": 200,
    "height": 200
  }
}
```

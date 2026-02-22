# Statistic/4 - Styles

## Background
- color: #141A1E

## Status Bar
| Property | Value |
|----------|-------|
| position | absolute, top: 0px, left: 0px |
| size | 375 x 44 px |
| background | transparent |

## Page Title ("Statistic")
| Property | Value |
|----------|-------|
| position | absolute, top: 64px, centered horizontally |
| font | Poppins SemiBold 20px / 32px line-height |
| color | #FFFFFF |
| text-align | center |

## 2-Column Grid
| Property | Value |
|----------|-------|
| position | absolute, top: 117px, left: 16px, right: 16px |
| layout | CSS Grid, 2 columns (165px / 166px), gap: 12px |
| total-width | 343px (375 - 16 - 16) |

---

## Left Column

### Today Chart Mini Card
| Property | Value |
|----------|-------|
| position | left: 16px, top: 117px |
| size | 165 x 209 px |
| background | #262E33 |
| border-radius | 16px |
| shadow | 0px 4px 45px 0px rgba(27, 169, 225, 0.08) |
| overflow | hidden |

### Today Chart - Title ("Today chart")
| Property | Value |
|----------|-------|
| position | top: 16px, left: 16px inside card |
| font | Poppins SemiBold 16px / 24px line-height |
| letter-spacing | -0.16px |
| color | #FFFFFF |

### Today Chart - Line Chart SVG
| Property | Value |
|----------|-------|
| position | top: 60px inside card, left: 16px, right: 16px |
| size | ~133 x 108 px |
| content | SVG path line chart (blue stroke) |
| stroke-color | #369FFF (implied from brand) |

---

### Today Water Donut Card
| Property | Value |
|----------|-------|
| position | left: 16px, top: 338px |
| size | 165 x 281 px |
| background | #262E33 |
| border-radius | 16px |
| shadow | 0px 4px 45px 0px rgba(27, 169, 225, 0.08) |

### Today Water - Title ("Today Water")
| Property | Value |
|----------|-------|
| position | top: 16px, left: 16px inside card |
| font | Poppins SemiBold 16px / 24px line-height |
| letter-spacing | -0.16px |
| color | #FFFFFF |

### Today Water - Crosshair Grid
| Property | Value |
|----------|-------|
| horizontal-line | full card width, y: 124px inside card, stroke: #465763 |
| vertical-line | centered horizontally, full chart height, stroke: #465763 |
| stroke-width | 1px |
| opacity | ~0.5 (subtle guide lines) |

### Today Water - Donut Ring
| Property | Value |
|----------|-------|
| position | left: 33px, top: 74px inside card |
| size | 100 x 100 px |
| ring-width | ~10px (SVG arc stroke) |
| arc-colors | Water #369FFF, Soup #FF7A00, Drink #199E56 (proportional) |
| background | transparent (center open) |

### Today Water - Center Text ("80%")
| Property | Value |
|----------|-------|
| position | top: 108px inside card, centered horizontally |
| font | Poppins SemiBold 20px / 32px line-height |
| color | #FFFFFF |

### Today Water - Bottom Value ("1600ml")
| Property | Value |
|----------|-------|
| position | top: 205px inside card, centered horizontally |
| font | Poppins SemiBold 20px / 32px line-height |
| color | #FFFFFF |

### Today Water - Sub-label ("Target: 2000ml")
| Property | Value |
|----------|-------|
| position | top: 243px inside card, centered horizontally |
| font | Poppins Medium 12px / 20px line-height |
| letter-spacing | -0.12px |
| color | #90A5B4 |

---

## Right Column

### This Week Bar Chart Card
| Property | Value |
|----------|-------|
| position | left: 193px, top: 117px |
| size | 166 x 209 px |
| background | #262E33 |
| border-radius | 16px |
| shadow | 0px 4px 45px 0px rgba(27, 169, 225, 0.08) |

### This Week - Title ("This week")
| Property | Value |
|----------|-------|
| position | top: 16px, left: 16px inside card |
| font | Poppins SemiBold 16px / 24px line-height |
| letter-spacing | -0.16px |
| color | #FFFFFF |

### This Week - Bar Chart Area
| Property | Value |
|----------|-------|
| position | inside card, bottom: 52px |
| size | 133 x 81 px |
| bar-count | 7 groups (Mon-Sun), 3 bars each |
| bar-width | 6px per bar |
| bar-gap | 1px between bars within group |
| group-gap | proportional spacing across 133px width |
| water-color | #369FFF |
| soup-color | #FF7A00 |
| drink-color | #199E56 |

---

### Soup Card
| Property | Value |
|----------|-------|
| position | left: 193px, top: 338px |
| size | 166 x 85 px |
| background | #262E33 |
| border-radius | 12px |
| shadow | 0px 4px 45px 0px rgba(27, 169, 225, 0.08) |
| overflow | hidden |

### Soup Card - Progress Fill
| Property | Value |
|----------|-------|
| position | left: 0px, top: 0px inside card |
| size | 66 x 85 px (full card height) |
| background | #8D5929 |
| border-radius | 12px 0 0 12px (left side matches card) |

### Soup Card - Icon
| Property | Value |
|----------|-------|
| position | left: 16px, top: 16px inside card |
| size | 24 x 24 px |
| asset | soup-07.svg |

### Soup Card - Label ("Soup")
| Property | Value |
|----------|-------|
| position | left: 16px, top: 50px inside card |
| font | Poppins Medium 12px / 20px line-height |
| letter-spacing | -0.12px |
| color | #FFFFFF |

### Soup Card - Value ("300ml")
| Property | Value |
|----------|-------|
| position | left: 90px, top: 30px inside card |
| font | Poppins SemiBold 16px / 24px line-height |
| letter-spacing | -0.16px |
| color | #FFFFFF |

---

### Water Card
| Property | Value |
|----------|-------|
| position | left: 193px, top: 435px |
| size | 166 x 86 px |
| background | #262E33 |
| border-radius | 12px |
| shadow | 0px 4px 45px 0px rgba(27, 169, 225, 0.08) |
| overflow | hidden |

### Water Card - Progress Fill
| Property | Value |
|----------|-------|
| position | left: 0px, top: 0px inside card |
| size | 115 x 86 px (full card height) |
| background | #004D6C |
| border-radius | 12px 0 0 12px (left side matches card) |

### Water Card - Icon
| Property | Value |
|----------|-------|
| position | left: 16px, top: 16px inside card |
| size | 24 x 24 px |
| asset | water.svg |

### Water Card - Label ("Water")
| Property | Value |
|----------|-------|
| position | left: 16px, top: 50px inside card |
| font | Poppins Medium 10px / 16px line-height |
| letter-spacing | -0.2px |
| color | #FFFFFF |

### Water Card - Value ("800ml")
| Property | Value |
|----------|-------|
| position | left: 90px, top: 30px inside card |
| font | Poppins SemiBold 16px / 24px line-height |
| letter-spacing | -0.16px |
| color | #FFFFFF |

---

### Drink Card
| Property | Value |
|----------|-------|
| position | left: 193px, top: 533px |
| size | 166 x 86 px |
| background | #262E33 |
| border-radius | 12px |
| shadow | 0px 4px 45px 0px rgba(27, 169, 225, 0.08) |
| overflow | hidden |

### Drink Card - Progress Fill
| Property | Value |
|----------|-------|
| position | left: 0px, top: 0px inside card |
| size | 90 x 86 px (full card height) |
| background | #04592B |
| border-radius | 12px 0 0 12px (left side matches card) |

### Drink Card - Icon
| Property | Value |
|----------|-------|
| position | left: 16px, top: 16px inside card |
| size | 24 x 24 px |
| asset | cup-of-drink.svg |

### Drink Card - Label ("Drink")
| Property | Value |
|----------|-------|
| position | left: 16px, top: 50px inside card |
| font | Poppins Medium 10px / 16px line-height |
| letter-spacing | -0.2px |
| color | #FFFFFF |

### Drink Card - Value ("500ml")
| Property | Value |
|----------|-------|
| position | left: 90px, top: 30px inside card |
| font | Poppins SemiBold 16px / 24px line-height |
| letter-spacing | -0.16px |
| color | #FFFFFF |

---

## Motivational Text
| Property | Value |
|----------|-------|
| position | absolute, top: 639px, centered horizontally |
| size | width: 220px |
| font | Poppins Medium 12px / 20px line-height |
| letter-spacing | -0.12px |
| color | #90A5B4 |
| text-align | center |

## NavBar
| Property | Value |
|----------|-------|
| position | absolute, bottom: 50px, centered horizontally |
| size | 290 x 64 px |
| background | #FFFFFF |
| border-radius | 100px (pill shape) |
| layout | flex, row, justify-content: space-around, align-items: center |

### NavBar - Active Tab (Statistic)
| Property | Value |
|----------|-------|
| background | #369FFF |
| border-radius | 110px |
| height | 40px |
| padding | 8px 12px |
| layout | flex, row, gap: 12px, align-items: center |
| icon | 24 x 24 px, white (Graph / Hicon Linear) |
| label | Poppins Medium 14px / 20px, #FFFFFF, "Statistic" |

### NavBar - Inactive Tab
| Property | Value |
|----------|-------|
| background | transparent |
| height | 40px |
| padding | 0 16px |
| layout | flex, align-items: center, justify-content: center |
| icon | 24 x 24 px, #141A1E |
| label | hidden (icon only) |

## Home Indicator
| Property | Value |
|----------|-------|
| position | absolute, bottom: 0px, left: 0px |
| size | 375 x 34 px |

### Home Indicator - Color Bar
| Property | Value |
|----------|-------|
| position | centered horizontally, bottom: 9px |
| size | 134 x 5 px |
| background | #141A1E |
| border-radius | 100px |

---

## Design Tokens Used
| Token | Value | Usage |
|-------|-------|-------|
| Neutral/1 | #141A1E | Root background, home indicator bar |
| Neutral/2 | #262E33 | All card surfaces (chart cards, drink type cards) |
| Neutral/3 | #465763 | Crosshair grid lines on donut card |
| Neutral/4 | #90A5B4 | Sub-labels, motivational text, captions |
| Neutral/6 | #FFFFFF | Primary text, headings, card titles, value text, nav bar bg |
| Primary/3 | #369FFF | Active nav tab, water bar color, chart line color |
| Secondary/2 | #FF7A00 | Soup bar color in chart, soup donut arc |
| Secondary/4 | #199E56 | Drink bar color in chart, drink donut arc |
| drinkTypes/water | #369FFF | Water bars, water donut arc segment |
| drinkTypes/soup | #FF7A00 | Soup bars, soup donut arc segment |
| drinkTypes/drink | #199E56 | Drink bars, drink donut arc segment |
| Card Shadow (s1) | 0px 4px 45px 0px rgba(27,169,225,0.08) | All card elevations |
| borderRadius/card | 16px | Chart mini cards, donut card |
| -- | 12px | Drink type summary cards (smaller radius) |
| h1/20-semibold | Poppins SemiBold 20px/32px | Page title, donut center %, bottom value |
| h2/16-semibold | Poppins SemiBold 16px/24px | Card titles, drink type values |
| body/14-medium | Poppins Medium 14px/20px | Nav active label |
| label/12-medium | Poppins Medium 12px/20px | Sub-labels, soup card label, motivational text |
| caption/10-medium | Poppins Medium 10px/16px | Water/Drink card labels |

## Screen-Specific Colors (Not in Global Tokens)
| Color | Usage |
|-------|-------|
| #8D5929 | Soup card progress fill (dark muted orange) |
| #004D6C | Water card progress fill (dark muted blue/teal) |
| #04592B | Drink card progress fill (dark muted green) |

These three progress fill colors are darkened/muted variants of their respective drink type accent colors, used as background fills to indicate proportional intake within each drink type summary card.

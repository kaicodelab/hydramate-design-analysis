# Statistic/2 - Styles

## Background
- color: #141A1E

## Status Bar
| Property | Value |
|----------|-------|
| position | absolute, top: 0px, left: 0px |
| size | 375 x 44 px |
| background | transparent |
| time-color | #141A1E (blends with background; icons are light) |

## Page Title ("Statistic")
| Property | Value |
|----------|-------|
| position | absolute, top: 64px, centered horizontally |
| font | Poppins SemiBold 20px / 32px line-height |
| color | #FFFFFF |
| text-align | center |

## Bar Chart Card
| Property | Value |
|----------|-------|
| position | absolute, top: 124px, left: 28px |
| size | 319 x 232 px |
| background | #262E33 |
| border-radius | 16px |
| padding | 16px 20px |

### Chart Card - Title ("This week")
| Property | Value |
|----------|-------|
| position | top: 16px, left: 20px (inside card) |
| font | Poppins SemiBold 16px / 24px line-height |
| letter-spacing | -0.16px |
| color | #FFFFFF |

### Chart Grid Lines
| Property | Value |
|----------|-------|
| width | full card content width (inside padding) |
| stroke | 1px dashed #465763 |
| positions (from card top) | y: 59px, y: 120px, y: 180px |

### Bar Group Container
| Property | Value |
|----------|-------|
| position | left: 20px, right: 20px, bottom: 52px (from card bottom) |
| height | 121px |
| layout | flex, row, justify-content: space-between |

### Individual Bar Column
| Property | Value |
|----------|-------|
| width | 8px |
| layout | flex, column, gap: 2px |
| border-radius | 16px |
| overflow | clip |
| align-items | stretch |

### Bar Segment (Individual Color Block)
| Property | Value |
|----------|-------|
| width | 8px (inherits from column) |
| border-radius | 23px |
| Water (blue) | background: #369FFF |
| Soup (orange) | background: #FF7A00 |
| Drink (green) | background: #199E56 |

### Bar Segment Heights by Day
| Day | Orange (Soup) | Blue (Water) | Green (Drink) |
|-----|---------------|--------------|----------------|
| Mon | -- | 64px | 39px |
| Tus | 35px | 57px | 22px |
| Wes | 23px | 77px | 17px |
| Thus | 9px | 64px | 32px |
| Fri | 35px | 32px | 47px |
| Sat | 14px | 61px | 31px |
| Sun | -- | 60px | 49px |

### X-Axis Labels
| Property | Value |
|----------|-------|
| position | top: 200px from card top, left: 20px, right: 20px |
| layout | flex, row, justify-content: space-between |
| font | Poppins Medium 10px / 16px line-height |
| letter-spacing | -0.2px |
| color | #90A5B4 |
| values | "Mon", "Tus", "Wes", "Thus", "Fri", "Sat", "Sun" |

## Pagination Dots
| Property | Value |
|----------|-------|
| position | top: 380px, centered horizontally |
| container-size | 54 x 6 px |
| layout | flex, row, gap: 6px |

### Pagination Dot - Inactive
| Property | Value |
|----------|-------|
| size | 6 x 6 px |
| background | #90A5B4 |
| border-radius | 50% (circle) |

### Pagination Dot - Active (3rd dot)
| Property | Value |
|----------|-------|
| size | 6 x 6 px |
| background | #369FFF |
| border-radius | 50% (circle) |

## History Section
| Property | Value |
|----------|-------|
| position | top: 410px, left: 28px, right: 28px |
| layout | flex, column |
| width | 319px |

### History Item Row
| Property | Value |
|----------|-------|
| width | 319px (full content width) |
| layout | flex, row, 3 equal columns |
| padding | 16px 0 |
| background | transparent (no card bg; flat row on dark background) |

### History Item - Time Column
| Property | Value |
|----------|-------|
| flex | 1 |
| layout | flex, column, gap: 4px |

### History Item - Time Label ("Time")
| Property | Value |
|----------|-------|
| font | Poppins Medium 10px / 16px line-height |
| letter-spacing | -0.2px |
| color | #90A5B4 |

### History Item - Time Value ("9:30 AM")
| Property | Value |
|----------|-------|
| font | Poppins SemiBold 14px / 20px line-height |
| letter-spacing | -0.14px |
| color | #FFFFFF |

### History Item - Time Sub-label ("Today" / "March 02")
| Property | Value |
|----------|-------|
| font | Poppins Medium 10px / 16px line-height |
| letter-spacing | -0.2px |
| color | #90A5B4 |

### History Item - Amount Column
| Property | Value |
|----------|-------|
| flex | 1 |
| layout | flex, column, gap: 4px |

### History Item - Amount Label ("You got")
| Property | Value |
|----------|-------|
| font | Poppins Medium 10px / 16px line-height |
| letter-spacing | -0.2px |
| color | #90A5B4 |

### History Item - Amount Value ("200ml" / "100ml" / "400ml")
| Property | Value |
|----------|-------|
| font | Poppins SemiBold 14px / 20px line-height |
| letter-spacing | -0.14px |
| color | #FFFFFF |

### History Item - Progress Bar
| Property | Value |
|----------|-------|
| size | 44 x 4 px |
| background (track) | #ADE5FC |
| border-radius | 6px |
| fill-color (Water) | #369FFF |
| fill-color (Soup) | #FF7A00 |
| fill-color (Drink) | #199E56 |

### History Item - Type Column
| Property | Value |
|----------|-------|
| flex | 1 |
| layout | flex, column, gap: 4px, align-items: center |

### History Item - Type Label ("Type")
| Property | Value |
|----------|-------|
| font | Poppins Medium 10px / 16px line-height |
| letter-spacing | -0.2px |
| color | #90A5B4 |

### History Item - Type Icon
| Property | Value |
|----------|-------|
| size | 24 x 24 px |
| Water icon color | #369FFF |
| Soup icon color | #FF7A00 |
| Drink icon color | #199E56 |

### History Item - Type Name ("Water" / "Soup" / "Drink")
| Property | Value |
|----------|-------|
| font | Poppins Medium 10px / 16px line-height |
| letter-spacing | -0.2px |
| color | #90A5B4 |

### History Section - Divider
| Property | Value |
|----------|-------|
| width | 319px |
| height | 1px |
| background | #465763 |

## History Item Data
| Item | Time | Sub-label | Amount | Bar Color | Type |
|------|------|-----------|--------|-----------|------|
| 1 | 9:30 AM | Today | 200ml | #369FFF (Water) | Water |
| 2 | 9:30 AM | March 02 | 100ml | #FF7A00 (Soup) | Soup |
| 3 | 9:30 AM | March 02 | 400ml | #199E56 (Drink) | Drink |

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
| icon | Graph (Hicon Linear), 24 x 24 px, white |
| label | Poppins Medium 14px / 20px, #FFFFFF, "Statistic" |

### NavBar - Inactive Tab (Home / Reminder)
| Property | Value |
|----------|-------|
| background | transparent |
| height | 40px |
| padding | 0 16px |
| layout | flex, align-items: center, justify-content: center |
| icon | 24 x 24 px, #141A1E |
| label | hidden (only icon shown) |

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

## Design Tokens Used
| Token | Value | Usage |
|-------|-------|-------|
| Neutral/1 (Background/3) | #141A1E | Root background, home indicator bar |
| Neutral/2 | #262E33 | Bar chart card surface |
| Neutral/3 | #465763 | Grid lines (dashed), history dividers |
| Neutral/4 | #90A5B4 | X-axis labels, history labels, captions, inactive pagination dots |
| Neutral/6 | #FFFFFF | Page title, chart title, history values, nav bar bg |
| Primary/2 | #ADE5FC | Progress bar track in history items |
| Primary/3 | #369FFF | Water bar color, active pagination dot, active nav tab, water progress bar fill |
| Secondary/2 | #FF7A00 | Soup bar color, soup progress bar fill |
| Secondary/4 | #199E56 | Drink bar color, drink progress bar fill |
| borderRadius/card | 16px | Chart card corners |
| borderRadius/navBar | 100px | NavBar pill shape |
| spacing/screenPaddingHorizontal | 28px | Left/right margins for chart card and history |
| shadow/s1-card | 0px 4px 45px rgba(27,169,225,0.08) | Chart card shadow (subtle) |
| h1/20-semibold | Poppins SemiBold 20px/32px | Page title "Statistic" |
| h2/16-semibold | Poppins SemiBold 16px/24px | Chart title "This week" |
| body/14-semibold | Poppins SemiBold 14px/20px | History item values (time, amount) |
| body/14-medium | Poppins Medium 14px/20px | NavBar active label |
| caption/10-medium | Poppins Medium 10px/16px | X-axis day labels, history labels, type names, sub-labels |

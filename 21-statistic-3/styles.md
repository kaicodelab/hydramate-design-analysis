# Statistic/3 - Styles

## Background
- color: #141A1E

## Status Bar
| Property | Value |
|----------|-------|
| position | top: 0px, left: 0px |
| size | 375 x 44 px |
| color | #FFFFFF (icons and text) |

## Screen Title
| Property | Value |
|----------|-------|
| position | top: 64px, centered horizontally |
| font | Poppins SemiBold 20px/32px |
| color | #FFFFFF |
| letter-spacing | 0 |

---

## Today Chart Card (Line Chart)
| Property | Value |
|----------|-------|
| position | top: 124px, left: 28px |
| size | 319 x 232 px |
| background | #262E33 |
| border-radius | 16px |
| overflow | hidden |

## Today Chart - Card Title
| Property | Value |
|----------|-------|
| position | top: 16px from card, left: 20px from card |
| font | Poppins SemiBold 16px/24px |
| color | #FFFFFF |
| letter-spacing | -0.16px |

## Today Chart - Grid Lines
| Property | Value |
|----------|-------|
| count | 3 |
| y-offsets (from card top) | 59px, 120px, 180px |
| stroke | dashed |
| color | #465763 |
| width | full card width (padded) |

## Today Chart - Line Path
| Property | Value |
|----------|-------|
| position | top: 58px from card, full width |
| height | 122px (chart plotting area) |
| stroke | #369FFF |
| stroke-width | 2px |
| fill | none |

## Today Chart - Active Data Point
| Property | Value |
|----------|-------|
| position | y: 116-120px from card top |
| outer-glow | 32 x 32 px, #369FFF at ~15% opacity |
| middle-ring | 20 x 20 px, #369FFF at ~30% opacity |
| inner-dot | 12 x 12 px, solid #369FFF |

## Today Chart - Tooltip Card
| Property | Value |
|----------|-------|
| size | 97 x 64 px |
| background | #FFFFFF |
| border-radius | 16px |
| shadow | 0px 4px 45px 0px rgba(27, 169, 225, 0.08) |
| padding | 8px 12px |
| position | floating above active data point |

## Today Chart - Tooltip Time Label
| Property | Value |
|----------|-------|
| font | Poppins Medium 12px/20px |
| color | #90A5B4 |
| letter-spacing | -0.12px |

## Today Chart - Tooltip Value
| Property | Value |
|----------|-------|
| font | Poppins SemiBold 14px/20px |
| color | #369FFF |
| letter-spacing | -0.14px |

## Today Chart - Tooltip Loading Bar Track
| Property | Value |
|----------|-------|
| size | 44 x 4 px |
| background | #ADE5FC |
| border-radius | 6px |
| rotation | -90deg |

## Today Chart - Tooltip Loading Bar Fill
| Property | Value |
|----------|-------|
| size | 19 x 4 px |
| background | #369FFF |
| border-radius | 6px |

## Today Chart - X-Axis Labels
| Property | Value |
|----------|-------|
| position | top: 200px from card top |
| layout | flex, justify-content: space-between, padding: 0 20px |
| labels | "5:00", "6:00", "7:00", "8:00", "9:00", "10:00" |
| font | Poppins Medium 10px/16px |
| color | #90A5B4 |
| letter-spacing | -0.2px |

---

## This Week Bar Chart Card
| Property | Value |
|----------|-------|
| position | top: 376px, left: 28px |
| size | 319 x 232 px |
| background | #262E33 |
| border-radius | 16px |
| overflow | hidden |

## This Week - Card Title
| Property | Value |
|----------|-------|
| position | top: 16px from card, left: 20px from card |
| font | Poppins SemiBold 16px/24px |
| color | #FFFFFF |
| letter-spacing | -0.16px |

## This Week - Grid Lines
| Property | Value |
|----------|-------|
| count | 3 |
| y-offsets (from card top) | 59px, 120px, 180px |
| stroke | dashed |
| color | #465763 |
| width | full card width (padded) |

## This Week - Bar Chart Area
| Property | Value |
|----------|-------|
| position | padded 20px left/right within card |
| bottom-offset | 52px from card bottom |
| height | 121px |
| layout | flex, justify-content: space-between, align-items: flex-end |

## This Week - Individual Bar
| Property | Value |
|----------|-------|
| width | 6px |
| border-radius | 23px 23px 0 0 (rounded top only) |
| bar-group-gap | 2px between bars in same group |

## This Week - Bar Colors
| Property | Value |
|----------|-------|
| Water | #369FFF |
| Soup | #FF7A00 |
| Drink | #199E56 |

## This Week - Bar Heights by Day
| Day | Orange (Soup) | Blue (Water) | Green (Drink) |
|-----|---------------|--------------|----------------|
| Mon | -- | 108px | 73px |
| Tus | 60px | 88px | 43px |
| Wes | 41px | 77px | 26px |
| Thus | 14px | 91px | 70px |
| Fri | 22px | 68px | 37px |
| Sat | 40px | 54px | 91px |
| Sun | -- | 99px | 49px |

## This Week - X-Axis Labels
| Property | Value |
|----------|-------|
| position | top: 200px from card top |
| layout | flex, justify-content: space-between, padding: 0 20px |
| labels | "Mon", "Tus", "Wes", "Thus", "Fri", "Sat", "Sun" |
| font | Poppins Medium 10px/16px |
| color | #90A5B4 |
| letter-spacing | -0.2px |

---

## Bottom NavBar
| Property | Value |
|----------|-------|
| position | bottom: 50px, centered horizontally (left: 42px) |
| size | 290 x 64 px |
| background | #FFFFFF |
| border-radius | 100px |
| layout | flex, justify-content: space-around, align-items: center |

## NavBar Tab - Active (Statistic)
| Property | Value |
|----------|-------|
| background | #369FFF |
| border-radius | 110px |
| padding | 8px 12px |
| layout | flex row, gap: 12px, align-items: center |
| icon-size | 24 x 24 px |
| icon-color | #FFFFFF |
| label-font | Poppins Medium 14px/20px |
| label-color | #FFFFFF |

## NavBar Tab - Inactive (Home, Reminder)
| Property | Value |
|----------|-------|
| icon-size | 24 x 24 px |
| icon-color | #141A1E |

## Home Indicator
| Property | Value |
|----------|-------|
| position | bottom: 0px, centered |
| container | 375 x 34 px |
| bar-size | 134 x 5 px |
| bar-color | #141A1E |
| bar-radius | 100px |

---

## Design Tokens Reference

| Token | Value | Usage on This Screen |
|-------|-------|----------------------|
| colors.neutral.1 | #141A1E | App background, home indicator bar |
| colors.neutral.2 | #262E33 | Both chart card backgrounds |
| colors.neutral.3 | #465763 | Chart grid lines (dashed) |
| colors.neutral.4 | #90A5B4 | X-axis labels, tooltip time label |
| colors.neutral.6 | #FFFFFF | Screen title, card titles, NavBar bg, tooltip bg |
| colors.primary.2 | #ADE5FC | Tooltip loading bar track |
| colors.primary.3 | #369FFF | Line chart stroke, data point, tooltip value, bar (Water), active NavBar tab bg |
| colors.secondary.2 | #FF7A00 | Bar chart (Soup type) |
| colors.secondary.4 | #199E56 | Bar chart (Drink type) |
| typography.h1/20-semibold | Poppins 600 20px/32px | Screen title "Statistic" |
| typography.h2/16-semibold | Poppins 600 16px/24px, ls: -0.16 | Card titles "Today chart", "This week" |
| typography.body/14-semibold | Poppins 600 14px/20px, ls: -0.14 | Tooltip value "600ml" |
| typography.body/14-medium | Poppins 500 14px/20px, ls: -0.14 | NavBar active tab label |
| typography.label/12-medium | Poppins 500 12px/20px, ls: -0.12 | Tooltip time label "7:00" |
| typography.caption/10-medium | Poppins 500 10px/16px, ls: -0.2 | X-axis labels (hours and days) |
| spacing.screenPaddingHorizontal | 28px | Left/right margin for both cards |
| borderRadius.card | 16px | Both chart cards, tooltip card |
| borderRadius.navBar | 100px | Bottom NavBar pill shape |
| shadows.s1-card | 0px 4px 45px rgba(27,169,225,0.08) | Tooltip card shadow |
| layout.navBar | 290x64, bottom: 50 | NavBar size and positioning |
| layout.contentWidth | 319px | Both chart card widths |
| components.loadingBar | 44x4, track: #ADE5FC, fill: varies | Tooltip progress indicator |

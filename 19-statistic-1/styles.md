# Statistic/1 - Styles

## Background
- color: #141A1E

## Status Bar
| Property | Value |
|----------|-------|
| position | top: 0px, left: 0px |
| size | 375 x 44 px |
| color | #FFFFFF (icons and text) |

## Page Title ("Statistic")
| Property | Value |
|----------|-------|
| position | top: 64px, centered horizontally |
| font | Poppins SemiBold 20px / 32px line-height |
| letter-spacing | 0px |
| color | #FFFFFF |
| text-align | center |

## Today Chart Card
| Property | Value |
|----------|-------|
| position | top: 124px, left: 28px |
| size | 319 x 232 px |
| background | #262E33 |
| border-radius | 16px |
| padding | 16px 20px (internal) |

### Chart Card - Title ("Today chart")
| Property | Value |
|----------|-------|
| position | top: 16px, left: 20px (within card) |
| font | Poppins SemiBold 16px / 24px line-height |
| letter-spacing | -0.16px |
| color | #FFFFFF |

### Chart Grid Lines
| Property | Value |
|----------|-------|
| stroke | #465763 |
| stroke-style | dashed |
| stroke-width | 1px |
| width | full card width minus 40px padding (left: 20px to right: 20px within card) |
| positions (y from card top) | ~59px, ~120px, ~180px |

### Line Chart Path
| Property | Value |
|----------|-------|
| position | left: 30px, top: 58px (from card top) |
| size | ~260 x 122 px |
| stroke | #369FFF |
| stroke-width | 2px |
| fill | none |

### Data Point - Center Dot
| Property | Value |
|----------|-------|
| size | 8 x 8 px |
| background | #369FFF |
| border-radius | 50% (circle) |

### Data Point - Inner Glow
| Property | Value |
|----------|-------|
| size | 20 x 20 px |
| background | #369FFF |
| opacity | ~40% |
| border-radius | 50% |

### Data Point - Outer Glow
| Property | Value |
|----------|-------|
| size | 32 x 32 px |
| background | #369FFF |
| opacity | ~20% |
| border-radius | 50% |

### Tooltip Card
| Property | Value |
|----------|-------|
| size | 97 x 64 px |
| background | #FFFFFF |
| border-radius | 16px |
| shadow | 0px 4px 45px 0px rgba(27, 169, 225, 0.08) |
| padding | 10px 12px |
| position | floating above/right of data point |

### Tooltip - Time Label ("7:00")
| Property | Value |
|----------|-------|
| font | Poppins Medium 12px / 20px line-height |
| letter-spacing | -0.12px |
| color | #90A5B4 |

### Tooltip - Value Label ("600ml")
| Property | Value |
|----------|-------|
| font | Poppins SemiBold 14px / 20px line-height |
| letter-spacing | -0.14px |
| color | #369FFF |

### Tooltip - Vertical Loading Bar
| Property | Value |
|----------|-------|
| size | 44 x 4 px (rotated 90deg, appears vertical) |
| track-background | #ADE5FC |
| fill-background | #369FFF |
| fill-width | 19px |
| border-radius | 6px |

### X-Axis Labels
| Property | Value |
|----------|-------|
| position | top: 200px from card top, left: 20px to right: 20px (within card) |
| layout | flex, row, justify-content: space-between |
| font | Poppins Medium 10px / 16px line-height |
| letter-spacing | -0.2px |
| color | #90A5B4 |
| values | "5:00", "6:00", "7:00", "8:00", "9:00", "10:00" |

## Pagination Dots
| Property | Value |
|----------|-------|
| position | top: 380px, centered horizontally |
| total-width | ~54px |
| total-height | 6px |
| layout | flex, row, gap: ~6px, align-items: center |

### Pagination Dot - Inactive
| Property | Value |
|----------|-------|
| size | 4 x 4 px |
| background | #465763 |
| border-radius | 50% |

### Pagination Dot - Active (3rd dot)
| Property | Value |
|----------|-------|
| size | 6 x 6 px |
| background | #369FFF |
| border-radius | 50% |

## History Items Section
| Property | Value |
|----------|-------|
| position | top: 410px, left: 28px, right: 28px |
| layout | flex, column, gap: 18px (between items including dividers) |
| width | 319px |

### Divider Line
| Property | Value |
|----------|-------|
| size | 319 x 1 px |
| background | #465763 |

### History Item (Flat / Inline Variant)
| Property | Value |
|----------|-------|
| size | 319 x ~92 px |
| background | transparent (no card background) |
| layout | flex, row, 3 equal columns (flex: 1), gap: 12px |

### History Item - Column Label ("Time" / "You got" / "Type")
| Property | Value |
|----------|-------|
| font | Poppins Medium 10px / 16px line-height |
| letter-spacing | -0.2px |
| color | #90A5B4 |
| margin-bottom | 4px |

### History Item - Column Value ("9:30 AM" / "200ml" / etc.)
| Property | Value |
|----------|-------|
| font | Poppins SemiBold 14px / 20px line-height |
| letter-spacing | -0.14px |
| color | #FFFFFF |
| margin-bottom | 4px |

### History Item - Column Subtext ("Today" / "March 02" / type name)
| Property | Value |
|----------|-------|
| font | Poppins Medium 10px / 16px line-height |
| letter-spacing | -0.2px |
| color | #90A5B4 |

### History Item - Type Icon
| Property | Value |
|----------|-------|
| size | 24 x 24 px |
| margin-bottom | 4px |

### History Item - Progress Bar Track
| Property | Value |
|----------|-------|
| size | 44 x 4 px |
| background | #ADE5FC |
| border-radius | 6px |

### History Item - Progress Bar Fill (Water)
| Property | Value |
|----------|-------|
| background | #369FFF |
| border-radius | 6px |

### History Item - Progress Bar Fill (Soup)
| Property | Value |
|----------|-------|
| background | #FF7A00 |
| border-radius | 6px |

### History Item - Progress Bar Fill (Drink)
| Property | Value |
|----------|-------|
| background | #199E56 |
| border-radius | 6px |

## NavBar
| Property | Value |
|----------|-------|
| position | bottom: 50px, centered horizontally |
| size | 290 x 64 px |
| background | #FFFFFF |
| border-radius | 100px (pill shape) |
| layout | flex, row, justify-content: space-around, align-items: center |

### NavBar - Active Tab ("Statistic")
| Property | Value |
|----------|-------|
| background | #369FFF |
| border-radius | 110px |
| height | 40px |
| padding | 8px 12px |
| layout | flex, row, gap: 12px, align-items: center |
| icon | 24 x 24 px, white |
| label-font | Poppins Medium 14px / 20px line-height |
| label-color | #FFFFFF |

### NavBar - Inactive Tab (Home / Reminder)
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
| position | bottom: 0px, left: 0px |
| size | 375 x 34 px |

### Home Indicator - Bar
| Property | Value |
|----------|-------|
| position | centered horizontally, bottom: ~9px |
| size | 134 x 5 px |
| background | #141A1E |
| border-radius | 100px |

## Design Tokens Used
| Token | Value | Usage |
|-------|-------|-------|
| Background/1 | #141A1E | Root background, home indicator bar |
| Neutral/2 | #262E33 | Chart card surface |
| Neutral/3 | #465763 | Divider lines, chart grid lines, inactive pagination dots |
| Neutral/4 | #90A5B4 | Secondary text, labels, captions, axis labels, tooltip time |
| Neutral/6 | #FFFFFF | Primary text, headings, NavBar background, tooltip card bg |
| Primary/2 | #ADE5FC | Progress bar track, tooltip loading bar track |
| Primary/3 | #369FFF | Active states, chart line, data point, tooltip value, active pagination dot, active nav tab, water progress fill |
| Secondary/2 | #FF7A00 | Soup type progress bar fill |
| Secondary/4 | #199E56 | Drink type progress bar fill |
| Card Shadow (s1) | 0px 4px 45px 0px rgba(27,169,225,0.08) | Tooltip card shadow |
| Border Radius / Card | 16px | Chart card, tooltip card |
| Border Radius / NavBar | 100px | NavBar pill shape |
| Border Radius / Loading Bar | 6px | Progress bars, tooltip loading bar |
| 20/SemiBold | Poppins SemiBold 20px/32px | Page title "Statistic" |
| 16/SemiBold | Poppins SemiBold 16px/24px | Chart card title "Today chart" |
| 14/SemiBold | Poppins SemiBold 14px/20px | History item values, tooltip value |
| 14/Medium | Poppins Medium 14px/20px | NavBar active label |
| 12/Medium | Poppins Medium 12px/20px | Tooltip time label |
| 10/Medium | Poppins Medium 10px/16px | X-axis labels, history item labels/subtexts |

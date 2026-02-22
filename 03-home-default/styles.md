# Home/Default - Styles

## Background
- color: #141A1E

## Status Bar
| Property | Value |
|----------|-------|
| position | absolute, top: 0px, left: 0px |
| size | 375 x 44 px |
| background | transparent |

## Header
| Property | Value |
|----------|-------|
| position | absolute, top: 60px, left: 28px, right: 28px |
| layout | flex, row, justify-content: space-between, align-items: center |

### Greeting - Label ("Good Morning")
| Property | Value |
|----------|-------|
| font | Poppins Medium 12px / 20px line-height |
| color | #90A5B4 |

### Greeting - User Name ("Harry Tran")
| Property | Value |
|----------|-------|
| font | Poppins SemiBold 20px / 32px line-height |
| color | #FFFFFF |

### Icon Group
| Property | Value |
|----------|-------|
| layout | flex, row, gap: 12px |

### Notification Button
| Property | Value |
|----------|-------|
| size | 40 x 40 px |
| background | #262E33 |
| border-radius | 70px (full circle) |
| shadow | 0px 4px 45px 0px rgba(27, 169, 225, 0.08) |
| icon-size | 24 x 24 px (centered) |

### Notification Red Dot Badge
| Property | Value |
|----------|-------|
| position | absolute, top: 8px, right: 8px |
| size | 10 x 10 px |
| background | #FF3868 |
| border-radius | 50% (circle) |

### Settings Button
| Property | Value |
|----------|-------|
| size | 40 x 40 px |
| background | #262E33 |
| border-radius | 70px (full circle) |
| shadow | 0px 4px 45px 0px rgba(27, 169, 225, 0.08) |
| icon-size | 24 x 24 px (centered) |

## Water Progress Ring
| Property | Value |
|----------|-------|
| position | absolute, top: 140px, centered horizontally (left: 50%, transform: translateX(-50%)) |
| size | 156 x 156 px |
| border | 8px solid #ADE5FC (progress track) |
| shape | circle |
| fill | Water wave animation (blue gradient inside) |

### Progress Ring - Center Text ("1000ml")
| Property | Value |
|----------|-------|
| position | centered within ring (flex, align: center, justify: center) |
| font | Poppins SemiBold 20px / 32px line-height |
| color | #FFFFFF |

## Stats Row
| Property | Value |
|----------|-------|
| position | absolute, top: 320px, left: 28px, right: 28px |
| layout | flex, row, gap: 12px |

### Statistic Card
| Property | Value |
|----------|-------|
| flex | 1 |
| background | #262E33 |
| border-radius | 16px |
| padding | 12px |
| layout | flex, column, gap: 8px |

### Statistic Card - Label ("Statistic")
| Property | Value |
|----------|-------|
| font | Poppins Medium 10px / 16px line-height |
| color | #90A5B4 |

### Statistic Card - Value Rows
| Property | Value |
|----------|-------|
| layout | flex, row, gap: 8px, align-items: center |
| icon-size | 24 x 24 px |
| font | Poppins SemiBold 14px / 20px line-height |
| color | #FFFFFF |

### Target Card
| Property | Value |
|----------|-------|
| flex | 1 |
| background | #262E33 |
| border-radius | 16px |
| padding | 12px |
| layout | flex, column, gap: 8px |

### Target Card - Label ("Target")
| Property | Value |
|----------|-------|
| font | Poppins Medium 10px / 16px line-height |
| color | #90A5B4 |

### Target Card - Value ("2000ml")
| Property | Value |
|----------|-------|
| font | Poppins SemiBold 14px / 20px line-height |
| color | #FFFFFF |

### Target Card - Sub-label ("Daily target")
| Property | Value |
|----------|-------|
| font | Poppins Medium 10px / 16px line-height |
| color | #90A5B4 |

## Add Button
| Property | Value |
|----------|-------|
| position | absolute, top: 492px, centered horizontally |
| size | 194 x 48 px |
| background | #369FFF |
| border-radius | 14px |
| layout | flex, row, align-items: center, justify-content: center |
| font | Poppins SemiBold 14px / 20px line-height |
| color | #FFFFFF |

### Add Button - Plus Icon
| Property | Value |
|----------|-------|
| size | 20 x 20 px |
| margin-right | 8px |
| color | #FFFFFF |

### Add Button - Glow Shadow
| Property | Value |
|----------|-------|
| position | absolute behind button, top: 4px offset |
| size | 194 x 48 px |
| background | #3190E8 |
| opacity | 0.30 |
| filter | blur(16px) |
| border-radius | 14px |

## Motivational Text
| Property | Value |
|----------|-------|
| position | absolute, top: 556px, centered horizontally |
| size | width: 260px |
| font | Poppins Medium 12px / 20px line-height |
| color | #90A5B4 |
| text-align | center |

## Today Chart Card
| Property | Value |
|----------|-------|
| position | absolute, top: 600px, left: 28px, right: 28px |
| background | #262E33 |
| border-radius | 16px |
| padding | 16px |

### Chart Header - Title ("Today chart")
| Property | Value |
|----------|-------|
| font | Poppins SemiBold 16px / 24px line-height |
| color | #FFFFFF |

### Chart Header - View All Pill
| Property | Value |
|----------|-------|
| height | 24px |
| padding | 4px 10px |
| background | #369FFF |
| border-radius | 25px |
| shadow | 0px 4px 16px 0px rgba(49, 144, 232, 0.30) |
| font | Poppins Medium 10px / line-height implied |
| color | #FFFFFF |

### Chart - Line Chart Area
| Property | Value |
|----------|-------|
| size | full width x 120px height |
| content | Line chart graphic (image asset) |
| margin-bottom | 8px |

### Chart - Time Axis Labels
| Property | Value |
|----------|-------|
| layout | flex, row, justify-content: space-between |
| font | Poppins Medium 10px / 16px line-height |
| color | #90A5B4 |
| values | "5:00", "6:00", "7:00", "8:00", "9:00", "10:00" |

### Chart - Tooltip
| Property | Value |
|----------|-------|
| content | "7:00 / 600ml" |
| background | #369FFF (or dark variant) |
| border-radius | small rounded |
| font | Poppins Medium, small size, white |

## History Section
| Property | Value |
|----------|-------|
| position | absolute, top: 808px, left: 28px, right: 28px |

### History Header - Title ("History")
| Property | Value |
|----------|-------|
| font | Poppins SemiBold 16px / 24px line-height |
| color | #FFFFFF |
| margin-bottom | 12px |

### History Header - View All Pill
| Property | Value |
|----------|-------|
| height | 24px |
| padding | 4px 10px |
| background | #369FFF |
| border-radius | 25px |
| shadow | 0px 4px 16px 0px rgba(49, 144, 232, 0.30) |
| font | Poppins Medium 10px |
| color | #FFFFFF |

### History Item Card
| Property | Value |
|----------|-------|
| size | full width (319px) x 92px |
| background | #262E33 |
| border-radius | 16px |
| padding | 12px |
| layout | flex, row, gap: 12px, align-items: center |
| spacing | 12px gap between items |

### History Item - Time Column
| Property | Value |
|----------|-------|
| flex | 1 |
| layout | flex, column, gap: 4px |
| label | Poppins Medium 10px / 16px, #90A5B4, "Time" |
| value | Poppins SemiBold 14px / 20px, #FFFFFF |
| sub-label | Poppins Medium 10px / 16px, #90A5B4 |

### History Item - Amount Column
| Property | Value |
|----------|-------|
| flex | 1 |
| layout | flex, column, gap: 4px |
| label | Poppins Medium 10px / 16px, #90A5B4, "You got" |
| value | Poppins SemiBold 14px / 20px, #FFFFFF |

### History Item - Progress Bar
| Property | Value |
|----------|-------|
| size | 44 x 4 px |
| background (track) | #ADE5FC |
| border-radius | 9999px (full) |
| fill-color (Water) | #369FFF |
| fill-color (Soup) | #FF7A00 |
| fill-color (Drink) | #199E56 |

### History Item - Type Column
| Property | Value |
|----------|-------|
| flex | 1 |
| layout | flex, column, gap: 4px, align-items: center |
| label | Poppins Medium 10px / 16px, #90A5B4, "Type" |
| icon | 24 x 24 px |
| type-label | Poppins Medium 10px / 16px, #90A5B4 |

## NavBar
| Property | Value |
|----------|-------|
| position | absolute, bottom: 24px, centered horizontally (left: 50%, transform: translateX(-50%)) |
| size | 290 x 64 px |
| background | #FFFFFF |
| border-radius | 100px (pill shape) |
| layout | flex, row, justify-content: space-around, align-items: center |

### NavBar - Active Tab (Home)
| Property | Value |
|----------|-------|
| background | #369FFF |
| border-radius | 100px |
| height | 40px |
| padding | 0 16px |
| layout | flex, row, gap: 8px, align-items: center |
| icon | 24 x 24 px, white |
| label | Poppins Medium 12px / 20px, #FFFFFF, "Home" |

### NavBar - Inactive Tab
| Property | Value |
|----------|-------|
| background | transparent |
| border-radius | 100px |
| height | 40px |
| padding | 0 16px |
| layout | flex, align-items: center, justify-content: center |
| icon | 24 x 24 px |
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
| background | #FFFFFF |
| border-radius | 100px |

## Design Tokens Used
| Token | Value | Usage |
|-------|-------|-------|
| Background/1 | #141A1E | Root background |
| Neutral/2 | #262E33 | Card surfaces, icon button backgrounds |
| Neutral/4 | #90A5B4 | Secondary text, labels, captions |
| Neutral/6 | #FFFFFF | Primary text, headings, nav bar bg |
| Primary/2 | #ADE5FC | Progress ring border, progress bar track |
| Primary/3 | #369FFF | CTA button, active nav tab, view-all pill, water color |
| Primary/Shadow | #3190E8 | Button glow shadow |
| Secondary/1 | #FF3868 | Notification red dot |
| Secondary/2 | #FF7A00 | Soup type color |
| Secondary/4 | #199E56 | Drink type color |
| Card Shadow | 0px 4px 45px 0px rgba(27,169,225,0.08) | Icon button shadow |
| Button Glow | 0px 4px 16px 0px rgba(49,144,232,0.30) | Pill button shadow |
| 20/Semibold | Poppins SemiBold 20px/32px | User name, progress value |
| 16/Semibold | Poppins SemiBold 16px/24px | Section titles |
| 14/Semibold | Poppins SemiBold 14px/20px | Stat values, button text |
| 12/Medium | Poppins Medium 12px/20px | Greeting label, nav labels, motivational text |
| 10/Medium | Poppins Medium 10px/16px | Labels, captions, chart axis labels |

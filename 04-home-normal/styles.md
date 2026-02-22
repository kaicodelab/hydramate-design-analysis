# Home/Normal Screen - Styles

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

### Greeting - Label ("Good Morning,")
| Property | Value |
|----------|-------|
| font | Poppins Medium 14px / 20px line-height |
| color | #90A5B4 |

### Greeting - User Name ("Harry Tran")
| Property | Value |
|----------|-------|
| font | Poppins SemiBold 20px / 32px line-height |
| color | #FFFFFF |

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
| border-radius | 50% |

### Settings Button
| Property | Value |
|----------|-------|
| size | 40 x 40 px |
| background | #262E33 |
| border-radius | 70px (full circle) |
| shadow | 0px 4px 45px 0px rgba(27, 169, 225, 0.08) |
| icon-size | 24 x 24 px (centered) |

## Coming Soon Reminder Card
| Property | Value |
|----------|-------|
| position | absolute, top: 132px, left: 28px, right: 28px |
| size | 319 x 160 px |
| border-radius | 16px |
| overflow | hidden (clips wave background) |

### Reminder Card - Background
| Property | Value |
|----------|-------|
| type | Blue wave shape graphic |
| base-color | #369FFF |
| fill | Gradient/wave overlay with lighter blue areas |
| coverage | Fills entire card |

### Reminder Card - Time ("09:00 AM")
| Property | Value |
|----------|-------|
| font | Poppins SemiBold 20px / 32px line-height |
| color | #FFFFFF |
| position | top-left area of card content |

### Reminder Card - Description ("300ml water")
| Property | Value |
|----------|-------|
| font | Poppins Medium 14px / 20px line-height |
| color | #90A5B4 |

### Reminder Card - "Add now" Pill Button
| Property | Value |
|----------|-------|
| height | 32px (approx) |
| padding | 6px 16px |
| background | rgba(255, 255, 255, 0.20) (semi-transparent white) |
| border-radius | 100px (pill) |
| font | Poppins Medium 12px / 20px line-height |
| color | #FFFFFF |

### Reminder Card - Glass Illustration
| Property | Value |
|----------|-------|
| position | right side of card |
| size | approximately 80-100px wide |
| content | Water glass with water level (image asset) |

## Water Progress Ring
| Property | Value |
|----------|-------|
| position | absolute, top: 336px, centered horizontally |
| size | 156 x 156 px |
| border | 8px solid #ADE5FC (progress track) |
| shape | circle |
| fill | Water wave animation (blue gradient inside) |

### Progress Ring - Center Text ("1000ml")
| Property | Value |
|----------|-------|
| position | centered within ring |
| font | Poppins SemiBold 20px / 32px line-height |
| color | #FFFFFF |

## Stats Row
| Property | Value |
|----------|-------|
| position | absolute, top: 516px, left: 28px, right: 28px |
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

### Statistic Card - Time ("9:30 AM")
| Property | Value |
|----------|-------|
| font | Poppins SemiBold 14px / 20px line-height |
| color | #FFFFFF |

### Statistic Card - Soup Row
| Property | Value |
|----------|-------|
| layout | flex, row, gap: 8px, align-items: center |
| icon | Soup icon, 24 x 24 px |
| amount | "200ml", Poppins SemiBold 14px, #FFFFFF |
| percentage | "10%", Poppins Medium 10px, #90A5B4 |

### Statistic Card - Orange Indicator Bar
| Property | Value |
|----------|-------|
| size | 44 x 4 px |
| background (track) | #ADE5FC |
| fill-color | #FF7A00 (orange, 10% width) |
| border-radius | 9999px |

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

### Target Card - Edit Icon
| Property | Value |
|----------|-------|
| size | 20 x 20 px |
| color | #90A5B4 |
| position | top-right of card content |
| tap-target | navigates to Set Goal flow |

## Add Button
| Property | Value |
|----------|-------|
| position | absolute, top: 688px, centered horizontally |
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

## Encouragement Text
| Property | Value |
|----------|-------|
| position | absolute, top: 752px, centered horizontally |
| size | width: 260px |
| font | Poppins Medium 12px / 20px line-height |
| color | #90A5B4 |
| text-align | center |
| content | "You got 50% of today's goal, keep it up!" |

## Today Chart Card
| Property | Value |
|----------|-------|
| position | absolute, top: 796px, left: 28px, right: 28px |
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
| font | Poppins Medium 10px |
| color | #FFFFFF |

### Chart - Line Chart Area
| Property | Value |
|----------|-------|
| size | full width x 120px height |
| content | Line chart graphic (image asset) |

### Chart - Time Axis Labels
| Property | Value |
|----------|-------|
| layout | flex, row, justify-content: space-between |
| font | Poppins Medium 10px / 16px line-height |
| color | #90A5B4 |

## History Section
| Property | Value |
|----------|-------|
| position | absolute, top: 1004px, left: 28px, right: 28px |

### History Item Card
| Property | Value |
|----------|-------|
| size | 319 x 92 px |
| background | #262E33 |
| border-radius | 16px |
| padding | 12px |
| layout | flex, row, gap: 12px, align-items: center |
| spacing | 12px gap between items |

### History Item - Columns
| Column | Label Font | Value Font | Color |
|--------|-----------|------------|-------|
| Time | Poppins Medium 10px, #90A5B4 | Poppins SemiBold 14px, #FFFFFF | - |
| You got | Poppins Medium 10px, #90A5B4 | Poppins SemiBold 14px, #FFFFFF | - |
| Type | Poppins Medium 10px, #90A5B4 | icon 24x24 + Poppins Medium 10px, #90A5B4 | - |

### History Item - Progress Bar
| Property | Value |
|----------|-------|
| size | 44 x 4 px |
| background (track) | #ADE5FC |
| border-radius | 9999px |
| fill-color (Water) | #369FFF |
| fill-color (Soup) | #FF7A00 |
| fill-color (Drink) | #199E56 |

## NavBar
| Property | Value |
|----------|-------|
| position | absolute, bottom: 24px, centered horizontally |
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
| layout | flex, row, gap: 8px |
| icon | 24 x 24 px, white |
| label | Poppins Medium 12px, #FFFFFF, "Home" |

### NavBar - Inactive Tab
| Property | Value |
|----------|-------|
| background | transparent |
| height | 40px |
| padding | 0 16px |
| icon | 24 x 24 px |
| label | hidden |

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
| Neutral/4 | #90A5B4 | Secondary text, labels, captions, reminder description |
| Neutral/6 | #FFFFFF | Primary text, headings, nav bar bg, home indicator |
| Primary/2 | #ADE5FC | Progress ring border, progress bar track |
| Primary/3 | #369FFF | CTA button, active nav tab, view-all pill, reminder card bg, water color |
| Primary/Shadow | #3190E8 | Button glow shadow |
| Secondary/1 | #FF3868 | Notification red dot |
| Secondary/2 | #FF7A00 | Soup type color, orange indicator bar |
| Secondary/4 | #199E56 | Drink type color |
| Card Shadow | 0px 4px 45px 0px rgba(27,169,225,0.08) | Icon button shadow |
| Button Glow | 0px 4px 16px 0px rgba(49,144,232,0.30) | Pill button shadow |
| 20/Semibold | Poppins SemiBold 20px/32px | User name, progress value, reminder time |
| 16/Semibold | Poppins SemiBold 16px/24px | Section titles |
| 14/Semibold | Poppins SemiBold 14px/20px | Stat values, button text |
| 14/Medium | Poppins Medium 14px/20px | Greeting label, reminder description |
| 12/Medium | Poppins Medium 12px/20px | Nav labels, encouragement text, "Add now" button |
| 10/Medium | Poppins Medium 10px/16px | Labels, captions, chart axis labels |

## Key Differences from Home/Default (Screen 3)
| Aspect | Home/Default | Home/Normal |
|--------|-------------|-------------|
| Reminder Card | Not present | 319x160px Coming Soon card at top: 132px |
| Progress Ring Y | top: 140px | top: 336px (+196px) |
| Stats Row Y | top: 320px | top: 516px (+196px) |
| Add Button Y | top: 492px | top: 688px (+196px) |
| Motivational Text Y | top: 556px | top: 752px (+196px) |
| Chart Card Y | top: 600px | top: 796px (+196px) |
| History Section Y | top: 808px | top: 1004px (+196px) |
| Stat Card Content | Multiple drink types listed | Single stat with time + percentage |
| Greeting comma | "Good Morning" | "Good Morning," (with comma) |

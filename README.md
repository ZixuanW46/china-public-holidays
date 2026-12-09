# China Public Holidays & Make-up Workdays Open Dataset (2026–2027)

**Maintained by [China Footnotes](https://chinafootnotes.com/tools/holiday-calendar)** · License: [CC BY 4.0](LICENSE)

Machine-readable Chinese State Council public holiday schedules (`放假调休`), swapped weekend **make-up workdays** (`调休上班`), statutory vs arranged rest-day classifications (`法定节假日` vs `调休休息日`), and calculated China Railway 12306 advance ticket opening dates for **2026 and 2027**.

- **Interactive trip checker & sight rules:** https://chinafootnotes.com/tools/holiday-calendar
- **MCP endpoint (`check_china_holidays` tool):** `https://chinafootnotes.com/mcp` ([how to connect](https://chinafootnotes.com/connect))
- **Live site JSON feed:** https://chinafootnotes.com/data/tools/holiday-calendar.json

---

## Quick Reference: 2027 & 2026 Holiday Periods

### 2027 (`国办发明电〔2026〕10号`)

| Holiday | Dates | Days | Statutory Days (`法定节假日`) | Make-up Workdays (`调休上班`) | 12306 Est. Sale Open (`day - 14`) |
|---|---|---|---|---|---|
| **New Year's Day (元旦)** | 2027-01-01 – 2027-01-03 | 3 | 2027-01-01 | None | 2026-12-18 .. 2026-12-20 |
| **Chinese New Year (春节)** | 2027-02-05 – 2027-02-13 | 9 | 2027-02-05 .. 2027-02-08 | **2027-01-31 (Sun)**, **2027-02-14 (Sun)** | 2027-01-22 .. 2027-01-30 |
| **Qingming Festival (清明节)** | 2027-04-03 – 2027-04-05 | 3 | 2027-04-05 | None | 2027-03-20 .. 2027-03-22 |
| **Labour Day (劳动节)** | 2027-05-01 – 2027-05-05 | 5 | 2027-05-01, 2027-05-02 | **2027-05-08 (Sat)** | 2027-04-17 .. 2027-04-21 |
| **Dragon Boat Festival (端午节)** | 2027-06-09 | 1 | 2027-06-09 | None (midweek Wed, no swap) | 2027-05-26 |
| **Mid-Autumn Festival (中秋节)** | 2027-09-15 | 1 | 2027-09-15 | None (midweek Wed, no swap) | 2027-09-01 |
| **National Day Golden Week (国庆节)** | 2027-10-01 – 2027-10-07 | 7 | 2027-10-01 .. 2027-10-03 | **2027-09-26 (Sun)**, **2027-10-09 (Sat)** | 2027-09-17 .. 2027-09-23 |

### 2026 (`国办发明电〔2025〕7号`)

| Holiday | Dates | Days | Statutory Days (`法定节假日`) | Make-up Workdays (`调休上班`) | 12306 Est. Sale Open (`day - 14`) |
|---|---|---|---|---|---|
| **New Year's Day (元旦)** | 2026-01-01 – 2026-01-03 | 3 | 2026-01-01 | **2026-01-04 (Sun)** | 2025-12-18 .. 2025-12-20 |
| **Chinese New Year (春节)** | 2026-02-15 – 2026-02-23 | 9 | 2026-02-16 .. 2026-02-19 | **2026-02-14 (Sat)**, **2026-02-28 (Sat)** | 2026-02-01 .. 2026-02-09 |
| **Qingming Festival (清明节)** | 2026-04-04 – 2026-04-06 | 3 | 2026-04-05 | None | 2026-03-21 .. 2026-03-23 |
| **Labour Day (劳动节)** | 2026-05-01 – 2026-05-05 | 5 | 2026-05-01, 2026-05-02 | **2026-05-09 (Sat)** | 2026-04-17 .. 2026-04-21 |
| **Dragon Boat Festival (端午节)** | 2026-06-19 – 2026-06-21 | 3 | 2026-06-19 | None | 2026-06-05 .. 2026-06-07 |
| **Mid-Autumn Festival (中秋节)** | 2026-09-25 – 2026-09-27 | 3 | 2026-09-25 | None | 2026-09-11 .. 2026-09-13 |
| **National Day Golden Week (国庆节)** | 2026-10-01 – 2026-10-07 | 7 | 2026-10-01 .. 2026-10-03 | **2026-09-20 (Sun)**, **2026-10-10 (Sat)** | 2026-09-17 .. 2026-09-23 |

---

## Files & Direct Raw Links

| File | Description | Raw URL |
|---|---|---|
| [`china-holidays-2026-2027.json`](china-holidays-2026-2027.json) | Canonical JSON (14 periods, 62 holiday dates, 11 make-up workdays, calculated 12306 sale-open estimates, non-holiday festivals, and dated citations) | https://raw.githubusercontent.com/ZixuanW46/china-public-holidays/main/china-holidays-2026-2027.json |
| [`china-holidays-2026-2027.ics`](china-holidays-2026-2027.ics) | RFC 5545 iCalendar feed for all 2026–2027 holidays & make-up workdays (`Asia/Shanghai` dates) | https://raw.githubusercontent.com/ZixuanW46/china-public-holidays/main/china-holidays-2026-2027.ics |
| [`china-holidays-2027.ics`](china-holidays-2027.ics) | RFC 5545 iCalendar feed scoped to 2027 | https://raw.githubusercontent.com/ZixuanW46/china-public-holidays/main/china-holidays-2027.ics |
| [`generate.mjs`](generate.mjs) | Zero-dependency Node.js CLI to filter or regenerate `.ics` files from JSON | https://github.com/ZixuanW46/china-public-holidays/blob/main/generate.mjs |
| [`LICENSE`](LICENSE) | Full CC BY 4.0 license text | https://github.com/ZixuanW46/china-public-holidays/blob/main/LICENSE |

---

## CLI Usage (`generate.mjs`)

Requires Node.js 18+ (no npm packages required):

```sh
# Print 2027 .ics to stdout
node generate.mjs --year 2027

# Print a custom trip window .ics to stdout
node generate.mjs --from 2027-02-04 --to 2027-02-15

# Refresh both china-holidays-2026-2027.ics and china-holidays-2027.ics in place
node generate.mjs
```

---

## Official Sources

1. **2026 Schedule:** State Council General Office Notice 国办发明电〔2025〕7号 (published 2025-11-04): https://www.gov.cn/zhengce/zhengceku/202511/content_7047091.htm
2. **2027 Schedule:** State Council General Office Notice 国办发明电〔2026〕10号 (published 2026-11-05): https://www.gov.cn/zhengce/content/202611/content_7085101.htm
3. **Statutory Holiday Allocations:** State Council Decree No. 795 (`国务院关于修改〈全国年节及纪念日放假办法〉的决定`, published 2024-11-12): https://www.gov.cn/zhengce/content/202411/content_6986380.htm
4. **2027 Lunar Calendar Cross-check:** Hong Kong Observatory 2027 Gregorian–Lunar Table: https://www.hko.gov.hk/en/gts/time/calendar/text/files/T2027e.txt
5. **12306 Rail Presale Rule:** China Railway 12306 online booking rules (`铁路互联网购票须知`, 15 days inclusive of travel date): https://kyfw.12306.cn/otn/gonggao/saleTicketMeans.html?linktypeid=means3

---

## Important Caveats

- **12306 Rail Sale-Open Dates:** `railSaleOpenStart` and `railSaleOpenEnd` are computed strictly by subtracting 14 calendar days from the travel date (12306's general 15-day rule inclusive of travel day). They are arithmetic estimates rather than a special timetable, and release times vary by departure station.
- **Statutory vs Arranged Rest Days:** `statutoryDates` marks China's legal statutory holidays (`法定节假日`). Remaining days in a break (`调休休息日`) are arranged rest days; Monday/Tuesday-closed museums often exempt statutory holidays automatically but require checking a dated operator notice for arranged rest days. For per-museum rules across Shanghai, Beijing, Xi'an, Chengdu, Chongqing, and Hangzhou, use [chinafootnotes.com/tools/holiday-calendar](https://chinafootnotes.com/tools/holiday-calendar) or call `check_china_holidays` via MCP.
- **Make-up Workdays (`调休上班`):** Weekends listed in `makeupWorkdays` (for example **Sun 31 Jan 2027** and **Sun 14 Feb 2027**) operate on normal weekday office, school, and rush-hour transit schedules.

---

## License & Attribution

Published under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). Please credit **China Footnotes** and link back to https://chinafootnotes.com/tools/holiday-calendar when redistributing or building applications on top of this dataset.

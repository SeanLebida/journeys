# Red Sea crossing candidate seafloor grades (ETOPO 2022)

Date: 2026-12-08. This note profiles seabed slopes for each pin on `site-red-sea-crossing`. It does **not** pick a winning crossing.

## Grid and citation

- **Model:** NOAA NCEI [ETOPO 2022](https://www.ncei.noaa.gov/products/etopo-global-relief-model) global relief (bedrock elevation).
- **Subset used:** 60 arc-second (`ETOPO_2022_v1_60s` on [NOAA PIFSC ERDDAP](https://oceanwatch.pifsc.noaa.gov/erddap/griddap/ETOPO_2022_v1_60s.html)), bbox lat 28.0 to 31.5 N, lon 32.0 to 36.0 E. Ice-surface and bedrock are identical in this region (no ice sheet).
- **In-app citation:** `cit-etopo-2022`.
- **Transect CSV:** `docs/research/2026-12-08-red-sea-transects.csv` (sample points per candidate).
- **Resolution caveat:** 60 arc-second cells are about 1.85 km at this latitude. A cliff narrower than that can look like one step; 15 arc-second (about 460 m) would be finer but was not required once the 60 arc-second subset stayed small.

## Endpoint method

For each candidate pin, a ray leaves the pin on a bearing chosen to cross the water body that proposal names (isthmus lakes E-W or N-S, gulf E-W, Aqaba N-S or NE-SW). Walking stops at dry land (ETOPO z > 5 m for three consecutive steps) on each side. If the pin sits on dry land in ETOPO, the note says so and the nearest open-water segment along that bearing is used. For the northern Gulf of Suez region pin (Suez town), the open-water E-W line is at lat 29.875 N through the pin longitude.

## Grade method

Percent grade is `(abs(dz_meters) / (dist_km * 1000)) * 100` on ETOPO steps along the transect where at least one endpoint is water (z < -0.5 m). **Steepest cell-to-cell** is the maximum of those step grades. **Walkable grade** uses the bands below and means "if this seabed were bare." It is **not** evidence that the water parted. Depth and slope are separate facts: a deep gentle slope is still a walls-of-water picture in prose; a shallow gentle slope is the kind of bed the shallow wind studies discuss.

An earlier pass multiplied by 100 without converting kilometer span to meters, inflating grades to values such as 60%, 69%, 845%, and 999%. Those figures were a unit bug, not real slopes.

### Walkable bands (exact)

| Sustained grade | Interpretation |
|---------------|----------------|
| at or under 10% | people, flocks, and carts |
| over 10% through 15% | people and flocks; carts struggle |
| over 15% through 25% | people and goats; loaded carts no |
| over 25% sustained, or a step the grid cannot smooth | not a road for this company |

## Transect summary table

| Candidate | Transect (km) | Min depth (m) | Steepest cell-to-cell (%) | Walkable band |
|-----------|---------------|---------------|---------------------------|---------------|
| Ballah Lakes | 1.6 | 2.3 | 0.27 | people, flocks, and carts |
| Great Bitter Lake | 9.6 | 73.8 | 4.40 | people, flocks, and carts |
| Lake Timsah | 1.6 | 2.5 | 0.45 | people, flocks, and carts |
| Northern Gulf of Suez (E-W at 29.875 N) | 11.2 | 26.9 | 0.85 | people, flocks, and carts |
| Nuweiba | 14.6 | 828 | 27.02 | not a road for this company |
| Strait of Tiran (pin NE-SW diagonal) | 18.0 | 972 | 37.32 | not a road for this company |

The Strait of Tiran row is the deep trough on a straight line through the pin, not the island crossing. At lat 28.008 N the western channel from the Sinai shore (about lon 34.425, +28 m) to Tiran Island (about lon 34.492, +1 m) is about 6.6 km and about 335 m deep, with steps about 8 to 13 percent. East of the island, the same latitude stays shallower than 50 m for about 20 km, with slopes under 2 percent. The grid cannot see reef channels.

## Head of Gulf of Aqaba width profile

The saved N-S transect along the long axis of the gulf (about 24 km, 792 m deep) is **not** the crossing width. At the tip, near lat 29.55 N, shore to shore is about 4.8 km (land about +45 m at lon 34.942 to land about +2 m at lon 34.992), about 35 m deep, with shore steps about 5 to 7 percent. About 3 km south (lat 29.52) the grid is already about 230 m deep. Near lat 29.50 N it is about 440 m deep, and side slopes pass 25 percent. The gentle tip is only the last few kilometers of the gulf.

## Rock of Moses (Rephidim / Meribah)

- **Exodus 17 (Rephidim, first strike):** `site-rephidim-wadi-feiran` (Wadi Feiran region, disputed).
- **Numbers 20 (Meribah at Kadesh, second strike):** `site-kadesh-barnea` (Ein el-Qudeirat working pin).
- **Saudi split-rock claim:** `site-al-bad-saudi-split-rock-claim` pins the town of al-Bad, not a photographed boulder.

## Recompute

1. Download the bbox CSV from ERDDAP (URL above with lat/lon constraints).
2. `node scripts/compute-red-sea-transects.mjs /path/to/etopo_redsea.csv`
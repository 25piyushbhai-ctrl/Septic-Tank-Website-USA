# 60-Second Client Rebrand Checklist

This entire multi-page septic & wastewater website is driven by a single configuration file:

`src/config/clientConfig.ts`

Follow this checklist to rebrand the preview for a new local US septic business or prepare it for live launch.

---

## 1. Update Core Business Identity (`src/config/clientConfig.ts`)

Replace the required fields:

- `companyName` — Exact legal or DBA business name
- `city` — Primary city & state abbreviation (e.g. `"Tyler, TX"`)
- `state` — Full state name (e.g. `"Texas"`)
- `county` — Primary county or service basin (e.g. `"Smith County"`)
- `phoneNumber`, `email`, `streetAddress`
- `officeHours`, `emergencyHours`, `timezone` (IANA format, e.g. `"America/Chicago"`)

## 2. Update Service Areas & Verify ZIP Codes

Edit the `serviceAreas` array. Each entry includes:

- `name`, `zipCodes`, `etaMinutes`, `insight`, `mapX` (`0–100`), `mapY` (`0–100`), and optional `station`
- **Verify every ZIP code and ETA** with the client before going live.

## 3. Set Real Optional Trust & Stats (Never Invent Facts)

Leave any unverified optional field empty (`""`, `undefined`, or `[]`)—the UI automatically hides empty blocks:

- `yearsInBusiness`, `foundedYear`, `tanksPumped`, `crewCount`, `avgEmergencyEtaMinutes`
- `licenseNumber` (only add the real state license/registration ID)
- `insuranceCoverage` (e.g. `"$2M General Liability & Workers’ Comp"`)
- `founderName`
- `complianceBadges` (e.g. `["State Registered Septic Contractor"]` — never claim certifications unless verified)
- `stateNote` (optional short local soil/groundwater sentence shown in the Tank Sizing Calculator)
- `socialLinks` (`facebook`, `instagram`, `googleBusiness`, `yelp`)

## 4. Replace Reviews & Google Rating

- Update `googleRating`, `reviewCount`, and `googleReviewsUrl` (leave `googleRating` empty to hide the star strip).
- Replace `reviews` with the client's real Google reviews (or set `reviews: []` to hide the reviews section).

## 5. Swap Local Photos (`public/images/`)

- Drop optimized **WebP images under 150 KB each** into `/public/images/`.
- Point `photos.hero`, `photos.about`, `photos.clean`, `photos.camera`, and `photos.gallery[]` to those paths (e.g. `"/images/fleet.webp"`).
- Any empty `src: ""` slot cleanly falls back to a neutral illustrated placeholder.
- The favicon (`app/icon.tsx`) and OpenGraph share card (`app/opengraph-image.tsx`) update automatically from `clientConfig.ts`.

## 6. Switch From Demo Mode to Production

- Keep `demoMode: true` while sending preview links to prospects (enables the top preview ribbon, `noindex, nofollow` robots tags, sample captions, and client-side demo confirmation notes).
- Before launch:
  1. Set `demoMode: false`.
  2. Connect form/assistant submissions to the client's CRM, email, or webhook handler if desired.
  3. Review `/privacy` and `/terms` copy with the client.

## 7. Verify Zero Hardcoded Leftovers & Build Cleanly

```bash
npm test
npm run lint
npm run build
```

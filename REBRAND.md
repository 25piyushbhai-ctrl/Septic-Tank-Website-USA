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

- `name`, `zipCodes`, `insight`, `mapX` (`0–100`), `mapY` (`0–100`), and optional `etaMinutes` and `station`
- **Verify every ZIP code and ETA** with the client before going live.

## 3. Set Real Optional Trust & Stats (Never Invent Facts)

Leave any unverified optional field empty (`""`, `undefined`, or `[]`)—the UI automatically hides empty blocks:

- `yearsInBusiness`, `foundedYear`, `tanksPumped`, `crewCount`, `avgEmergencyEtaMinutes`
- `licenseNumber` (only add the real state license/registration ID)
- `insuranceCoverage` (e.g. `"$2M General Liability & Workers’ Comp"`)
- `founderName`
- `complianceBadges` (e.g. `["State Registered Septic Contractor"]` — never claim certifications unless verified)
- `stateNote` (optional local context shown beneath the FAQ)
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

- Keep `demoMode: true` while sending preview links to prospects (enables the top preview ribbon, `noindex, nofollow` robots tags, and illustrative-photo captions).
- Before launch:
  1. Set `demoMode: false`.
  2. Verify the services, hours, contact details, and every claim with the client.
  3. Provide and review business-specific `/privacy` and `/terms` policies before publication.

## 7. Verify Zero Hardcoded Leftovers & Build Cleanly

```bash
npm test
npm run lint
npm run build
```

## Prospect personalization (five steps)

1. Enter the prospect's exact business name.
2. Replace the phone number with their verified number.
3. Enter their verified business address.
4. Add their real Google rating and at least three real reviews, with permission (otherwise leave blank).
5. Replace the illustrative images with their own photos and accurate captions.

## Pin placement and image preparation

The contact map is a **stylized diagram**, not a geographic map. `mapX` is the horizontal percentage from the left edge and `mapY` is the vertical percentage from the top (0–100). Place nearby communities proportionally, keep pins comfortably inside the edges (roughly 15–85), and check for label overlap at mobile widths. `etaMinutes` and `station` are optional; only enter verified values. Verify ZIP codes, service areas and all area descriptions.

Use WebP files under 150 KB: hero at most 1600 px wide and all other images at most 1200 px. Set `photos.hero`, `about`, `clean`, `camera`, `pumpout`, `drainField`, the corresponding `photos.alt` descriptions, and each gallery slot. The default gallery uses distinct crops of the truck and riser to avoid displaying the identical file twice on the home page. Use descriptive titles/captions, and check the crop and subject position on mobile. Empty photo paths display placeholders; remove gallery entries you do not need.

Set `enabledServices` to only services the company actually offers. Optional `guarantees`, `serviceWarranties` (keyed by service ID), `paymentMethods`, `complianceBadges`, `maintenancePlan`, `faqs`, `socialLinks`, and `googleReviewsUrl` are configured in the same file. Populate claims only after verification. `stateNote` is optional and appears beneath the FAQs.

This is a front-end-only preview: the contact/help controls do not submit a booking or dispatch request. Call and email links open the visitor's own phone or email app. Provide business-specific legal policies and verify hours, services, and all content before publication.

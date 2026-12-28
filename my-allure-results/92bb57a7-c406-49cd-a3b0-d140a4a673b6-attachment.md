# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\login.feature.spec.js >> RouteIQ Login and Operations Dashboard launch >> Valid user launches Operations Dashboard >> Example #1
- Location: .features-gen\features\login.feature.spec.js:13:9

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /dashboard/
Received string:  "https://dpi2n8geyjp6x.cloudfront.net/auth/onboarding/fleet"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    8 × locator resolved to <html lang="en" data-theme="dark">…</html>
      - unexpected value "https://dpi2n8geyjp6x.cloudfront.net/auth/selecthub"
    5 × locator resolved to <html lang="en" data-theme="dark">…</html>
      - unexpected value "https://dpi2n8geyjp6x.cloudfront.net/auth/onboarding/fleet"

```

```yaml
- main:
  - region "Notifications Alt+T"
  - link:
    - /url: /auth/login
    - img
    - img
  - navigation:
    - link "Profile":
      - /url: /auth/onboarding
    - link "Fleet":
      - /url: /auth/onboarding/fleet
    - link "Territories":
      - /url: /auth/onboarding/territories
    - link "Integrations":
      - /url: /auth/onboarding/integrations
  - link "Save and exit":
    - /url: /auth
  - img
  - region "Notifications Alt+T"
  - main:
    - complementary:
      - text: Setup progress 2 / 4
      - list:
        - listitem:
          - text: ✓
          - heading "Organization & branches" [level=4]
          - paragraph: Shree Freight Logistics Pvt Ltd
        - listitem:
          - text: "2"
          - heading "Fleet & vehicles" [level=4]
          - paragraph: Vehicle types, registration & load
          - text: ➔ CURRENT STEP
        - listitem:
          - text: "3"
          - heading "Users & roles" [level=4]
          - paragraph: Dispatchers, fleet admins & driver assignments
        - listitem:
          - text: "4"
          - heading "Roles & Permission" [level=4]
          - paragraph: Dispatchers
      - img
      - paragraph: Need Privisional help?
      - text: Contact
      - link "onboard@routeiq.com":
        - /url: mailto:onboard@routeiq.com
      - text: or Ping regional support desk.
    - heading "Configure your fleet & vehicles" [level=2]
    - paragraph: Add operational vehicles, payload limits, and telematics profiles.
    - paragraph: FLEET OPERAIONAL TIER
    - button "20-35 Vehicles"
    - button "36-50 Vehicles"
    - button "Custom Fleet"
    - paragraph: Configured Starter Vehicles
    - text: 3 OF 32 SEEDED
    - button "Add vehicle"
    - button "Bulk Import"
    - table:
      - rowgroup:
        - row "Reg. plate Model & payload Fuel Type Body type Telematics Actions":
          - columnheader "Reg. plate"
          - columnheader "Model & payload"
          - columnheader "Fuel Type"
          - columnheader "Body type"
          - columnheader "Telematics"
          - columnheader "Actions"
      - rowgroup:
        - row "IND vehicle registration mark MH-04-JK-5514 Eicher Pro 2051 (20 kg) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark MH-04-JK-5514":
            - img "IND vehicle registration mark": IND
            - text: MH-04-JK-5514
          - cell "Eicher Pro 2051 (20 kg)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-89-KL-7829 Maximo (2 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-89-KL-7829":
            - img "IND vehicle registration mark": IND
            - text: TN-89-KL-7829
          - cell "Maximo (2 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-09-JK-9845 Tata ACE (3 Ton) CNG Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-09-JK-9845":
            - img "IND vehicle registration mark": IND
            - text: TN-09-JK-9845
          - cell "Tata ACE (3 Ton)"
          - cell "CNG"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-76-LK-8829 ueyue@#@ (2 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-76-LK-8829":
            - img "IND vehicle registration mark": IND
            - text: TN-76-LK-8829
          - cell "ueyue@#@ (2 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-80-KL-0922 77585443 (1 Ton) CNG Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-80-KL-0922":
            - img "IND vehicle registration mark": IND
            - text: TN-80-KL-0922
          - cell "77585443 (1 Ton)"
          - cell "CNG"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-18-KL-0920 Mini truck (999.999 Ton) CNG Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-18-KL-0920":
            - img "IND vehicle registration mark": IND
            - text: TN-18-KL-0920
          - cell "Mini truck (999.999 Ton)"
          - cell "CNG"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-17 Mini truck (1.3 Ton) CNG Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-17":
            - img "IND vehicle registration mark": IND
            - text: TN-17
          - cell "Mini truck (1.3 Ton)"
          - cell "CNG"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-09-UI-6887 123456 (2 Ton) Diesel Tanker III OBD-II":
          - cell "IND vehicle registration mark TN-09-UI-6887":
            - img "IND vehicle registration mark": IND
            - text: TN-09-UI-6887
          - cell "123456 (2 Ton)"
          - cell "Diesel"
          - cell "Tanker"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-55-KG-9393 Tata Heavy (2.9 Ton) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-55-KG-9393":
            - img "IND vehicle registration mark": IND
            - text: TN-55-KG-9393
          - cell "Tata Heavy (2.9 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-99-TG-9055 Tata ace (1 Ton) CNG Refrigerated III OBD-II":
          - cell "IND vehicle registration mark TN-99-TG-9055":
            - img "IND vehicle registration mark": IND
            - text: TN-99-TG-9055
          - cell "Tata ace (1 Ton)"
          - cell "CNG"
          - cell "Refrigerated"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-93-HU-9020 Suzuki pro xl (4 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-93-HU-9020":
            - img "IND vehicle registration mark": IND
            - text: TN-93-HU-9020
          - cell "Suzuki pro xl (4 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-71-NG-2313 Tata classic (3.5 Ton) EV Tanker ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-71-NG-2313":
            - img "IND vehicle registration mark": IND
            - text: TN-71-NG-2313
          - cell "Tata classic (3.5 Ton)"
          - cell "EV"
          - cell "Tanker"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-05-GH-3032 Eicher (3 Ton) CNG Refrigerated ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-05-GH-3032":
            - img "IND vehicle registration mark": IND
            - text: TN-05-GH-3032
          - cell "Eicher (3 Ton)"
          - cell "CNG"
          - cell "Refrigerated"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-55-JB-0839 Tata Heavy (2.9 Ton) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-55-JB-0839":
            - img "IND vehicle registration mark": IND
            - text: TN-55-JB-0839
          - cell "Tata Heavy (2.9 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-56-DR-9231 Tata maxi (3 Ton) CNG Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-56-DR-9231":
            - img "IND vehicle registration mark": IND
            - text: TN-56-DR-9231
          - cell "Tata maxi (3 Ton)"
          - cell "CNG"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-77-KG-8349 Tata XL (2.4 Ton) CNG Tanker III OBD-II":
          - cell "IND vehicle registration mark TN-77-KG-8349":
            - img "IND vehicle registration mark": IND
            - text: TN-77-KG-8349
          - cell "Tata XL (2.4 Ton)"
          - cell "CNG"
          - cell "Tanker"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-93-HU-3292 Suzuki pro xl (4 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-93-HU-3292":
            - img "IND vehicle registration mark": IND
            - text: TN-93-HU-3292
          - cell "Suzuki pro xl (4 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-07-BG-8900 Toyoto hilux (1.3 Ton) CNG Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-07-BG-8900":
            - img "IND vehicle registration mark": IND
            - text: TN-07-BG-8900
          - cell "Toyoto hilux (1.3 Ton)"
          - cell "CNG"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-06-PL-8946 Mahindra XL (2 Ton) EV Tanker III OBD-II":
          - cell "IND vehicle registration mark TN-06-PL-8946":
            - img "IND vehicle registration mark": IND
            - text: TN-06-PL-8946
          - cell "Mahindra XL (2 Ton)"
          - cell "EV"
          - cell "Tanker"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-94-TG-3298 Tata ace (1 Ton) CNG Refrigerated III OBD-II":
          - cell "IND vehicle registration mark TN-94-TG-3298":
            - img "IND vehicle registration mark": IND
            - text: TN-94-TG-3298
          - cell "Tata ace (1 Ton)"
          - cell "CNG"
          - cell "Refrigerated"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-91-KH-0201 Tata maximo (1.5 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-91-KH-0201":
            - img "IND vehicle registration mark": IND
            - text: TN-91-KH-0201
          - cell "Tata maximo (1.5 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN09CH8865 TataAce2026 (200 kg) Diesel Open Body III OBD-II":
          - cell "IND vehicle registration mark TN09CH8865":
            - img "IND vehicle registration mark": IND
            - text: TN09CH8865
          - cell "TataAce2026 (200 kg)"
          - cell "Diesel"
          - cell "Open Body"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN09CH8765 TataAce2026 (100 kg) CNG Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN09CH8765":
            - img "IND vehicle registration mark": IND
            - text: TN09CH8765
          - cell "TataAce2026 (100 kg)"
          - cell "CNG"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-09-JK-3422 Mini truck (1.3 Ton) CNG Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-09-JK-3422":
            - img "IND vehicle registration mark": IND
            - text: TN-09-JK-3422
          - cell "Mini truck (1.3 Ton)"
          - cell "CNG"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-06-MH-5868 Tata Ace Gold (80 kg) CNG Flatbed III OBD-II":
          - cell "IND vehicle registration mark TN-06-MH-5868":
            - img "IND vehicle registration mark": IND
            - text: TN-06-MH-5868
          - cell "Tata Ace Gold (80 kg)"
          - cell "CNG"
          - cell "Flatbed"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark KL-30-HJ-3913 Eicher max (40 kg) Diesel Open Body III OBD-II":
          - cell "IND vehicle registration mark KL-30-HJ-3913":
            - img "IND vehicle registration mark": IND
            - text: KL-30-HJ-3913
          - cell "Eicher max (40 kg)"
          - cell "Diesel"
          - cell "Open Body"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark MH-89-UH-9076 Eicher Pro (100 kg) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark MH-89-UH-9076":
            - img "IND vehicle registration mark": IND
            - text: MH-89-UH-9076
          - cell "Eicher Pro (100 kg)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN1AB1239 Tata Ace Gold (1.5 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN1AB1239":
            - img "IND vehicle registration mark": IND
            - text: TN1AB1239
          - cell "Tata Ace Gold (1.5 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN91AB1239 Tata Ace Gold (1.5 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN91AB1239":
            - img "IND vehicle registration mark": IND
            - text: TN91AB1239
          - cell "Tata Ace Gold (1.5 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN9AB1239 Tata Ace Gold (1.5 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN9AB1239":
            - img "IND vehicle registration mark": IND
            - text: TN9AB1239
          - cell "Tata Ace Gold (1.5 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN09AB1139 Tata Ace Gold (1.5 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN09AB1139":
            - img "IND vehicle registration mark": IND
            - text: TN09AB1139
          - cell "Tata Ace Gold (1.5 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN09AB1239 Tata Ace Gold (1.5 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN09AB1239":
            - img "IND vehicle registration mark": IND
            - text: TN09AB1239
          - cell "Tata Ace Gold (1.5 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-05-KL-9202 Eicher pro (15 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-05-KL-9202":
            - img "IND vehicle registration mark": IND
            - text: TN-05-KL-9202
          - cell "Eicher pro (15 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-92-YT-8883 Tata mini (15 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-92-YT-8883":
            - img "IND vehicle registration mark": IND
            - text: TN-92-YT-8883
          - cell "Tata mini (15 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-90-HJ-4224 56890987654324500000 (2 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-90-HJ-4224":
            - img "IND vehicle registration mark": IND
            - text: TN-90-HJ-4224
          - cell "56890987654324500000 (2 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark NB--YE Tata ace (2.4 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark NB--YE":
            - img "IND vehicle registration mark": IND
            - text: NB--YE
          - cell "Tata ace (2.4 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-31 Tata mini (2.4 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-31":
            - img "IND vehicle registration mark": IND
            - text: TN-31
          - cell "Tata mini (2.4 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-86 ytuyeyuielyyeeyey (20 kg) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-86":
            - img "IND vehicle registration mark": IND
            - text: TN-86
          - cell "ytuyeyuielyyeeyey (20 kg)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark MH-04-JK-5583 Eicher Pro 2051 (20 kg) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark MH-04-JK-5583":
            - img "IND vehicle registration mark": IND
            - text: MH-04-JK-5583
          - cell "Eicher Pro 2051 (20 kg)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-59-BM-8888 Tata maximo (2 Ton) CNG Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-59-BM-8888":
            - img "IND vehicle registration mark": IND
            - text: TN-59-BM-8888
          - cell "Tata maximo (2 Ton)"
          - cell "CNG"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-34-BM-9399 Tata maximo (2 Ton) CNG Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-34-BM-9399":
            - img "IND vehicle registration mark": IND
            - text: TN-34-BM-9399
          - cell "Tata maximo (2 Ton)"
          - cell "CNG"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-67-LK-8829 Tata nitro (2 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-67-LK-8829":
            - img "IND vehicle registration mark": IND
            - text: TN-67-LK-8829
          - cell "Tata nitro (2 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark MH-04-JK-5556 Eicher Pro 2052 (30 kg) CNG Refrigerated III OBD-II":
          - cell "IND vehicle registration mark MH-04-JK-5556":
            - img "IND vehicle registration mark": IND
            - text: MH-04-JK-5556
          - cell "Eicher Pro 2052 (30 kg)"
          - cell "CNG"
          - cell "Refrigerated"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark MH-04-JK Eicher Pro 2051 (20 kg) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark MH-04-JK":
            - img "IND vehicle registration mark": IND
            - text: MH-04-JK
          - cell "Eicher Pro 2051 (20 kg)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark AB--EF Eicher Pro 2051 (20 kg) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark AB--EF":
            - img "IND vehicle registration mark": IND
            - text: AB--EF
          - cell "Eicher Pro 2051 (20 kg)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark -34-5 Eicher Pro 2051 (20 kg) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark -34-5":
            - img "IND vehicle registration mark": IND
            - text: "-34-5"
          - cell "Eicher Pro 2051 (20 kg)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark MH-04-JK-5560 Eicher Pro 2051 (20 kg) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark MH-04-JK-5560":
            - img "IND vehicle registration mark": IND
            - text: MH-04-JK-5560
          - cell "Eicher Pro 2051 (20 kg)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark MH-04-JK-554 Eicher Pro 2051 (20 kg) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark MH-04-JK-554":
            - img "IND vehicle registration mark": IND
            - text: MH-04-JK-554
          - cell "Eicher Pro 2051 (20 kg)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark MH-04-JK-5542 Eicher Pro 2051 (20 kg) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark MH-04-JK-5542":
            - img "IND vehicle registration mark": IND
            - text: MH-04-JK-5542
          - cell "Eicher Pro 2051 (20 kg)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark MH-04-JK-5541 Eicher Pro 2051 (20 kg) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark MH-04-JK-5541":
            - img "IND vehicle registration mark": IND
            - text: MH-04-JK-5541
          - cell "Eicher Pro 2051 (20 kg)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark MH-04-JK-5533 Eicher Pro 2051 (20 kg) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark MH-04-JK-5533":
            - img "IND vehicle registration mark": IND
            - text: MH-04-JK-5533
          - cell "Eicher Pro 2051 (20 kg)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark MH-04-JK-5532 Eicher Pro 2051 (20 kg) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark MH-04-JK-5532":
            - img "IND vehicle registration mark": IND
            - text: MH-04-JK-5532
          - cell "Eicher Pro 2051 (20 kg)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark MH-04-JK-5531 Eicher Pro 2051 (20 kg) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark MH-04-JK-5531":
            - img "IND vehicle registration mark": IND
            - text: MH-04-JK-5531
          - cell "Eicher Pro 2051 (20 kg)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark MH-04-JK-5525 Eicher Pro 2051 (20 kg) Diesel Tanker III OBD-II":
          - cell "IND vehicle registration mark MH-04-JK-5525":
            - img "IND vehicle registration mark": IND
            - text: MH-04-JK-5525
          - cell "Eicher Pro 2051 (20 kg)"
          - cell "Diesel"
          - cell "Tanker"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark MH-04-JK-552 Eicher Pro 2051 (20 kg) Diesel Flatbed III OBD-II":
          - cell "IND vehicle registration mark MH-04-JK-552":
            - img "IND vehicle registration mark": IND
            - text: MH-04-JK-552
          - cell "Eicher Pro 2051 (20 kg)"
          - cell "Diesel"
          - cell "Flatbed"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark MH-04-JK-5523 Eicher Pro 2051 (20 kg) Diesel Open Body III OBD-II":
          - cell "IND vehicle registration mark MH-04-JK-5523":
            - img "IND vehicle registration mark": IND
            - text: MH-04-JK-5523
          - cell "Eicher Pro 2051 (20 kg)"
          - cell "Diesel"
          - cell "Open Body"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-71-NG-9340 Tata classic (3.5 Ton) EV Tanker ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-71-NG-9340":
            - img "IND vehicle registration mark": IND
            - text: TN-71-NG-9340
          - cell "Tata classic (3.5 Ton)"
          - cell "EV"
          - cell "Tanker"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-67-GH-3032 Eicher (3 Ton) CNG Refrigerated ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-67-GH-3032":
            - img "IND vehicle registration mark": IND
            - text: TN-67-GH-3032
          - cell "Eicher (3 Ton)"
          - cell "CNG"
          - cell "Refrigerated"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-55-JB-0302 Tata Heavy (2.9 Ton) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-55-JB-0302":
            - img "IND vehicle registration mark": IND
            - text: TN-55-JB-0302
          - cell "Tata Heavy (2.9 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-51-AD-9931 Eicher pro (1.8 Ton) CNG Refrigerated ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-51-AD-9931":
            - img "IND vehicle registration mark": IND
            - text: TN-51-AD-9931
          - cell "Eicher pro (1.8 Ton)"
          - cell "CNG"
          - cell "Refrigerated"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-98-DF-2929 Tata Gold (2 Ton) Diesel Tanker III OBD-II":
          - cell "IND vehicle registration mark TN-98-DF-2929":
            - img "IND vehicle registration mark": IND
            - text: TN-98-DF-2929
          - cell "Tata Gold (2 Ton)"
          - cell "Diesel"
          - cell "Tanker"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-07-BG-8920 Toyoto hilux (1.3 Ton) CNG Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-07-BG-8920":
            - img "IND vehicle registration mark": IND
            - text: TN-07-BG-8920
          - cell "Toyoto hilux (1.3 Ton)"
          - cell "CNG"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-06-PL-8942 Mahindra XL (2 Ton) EV Tanker III OBD-II":
          - cell "IND vehicle registration mark TN-06-PL-8942":
            - img "IND vehicle registration mark": IND
            - text: TN-06-PL-8942
          - cell "Mahindra XL (2 Ton)"
          - cell "EV"
          - cell "Tanker"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-94-TG-3290 Tata ace (1 Ton) CNG Refrigerated III OBD-II":
          - cell "IND vehicle registration mark TN-94-TG-3290":
            - img "IND vehicle registration mark": IND
            - text: TN-94-TG-3290
          - cell "Tata ace (1 Ton)"
          - cell "CNG"
          - cell "Refrigerated"
          - cell "III OBD-II"
          - cell:
            - button
    - paragraph: Need to update batch rosters? Supports CSV. XLSX or telemtrics exports.
    - button "Download fleet template.csv"
    - img
    - paragraph: Default Dispatch Constraints
    - text: Max stops per route
    - textbox "Max stops per route Recommended limit for Mumbai traffic": "9"
    - text: Recommended limit for Mumbai traffic Default start origin
    - textbox "Default start origin Main mornign dispatch yard": Kanchipuran
    - text: Main mornign dispatch yard Service duration buffer
    - textbox "Service duration buffer Unloading & signature SLA buffer": "500"
    - text: Unloading & signature SLA buffer
    - img
    - text: Auto-sync telematics profiles
    - paragraph: Fleet protocals will sync live Odometer & GPS coordinates into dispatch tables.
    - checkbox [checked]
    - button "Back"
    - text: Step 2 of 4
    - button "Continue to Users & Roles"
  - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
  - link "Privacy":
    - /url: "#privacy"
  - text: ·
  - link "Terms":
    - /url: "#terms"
```

# Test source

```ts
  1  | import { createBdd } from "playwright-bdd";
  2  | import { LoginPage } from "../pages/LoginPage";
  3  | import {test,expect} from '@playwright/test'
  4  | 
  5  | 
  6  | const { Given, When, Then, Before } = createBdd();
  7  | 
  8  | /** @type {LoginPage} */
  9  | let loginPage;
  10 | 
  11 | Before(async ({ page }) => {
  12 |   loginPage = new LoginPage(page);
  13 | });
  14 | 
  15 | When ("user logout if dashboard is shown", async() =>{
  16 | await loginPage.logoutifonDashboard();
  17 | });
  18 | 
  19 | Given("user is on the RouteIQ login page", async () => {
  20 |   await loginPage.navigateToLoginPage();
  21 | });
  22 | 
  23 | When ("user enters valid organization code {string}" , async ({}, orgcode)=> {
  24 | await loginPage.enterorgcode(orgcode);
  25 | });
  26 | 
  27 | When("user enters the valid email {string}", async ({}, email) => {
  28 |   await loginPage.enterworkEmail(email);
  29 |   
  30 | });
  31 | 
  32 | When("user enters the valid password {string}",async ({}, password)=>{
  33 | await loginPage.enterPassword(password);
  34 | });
  35 | 
  36 | Then("user clicks the Sign-in button", async () => {
  37 |   await loginPage.clickLoginButton();
  38 | });
  39 | 
  40 | Then ("hub selection page should be displayed", async()=> {
  41 |   await expect(loginPage.page).toHaveURL(/selecthub/);
  42 |   await expect(loginPage.hubheading).toBeVisible();
  43 | });
  44 | 
  45 | When ("user selects the valid hub {string}" ,async({} , hub)=>{
  46 |   await loginPage.clickbhiwandi();
  47 | });
  48 | 
  49 | When ("user clicks on Launch Operations Dashboard button" ,async()=>{
  50 |   await loginPage.clicklauchdashboard();
  51 | });
  52 | 
  53 | Then ("operations dashboard page should be displayed",async()=>{
> 54 |   await expect(loginPage.page).toHaveURL(/dashboard/);
     |                                ^ Error: expect(page).toHaveURL(expected) failed
  55 | 
  56 |   });
  57 | 
  58 |   When ("selected hub {string} should be shown on the dashboard",async ({},hub)=>{
  59 |      await expect(loginPage.bhiwandi).toBeVisible();
  60 |   })
  61 | 
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\onboarding.feature.spec.js >> Onboarding - Organization and Branches >> Enter invalid organization and hub  details >> Example #8
- Location: .features-gen\features\onboarding.feature.spec.js:121:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Enter a valid postal code (e.g. 600069)').first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Enter a valid postal code (e.g. 600069)').first() with timeout 5000ms
  - waiting for getByText('Enter a valid postal code (e.g. 600069)').first()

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
        - row "IND vehicle registration mark TN-10-ZZ-5782 Tata ACE (1 Ton) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-10-ZZ-5782":
            - img "IND vehicle registration mark": IND
            - text: TN-10-ZZ-5782
          - cell "Tata ACE (1 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-10-ZZ-3515 Tata ACE (1 Ton) CNG Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-10-ZZ-3515":
            - img "IND vehicle registration mark": IND
            - text: TN-10-ZZ-3515
          - cell "Tata ACE (1 Ton)"
          - cell "CNG"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-10-ZZ-9894 Tata ACE (1 Ton) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-10-ZZ-9894":
            - img "IND vehicle registration mark": IND
            - text: TN-10-ZZ-9894
          - cell "Tata ACE (1 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-10-ZZ-6600 11232221221 (1 Ton) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-10-ZZ-6600":
            - img "IND vehicle registration mark": IND
            - text: TN-10-ZZ-6600
          - cell "11232221221 (1 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-10-ZZ-8051 @&@ (1 Ton) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-10-ZZ-8051":
            - img "IND vehicle registration mark": IND
            - text: TN-10-ZZ-8051
          - cell "@&@ (1 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-93-CK-7528 Tata Ace (2.5 Ton) CNG Open Body CELLULAR":
          - cell "IND vehicle registration mark TN-93-CK-7528":
            - img "IND vehicle registration mark": IND
            - text: TN-93-CK-7528
          - cell "Tata Ace (2.5 Ton)"
          - cell "CNG"
          - cell "Open Body"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark TN-10-ZZ-4343 Tata ACE (1 Ton) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-10-ZZ-4343":
            - img "IND vehicle registration mark": IND
            - text: TN-10-ZZ-4343
          - cell "Tata ACE (1 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-10-ZZ-0453 Tata ACE (1 Ton) EV Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-10-ZZ-0453":
            - img "IND vehicle registration mark": IND
            - text: TN-10-ZZ-0453
          - cell "Tata ACE (1 Ton)"
          - cell "EV"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-10-ZZ-6614 Tata ACE (1 Ton) CNG Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-10-ZZ-6614":
            - img "IND vehicle registration mark": IND
            - text: TN-10-ZZ-6614
          - cell "Tata ACE (1 Ton)"
          - cell "CNG"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-10-ZZ-2665 Tata ACE (1 Ton) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-10-ZZ-2665":
            - img "IND vehicle registration mark": IND
            - text: TN-10-ZZ-2665
          - cell "Tata ACE (1 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-10-ZZ-8185 11232221221 (1 Ton) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-10-ZZ-8185":
            - img "IND vehicle registration mark": IND
            - text: TN-10-ZZ-8185
          - cell "11232221221 (1 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-10-ZZ-9377 @&@ (1 Ton) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-10-ZZ-9377":
            - img "IND vehicle registration mark": IND
            - text: TN-10-ZZ-9377
          - cell "@&@ (1 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-10-ZZ-8291 Tata ACE (1 Ton) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-10-ZZ-8291":
            - img "IND vehicle registration mark": IND
            - text: TN-10-ZZ-8291
          - cell "Tata ACE (1 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-10-ZZ-1651 11232221221 (1 Ton) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-10-ZZ-1651":
            - img "IND vehicle registration mark": IND
            - text: TN-10-ZZ-1651
          - cell "11232221221 (1 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-10-ZZ-2979 @&@ (1 Ton) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-10-ZZ-2979":
            - img "IND vehicle registration mark": IND
            - text: TN-10-ZZ-2979
          - cell "@&@ (1 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-21-IG-3190 Tata Ace (2.5 Ton) CNG Open Body CELLULAR":
          - cell "IND vehicle registration mark TN-21-IG-3190":
            - img "IND vehicle registration mark": IND
            - text: TN-21-IG-3190
          - cell "Tata Ace (2.5 Ton)"
          - cell "CNG"
          - cell "Open Body"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark TN-01-DB-7177 Tata Ace (2.5 Ton) CNG Open Body CELLULAR":
          - cell "IND vehicle registration mark TN-01-DB-7177":
            - img "IND vehicle registration mark": IND
            - text: TN-01-DB-7177
          - cell "Tata Ace (2.5 Ton)"
          - cell "CNG"
          - cell "Open Body"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark TN-80-XQ-5103 Tata Ace (2.5 Ton) CNG Open Body CELLULAR":
          - cell "IND vehicle registration mark TN-80-XQ-5103":
            - img "IND vehicle registration mark": IND
            - text: TN-80-XQ-5103
          - cell "Tata Ace (2.5 Ton)"
          - cell "CNG"
          - cell "Open Body"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark TN-82-LF-5711 Tata Ace (2.5 Ton) CNG Open Body CELLULAR":
          - cell "IND vehicle registration mark TN-82-LF-5711":
            - img "IND vehicle registration mark": IND
            - text: TN-82-LF-5711
          - cell "Tata Ace (2.5 Ton)"
          - cell "CNG"
          - cell "Open Body"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark TN-73-IL-7245 Tata Ace (2.5 Ton) CNG Open Body CELLULAR":
          - cell "IND vehicle registration mark TN-73-IL-7245":
            - img "IND vehicle registration mark": IND
            - text: TN-73-IL-7245
          - cell "Tata Ace (2.5 Ton)"
          - cell "CNG"
          - cell "Open Body"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark TN-55-QI-8542 Tata Ace (2.5 Ton) CNG Open Body CELLULAR":
          - cell "IND vehicle registration mark TN-55-QI-8542":
            - img "IND vehicle registration mark": IND
            - text: TN-55-QI-8542
          - cell "Tata Ace (2.5 Ton)"
          - cell "CNG"
          - cell "Open Body"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark TN-26-HX-8611 Tata Ace (2.5 Ton) CNG Open Body CELLULAR":
          - cell "IND vehicle registration mark TN-26-HX-8611":
            - img "IND vehicle registration mark": IND
            - text: TN-26-HX-8611
          - cell "Tata Ace (2.5 Ton)"
          - cell "CNG"
          - cell "Open Body"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark TN-46-BP-1811 Tata Ace (2.5 Ton) CNG Open Body CELLULAR":
          - cell "IND vehicle registration mark TN-46-BP-1811":
            - img "IND vehicle registration mark": IND
            - text: TN-46-BP-1811
          - cell "Tata Ace (2.5 Ton)"
          - cell "CNG"
          - cell "Open Body"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark TN-70-BA-2017 Tata Ace (2.5 Ton) CNG Open Body CELLULAR":
          - cell "IND vehicle registration mark TN-70-BA-2017":
            - img "IND vehicle registration mark": IND
            - text: TN-70-BA-2017
          - cell "Tata Ace (2.5 Ton)"
          - cell "CNG"
          - cell "Open Body"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark TN-64-GY-8773 Tata Ace (2.5 Ton) CNG Open Body CELLULAR":
          - cell "IND vehicle registration mark TN-64-GY-8773":
            - img "IND vehicle registration mark": IND
            - text: TN-64-GY-8773
          - cell "Tata Ace (2.5 Ton)"
          - cell "CNG"
          - cell "Open Body"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark TN-64-LF-8369 Tata Ace (2.5 Ton) CNG Open Body CELLULAR":
          - cell "IND vehicle registration mark TN-64-LF-8369":
            - img "IND vehicle registration mark": IND
            - text: TN-64-LF-8369
          - cell "Tata Ace (2.5 Ton)"
          - cell "CNG"
          - cell "Open Body"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark TN-88-AT-5756 Tata Ace (2.5 Ton) CNG Open Body CELLULAR":
          - cell "IND vehicle registration mark TN-88-AT-5756":
            - img "IND vehicle registration mark": IND
            - text: TN-88-AT-5756
          - cell "Tata Ace (2.5 Ton)"
          - cell "CNG"
          - cell "Open Body"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark TN-10-ZZ-7743 Tata ACE (1 Ton) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-10-ZZ-7743":
            - img "IND vehicle registration mark": IND
            - text: TN-10-ZZ-7743
          - cell "Tata ACE (1 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-10-ZZ-1107 11232221221 (1 Ton) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-10-ZZ-1107":
            - img "IND vehicle registration mark": IND
            - text: TN-10-ZZ-1107
          - cell "11232221221 (1 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-10-ZZ-2309 @&@ (1 Ton) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-10-ZZ-2309":
            - img "IND vehicle registration mark": IND
            - text: TN-10-ZZ-2309
          - cell "@&@ (1 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-10-ZZ-3096 Tata ACE (1 Ton) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-10-ZZ-3096":
            - img "IND vehicle registration mark": IND
            - text: TN-10-ZZ-3096
          - cell "Tata ACE (1 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-10-ZZ-6833 11232221221 (1 Ton) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-10-ZZ-6833":
            - img "IND vehicle registration mark": IND
            - text: TN-10-ZZ-6833
          - cell "11232221221 (1 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-10-ZZ-8084 @&@ (1 Ton) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-10-ZZ-8084":
            - img "IND vehicle registration mark": IND
            - text: TN-10-ZZ-8084
          - cell "@&@ (1 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-10-KP-9930 Tata Gold (3.5 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-10-KP-9930":
            - img "IND vehicle registration mark": IND
            - text: TN-10-KP-9930
          - cell "Tata Gold (3.5 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-98-OD-0835 A (3.6 Ton) Diesel Refrigerated CELLULAR":
          - cell "IND vehicle registration mark TN-98-OD-0835":
            - img "IND vehicle registration mark": IND
            - text: TN-98-OD-0835
          - cell "A (3.6 Ton)"
          - cell "Diesel"
          - cell "Refrigerated"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark TN-09-BY-2868 qywreqte553562@@@ (3.6 Ton) Diesel Refrigerated CELLULAR":
          - cell "IND vehicle registration mark TN-09-BY-2868":
            - img "IND vehicle registration mark": IND
            - text: TN-09-BY-2868
          - cell "qywreqte553562@@@ (3.6 Ton)"
          - cell "Diesel"
          - cell "Refrigerated"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark TN-26-TR-1304 11232221221 (3.6 Ton) Diesel Refrigerated CELLULAR":
          - cell "IND vehicle registration mark TN-26-TR-1304":
            - img "IND vehicle registration mark": IND
            - text: TN-26-TR-1304
          - cell "11232221221 (3.6 Ton)"
          - cell "Diesel"
          - cell "Refrigerated"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark TN-77-BE-2707 @&@ (3.6 Ton) Diesel Refrigerated CELLULAR":
          - cell "IND vehicle registration mark TN-77-BE-2707":
            - img "IND vehicle registration mark": IND
            - text: TN-77-BE-2707
          - cell "@&@ (3.6 Ton)"
          - cell "Diesel"
          - cell "Refrigerated"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark TN-82-YT-7677 A (2.6 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-82-YT-7677":
            - img "IND vehicle registration mark": IND
            - text: TN-82-YT-7677
          - cell "A (2.6 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-04-LJ-9020 qywreqte553562@##@ (3.6 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-04-LJ-9020":
            - img "IND vehicle registration mark": IND
            - text: TN-04-LJ-9020
          - cell "qywreqte553562@##@ (3.6 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-09-NH-8292 11232221221 (3.5 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-09-NH-8292":
            - img "IND vehicle registration mark": IND
            - text: TN-09-NH-8292
          - cell "11232221221 (3.5 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-90-LK-0010 @#$@ (3.5 Ton) CNG Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-90-LK-0010":
            - img "IND vehicle registration mark": IND
            - text: TN-90-LK-0010
          - cell "@#$@ (3.5 Ton)"
          - cell "CNG"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark HK-00-0099 Tata Sumo (2.9 Ton) Diesel Refrigerated CELLULAR":
          - cell "IND vehicle registration mark HK-00-0099":
            - img "IND vehicle registration mark": IND
            - text: HK-00-0099
          - cell "Tata Sumo (2.9 Ton)"
          - cell "Diesel"
          - cell "Refrigerated"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark HK-00-0000 Tata Sumo (2.9 Ton) Diesel Refrigerated CELLULAR":
          - cell "IND vehicle registration mark HK-00-0000":
            - img "IND vehicle registration mark": IND
            - text: HK-00-0000
          - cell "Tata Sumo (2.9 Ton)"
          - cell "Diesel"
          - cell "Refrigerated"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark TN-77 Tata Sumo (2.9 Ton) Diesel Refrigerated CELLULAR":
          - cell "IND vehicle registration mark TN-77":
            - img "IND vehicle registration mark": IND
            - text: TN-77
          - cell "Tata Sumo (2.9 Ton)"
          - cell "Diesel"
          - cell "Refrigerated"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark TN-09-MK Tata Sumo (2.9 Ton) Diesel Refrigerated CELLULAR":
          - cell "IND vehicle registration mark TN-09-MK":
            - img "IND vehicle registration mark": IND
            - text: TN-09-MK
          - cell "Tata Sumo (2.9 Ton)"
          - cell "Diesel"
          - cell "Refrigerated"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark GH-00-0000 ACE (35 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark GH-00-0000":
            - img "IND vehicle registration mark": IND
            - text: GH-00-0000
          - cell "ACE (35 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-89 Eicher (2.4 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-89":
            - img "IND vehicle registration mark": IND
            - text: TN-89
          - cell "Eicher (2.4 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-09-AB Tata Ace Gold (20 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-09-AB":
            - img "IND vehicle registration mark": IND
            - text: TN-09-AB
          - cell "Tata Ace Gold (20 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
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
        - row "IND vehicle registration mark TN-70-TK-9051 Tata Ace (2.5 Ton) CNG Open Body CELLULAR":
          - cell "IND vehicle registration mark TN-70-TK-9051":
            - img "IND vehicle registration mark": IND
            - text: TN-70-TK-9051
          - cell "Tata Ace (2.5 Ton)"
          - cell "CNG"
          - cell "Open Body"
          - cell "CELLULAR"
          - cell:
            - button
        - row "IND vehicle registration mark TN-46-RX-2913 Tata Ace (2.5 Ton) CNG Open Body ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-46-RX-2913":
            - img "IND vehicle registration mark": IND
            - text: TN-46-RX-2913
          - cell "Tata Ace (2.5 Ton)"
          - cell "CNG"
          - cell "Open Body"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-03-WI-5973 Tata Ace (2.5 Ton) CNG Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-03-WI-5973":
            - img "IND vehicle registration mark": IND
            - text: TN-03-WI-5973
          - cell "Tata Ace (2.5 Ton)"
          - cell "CNG"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-34-AR-1832 Tata Ace (2.5 Ton) CNG Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-34-AR-1832":
            - img "IND vehicle registration mark": IND
            - text: TN-34-AR-1832
          - cell "Tata Ace (2.5 Ton)"
          - cell "CNG"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-89-KN-3932 Tata maximo (400 Ton) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-89-KN-3932":
            - img "IND vehicle registration mark": IND
            - text: TN-89-KN-3932
          - cell "Tata maximo (400 Ton)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-56-JN-1223 Tata sumo (999 Ton) CNG Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-56-JN-1223":
            - img "IND vehicle registration mark": IND
            - text: TN-56-JN-1223
          - cell "Tata sumo (999 Ton)"
          - cell "CNG"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN-99-AK-1349 Tata maximo (200 Ton) CNG Refrigerated III OBD-II":
          - cell "IND vehicle registration mark TN-99-AK-1349":
            - img "IND vehicle registration mark": IND
            - text: TN-99-AK-1349
          - cell "Tata maximo (200 Ton)"
          - cell "CNG"
          - cell "Refrigerated"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark MH-32-780 2029 (20 kg) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark MH-32-780":
            - img "IND vehicle registration mark": IND
            - text: MH-32-780
          - cell "2029 (20 kg)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark MH-32-782 2029 (20 kg) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark MH-32-782":
            - img "IND vehicle registration mark": IND
            - text: MH-32-782
          - cell "2029 (20 kg)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-90-LK-0902 Tata Maximo (2.5 Ton) EV Open Body III OBD-II":
          - cell "IND vehicle registration mark TN-90-LK-0902":
            - img "IND vehicle registration mark": IND
            - text: TN-90-LK-0902
          - cell "Tata Maximo (2.5 Ton)"
          - cell "EV"
          - cell "Open Body"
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
        - row "IND vehicle registration mark TN-76-LK-8829 ueyue@#@ (26 kg) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN-76-LK-8829":
            - img "IND vehicle registration mark": IND
            - text: TN-76-LK-8829
          - cell "ueyue@#@ (26 kg)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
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
  1   |  import {expect} from '@playwright/test'
  2   | import {BasePage} from './BasePage'
  3   | 
  4   | export class OnboardingPage extends BasePage {
  5   |     /** @param {import('@playwright/test').Page} page */
  6   |     constructor(page) {
  7   |         super(page)
  8   |         this.heading = page.getByRole('heading', {name: /set up your organization/i})
  9   |         this.continueButton = page.locator('//button[normalize-space()="Continue"]')
  10  |         this.saveExitButton = page.locator('//a[normalize-space()="Save and exit"]')
  11  |         this.currentStep = page.getByText(/current step/i)
  12  |         this.onboardbutton=page.locator('//a[@href="/auth/onboarding"]')
  13  |         this.orgName = page.locator('//input[@name="orgName"]')
  14  |         this.branchName = this.fieldByLabel('Primary branch name')
  15  |         this.hubCode = this.fieldByLabel('Hub Code')
  16  |         this.address = page.locator('//input[@placeholder="Door No, Street or Area"]')
  17  |         this.city = this.fieldByLabel('City')
  18  |         this.state = page.locator('//input[@name="state"]')
  19  |         this.postalCode = page.locator('//input[@name="postalCode"]')
  20  |         this.timezone = page.locator('//select[@name="timezone"]')
  21  |         this.hours = page.locator('//input[@name="operatingHours"]')
  22  | 
  23  |         
  24  |         this.fields = {
  25  |             'organization name': this.orgName,
  26  |             'primary branch': this.branchName,
  27  |             'hub code': this.hubCode,
  28  |             'depot address': this.address,
  29  |             'city': this.city,
  30  |             'state': this.state,
  31  |             'postal code': this.postalCode,
  32  |             'operating timezone': this.timezone,
  33  |             'operating hours': this.hours,
  34  |         }
  35  |     }
  36  | 
  37  |     fieldByLabel(label, tag = 'input') {
  38  |         return this.page.locator('label')
  39  |             .filter({hasText: new RegExp(`^\\s*${label}`, 'i')})
  40  |             .locator(`xpath=following::${tag}[1]`)
  41  |     }
  42  | 
  43  |     field(name) {
  44  |         const element = this.fields[name.trim().toLowerCase()]
  45  |         if (!element) throw new Error(`Unknown onboarding field: "${name}"`)
  46  |         return element
  47  |     }
  48  | 
  49  |     async verifyPageOpened() {
  50  |         await expect(this.page).toHaveURL(/onboarding/)
  51  |         await expect(this.heading).toBeVisible({timeout: 10000})
  52  |     }
  53  | 
  54  |     async verifyAllFields() {
  55  |         for (const element of new Set(Object.values(this.fields))) {
  56  |             await expect(element).toBeVisible()
  57  |             await expect(element).toBeEnabled()
  58  |         }
  59  |         await expect(this.continueButton).toBeVisible()
  60  |     }
  61  | 
  62  |    //  .env ->  generated value
  63  |     async fillValidDetails() {
  64  |       
  65  |         const data = [
  66  |             ['organization name', 'ONBOARD_ORG_NAME'],
  67  |             ['primary branch', 'ONBOARD_BRANCH'],
  68  |             ['hub code', 'ONBOARD_HUB_CODE'],
  69  |             ['depot address', 'ONBOARD_ADDRESS'],
  70  |             ['city', 'ONBOARD_CITY'],
  71  |             ['state', 'ONBOARD_STATE'],
  72  |             ['postal code', 'ONBOARD_POSTAL'],
  73  |             ['operating hours', 'ONBOARD_HOURS'],
  74  |         ]
  75  |         await this.verifyPageOpened()
  76  |         for (const [name, envKey] of data) {
  77  |             
  78  |             const value = process.env[envKey] 
  79  |             if (!value) throw new Error(`${envKey} is missing in .env`)
  80  |             await this.fillInputField(this.field(name),value)
  81  |         }
  82  |     }
  83  | 
  84  |    
  85  | 
  86  |     
  87  |     async verifyCurrentStep(stepName) {
  88  |         const step=this.page.locator('//*[normalize-space()="'+stepName+'"]/ancestor::div[contains(.,"current step")][1]')
  89  |        await expect(step).toBeVisible();
  90  |     }
  91  | 
  92  |     async verifyStayedOnStep() {
  93  |         await expect(this.page).toHaveURL(/onboarding/i);
  94  |         await expect(this.page.getByText('Step 1 of 4')).toBeVisible();
  95  |     }
  96  | 
  97  |     async verifyValidation(message) {
> 98  |         await expect(this.page.getByText(message).first()).toBeVisible()
      |                                                            ^ Error: expect(locator).toBeVisible() failed
  99  |     }
  100 | 
  101 |     async openonboarding(){
  102 |         await this.page.waitForURL(/onboarding|dashboard/i);
  103 |         if(/dashboard/i.test(this.page.url())){
  104 |             await this.onboardbutton.click();
  105 |             await this.page.waitForURL(/onboard/i);
  106 |         }
  107 |         await this.heading.waitFor({state:'visible'});
  108 |     }
  109 | 
  110 |     async enterField(field,value){
  111 |         let input=this.page.getByLabel(field);
  112 |         if(field==='Depot Address'){
  113 |             input=this.page.getByText('Depot Address (Street / Line 1)').locator('xpath=following::input[1]');
  114 |         }else if (field==='Operating hours'){
  115 |             input=this.hours;
  116 |         }
  117 |         await this.fillInputField(input,value);
  118 |     }
  119 | 
  120 |     async selectField(field,value){
  121 |        let dropdown;
  122 |        if(/time\s*zone/i.test(field)){
  123 |         dropdown=this.timezone.first();
  124 |        }else {
  125 |         dropdown=this.page.getByText(new RegExp (field,'i')).first().locator('xpath=following::select[1]');
  126 | 
  127 |        }
  128 |        await dropdown.selectOption(value);
  129 |     }
  130 | 
  131 |     async clickContinue(){
  132 |         await this.clickElement(this.continueButton);
  133 |     }
  134 | 
  135 | 
  136 | }
```
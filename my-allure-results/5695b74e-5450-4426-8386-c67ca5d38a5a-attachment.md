# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\fleet.feature.spec.js >> Onboarding - Fleet & Vehicles >> Verify the tier selection >> Example #3
- Location: .features-gen\features\fleet.feature.spec.js:35:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "rgb(40, 100, 237)"
Received: "oklab(0.550505 -0.0254557 -0.214434 / 0.3)"

Call Log:
- Timeout 5000ms exceeded while waiting on the predicate
```

# Page snapshot

```yaml
- main [ref=e3]:
  - generic [ref=e4]:
    - region "Notifications Alt+T"
    - generic [ref=e5]:
      - generic [ref=e6]:
        - link [ref=e7] [cursor=pointer]:
          - /url: /auth/login
        - navigation [ref=e19]:
          - link "Profile" [ref=e20] [cursor=pointer]:
            - /url: /auth/onboarding
          - link "Fleet" [ref=e21] [cursor=pointer]:
            - /url: /auth/onboarding/fleet
          - link "Territories" [ref=e22] [cursor=pointer]:
            - /url: /auth/onboarding/territories
          - link "Integrations" [ref=e23] [cursor=pointer]:
            - /url: /auth/onboarding/integrations
      - link "Save and exit" [ref=e25] [cursor=pointer]:
        - /url: /auth
  - generic [ref=e29]:
    - region "Notifications Alt+T"
    - main [ref=e30]:
      - generic [ref=e31]:
        - complementary [ref=e32]:
          - generic [ref=e33]:
            - generic [ref=e34]:
              - generic [ref=e35]: Setup progress
              - generic [ref=e36]: 2 / 4
            - list [ref=e39]:
              - listitem [ref=e40] [cursor=pointer]:
                - generic [ref=e41]: ✓
                - generic [ref=e42]:
                  - heading "Organization & branches" [level=4] [ref=e43]
                  - paragraph [ref=e44]: Shree Freight Logistics Pvt Ltd
              - listitem [ref=e45] [cursor=pointer]:
                - generic [ref=e46]: "2"
                - generic [ref=e47]:
                  - heading "Fleet & vehicles" [level=4] [ref=e48]
                  - paragraph [ref=e49]: Vehicle types, registration & load
                  - generic [ref=e50]: ➔ CURRENT STEP
              - listitem [ref=e51] [cursor=pointer]:
                - generic [ref=e52]: "3"
                - generic [ref=e53]:
                  - heading "Users & roles" [level=4] [ref=e54]
                  - paragraph [ref=e55]: Dispatchers, fleet admins & driver assignments
              - listitem [ref=e56] [cursor=pointer]:
                - generic [ref=e57]: "4"
                - generic [ref=e58]:
                  - heading "Roles & Permission" [level=4] [ref=e59]
                  - paragraph [ref=e60]: Dispatchers
          - generic [ref=e61]:
            - paragraph [ref=e69]: Need Privisional help?
            - generic [ref=e70]:
              - text: Contact
              - link "onboard@routeiq.com" [ref=e71] [cursor=pointer]:
                - /url: mailto:onboard@routeiq.com
              - text: or Ping regional support desk.
        - generic [ref=e73]:
          - generic [ref=e74]:
            - heading "Configure your fleet & vehicles" [level=2] [ref=e75]
            - paragraph [ref=e76]: Add operational vehicles, payload limits, and telematics profiles.
          - generic [ref=e77]:
            - paragraph [ref=e78]: FLEET OPERAIONAL TIER
            - generic [ref=e79]:
              - button "20-35 Vehicles" [ref=e80] [cursor=pointer]
              - button "36-50 Vehicles" [ref=e87] [cursor=pointer]
              - button "Custom Fleet" [active] [ref=e94] [cursor=pointer]
          - generic [ref=e99]:
            - generic [ref=e100]:
              - paragraph [ref=e101]: Configured Starter Vehicles
              - generic [ref=e102]: 3 OF 32 SEEDED
            - generic [ref=e103]:
              - button "Add vehicle" [ref=e104] [cursor=pointer]
              - button "Bulk Import" [ref=e107] [cursor=pointer]
          - table [ref=e113]:
            - rowgroup [ref=e114]:
              - row [ref=e115]:
                - columnheader "Reg. plate" [ref=e116]
                - columnheader "Model & payload" [ref=e117]
                - columnheader "Fuel Type" [ref=e118]
                - columnheader "Body type" [ref=e119]
                - columnheader "Telematics" [ref=e120]
                - columnheader "Actions" [ref=e121]
            - rowgroup [ref=e122]:
              - row [ref=e123]:
                - cell [ref=e124]:
                  - generic [ref=e126]:
                    - img "IND vehicle registration mark" [ref=e127]:
                      - generic [ref=e136]: IND
                    - text: TN-10-ZZ-6683
                - cell "11232221221 (1 Ton)" [ref=e137]
                - cell "Diesel" [ref=e138]
                - cell "Dry Van" [ref=e139]
                - cell "III OBD-II" [ref=e140]
                - cell [ref=e141]:
                  - button [ref=e142] [cursor=pointer]
              - row [ref=e148]:
                - cell [ref=e149]:
                  - generic [ref=e151]:
                    - img "IND vehicle registration mark" [ref=e152]:
                      - generic [ref=e161]: IND
                    - text: TN-10-ZZ-5870
                - cell "@&@ (1 Ton)" [ref=e162]
                - cell "Diesel" [ref=e163]
                - cell "Dry Van" [ref=e164]
                - cell "III OBD-II" [ref=e165]
                - cell [ref=e166]:
                  - button [ref=e167] [cursor=pointer]
              - row [ref=e173]:
                - cell [ref=e174]:
                  - generic [ref=e176]:
                    - img "IND vehicle registration mark" [ref=e177]:
                      - generic [ref=e186]: IND
                    - text: TN-10-ZZ-2050
                - cell "Tata ACE (1 Ton)" [ref=e187]
                - cell "Diesel" [ref=e188]
                - cell "Dry Van" [ref=e189]
                - cell "III OBD-II" [ref=e190]
                - cell [ref=e191]:
                  - button [ref=e192] [cursor=pointer]
              - row [ref=e198]:
                - cell [ref=e199]:
                  - generic [ref=e201]:
                    - img "IND vehicle registration mark" [ref=e202]:
                      - generic [ref=e211]: IND
                    - text: TN-10-ZZ-4812
                - cell "Tata ACE (1 Ton)" [ref=e212]
                - cell "EV" [ref=e213]
                - cell "Dry Van" [ref=e214]
                - cell "III OBD-II" [ref=e215]
                - cell [ref=e216]:
                  - button [ref=e217] [cursor=pointer]
              - row [ref=e223]:
                - cell [ref=e224]:
                  - generic [ref=e226]:
                    - img "IND vehicle registration mark" [ref=e227]:
                      - generic [ref=e236]: IND
                    - text: TN-10-ZZ-9300
                - cell "Tata ACE (1 Ton)" [ref=e237]
                - cell "CNG" [ref=e238]
                - cell "Dry Van" [ref=e239]
                - cell "III OBD-II" [ref=e240]
                - cell [ref=e241]:
                  - button [ref=e242] [cursor=pointer]
              - row [ref=e248]:
                - cell [ref=e249]:
                  - generic [ref=e251]:
                    - img "IND vehicle registration mark" [ref=e252]:
                      - generic [ref=e261]: IND
                    - text: TN-10-ZZ-3571
                - cell "Tata ACE (1 Ton)" [ref=e262]
                - cell "Diesel" [ref=e263]
                - cell "Dry Van" [ref=e264]
                - cell "III OBD-II" [ref=e265]
                - cell [ref=e266]:
                  - button [ref=e267] [cursor=pointer]
              - row [ref=e273]:
                - cell [ref=e274]:
                  - generic [ref=e276]:
                    - img "IND vehicle registration mark" [ref=e277]:
                      - generic [ref=e286]: IND
                    - text: TN-10-ZZ-0376
                - cell "Tata ACE (1 Ton)" [ref=e287]
                - cell "Diesel" [ref=e288]
                - cell "Dry Van" [ref=e289]
                - cell "III OBD-II" [ref=e290]
                - cell [ref=e291]:
                  - button [ref=e292] [cursor=pointer]
              - row [ref=e298]:
                - cell [ref=e299]:
                  - generic [ref=e301]:
                    - img "IND vehicle registration mark" [ref=e302]:
                      - generic [ref=e311]: IND
                    - text: MH-04-JK-5515
                - cell "Eicher Pro 2051 (20 kg)" [ref=e312]
                - cell "Diesel" [ref=e313]
                - cell "Dry Van" [ref=e314]
                - cell "III OBD-II" [ref=e315]
                - cell [ref=e316]:
                  - button [ref=e317] [cursor=pointer]
              - row [ref=e323]:
                - cell [ref=e324]:
                  - generic [ref=e326]:
                    - img "IND vehicle registration mark" [ref=e327]:
                      - generic [ref=e336]: IND
                    - text: TN-10-ZZ-5782
                - cell "Tata ACE (1 Ton)" [ref=e337]
                - cell "Diesel" [ref=e338]
                - cell "Dry Van" [ref=e339]
                - cell "III OBD-II" [ref=e340]
                - cell [ref=e341]:
                  - button [ref=e342] [cursor=pointer]
              - row [ref=e348]:
                - cell [ref=e349]:
                  - generic [ref=e351]:
                    - img "IND vehicle registration mark" [ref=e352]:
                      - generic [ref=e361]: IND
                    - text: TN-10-ZZ-3515
                - cell "Tata ACE (1 Ton)" [ref=e362]
                - cell "CNG" [ref=e363]
                - cell "Dry Van" [ref=e364]
                - cell "III OBD-II" [ref=e365]
                - cell [ref=e366]:
                  - button [ref=e367] [cursor=pointer]
              - row [ref=e373]:
                - cell [ref=e374]:
                  - generic [ref=e376]:
                    - img "IND vehicle registration mark" [ref=e377]:
                      - generic [ref=e386]: IND
                    - text: TN-10-ZZ-9894
                - cell "Tata ACE (1 Ton)" [ref=e387]
                - cell "Diesel" [ref=e388]
                - cell "Dry Van" [ref=e389]
                - cell "III OBD-II" [ref=e390]
                - cell [ref=e391]:
                  - button [ref=e392] [cursor=pointer]
              - row [ref=e398]:
                - cell [ref=e399]:
                  - generic [ref=e401]:
                    - img "IND vehicle registration mark" [ref=e402]:
                      - generic [ref=e411]: IND
                    - text: TN-10-ZZ-6600
                - cell "11232221221 (1 Ton)" [ref=e412]
                - cell "Diesel" [ref=e413]
                - cell "Dry Van" [ref=e414]
                - cell "III OBD-II" [ref=e415]
                - cell [ref=e416]:
                  - button [ref=e417] [cursor=pointer]
              - row [ref=e423]:
                - cell [ref=e424]:
                  - generic [ref=e426]:
                    - img "IND vehicle registration mark" [ref=e427]:
                      - generic [ref=e436]: IND
                    - text: TN-10-ZZ-8051
                - cell "@&@ (1 Ton)" [ref=e437]
                - cell "Diesel" [ref=e438]
                - cell "Dry Van" [ref=e439]
                - cell "III OBD-II" [ref=e440]
                - cell [ref=e441]:
                  - button [ref=e442] [cursor=pointer]
              - row [ref=e448]:
                - cell [ref=e449]:
                  - generic [ref=e451]:
                    - img "IND vehicle registration mark" [ref=e452]:
                      - generic [ref=e461]: IND
                    - text: TN-93-CK-7528
                - cell "Tata Ace (2.5 Ton)" [ref=e462]
                - cell "CNG" [ref=e463]
                - cell "Open Body" [ref=e464]
                - cell "CELLULAR" [ref=e465]
                - cell [ref=e466]:
                  - button [ref=e467] [cursor=pointer]
              - row [ref=e473]:
                - cell [ref=e474]:
                  - generic [ref=e476]:
                    - img "IND vehicle registration mark" [ref=e477]:
                      - generic [ref=e486]: IND
                    - text: TN-10-ZZ-4343
                - cell "Tata ACE (1 Ton)" [ref=e487]
                - cell "Diesel" [ref=e488]
                - cell "Dry Van" [ref=e489]
                - cell "III OBD-II" [ref=e490]
                - cell [ref=e491]:
                  - button [ref=e492] [cursor=pointer]
              - row [ref=e498]:
                - cell [ref=e499]:
                  - generic [ref=e501]:
                    - img "IND vehicle registration mark" [ref=e502]:
                      - generic [ref=e511]: IND
                    - text: TN-10-ZZ-0453
                - cell "Tata ACE (1 Ton)" [ref=e512]
                - cell "EV" [ref=e513]
                - cell "Dry Van" [ref=e514]
                - cell "III OBD-II" [ref=e515]
                - cell [ref=e516]:
                  - button [ref=e517] [cursor=pointer]
              - row [ref=e523]:
                - cell [ref=e524]:
                  - generic [ref=e526]:
                    - img "IND vehicle registration mark" [ref=e527]:
                      - generic [ref=e536]: IND
                    - text: TN-10-ZZ-6614
                - cell "Tata ACE (1 Ton)" [ref=e537]
                - cell "CNG" [ref=e538]
                - cell "Dry Van" [ref=e539]
                - cell "III OBD-II" [ref=e540]
                - cell [ref=e541]:
                  - button [ref=e542] [cursor=pointer]
              - row [ref=e548]:
                - cell [ref=e549]:
                  - generic [ref=e551]:
                    - img "IND vehicle registration mark" [ref=e552]:
                      - generic [ref=e561]: IND
                    - text: TN-10-ZZ-2665
                - cell "Tata ACE (1 Ton)" [ref=e562]
                - cell "Diesel" [ref=e563]
                - cell "Dry Van" [ref=e564]
                - cell "III OBD-II" [ref=e565]
                - cell [ref=e566]:
                  - button [ref=e567] [cursor=pointer]
              - row [ref=e573]:
                - cell [ref=e574]:
                  - generic [ref=e576]:
                    - img "IND vehicle registration mark" [ref=e577]:
                      - generic [ref=e586]: IND
                    - text: TN-10-ZZ-8185
                - cell "11232221221 (1 Ton)" [ref=e587]
                - cell "Diesel" [ref=e588]
                - cell "Dry Van" [ref=e589]
                - cell "III OBD-II" [ref=e590]
                - cell [ref=e591]:
                  - button [ref=e592] [cursor=pointer]
              - row [ref=e598]:
                - cell [ref=e599]:
                  - generic [ref=e601]:
                    - img "IND vehicle registration mark" [ref=e602]:
                      - generic [ref=e611]: IND
                    - text: TN-10-ZZ-9377
                - cell "@&@ (1 Ton)" [ref=e612]
                - cell "Diesel" [ref=e613]
                - cell "Dry Van" [ref=e614]
                - cell "III OBD-II" [ref=e615]
                - cell [ref=e616]:
                  - button [ref=e617] [cursor=pointer]
              - row [ref=e623]:
                - cell [ref=e624]:
                  - generic [ref=e626]:
                    - img "IND vehicle registration mark" [ref=e627]:
                      - generic [ref=e636]: IND
                    - text: TN-10-ZZ-8291
                - cell "Tata ACE (1 Ton)" [ref=e637]
                - cell "Diesel" [ref=e638]
                - cell "Dry Van" [ref=e639]
                - cell "III OBD-II" [ref=e640]
                - cell [ref=e641]:
                  - button [ref=e642] [cursor=pointer]
              - row [ref=e648]:
                - cell [ref=e649]:
                  - generic [ref=e651]:
                    - img "IND vehicle registration mark" [ref=e652]:
                      - generic [ref=e661]: IND
                    - text: TN-10-ZZ-1651
                - cell "11232221221 (1 Ton)" [ref=e662]
                - cell "Diesel" [ref=e663]
                - cell "Dry Van" [ref=e664]
                - cell "III OBD-II" [ref=e665]
                - cell [ref=e666]:
                  - button [ref=e667] [cursor=pointer]
              - row [ref=e673]:
                - cell [ref=e674]:
                  - generic [ref=e676]:
                    - img "IND vehicle registration mark" [ref=e677]:
                      - generic [ref=e686]: IND
                    - text: TN-10-ZZ-2979
                - cell "@&@ (1 Ton)" [ref=e687]
                - cell "Diesel" [ref=e688]
                - cell "Dry Van" [ref=e689]
                - cell "III OBD-II" [ref=e690]
                - cell [ref=e691]:
                  - button [ref=e692] [cursor=pointer]
              - row [ref=e698]:
                - cell [ref=e699]:
                  - generic [ref=e701]:
                    - img "IND vehicle registration mark" [ref=e702]:
                      - generic [ref=e711]: IND
                    - text: TN-21-IG-3190
                - cell "Tata Ace (2.5 Ton)" [ref=e712]
                - cell "CNG" [ref=e713]
                - cell "Open Body" [ref=e714]
                - cell "CELLULAR" [ref=e715]
                - cell [ref=e716]:
                  - button [ref=e717] [cursor=pointer]
              - row [ref=e723]:
                - cell [ref=e724]:
                  - generic [ref=e726]:
                    - img "IND vehicle registration mark" [ref=e727]:
                      - generic [ref=e736]: IND
                    - text: TN-01-DB-7177
                - cell "Tata Ace (2.5 Ton)" [ref=e737]
                - cell "CNG" [ref=e738]
                - cell "Open Body" [ref=e739]
                - cell "CELLULAR" [ref=e740]
                - cell [ref=e741]:
                  - button [ref=e742] [cursor=pointer]
              - row [ref=e748]:
                - cell [ref=e749]:
                  - generic [ref=e751]:
                    - img "IND vehicle registration mark" [ref=e752]:
                      - generic [ref=e761]: IND
                    - text: TN-80-XQ-5103
                - cell "Tata Ace (2.5 Ton)" [ref=e762]
                - cell "CNG" [ref=e763]
                - cell "Open Body" [ref=e764]
                - cell "CELLULAR" [ref=e765]
                - cell [ref=e766]:
                  - button [ref=e767] [cursor=pointer]
              - row [ref=e773]:
                - cell [ref=e774]:
                  - generic [ref=e776]:
                    - img "IND vehicle registration mark" [ref=e777]:
                      - generic [ref=e786]: IND
                    - text: TN-82-LF-5711
                - cell "Tata Ace (2.5 Ton)" [ref=e787]
                - cell "CNG" [ref=e788]
                - cell "Open Body" [ref=e789]
                - cell "CELLULAR" [ref=e790]
                - cell [ref=e791]:
                  - button [ref=e792] [cursor=pointer]
              - row [ref=e798]:
                - cell [ref=e799]:
                  - generic [ref=e801]:
                    - img "IND vehicle registration mark" [ref=e802]:
                      - generic [ref=e811]: IND
                    - text: TN-73-IL-7245
                - cell "Tata Ace (2.5 Ton)" [ref=e812]
                - cell "CNG" [ref=e813]
                - cell "Open Body" [ref=e814]
                - cell "CELLULAR" [ref=e815]
                - cell [ref=e816]:
                  - button [ref=e817] [cursor=pointer]
              - row [ref=e823]:
                - cell [ref=e824]:
                  - generic [ref=e826]:
                    - img "IND vehicle registration mark" [ref=e827]:
                      - generic [ref=e836]: IND
                    - text: TN-55-QI-8542
                - cell "Tata Ace (2.5 Ton)" [ref=e837]
                - cell "CNG" [ref=e838]
                - cell "Open Body" [ref=e839]
                - cell "CELLULAR" [ref=e840]
                - cell [ref=e841]:
                  - button [ref=e842] [cursor=pointer]
              - row [ref=e848]:
                - cell [ref=e849]:
                  - generic [ref=e851]:
                    - img "IND vehicle registration mark" [ref=e852]:
                      - generic [ref=e861]: IND
                    - text: TN-26-HX-8611
                - cell "Tata Ace (2.5 Ton)" [ref=e862]
                - cell "CNG" [ref=e863]
                - cell "Open Body" [ref=e864]
                - cell "CELLULAR" [ref=e865]
                - cell [ref=e866]:
                  - button [ref=e867] [cursor=pointer]
              - row [ref=e873]:
                - cell [ref=e874]:
                  - generic [ref=e876]:
                    - img "IND vehicle registration mark" [ref=e877]:
                      - generic [ref=e886]: IND
                    - text: TN-46-BP-1811
                - cell "Tata Ace (2.5 Ton)" [ref=e887]
                - cell "CNG" [ref=e888]
                - cell "Open Body" [ref=e889]
                - cell "CELLULAR" [ref=e890]
                - cell [ref=e891]:
                  - button [ref=e892] [cursor=pointer]
              - row [ref=e898]:
                - cell [ref=e899]:
                  - generic [ref=e901]:
                    - img "IND vehicle registration mark" [ref=e902]:
                      - generic [ref=e911]: IND
                    - text: TN-70-BA-2017
                - cell "Tata Ace (2.5 Ton)" [ref=e912]
                - cell "CNG" [ref=e913]
                - cell "Open Body" [ref=e914]
                - cell "CELLULAR" [ref=e915]
                - cell [ref=e916]:
                  - button [ref=e917] [cursor=pointer]
              - row [ref=e923]:
                - cell [ref=e924]:
                  - generic [ref=e926]:
                    - img "IND vehicle registration mark" [ref=e927]:
                      - generic [ref=e936]: IND
                    - text: TN-64-GY-8773
                - cell "Tata Ace (2.5 Ton)" [ref=e937]
                - cell "CNG" [ref=e938]
                - cell "Open Body" [ref=e939]
                - cell "CELLULAR" [ref=e940]
                - cell [ref=e941]:
                  - button [ref=e942] [cursor=pointer]
              - row [ref=e948]:
                - cell [ref=e949]:
                  - generic [ref=e951]:
                    - img "IND vehicle registration mark" [ref=e952]:
                      - generic [ref=e961]: IND
                    - text: TN-64-LF-8369
                - cell "Tata Ace (2.5 Ton)" [ref=e962]
                - cell "CNG" [ref=e963]
                - cell "Open Body" [ref=e964]
                - cell "CELLULAR" [ref=e965]
                - cell [ref=e966]:
                  - button [ref=e967] [cursor=pointer]
              - row [ref=e973]:
                - cell [ref=e974]:
                  - generic [ref=e976]:
                    - img "IND vehicle registration mark" [ref=e977]:
                      - generic [ref=e986]: IND
                    - text: TN-88-AT-5756
                - cell "Tata Ace (2.5 Ton)" [ref=e987]
                - cell "CNG" [ref=e988]
                - cell "Open Body" [ref=e989]
                - cell "CELLULAR" [ref=e990]
                - cell [ref=e991]:
                  - button [ref=e992] [cursor=pointer]
              - row [ref=e998]:
                - cell [ref=e999]:
                  - generic [ref=e1001]:
                    - img "IND vehicle registration mark" [ref=e1002]:
                      - generic [ref=e1011]: IND
                    - text: TN-10-ZZ-7743
                - cell "Tata ACE (1 Ton)" [ref=e1012]
                - cell "Diesel" [ref=e1013]
                - cell "Dry Van" [ref=e1014]
                - cell "III OBD-II" [ref=e1015]
                - cell [ref=e1016]:
                  - button [ref=e1017] [cursor=pointer]
              - row [ref=e1023]:
                - cell [ref=e1024]:
                  - generic [ref=e1026]:
                    - img "IND vehicle registration mark" [ref=e1027]:
                      - generic [ref=e1036]: IND
                    - text: TN-10-ZZ-1107
                - cell "11232221221 (1 Ton)" [ref=e1037]
                - cell "Diesel" [ref=e1038]
                - cell "Dry Van" [ref=e1039]
                - cell "III OBD-II" [ref=e1040]
                - cell [ref=e1041]:
                  - button [ref=e1042] [cursor=pointer]
              - row [ref=e1048]:
                - cell [ref=e1049]:
                  - generic [ref=e1051]:
                    - img "IND vehicle registration mark" [ref=e1052]:
                      - generic [ref=e1061]: IND
                    - text: TN-10-ZZ-2309
                - cell "@&@ (1 Ton)" [ref=e1062]
                - cell "Diesel" [ref=e1063]
                - cell "Dry Van" [ref=e1064]
                - cell "III OBD-II" [ref=e1065]
                - cell [ref=e1066]:
                  - button [ref=e1067] [cursor=pointer]
              - row [ref=e1073]:
                - cell [ref=e1074]:
                  - generic [ref=e1076]:
                    - img "IND vehicle registration mark" [ref=e1077]:
                      - generic [ref=e1086]: IND
                    - text: TN-10-ZZ-3096
                - cell "Tata ACE (1 Ton)" [ref=e1087]
                - cell "Diesel" [ref=e1088]
                - cell "Dry Van" [ref=e1089]
                - cell "III OBD-II" [ref=e1090]
                - cell [ref=e1091]:
                  - button [ref=e1092] [cursor=pointer]
              - row [ref=e1098]:
                - cell [ref=e1099]:
                  - generic [ref=e1101]:
                    - img "IND vehicle registration mark" [ref=e1102]:
                      - generic [ref=e1111]: IND
                    - text: TN-10-ZZ-6833
                - cell "11232221221 (1 Ton)" [ref=e1112]
                - cell "Diesel" [ref=e1113]
                - cell "Dry Van" [ref=e1114]
                - cell "III OBD-II" [ref=e1115]
                - cell [ref=e1116]:
                  - button [ref=e1117] [cursor=pointer]
              - row [ref=e1123]:
                - cell [ref=e1124]:
                  - generic [ref=e1126]:
                    - img "IND vehicle registration mark" [ref=e1127]:
                      - generic [ref=e1136]: IND
                    - text: TN-10-ZZ-8084
                - cell "@&@ (1 Ton)" [ref=e1137]
                - cell "Diesel" [ref=e1138]
                - cell "Dry Van" [ref=e1139]
                - cell "III OBD-II" [ref=e1140]
                - cell [ref=e1141]:
                  - button [ref=e1142] [cursor=pointer]
              - row [ref=e1148]:
                - cell [ref=e1149]:
                  - generic [ref=e1151]:
                    - img "IND vehicle registration mark" [ref=e1152]:
                      - generic [ref=e1161]: IND
                    - text: TN-10-KP-9930
                - cell "Tata Gold (3.5 Ton)" [ref=e1162]
                - cell "Diesel" [ref=e1163]
                - cell "Dry Van" [ref=e1164]
                - cell "((•)) ACTIVE GPS" [ref=e1165]
                - cell [ref=e1166]:
                  - button [ref=e1167] [cursor=pointer]
              - row [ref=e1173]:
                - cell [ref=e1174]:
                  - generic [ref=e1176]:
                    - img "IND vehicle registration mark" [ref=e1177]:
                      - generic [ref=e1186]: IND
                    - text: TN-98-OD-0835
                - cell "A (3.6 Ton)" [ref=e1187]
                - cell "Diesel" [ref=e1188]
                - cell "Refrigerated" [ref=e1189]
                - cell "CELLULAR" [ref=e1190]
                - cell [ref=e1191]:
                  - button [ref=e1192] [cursor=pointer]
              - row [ref=e1198]:
                - cell [ref=e1199]:
                  - generic [ref=e1201]:
                    - img "IND vehicle registration mark" [ref=e1202]:
                      - generic [ref=e1211]: IND
                    - text: TN-09-BY-2868
                - cell "qywreqte553562@@@ (3.6 Ton)" [ref=e1212]
                - cell "Diesel" [ref=e1213]
                - cell "Refrigerated" [ref=e1214]
                - cell "CELLULAR" [ref=e1215]
                - cell [ref=e1216]:
                  - button [ref=e1217] [cursor=pointer]
              - row [ref=e1223]:
                - cell [ref=e1224]:
                  - generic [ref=e1226]:
                    - img "IND vehicle registration mark" [ref=e1227]:
                      - generic [ref=e1236]: IND
                    - text: TN-26-TR-1304
                - cell "11232221221 (3.6 Ton)" [ref=e1237]
                - cell "Diesel" [ref=e1238]
                - cell "Refrigerated" [ref=e1239]
                - cell "CELLULAR" [ref=e1240]
                - cell [ref=e1241]:
                  - button [ref=e1242] [cursor=pointer]
              - row [ref=e1248]:
                - cell [ref=e1249]:
                  - generic [ref=e1251]:
                    - img "IND vehicle registration mark" [ref=e1252]:
                      - generic [ref=e1261]: IND
                    - text: TN-77-BE-2707
                - cell "@&@ (3.6 Ton)" [ref=e1262]
                - cell "Diesel" [ref=e1263]
                - cell "Refrigerated" [ref=e1264]
                - cell "CELLULAR" [ref=e1265]
                - cell [ref=e1266]:
                  - button [ref=e1267] [cursor=pointer]
              - row [ref=e1273]:
                - cell [ref=e1274]:
                  - generic [ref=e1276]:
                    - img "IND vehicle registration mark" [ref=e1277]:
                      - generic [ref=e1286]: IND
                    - text: TN-82-YT-7677
                - cell "A (2.6 Ton)" [ref=e1287]
                - cell "Diesel" [ref=e1288]
                - cell "Dry Van" [ref=e1289]
                - cell "((•)) ACTIVE GPS" [ref=e1290]
                - cell [ref=e1291]:
                  - button [ref=e1292] [cursor=pointer]
              - row [ref=e1298]:
                - cell [ref=e1299]:
                  - generic [ref=e1301]:
                    - img "IND vehicle registration mark" [ref=e1302]:
                      - generic [ref=e1311]: IND
                    - text: TN-04-LJ-9020
                - cell "qywreqte553562@##@ (3.6 Ton)" [ref=e1312]
                - cell "Diesel" [ref=e1313]
                - cell "Dry Van" [ref=e1314]
                - cell "((•)) ACTIVE GPS" [ref=e1315]
                - cell [ref=e1316]:
                  - button [ref=e1317] [cursor=pointer]
              - row [ref=e1323]:
                - cell [ref=e1324]:
                  - generic [ref=e1326]:
                    - img "IND vehicle registration mark" [ref=e1327]:
                      - generic [ref=e1336]: IND
                    - text: TN-09-NH-8292
                - cell "11232221221 (3.5 Ton)" [ref=e1337]
                - cell "Diesel" [ref=e1338]
                - cell "Dry Van" [ref=e1339]
                - cell "((•)) ACTIVE GPS" [ref=e1340]
                - cell [ref=e1341]:
                  - button [ref=e1342] [cursor=pointer]
              - row [ref=e1348]:
                - cell [ref=e1349]:
                  - generic [ref=e1351]:
                    - img "IND vehicle registration mark" [ref=e1352]:
                      - generic [ref=e1361]: IND
                    - text: TN-90-LK-0010
                - cell "@#$@ (3.5 Ton)" [ref=e1362]
                - cell "CNG" [ref=e1363]
                - cell "Dry Van" [ref=e1364]
                - cell "((•)) ACTIVE GPS" [ref=e1365]
                - cell [ref=e1366]:
                  - button [ref=e1367] [cursor=pointer]
              - row [ref=e1373]:
                - cell [ref=e1374]:
                  - generic [ref=e1376]:
                    - img "IND vehicle registration mark" [ref=e1377]:
                      - generic [ref=e1386]: IND
                    - text: HK-00-0099
                - cell "Tata Sumo (2.9 Ton)" [ref=e1387]
                - cell "Diesel" [ref=e1388]
                - cell "Refrigerated" [ref=e1389]
                - cell "CELLULAR" [ref=e1390]
                - cell [ref=e1391]:
                  - button [ref=e1392] [cursor=pointer]
              - row [ref=e1398]:
                - cell [ref=e1399]:
                  - generic [ref=e1401]:
                    - img "IND vehicle registration mark" [ref=e1402]:
                      - generic [ref=e1411]: IND
                    - text: HK-00-0000
                - cell "Tata Sumo (2.9 Ton)" [ref=e1412]
                - cell "Diesel" [ref=e1413]
                - cell "Refrigerated" [ref=e1414]
                - cell "CELLULAR" [ref=e1415]
                - cell [ref=e1416]:
                  - button [ref=e1417] [cursor=pointer]
              - row [ref=e1423]:
                - cell [ref=e1424]:
                  - generic [ref=e1426]:
                    - img "IND vehicle registration mark" [ref=e1427]:
                      - generic [ref=e1436]: IND
                    - text: TN-77
                - cell "Tata Sumo (2.9 Ton)" [ref=e1437]
                - cell "Diesel" [ref=e1438]
                - cell "Refrigerated" [ref=e1439]
                - cell "CELLULAR" [ref=e1440]
                - cell [ref=e1441]:
                  - button [ref=e1442] [cursor=pointer]
              - row [ref=e1448]:
                - cell [ref=e1449]:
                  - generic [ref=e1451]:
                    - img "IND vehicle registration mark" [ref=e1452]:
                      - generic [ref=e1461]: IND
                    - text: TN-09-MK
                - cell "Tata Sumo (2.9 Ton)" [ref=e1462]
                - cell "Diesel" [ref=e1463]
                - cell "Refrigerated" [ref=e1464]
                - cell "CELLULAR" [ref=e1465]
                - cell [ref=e1466]:
                  - button [ref=e1467] [cursor=pointer]
              - row [ref=e1473]:
                - cell [ref=e1474]:
                  - generic [ref=e1476]:
                    - img "IND vehicle registration mark" [ref=e1477]:
                      - generic [ref=e1486]: IND
                    - text: GH-00-0000
                - cell "ACE (35 Ton)" [ref=e1487]
                - cell "Diesel" [ref=e1488]
                - cell "Dry Van" [ref=e1489]
                - cell "((•)) ACTIVE GPS" [ref=e1490]
                - cell [ref=e1491]:
                  - button [ref=e1492] [cursor=pointer]
              - row [ref=e1498]:
                - cell [ref=e1499]:
                  - generic [ref=e1501]:
                    - img "IND vehicle registration mark" [ref=e1502]:
                      - generic [ref=e1511]: IND
                    - text: TN-89
                - cell "Eicher (2.4 Ton)" [ref=e1512]
                - cell "Diesel" [ref=e1513]
                - cell "Dry Van" [ref=e1514]
                - cell "((•)) ACTIVE GPS" [ref=e1515]
                - cell [ref=e1516]:
                  - button [ref=e1517] [cursor=pointer]
              - row [ref=e1523]:
                - cell [ref=e1524]:
                  - generic [ref=e1526]:
                    - img "IND vehicle registration mark" [ref=e1527]:
                      - generic [ref=e1536]: IND
                    - text: TN-09-AB
                - cell "Tata Ace Gold (20 Ton)" [ref=e1537]
                - cell "Diesel" [ref=e1538]
                - cell "Dry Van" [ref=e1539]
                - cell "((•)) ACTIVE GPS" [ref=e1540]
                - cell [ref=e1541]:
                  - button [ref=e1542] [cursor=pointer]
              - row [ref=e1548]:
                - cell [ref=e1549]:
                  - generic [ref=e1551]:
                    - img "IND vehicle registration mark" [ref=e1552]:
                      - generic [ref=e1561]: IND
                    - text: MH-04-JK-5514
                - cell "Eicher Pro 2051 (20 kg)" [ref=e1562]
                - cell "Diesel" [ref=e1563]
                - cell "Dry Van" [ref=e1564]
                - cell "III OBD-II" [ref=e1565]
                - cell [ref=e1566]:
                  - button [ref=e1567] [cursor=pointer]
              - row [ref=e1573]:
                - cell [ref=e1574]:
                  - generic [ref=e1576]:
                    - img "IND vehicle registration mark" [ref=e1577]:
                      - generic [ref=e1586]: IND
                    - text: TN-70-TK-9051
                - cell "Tata Ace (2.5 Ton)" [ref=e1587]
                - cell "CNG" [ref=e1588]
                - cell "Open Body" [ref=e1589]
                - cell "CELLULAR" [ref=e1590]
                - cell [ref=e1591]:
                  - button [ref=e1592] [cursor=pointer]
              - row [ref=e1598]:
                - cell [ref=e1599]:
                  - generic [ref=e1601]:
                    - img "IND vehicle registration mark" [ref=e1602]:
                      - generic [ref=e1611]: IND
                    - text: TN-46-RX-2913
                - cell "Tata Ace (2.5 Ton)" [ref=e1612]
                - cell "CNG" [ref=e1613]
                - cell "Open Body" [ref=e1614]
                - cell "((•)) ACTIVE GPS" [ref=e1615]
                - cell [ref=e1616]:
                  - button [ref=e1617] [cursor=pointer]
              - row [ref=e1623]:
                - cell [ref=e1624]:
                  - generic [ref=e1626]:
                    - img "IND vehicle registration mark" [ref=e1627]:
                      - generic [ref=e1636]: IND
                    - text: TN-03-WI-5973
                - cell "Tata Ace (2.5 Ton)" [ref=e1637]
                - cell "CNG" [ref=e1638]
                - cell "Dry Van" [ref=e1639]
                - cell "((•)) ACTIVE GPS" [ref=e1640]
                - cell [ref=e1641]:
                  - button [ref=e1642] [cursor=pointer]
              - row [ref=e1648]:
                - cell [ref=e1649]:
                  - generic [ref=e1651]:
                    - img "IND vehicle registration mark" [ref=e1652]:
                      - generic [ref=e1661]: IND
                    - text: TN-34-AR-1832
                - cell "Tata Ace (2.5 Ton)" [ref=e1662]
                - cell "CNG" [ref=e1663]
                - cell "Dry Van" [ref=e1664]
                - cell "((•)) ACTIVE GPS" [ref=e1665]
                - cell [ref=e1666]:
                  - button [ref=e1667] [cursor=pointer]
              - row [ref=e1673]:
                - cell [ref=e1674]:
                  - generic [ref=e1676]:
                    - img "IND vehicle registration mark" [ref=e1677]:
                      - generic [ref=e1686]: IND
                    - text: TN-89-KN-3932
                - cell "Tata maximo (400 Ton)" [ref=e1687]
                - cell "Diesel" [ref=e1688]
                - cell "Dry Van" [ref=e1689]
                - cell "((•)) ACTIVE GPS" [ref=e1690]
                - cell [ref=e1691]:
                  - button [ref=e1692] [cursor=pointer]
              - row [ref=e1698]:
                - cell [ref=e1699]:
                  - generic [ref=e1701]:
                    - img "IND vehicle registration mark" [ref=e1702]:
                      - generic [ref=e1711]: IND
                    - text: TN-56-JN-1223
                - cell "Tata sumo (999 Ton)" [ref=e1712]
                - cell "CNG" [ref=e1713]
                - cell "Dry Van" [ref=e1714]
                - cell "((•)) ACTIVE GPS" [ref=e1715]
                - cell [ref=e1716]:
                  - button [ref=e1717] [cursor=pointer]
              - row [ref=e1723]:
                - cell [ref=e1724]:
                  - generic [ref=e1726]:
                    - img "IND vehicle registration mark" [ref=e1727]:
                      - generic [ref=e1736]: IND
                    - text: TN-99-AK-1349
                - cell "Tata maximo (200 Ton)" [ref=e1737]
                - cell "CNG" [ref=e1738]
                - cell "Refrigerated" [ref=e1739]
                - cell "III OBD-II" [ref=e1740]
                - cell [ref=e1741]:
                  - button [ref=e1742] [cursor=pointer]
              - row [ref=e1748]:
                - cell [ref=e1749]:
                  - generic [ref=e1751]:
                    - img "IND vehicle registration mark" [ref=e1752]:
                      - generic [ref=e1761]: IND
                    - text: MH-32-780
                - cell "2029 (20 kg)" [ref=e1762]
                - cell "Diesel" [ref=e1763]
                - cell "Dry Van" [ref=e1764]
                - cell "III OBD-II" [ref=e1765]
                - cell [ref=e1766]:
                  - button [ref=e1767] [cursor=pointer]
              - row [ref=e1773]:
                - cell [ref=e1774]:
                  - generic [ref=e1776]:
                    - img "IND vehicle registration mark" [ref=e1777]:
                      - generic [ref=e1786]: IND
                    - text: MH-32-782
                - cell "2029 (20 kg)" [ref=e1787]
                - cell "Diesel" [ref=e1788]
                - cell "Dry Van" [ref=e1789]
                - cell "III OBD-II" [ref=e1790]
                - cell [ref=e1791]:
                  - button [ref=e1792] [cursor=pointer]
              - row [ref=e1798]:
                - cell [ref=e1799]:
                  - generic [ref=e1801]:
                    - img "IND vehicle registration mark" [ref=e1802]:
                      - generic [ref=e1811]: IND
                    - text: TN-90-LK-0902
                - cell "Tata Maximo (2.5 Ton)" [ref=e1812]
                - cell "EV" [ref=e1813]
                - cell "Open Body" [ref=e1814]
                - cell "III OBD-II" [ref=e1815]
                - cell [ref=e1816]:
                  - button [ref=e1817] [cursor=pointer]
              - row [ref=e1823]:
                - cell [ref=e1824]:
                  - generic [ref=e1826]:
                    - img "IND vehicle registration mark" [ref=e1827]:
                      - generic [ref=e1836]: IND
                    - text: TN-89-KL-7829
                - cell "Maximo (2 Ton)" [ref=e1837]
                - cell "Diesel" [ref=e1838]
                - cell "Dry Van" [ref=e1839]
                - cell "((•)) ACTIVE GPS" [ref=e1840]
                - cell [ref=e1841]:
                  - button [ref=e1842] [cursor=pointer]
              - row [ref=e1848]:
                - cell [ref=e1849]:
                  - generic [ref=e1851]:
                    - img "IND vehicle registration mark" [ref=e1852]:
                      - generic [ref=e1861]: IND
                    - text: TN-09-JK-9845
                - cell "Tata ACE (3 Ton)" [ref=e1862]
                - cell "CNG" [ref=e1863]
                - cell "Dry Van" [ref=e1864]
                - cell "((•)) ACTIVE GPS" [ref=e1865]
                - cell [ref=e1866]:
                  - button [ref=e1867] [cursor=pointer]
              - row [ref=e1873]:
                - cell [ref=e1874]:
                  - generic [ref=e1876]:
                    - img "IND vehicle registration mark" [ref=e1877]:
                      - generic [ref=e1886]: IND
                    - text: TN-76-LK-8829
                - cell "ueyue@#@ (26 kg)" [ref=e1887]
                - cell "Diesel" [ref=e1888]
                - cell "Dry Van" [ref=e1889]
                - cell "III OBD-II" [ref=e1890]
                - cell [ref=e1891]:
                  - button [ref=e1892] [cursor=pointer]
              - row [ref=e1898]:
                - cell [ref=e1899]:
                  - generic [ref=e1901]:
                    - img "IND vehicle registration mark" [ref=e1902]:
                      - generic [ref=e1911]: IND
                    - text: TN-80-KL-0922
                - cell "77585443 (1 Ton)" [ref=e1912]
                - cell "CNG" [ref=e1913]
                - cell "Dry Van" [ref=e1914]
                - cell "((•)) ACTIVE GPS" [ref=e1915]
                - cell [ref=e1916]:
                  - button [ref=e1917] [cursor=pointer]
              - row [ref=e1923]:
                - cell [ref=e1924]:
                  - generic [ref=e1926]:
                    - img "IND vehicle registration mark" [ref=e1927]:
                      - generic [ref=e1936]: IND
                    - text: TN-18-KL-0920
                - cell "Mini truck (999.999 Ton)" [ref=e1937]
                - cell "CNG" [ref=e1938]
                - cell "Dry Van" [ref=e1939]
                - cell "((•)) ACTIVE GPS" [ref=e1940]
                - cell [ref=e1941]:
                  - button [ref=e1942] [cursor=pointer]
              - row [ref=e1948]:
                - cell [ref=e1949]:
                  - generic [ref=e1951]:
                    - img "IND vehicle registration mark" [ref=e1952]:
                      - generic [ref=e1961]: IND
                    - text: TN-17
                - cell "Mini truck (1.3 Ton)" [ref=e1962]
                - cell "CNG" [ref=e1963]
                - cell "Dry Van" [ref=e1964]
                - cell "((•)) ACTIVE GPS" [ref=e1965]
                - cell [ref=e1966]:
                  - button [ref=e1967] [cursor=pointer]
              - row [ref=e1973]:
                - cell [ref=e1974]:
                  - generic [ref=e1976]:
                    - img "IND vehicle registration mark" [ref=e1977]:
                      - generic [ref=e1986]: IND
                    - text: TN-09-UI-6887
                - cell "123456 (2 Ton)" [ref=e1987]
                - cell "Diesel" [ref=e1988]
                - cell "Tanker" [ref=e1989]
                - cell "III OBD-II" [ref=e1990]
                - cell [ref=e1991]:
                  - button [ref=e1992] [cursor=pointer]
              - row [ref=e1998]:
                - cell [ref=e1999]:
                  - generic [ref=e2001]:
                    - img "IND vehicle registration mark" [ref=e2002]:
                      - generic [ref=e2011]: IND
                    - text: TN-55-KG-9393
                - cell "Tata Heavy (2.9 Ton)" [ref=e2012]
                - cell "Diesel" [ref=e2013]
                - cell "Dry Van" [ref=e2014]
                - cell "III OBD-II" [ref=e2015]
                - cell [ref=e2016]:
                  - button [ref=e2017] [cursor=pointer]
              - row [ref=e2023]:
                - cell [ref=e2024]:
                  - generic [ref=e2026]:
                    - img "IND vehicle registration mark" [ref=e2027]:
                      - generic [ref=e2036]: IND
                    - text: TN-99-TG-9055
                - cell "Tata ace (1 Ton)" [ref=e2037]
                - cell "CNG" [ref=e2038]
                - cell "Refrigerated" [ref=e2039]
                - cell "III OBD-II" [ref=e2040]
                - cell [ref=e2041]:
                  - button [ref=e2042] [cursor=pointer]
              - row [ref=e2048]:
                - cell [ref=e2049]:
                  - generic [ref=e2051]:
                    - img "IND vehicle registration mark" [ref=e2052]:
                      - generic [ref=e2061]: IND
                    - text: TN-93-HU-9020
                - cell "Suzuki pro xl (4 Ton)" [ref=e2062]
                - cell "Diesel" [ref=e2063]
                - cell "Dry Van" [ref=e2064]
                - cell "((•)) ACTIVE GPS" [ref=e2065]
                - cell [ref=e2066]:
                  - button [ref=e2067] [cursor=pointer]
              - row [ref=e2073]:
                - cell [ref=e2074]:
                  - generic [ref=e2076]:
                    - img "IND vehicle registration mark" [ref=e2077]:
                      - generic [ref=e2086]: IND
                    - text: TN-71-NG-2313
                - cell "Tata classic (3.5 Ton)" [ref=e2087]
                - cell "EV" [ref=e2088]
                - cell "Tanker" [ref=e2089]
                - cell "((•)) ACTIVE GPS" [ref=e2090]
                - cell [ref=e2091]:
                  - button [ref=e2092] [cursor=pointer]
              - row [ref=e2098]:
                - cell [ref=e2099]:
                  - generic [ref=e2101]:
                    - img "IND vehicle registration mark" [ref=e2102]:
                      - generic [ref=e2111]: IND
                    - text: TN-05-GH-3032
                - cell "Eicher (3 Ton)" [ref=e2112]
                - cell "CNG" [ref=e2113]
                - cell "Refrigerated" [ref=e2114]
                - cell "((•)) ACTIVE GPS" [ref=e2115]
                - cell [ref=e2116]:
                  - button [ref=e2117] [cursor=pointer]
              - row [ref=e2123]:
                - cell [ref=e2124]:
                  - generic [ref=e2126]:
                    - img "IND vehicle registration mark" [ref=e2127]:
                      - generic [ref=e2136]: IND
                    - text: TN-55-JB-0839
                - cell "Tata Heavy (2.9 Ton)" [ref=e2137]
                - cell "Diesel" [ref=e2138]
                - cell "Dry Van" [ref=e2139]
                - cell "III OBD-II" [ref=e2140]
                - cell [ref=e2141]:
                  - button [ref=e2142] [cursor=pointer]
              - row [ref=e2148]:
                - cell [ref=e2149]:
                  - generic [ref=e2151]:
                    - img "IND vehicle registration mark" [ref=e2152]:
                      - generic [ref=e2161]: IND
                    - text: TN-56-DR-9231
                - cell "Tata maxi (3 Ton)" [ref=e2162]
                - cell "CNG" [ref=e2163]
                - cell "Dry Van" [ref=e2164]
                - cell "((•)) ACTIVE GPS" [ref=e2165]
                - cell [ref=e2166]:
                  - button [ref=e2167] [cursor=pointer]
              - row [ref=e2173]:
                - cell [ref=e2174]:
                  - generic [ref=e2176]:
                    - img "IND vehicle registration mark" [ref=e2177]:
                      - generic [ref=e2186]: IND
                    - text: TN-77-KG-8349
                - cell "Tata XL (2.4 Ton)" [ref=e2187]
                - cell "CNG" [ref=e2188]
                - cell "Tanker" [ref=e2189]
                - cell "III OBD-II" [ref=e2190]
                - cell [ref=e2191]:
                  - button [ref=e2192] [cursor=pointer]
              - row [ref=e2198]:
                - cell [ref=e2199]:
                  - generic [ref=e2201]:
                    - img "IND vehicle registration mark" [ref=e2202]:
                      - generic [ref=e2211]: IND
                    - text: TN-93-HU-3292
                - cell "Suzuki pro xl (4 Ton)" [ref=e2212]
                - cell "Diesel" [ref=e2213]
                - cell "Dry Van" [ref=e2214]
                - cell "((•)) ACTIVE GPS" [ref=e2215]
                - cell [ref=e2216]:
                  - button [ref=e2217] [cursor=pointer]
              - row [ref=e2223]:
                - cell [ref=e2224]:
                  - generic [ref=e2226]:
                    - img "IND vehicle registration mark" [ref=e2227]:
                      - generic [ref=e2236]: IND
                    - text: TN-07-BG-8900
                - cell "Toyoto hilux (1.3 Ton)" [ref=e2237]
                - cell "CNG" [ref=e2238]
                - cell "Dry Van" [ref=e2239]
                - cell "((•)) ACTIVE GPS" [ref=e2240]
                - cell [ref=e2241]:
                  - button [ref=e2242] [cursor=pointer]
              - row [ref=e2248]:
                - cell [ref=e2249]:
                  - generic [ref=e2251]:
                    - img "IND vehicle registration mark" [ref=e2252]:
                      - generic [ref=e2261]: IND
                    - text: TN-06-PL-8946
                - cell "Mahindra XL (2 Ton)" [ref=e2262]
                - cell "EV" [ref=e2263]
                - cell "Tanker" [ref=e2264]
                - cell "III OBD-II" [ref=e2265]
                - cell [ref=e2266]:
                  - button [ref=e2267] [cursor=pointer]
              - row [ref=e2273]:
                - cell [ref=e2274]:
                  - generic [ref=e2276]:
                    - img "IND vehicle registration mark" [ref=e2277]:
                      - generic [ref=e2286]: IND
                    - text: TN-94-TG-3298
                - cell "Tata ace (1 Ton)" [ref=e2287]
                - cell "CNG" [ref=e2288]
                - cell "Refrigerated" [ref=e2289]
                - cell "III OBD-II" [ref=e2290]
                - cell [ref=e2291]:
                  - button [ref=e2292] [cursor=pointer]
              - row [ref=e2298]:
                - cell [ref=e2299]:
                  - generic [ref=e2301]:
                    - img "IND vehicle registration mark" [ref=e2302]:
                      - generic [ref=e2311]: IND
                    - text: TN-91-KH-0201
                - cell "Tata maximo (1.5 Ton)" [ref=e2312]
                - cell "Diesel" [ref=e2313]
                - cell "Dry Van" [ref=e2314]
                - cell "((•)) ACTIVE GPS" [ref=e2315]
                - cell [ref=e2316]:
                  - button [ref=e2317] [cursor=pointer]
              - row [ref=e2323]:
                - cell [ref=e2324]:
                  - generic [ref=e2326]:
                    - img "IND vehicle registration mark" [ref=e2327]:
                      - generic [ref=e2336]: IND
                    - text: TN09CH8865
                - cell "TataAce2026 (200 kg)" [ref=e2337]
                - cell "Diesel" [ref=e2338]
                - cell "Open Body" [ref=e2339]
                - cell "III OBD-II" [ref=e2340]
                - cell [ref=e2341]:
                  - button [ref=e2342] [cursor=pointer]
              - row [ref=e2348]:
                - cell [ref=e2349]:
                  - generic [ref=e2351]:
                    - img "IND vehicle registration mark" [ref=e2352]:
                      - generic [ref=e2361]: IND
                    - text: TN09CH8765
                - cell "TataAce2026 (100 kg)" [ref=e2362]
                - cell "CNG" [ref=e2363]
                - cell "Dry Van" [ref=e2364]
                - cell "((•)) ACTIVE GPS" [ref=e2365]
                - cell [ref=e2366]:
                  - button [ref=e2367] [cursor=pointer]
              - row [ref=e2373]:
                - cell [ref=e2374]:
                  - generic [ref=e2376]:
                    - img "IND vehicle registration mark" [ref=e2377]:
                      - generic [ref=e2386]: IND
                    - text: TN-09-JK-3422
                - cell "Mini truck (1.3 Ton)" [ref=e2387]
                - cell "CNG" [ref=e2388]
                - cell "Dry Van" [ref=e2389]
                - cell "((•)) ACTIVE GPS" [ref=e2390]
                - cell [ref=e2391]:
                  - button [ref=e2392] [cursor=pointer]
              - row [ref=e2398]:
                - cell [ref=e2399]:
                  - generic [ref=e2401]:
                    - img "IND vehicle registration mark" [ref=e2402]:
                      - generic [ref=e2411]: IND
                    - text: TN-06-MH-5868
                - cell "Tata Ace Gold (80 kg)" [ref=e2412]
                - cell "CNG" [ref=e2413]
                - cell "Flatbed" [ref=e2414]
                - cell "III OBD-II" [ref=e2415]
                - cell [ref=e2416]:
                  - button [ref=e2417] [cursor=pointer]
              - row [ref=e2423]:
                - cell [ref=e2424]:
                  - generic [ref=e2426]:
                    - img "IND vehicle registration mark" [ref=e2427]:
                      - generic [ref=e2436]: IND
                    - text: KL-30-HJ-3913
                - cell "Eicher max (40 kg)" [ref=e2437]
                - cell "Diesel" [ref=e2438]
                - cell "Open Body" [ref=e2439]
                - cell "III OBD-II" [ref=e2440]
                - cell [ref=e2441]:
                  - button [ref=e2442] [cursor=pointer]
              - row [ref=e2448]:
                - cell [ref=e2449]:
                  - generic [ref=e2451]:
                    - img "IND vehicle registration mark" [ref=e2452]:
                      - generic [ref=e2461]: IND
                    - text: MH-89-UH-9076
                - cell "Eicher Pro (100 kg)" [ref=e2462]
                - cell "Diesel" [ref=e2463]
                - cell "Dry Van" [ref=e2464]
                - cell "III OBD-II" [ref=e2465]
                - cell [ref=e2466]:
                  - button [ref=e2467] [cursor=pointer]
              - row [ref=e2473]:
                - cell [ref=e2474]:
                  - generic [ref=e2476]:
                    - img "IND vehicle registration mark" [ref=e2477]:
                      - generic [ref=e2486]: IND
                    - text: TN1AB1239
                - cell "Tata Ace Gold (1.5 Ton)" [ref=e2487]
                - cell "Diesel" [ref=e2488]
                - cell "Dry Van" [ref=e2489]
                - cell "((•)) ACTIVE GPS" [ref=e2490]
                - cell [ref=e2491]:
                  - button [ref=e2492] [cursor=pointer]
              - row [ref=e2498]:
                - cell [ref=e2499]:
                  - generic [ref=e2501]:
                    - img "IND vehicle registration mark" [ref=e2502]:
                      - generic [ref=e2511]: IND
                    - text: TN91AB1239
                - cell "Tata Ace Gold (1.5 Ton)" [ref=e2512]
                - cell "Diesel" [ref=e2513]
                - cell "Dry Van" [ref=e2514]
                - cell "((•)) ACTIVE GPS" [ref=e2515]
                - cell [ref=e2516]:
                  - button [ref=e2517] [cursor=pointer]
              - row [ref=e2523]:
                - cell [ref=e2524]:
                  - generic [ref=e2526]:
                    - img "IND vehicle registration mark" [ref=e2527]:
                      - generic [ref=e2536]: IND
                    - text: TN9AB1239
                - cell "Tata Ace Gold (1.5 Ton)" [ref=e2537]
                - cell "Diesel" [ref=e2538]
                - cell "Dry Van" [ref=e2539]
                - cell "((•)) ACTIVE GPS" [ref=e2540]
                - cell [ref=e2541]:
                  - button [ref=e2542] [cursor=pointer]
              - row [ref=e2548]:
                - cell [ref=e2549]:
                  - generic [ref=e2551]:
                    - img "IND vehicle registration mark" [ref=e2552]:
                      - generic [ref=e2561]: IND
                    - text: TN09AB1139
                - cell "Tata Ace Gold (1.5 Ton)" [ref=e2562]
                - cell "Diesel" [ref=e2563]
                - cell "Dry Van" [ref=e2564]
                - cell "((•)) ACTIVE GPS" [ref=e2565]
                - cell [ref=e2566]:
                  - button [ref=e2567] [cursor=pointer]
              - row [ref=e2573]:
                - cell [ref=e2574]:
                  - generic [ref=e2576]:
                    - img "IND vehicle registration mark" [ref=e2577]:
                      - generic [ref=e2586]: IND
                    - text: TN09AB1239
                - cell "Tata Ace Gold (1.5 Ton)" [ref=e2587]
                - cell "Diesel" [ref=e2588]
                - cell "Dry Van" [ref=e2589]
                - cell "((•)) ACTIVE GPS" [ref=e2590]
                - cell [ref=e2591]:
                  - button [ref=e2592] [cursor=pointer]
              - row [ref=e2598]:
                - cell [ref=e2599]:
                  - generic [ref=e2601]:
                    - img "IND vehicle registration mark" [ref=e2602]:
                      - generic [ref=e2611]: IND
                    - text: TN-05-KL-9202
                - cell "Eicher pro (15 Ton)" [ref=e2612]
                - cell "Diesel" [ref=e2613]
                - cell "Dry Van" [ref=e2614]
                - cell "((•)) ACTIVE GPS" [ref=e2615]
                - cell [ref=e2616]:
                  - button [ref=e2617] [cursor=pointer]
              - row [ref=e2623]:
                - cell [ref=e2624]:
                  - generic [ref=e2626]:
                    - img "IND vehicle registration mark" [ref=e2627]:
                      - generic [ref=e2636]: IND
                    - text: TN-92-YT-8883
                - cell "Tata mini (15 Ton)" [ref=e2637]
                - cell "Diesel" [ref=e2638]
                - cell "Dry Van" [ref=e2639]
                - cell "((•)) ACTIVE GPS" [ref=e2640]
                - cell [ref=e2641]:
                  - button [ref=e2642] [cursor=pointer]
              - row [ref=e2648]:
                - cell [ref=e2649]:
                  - generic [ref=e2651]:
                    - img "IND vehicle registration mark" [ref=e2652]:
                      - generic [ref=e2661]: IND
                    - text: TN-90-HJ-4224
                - cell "56890987654324500000 (2 Ton)" [ref=e2662]
                - cell "Diesel" [ref=e2663]
                - cell "Dry Van" [ref=e2664]
                - cell "((•)) ACTIVE GPS" [ref=e2665]
                - cell [ref=e2666]:
                  - button [ref=e2667] [cursor=pointer]
              - row [ref=e2673]:
                - cell [ref=e2674]:
                  - generic [ref=e2676]:
                    - img "IND vehicle registration mark" [ref=e2677]:
                      - generic [ref=e2686]: IND
                    - text: NB--YE
                - cell "Tata ace (2.4 Ton)" [ref=e2687]
                - cell "Diesel" [ref=e2688]
                - cell "Dry Van" [ref=e2689]
                - cell "((•)) ACTIVE GPS" [ref=e2690]
                - cell [ref=e2691]:
                  - button [ref=e2692] [cursor=pointer]
              - row [ref=e2698]:
                - cell [ref=e2699]:
                  - generic [ref=e2701]:
                    - img "IND vehicle registration mark" [ref=e2702]:
                      - generic [ref=e2711]: IND
                    - text: TN-31
                - cell "Tata mini (2.4 Ton)" [ref=e2712]
                - cell "Diesel" [ref=e2713]
                - cell "Dry Van" [ref=e2714]
                - cell "((•)) ACTIVE GPS" [ref=e2715]
                - cell [ref=e2716]:
                  - button [ref=e2717] [cursor=pointer]
              - row [ref=e2723]:
                - cell [ref=e2724]:
                  - generic [ref=e2726]:
                    - img "IND vehicle registration mark" [ref=e2727]:
                      - generic [ref=e2736]: IND
                    - text: TN-86
                - cell "ytuyeyuielyyeeyey (20 kg)" [ref=e2737]
                - cell "Diesel" [ref=e2738]
                - cell "Dry Van" [ref=e2739]
                - cell "III OBD-II" [ref=e2740]
                - cell [ref=e2741]:
                  - button [ref=e2742] [cursor=pointer]
              - row [ref=e2748]:
                - cell [ref=e2749]:
                  - generic [ref=e2751]:
                    - img "IND vehicle registration mark" [ref=e2752]:
                      - generic [ref=e2761]: IND
                    - text: MH-04-JK-5583
                - cell "Eicher Pro 2051 (20 kg)" [ref=e2762]
                - cell "Diesel" [ref=e2763]
                - cell "Dry Van" [ref=e2764]
                - cell "III OBD-II" [ref=e2765]
                - cell [ref=e2766]:
                  - button [ref=e2767] [cursor=pointer]
              - row [ref=e2773]:
                - cell [ref=e2774]:
                  - generic [ref=e2776]:
                    - img "IND vehicle registration mark" [ref=e2777]:
                      - generic [ref=e2786]: IND
                    - text: TN-59-BM-8888
                - cell "Tata maximo (2 Ton)" [ref=e2787]
                - cell "CNG" [ref=e2788]
                - cell "Dry Van" [ref=e2789]
                - cell "((•)) ACTIVE GPS" [ref=e2790]
                - cell [ref=e2791]:
                  - button [ref=e2792] [cursor=pointer]
              - row [ref=e2798]:
                - cell [ref=e2799]:
                  - generic [ref=e2801]:
                    - img "IND vehicle registration mark" [ref=e2802]:
                      - generic [ref=e2811]: IND
                    - text: TN-34-BM-9399
                - cell "Tata maximo (2 Ton)" [ref=e2812]
                - cell "CNG" [ref=e2813]
                - cell "Dry Van" [ref=e2814]
                - cell "((•)) ACTIVE GPS" [ref=e2815]
                - cell [ref=e2816]:
                  - button [ref=e2817] [cursor=pointer]
              - row [ref=e2823]:
                - cell [ref=e2824]:
                  - generic [ref=e2826]:
                    - img "IND vehicle registration mark" [ref=e2827]:
                      - generic [ref=e2836]: IND
                    - text: TN-67-LK-8829
                - cell "Tata nitro (2 Ton)" [ref=e2837]
                - cell "Diesel" [ref=e2838]
                - cell "Dry Van" [ref=e2839]
                - cell "((•)) ACTIVE GPS" [ref=e2840]
                - cell [ref=e2841]:
                  - button [ref=e2842] [cursor=pointer]
              - row [ref=e2848]:
                - cell [ref=e2849]:
                  - generic [ref=e2851]:
                    - img "IND vehicle registration mark" [ref=e2852]:
                      - generic [ref=e2861]: IND
                    - text: MH-04-JK
                - cell "Eicher Pro 2051 (20 kg)" [ref=e2862]
                - cell "Diesel" [ref=e2863]
                - cell "Dry Van" [ref=e2864]
                - cell "III OBD-II" [ref=e2865]
                - cell [ref=e2866]:
                  - button [ref=e2867] [cursor=pointer]
              - row [ref=e2873]:
                - cell [ref=e2874]:
                  - generic [ref=e2876]:
                    - img "IND vehicle registration mark" [ref=e2877]:
                      - generic [ref=e2886]: IND
                    - text: AB--EF
                - cell "Eicher Pro 2051 (20 kg)" [ref=e2887]
                - cell "Diesel" [ref=e2888]
                - cell "Dry Van" [ref=e2889]
                - cell "III OBD-II" [ref=e2890]
                - cell [ref=e2891]:
                  - button [ref=e2892] [cursor=pointer]
              - row [ref=e2898]:
                - cell [ref=e2899]:
                  - generic [ref=e2901]:
                    - img "IND vehicle registration mark" [ref=e2902]:
                      - generic [ref=e2911]: IND
                    - text: "-34-5"
                - cell "Eicher Pro 2051 (20 kg)" [ref=e2912]
                - cell "Diesel" [ref=e2913]
                - cell "Dry Van" [ref=e2914]
                - cell "III OBD-II" [ref=e2915]
                - cell [ref=e2916]:
                  - button [ref=e2917] [cursor=pointer]
              - row [ref=e2923]:
                - cell [ref=e2924]:
                  - generic [ref=e2926]:
                    - img "IND vehicle registration mark" [ref=e2927]:
                      - generic [ref=e2936]: IND
                    - text: MH-04-JK-5560
                - cell "Eicher Pro 2051 (20 kg)" [ref=e2937]
                - cell "Diesel" [ref=e2938]
                - cell "Dry Van" [ref=e2939]
                - cell "III OBD-II" [ref=e2940]
                - cell [ref=e2941]:
                  - button [ref=e2942] [cursor=pointer]
              - row [ref=e2948]:
                - cell [ref=e2949]:
                  - generic [ref=e2951]:
                    - img "IND vehicle registration mark" [ref=e2952]:
                      - generic [ref=e2961]: IND
                    - text: MH-04-JK-554
                - cell "Eicher Pro 2051 (20 kg)" [ref=e2962]
                - cell "Diesel" [ref=e2963]
                - cell "Dry Van" [ref=e2964]
                - cell "III OBD-II" [ref=e2965]
                - cell [ref=e2966]:
                  - button [ref=e2967] [cursor=pointer]
              - row [ref=e2973]:
                - cell [ref=e2974]:
                  - generic [ref=e2976]:
                    - img "IND vehicle registration mark" [ref=e2977]:
                      - generic [ref=e2986]: IND
                    - text: MH-04-JK-5542
                - cell "Eicher Pro 2051 (20 kg)" [ref=e2987]
                - cell "Diesel" [ref=e2988]
                - cell "Dry Van" [ref=e2989]
                - cell "III OBD-II" [ref=e2990]
                - cell [ref=e2991]:
                  - button [ref=e2992] [cursor=pointer]
              - row [ref=e2998]:
                - cell [ref=e2999]:
                  - generic [ref=e3001]:
                    - img "IND vehicle registration mark" [ref=e3002]:
                      - generic [ref=e3011]: IND
                    - text: MH-04-JK-5541
                - cell "Eicher Pro 2051 (20 kg)" [ref=e3012]
                - cell "Diesel" [ref=e3013]
                - cell "Dry Van" [ref=e3014]
                - cell "III OBD-II" [ref=e3015]
                - cell [ref=e3016]:
                  - button [ref=e3017] [cursor=pointer]
              - row [ref=e3023]:
                - cell [ref=e3024]:
                  - generic [ref=e3026]:
                    - img "IND vehicle registration mark" [ref=e3027]:
                      - generic [ref=e3036]: IND
                    - text: MH-04-JK-5533
                - cell "Eicher Pro 2051 (20 kg)" [ref=e3037]
                - cell "Diesel" [ref=e3038]
                - cell "Dry Van" [ref=e3039]
                - cell "III OBD-II" [ref=e3040]
                - cell [ref=e3041]:
                  - button [ref=e3042] [cursor=pointer]
              - row [ref=e3048]:
                - cell [ref=e3049]:
                  - generic [ref=e3051]:
                    - img "IND vehicle registration mark" [ref=e3052]:
                      - generic [ref=e3061]: IND
                    - text: MH-04-JK-5532
                - cell "Eicher Pro 2051 (20 kg)" [ref=e3062]
                - cell "Diesel" [ref=e3063]
                - cell "Dry Van" [ref=e3064]
                - cell "III OBD-II" [ref=e3065]
                - cell [ref=e3066]:
                  - button [ref=e3067] [cursor=pointer]
              - row [ref=e3073]:
                - cell [ref=e3074]:
                  - generic [ref=e3076]:
                    - img "IND vehicle registration mark" [ref=e3077]:
                      - generic [ref=e3086]: IND
                    - text: MH-04-JK-5531
                - cell "Eicher Pro 2051 (20 kg)" [ref=e3087]
                - cell "Diesel" [ref=e3088]
                - cell "Dry Van" [ref=e3089]
                - cell "III OBD-II" [ref=e3090]
                - cell [ref=e3091]:
                  - button [ref=e3092] [cursor=pointer]
              - row [ref=e3098]:
                - cell [ref=e3099]:
                  - generic [ref=e3101]:
                    - img "IND vehicle registration mark" [ref=e3102]:
                      - generic [ref=e3111]: IND
                    - text: MH-04-JK-5525
                - cell "Eicher Pro 2051 (20 kg)" [ref=e3112]
                - cell "Diesel" [ref=e3113]
                - cell "Tanker" [ref=e3114]
                - cell "III OBD-II" [ref=e3115]
                - cell [ref=e3116]:
                  - button [ref=e3117] [cursor=pointer]
              - row [ref=e3123]:
                - cell [ref=e3124]:
                  - generic [ref=e3126]:
                    - img "IND vehicle registration mark" [ref=e3127]:
                      - generic [ref=e3136]: IND
                    - text: MH-04-JK-552
                - cell "Eicher Pro 2051 (20 kg)" [ref=e3137]
                - cell "Diesel" [ref=e3138]
                - cell "Flatbed" [ref=e3139]
                - cell "III OBD-II" [ref=e3140]
                - cell [ref=e3141]:
                  - button [ref=e3142] [cursor=pointer]
              - row [ref=e3148]:
                - cell [ref=e3149]:
                  - generic [ref=e3151]:
                    - img "IND vehicle registration mark" [ref=e3152]:
                      - generic [ref=e3161]: IND
                    - text: MH-04-JK-5523
                - cell "Eicher Pro 2051 (20 kg)" [ref=e3162]
                - cell "Diesel" [ref=e3163]
                - cell "Open Body" [ref=e3164]
                - cell "III OBD-II" [ref=e3165]
                - cell [ref=e3166]:
                  - button [ref=e3167] [cursor=pointer]
              - row [ref=e3173]:
                - cell [ref=e3174]:
                  - generic [ref=e3176]:
                    - img "IND vehicle registration mark" [ref=e3177]:
                      - generic [ref=e3186]: IND
                    - text: TN-71-NG-9340
                - cell "Tata classic (3.5 Ton)" [ref=e3187]
                - cell "EV" [ref=e3188]
                - cell "Tanker" [ref=e3189]
                - cell "((•)) ACTIVE GPS" [ref=e3190]
                - cell [ref=e3191]:
                  - button [ref=e3192] [cursor=pointer]
              - row [ref=e3198]:
                - cell [ref=e3199]:
                  - generic [ref=e3201]:
                    - img "IND vehicle registration mark" [ref=e3202]:
                      - generic [ref=e3211]: IND
                    - text: TN-67-GH-3032
                - cell "Eicher (3 Ton)" [ref=e3212]
                - cell "CNG" [ref=e3213]
                - cell "Refrigerated" [ref=e3214]
                - cell "((•)) ACTIVE GPS" [ref=e3215]
                - cell [ref=e3216]:
                  - button [ref=e3217] [cursor=pointer]
              - row [ref=e3223]:
                - cell [ref=e3224]:
                  - generic [ref=e3226]:
                    - img "IND vehicle registration mark" [ref=e3227]:
                      - generic [ref=e3236]: IND
                    - text: TN-55-JB-0302
                - cell "Tata Heavy (2.9 Ton)" [ref=e3237]
                - cell "Diesel" [ref=e3238]
                - cell "Dry Van" [ref=e3239]
                - cell "III OBD-II" [ref=e3240]
                - cell [ref=e3241]:
                  - button [ref=e3242] [cursor=pointer]
              - row [ref=e3248]:
                - cell [ref=e3249]:
                  - generic [ref=e3251]:
                    - img "IND vehicle registration mark" [ref=e3252]:
                      - generic [ref=e3261]: IND
                    - text: TN-51-AD-9931
                - cell "Eicher pro (1.8 Ton)" [ref=e3262]
                - cell "CNG" [ref=e3263]
                - cell "Refrigerated" [ref=e3264]
                - cell "((•)) ACTIVE GPS" [ref=e3265]
                - cell [ref=e3266]:
                  - button [ref=e3267] [cursor=pointer]
              - row [ref=e3273]:
                - cell [ref=e3274]:
                  - generic [ref=e3276]:
                    - img "IND vehicle registration mark" [ref=e3277]:
                      - generic [ref=e3286]: IND
                    - text: TN-98-DF-2929
                - cell "Tata Gold (2 Ton)" [ref=e3287]
                - cell "Diesel" [ref=e3288]
                - cell "Tanker" [ref=e3289]
                - cell "III OBD-II" [ref=e3290]
                - cell [ref=e3291]:
                  - button [ref=e3292] [cursor=pointer]
              - row [ref=e3298]:
                - cell [ref=e3299]:
                  - generic [ref=e3301]:
                    - img "IND vehicle registration mark" [ref=e3302]:
                      - generic [ref=e3311]: IND
                    - text: TN-07-BG-8920
                - cell "Toyoto hilux (1.3 Ton)" [ref=e3312]
                - cell "CNG" [ref=e3313]
                - cell "Dry Van" [ref=e3314]
                - cell "((•)) ACTIVE GPS" [ref=e3315]
                - cell [ref=e3316]:
                  - button [ref=e3317] [cursor=pointer]
              - row [ref=e3323]:
                - cell [ref=e3324]:
                  - generic [ref=e3326]:
                    - img "IND vehicle registration mark" [ref=e3327]:
                      - generic [ref=e3336]: IND
                    - text: TN-06-PL-8942
                - cell "Mahindra XL (2 Ton)" [ref=e3337]
                - cell "EV" [ref=e3338]
                - cell "Tanker" [ref=e3339]
                - cell "III OBD-II" [ref=e3340]
                - cell [ref=e3341]:
                  - button [ref=e3342] [cursor=pointer]
              - row [ref=e3348]:
                - cell [ref=e3349]:
                  - generic [ref=e3351]:
                    - img "IND vehicle registration mark" [ref=e3352]:
                      - generic [ref=e3361]: IND
                    - text: TN-94-TG-3290
                - cell "Tata ace (1 Ton)" [ref=e3362]
                - cell "CNG" [ref=e3363]
                - cell "Refrigerated" [ref=e3364]
                - cell "III OBD-II" [ref=e3365]
                - cell [ref=e3366]:
                  - button [ref=e3367] [cursor=pointer]
          - generic [ref=e3373]:
            - paragraph [ref=e3374]: Need to update batch rosters? Supports CSV. XLSX or telemtrics exports.
            - button "Download fleet template.csv" [ref=e3375] [cursor=pointer]
          - generic [ref=e3380]:
            - paragraph [ref=e3385]: Default Dispatch Constraints
            - generic [ref=e3386]:
              - generic [ref=e3387]:
                - text: Max stops per route
                - textbox "Max stops per route Recommended limit for Mumbai traffic" [ref=e3390]: "9"
                - text: Recommended limit for Mumbai traffic
              - generic [ref=e3391]:
                - text: Default start origin
                - textbox "Default start origin Main mornign dispatch yard" [ref=e3394]: Kanchipuran
                - text: Main mornign dispatch yard
              - generic [ref=e3395]:
                - text: Service duration buffer
                - textbox "Service duration buffer Unloading & signature SLA buffer" [ref=e3398]: "500"
                - text: Unloading & signature SLA buffer
          - generic [ref=e3399]:
            - generic [ref=e3405]:
              - generic [ref=e3406]: Auto-sync telematics profiles
              - paragraph [ref=e3407]: Fleet protocals will sync live Odometer & GPS coordinates into dispatch tables.
            - checkbox [checked] [ref=e3408]
          - generic [ref=e3409]:
            - button "Back" [ref=e3410] [cursor=pointer]
            - generic [ref=e3414]: Step 2 of 4
            - button "Continue to Users & Roles" [ref=e3415] [cursor=pointer]
  - generic [ref=e3419]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e3420] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e3421] [cursor=pointer]:
      - /url: "#terms"
```

# Test source

```ts
  1   | const { expect } = require('@playwright/test');
  2   | const { faker } = require('@faker-js/faker');
  3   |  
  4   | const TIERS = ['20-35 Vehicles', '36-50 Vehicles', 'Custom Fleet'];
  5   |  
  6   | class FleetPage {
  7   |   constructor(page) {
  8   |     this.page = page;
  9   |     this.popup = page.locator('//h3[normalize-space()="Add Starter Vehicle"]');
  10  |     this.plate = page.getByPlaceholder('e.g. TN-01-AB-1234')
  11  |     this.model = page.getByPlaceholder('e.g. Tata Ace / Eicher Pro');
  12  |     this.payload = page.getByPlaceholder('e.g. 2.5');
  13  |     this.fuel = this.dropdown('Diesel');
  14  |     this.body = this.dropdown('Dry Van');
  15  |     this.telematics = this.dropdown('ACTIVE GPS');
  16  |     this.rows = page.locator('tbody tr');
  17  |     this.entered = {};
  18  |   }
  19  |  
  20  |   dropdown(option) {
  21  |     return this.page.locator('select')
  22  |       .filter({ has: this.page.locator('option', { hasText: option }) });
  23  |   }
  24  |  
  25  |   button(name) {
  26  |     return this.page.getByRole('button', { name });
  27  |   }
  28  |  
  29  |   async completeOrganization() {
  30  |     const next=this.button(/continue/i);
  31  |     await expect(next).toBeVisible();
  32  |     if(!this.page.url().includes('/onboarding/fleet')){
  33  |         await next.click();
  34  |     }
  35  |     await this.verifyPage();
  36  |   }
  37  |  
  38  |   async verifyPage() {
  39  |     await expect(this.page).toHaveURL(/onboarding\/fleet/);
  40  |     await this.verifyHeading('Configure your fleet & vehicles');
  41  |   }
  42  |  
  43  |   async verifyHeading(title) {
  44  |     await expect(this.page.getByRole('heading', { name: title })).toBeVisible();
  45  |   }
  46  |  
  47  |   async verifyCurrentStep(step) {
  48  |     const item = this.page.locator('div, li')
  49  |       .filter({ hasText: step })
  50  |       .filter({ hasText: /current step/i })
  51  |       .last();
  52  |     await expect(item).toBeVisible();
  53  |     await expect(item).not.toContainText('Organization & branches');
  54  |     await expect(item).not.toContainText('Users & roles');
  55  |   }
  56  |  
  57  |   async clickButton(name) {
  58  |     this.tier=name;
  59  |     if (name === 'Add vehicle') {
  60  |         await expect(this.rows.nth(1)).toBeVisible();
  61  |     this.rowCount=await this.rows.count();
  62  | }
  63  |     await this.button(name).click();
  64  |   }
  65  |  
  66  |   async tierColors() {
  67  |     const colors = {};
  68  |     for (const tier of TIERS) {
  69  |       colors[tier] = await this.button(tier)
  70  |         .evaluate((el) => getComputedStyle(el).backgroundColor);
  71  |     }
  72  |     return colors;
  73  |   }
  74  |  
  75  |   async verifyTierSelected(tier) {
  76  |     await this.page.mouse.move(0, 0);
> 77  |     await expect.poll(async ()=>(await this.tierColors())[tier]).toBe('rgb(40, 100, 237)');
      |                                                                  ^ Error: expect(received).toBe(expected) // Object.is equality
  78  |    
  79  |   }
  80  |  
  81  |   async verifyOtherTiersNotSelected() {
  82  |     await this.page.mouse.move(0,0);
  83  |     await expect.poll(async ()=>{
  84  |       const colors=await this.tierColors();
  85  |       return Object.keys(colors).filter(t=>colors[t]==='rgb(40, 100, 237)');
  86  | 
  87  |     }).toEqual([this.tier]);
  88  |   }
  89  |  
  90  |   async verifyPopup(title) {
  91  |     await expect(this.page.getByText(title)).toBeVisible();
  92  |   }
  93  |  
  94  |   async verifyPopupClosed() {
  95  |     await expect(this.popup).toBeHidden();
  96  |   }
  97  |  
  98  |   async verifyFields(labels) {
  99  |     for (const label of labels) {
  100 |       const text = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  101 |       await expect(this.page.getByText(new RegExp(`^${text}\\s*\\*?$`))).toBeVisible();
  102 |     }
  103 |   }
  104 |  
  105 |   async enter(field, value) {
  106 |     if (value === 'UNIQUE') {
  107 |       const letters = faker.string.alpha({ length: 2, casing: 'upper' });
  108 |       value = `TN-01-${letters}-${faker.string.numeric(4)}`;
  109 |     }
  110 |     this.entered[field] = value;
  111 |     await this[field].fill(value);
  112 |     await expect(this[field]).toHaveValue(value);
  113 |   }
  114 |  
  115 |   async select(field, value) {
  116 |     this.entered[field] = value;
  117 |     const options=(await this[field].locator('option').allTextContents()).map((o)=> o.trim());
  118 |     const match=options.find((o)=>o.toLowerCase()===value.toLowerCase());
  119 |     expect(match,`"${value}".options: ${options.join(',')}`).toBeDefined();
  120 |     await this[field].selectOption({ label: match });
  121 |     await expect(this[field].locator('option:checked')).toHaveText(match);
  122 |   }
  123 |  
  124 |   async fillAll() {
  125 |     await this.enter('plate', 'UNIQUE');
  126 |     await this.enter('model', 'Tata Ace');
  127 |     await this.enter('payload', '2');
  128 |   }
  129 |  
  130 |   async verifyVehicleAdded() {
  131 |     const { plate, model, payload, fuel, body, telematics } = this.entered;
  132 |     const row = this.rows.filter({ hasText: plate });
  133 |     for (const text of [`${model} (${payload} Ton)`, fuel, body, telematics]) {
  134 |       await expect(row).toContainText(text);
  135 |     }
  136 |   }
  137 |  
  138 |   async verifyVehicleNotAdded() {
  139 |     await expect(this.rows).toHaveCount(this.rowCount);
  140 |   }
  141 |  
  142 |   async verifyFieldsEmpty() {
  143 |     for (const field of [this.plate, this.model, this.payload]) {
  144 |       await expect(field).toHaveValue('');
  145 |     }
  146 |   }
  147 |  
  148 |   async verifyText(text) {
  149 |     await expect(this.page.getByText(text).first()).toBeVisible();
  150 |   }
  151 |  
  152 |   async verifyButton(name) {
  153 |     await expect(this.button(name)).toBeVisible();
  154 |   }
  155 |  
  156 |   async verifyUsersPage() {
  157 |     await expect(this.page).not.toHaveURL(/onboarding\/fleet/);
  158 |     await expect(this.page.getByRole('heading', { name: /users|roles/i }).first()).toBeVisible();
  159 |   }
  160 | 
  161 |   async verifyValidation(message){
  162 |     const invalid=this.page.locator('input:invalid').first();
  163 |     const appError=this.page.getByText(message).first();
  164 |     await expect.poll(async()=>{
  165 |         if(await appError.isVisible())return message;
  166 |         if(await invalid.count()){
  167 |             return invalid.evaluate((el)=>el.validationMessage);
  168 |         }
  169 |         return'';
  170 |     }).toContain(message);
  171 |   }
  172 | }
  173 | module.exports=FleetPage;
  174 |  
```
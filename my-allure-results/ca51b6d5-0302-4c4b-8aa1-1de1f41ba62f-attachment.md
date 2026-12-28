# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\hub.feature.spec.js >> RouteIQ Hub Selection >> Hub Page shows all details
- Location: .features-gen\features\hub.feature.spec.js:12:7

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('//input[@type="radio"]').first().locator('xpath=ancestor::*[contains(translate(.,"Hub Code","HUBCODE","hubcode"),"hub code"][1]')
Expected pattern: /Hub Code:\s*\S+/i
Error: SyntaxError: Failed to execute 'evaluate' on 'Document': The string 'ancestor::*[contains(translate(.,"Hub Code","HUBCODE","hubcode"),"hub code"][1]' is not a valid XPath expression.
    at Object.queryAll (<anonymous>:6481:25)
    at InjectedScript._queryEngineAll (<anonymous>:7241:49)
    at InjectedScript.querySelectorAll (<anonymous>:7228:30)
    at eval (eval at evaluate (:370:30), <anonymous>:2:42)
    at UtilityScript.evaluate (<anonymous>:372:16)
    at UtilityScript.<anonymous> (<anonymous>:1:44)

Call log:
  - Expect "toContainText" locator('//input[@type="radio"]').first().locator('xpath=ancestor::*[contains(translate(.,"Hub Code","HUBCODE","hubcode"),"hub code"][1]') with timeout 5000ms
  - waiting for locator('//input[@type="radio"]').first().locator('xpath=ancestor::*[contains(translate(.,"Hub Code","HUBCODE","hubcode"),"hub code"][1]')

```

# Page snapshot

```yaml
- main [ref=e3]:
  - generic [ref=e4]:
    - region "Notifications Alt+T"
    - generic [ref=e5]:
      - link [ref=e7] [cursor=pointer]:
        - /url: /auth/login
      - generic [ref=e19]:
        - paragraph [ref=e20]: Signed in ad TestingTeam
        - button "Signed out" [ref=e21] [cursor=pointer]
  - generic [ref=e22]:
    - region "Notifications Alt+T"
    - generic [ref=e23]:
      - heading "Select operational hub" [level=1] [ref=e24]
      - paragraph [ref=e25]: RouteIQ Demo Organization • Choose your primary dispatch hub
    - generic [ref=e26]:
      - generic [ref=e27] [cursor=pointer]:
        - radio [checked] [ref=e29]
        - generic [ref=e30]:
          - generic [ref=e31]:
            - generic [ref=e32]: Bhiwandi central hub
            - generic [ref=e33]: PRIMARY
          - paragraph [ref=e34]: Rajiv Gandhi Salai , Elcot Sez, sholiganallur, Chennai, Chennai, Tamil Nadu, 600119
          - paragraph [ref=e35]: "Hub code: BH-001"
        - generic "Active status" [ref=e36]
      - generic [ref=e37] [cursor=pointer]:
        - radio [ref=e39]
        - generic [ref=e40]:
          - generic [ref=e41]: Pallavaram
          - paragraph [ref=e43]: Vazhuthalambedu, Chennai Metropolitan Area, Tamil Nadu, 600069
          - paragraph [ref=e44]: "Hub code: PALL-001"
        - generic "Active status" [ref=e45]
    - button "Launch Operations Dashboard" [ref=e46] [cursor=pointer]
  - generic [ref=e50]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e51] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e52] [cursor=pointer]:
      - /url: "#terms"
```
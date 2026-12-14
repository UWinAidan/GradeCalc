# Status — 2026-12-14

| Item | State |
|---|---|
| Plan approved (rounds 0–6) | ✅ 2026-11-18 |
| Repo scaffold: CLAUDE/TODO/DECISIONS/STATUS/README, 4 agents, ContextKeeper, LeakGuard + pre-push hook | ✅ Round 0 |
| D1 database `gradecalc` | ✅ created (empty; schema comes in Round 5) |
| About, Privacy, footer disclaimer, theme (coming-soon page replaced by the calculator in Round 2) | ✅ Round 0 |
| Workers Builds → gradecalc.aidanwbrown.com | ✅ connected (build command `node scripts/leakguard.mjs --ci`) |
| Tests | ✅ run-tests 260/0 · ui-check 476/0 · LeakGuard PASS (2026-11-20, Round 6) |
| Math (Round 1) | ✅ shared/calc.js; run-tests 115/0 (CalcCheck found 7 edge-case bugs, fixed); UWindsor scale cited |
| Guest app (Round 2) | ✅ / is the calculator (localStorage); reviewed by CalcCheck (8 page bugs fixed), AuthGuard (hardened), GuideWriter, LeakGuard |
| Edit structure (Round 3) | ✅ undo/redo, reorder, duplicate, bulk edit, previews, archive; ⓘ + footer fixes; CalcCheck (3 bugs + 1 preview mismatch fixed), AuthGuard (stale-tab writes refused, drag/paste hardened), GuideWriter, LeakGuard |
| Files (Round 4) | ✅ Excel/CSV/JSON export + import (replace/add, undo), course templates, SheetJS CE vendored; conflict banner; ⓘ "higher or lower". CalcCheck 9 bugs fixed, AuthGuard 4 fixed (xlsx range DoS, deep nesting, n² import, undo-import overwrite), GuideWriter, LeakGuard |
| Accounts (5) | ✅ Google + Microsoft OIDC, consent, sync + conflicts, account + admin dialogs (2026-11-20). AuthGuard 7 fixed, CalcCheck 3 bugs fixed, GuideWriter, LeakGuard. Needs Aidan's setup (OAuth apps, secrets, migration) |
| Accounts live (Google only) | ✅ 2026-12-13/14: remote D1 migrated, Google OAuth app published (branding verification submitted), secrets + ADMIN_SUB set, admin checked live. Microsoft deferred (TODO "Later"); "coming soon" wording replaced |
| Guide + PWA (6) | ✅ /help (5 steps, worked example checked against calc.js, every field, searchable FAQ), Privacy final, manifest + network-first service worker (offline), polish (2026-11-20). CalcCheck 7 claims fixed, GuideWriter labels/fields, AuthGuard 1 SW bug fixed + SW tests, LeakGuard PASS |

## Session handoff (ContextKeeper)
Updated: 2026-12-14 · branch `main` · step 7 committed + pushed after `be4ddc8` (see `git log -1`).

**Goal:** Accounts go-live (TODO "Accounts go-live (Aidan)"), Google only; step 7 = wording + all checks + commit + push.

**Done this session**
- Remote D1 migrated (users/sessions/gradebooks + 2 indexes; "No migrations to apply").
- Google OAuth app published; domain verified (Search Console DNS TXT); branding verification submitted (pending).
- Secrets set by Aidan: SESSION_SECRET, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, ADMIN_SUB. Admin dialog works for
  Aidan (observed by Aidan). Live: /api/me → providers ["google"]; /auth/login/google → Google (exact redirect URI,
  scope openid email, PKCE S256); /auth/login/microsoft → ?signin=unavailable; /api/admin signed out → 401.
- be4ddc8: Microsoft button hidden (`SIGNIN_PROVIDERS` in site/js/app.js), ui-accounts check updated, worker.test.js
  pins wrangler.jsonc rate limits, TODO "Later" (Microsoft; needs free Azure account).
- Step 7 commit: help.html (Accounts, q-account, q-school, q-two, q-storage), privacy.html (Google only, Last
  updated 2026-12-14), app.js (welcome link "Sign in with Google (optional)"; GuideWriter changed the unavailable toast
  to "Sign-in isn’t available right now…"), ui-check.mjs FAQ map 'need an account' → q-account, DECISIONS (Google only,
  no consent/rate_limits tables, no /admin URL), TODO (steps 4–5 ticked, profile-scope note), STATUS table row.
- Reviews: AuthGuard no issues; GuideWriter 1 wording fix (above).

**State (observed):** run-tests, full ui-check and LeakGuard all pass on the step-7 tree (counts in the commit report).

**Next steps**
1. Later: Microsoft (TODO "Later"); Google branding verification approval; live two-device sync + delete-account check.

**Gotchas**
- Bash heredocs with backticks fail: write Python edit scripts to the scratchpad; normalise CRLF (help/privacy/TODO).
- run-tests takes >2 min, ui-check several more: run in background.
- In Git Bash, curl `-w "/admin ..."` gets path-mangled (MSYS); avoid leading slashes in -w strings.
- Admin = Account dialog → Admin → Accounts and storage (/api/admin). There is no /admin page (by decision).
- Don't print the ADMIN_SUB / subject value in chat; check shape with length()/GLOB in D1.

**Read first:** TODO.md "Accounts go-live" + "Later", DECISIONS "Accounts (Round 5)", site/js/app.js `SIGNIN_PROVIDERS`.

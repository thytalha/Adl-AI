# AdlAI Corpus — sources, coverage, verification

Compiled 2026-12-03 from official sources only. Pipeline per entry: official source URL → provision chunk → entry {act, section, trilingual summaries, steps, documents, forum, source URL, version date, verification status} in `src/data/*.ts`. Hamna Faisal (Legal & Compliance) gives final legal sign-off on #/review; "source-checked" below means the provision was verified against the official text cited.

## Coverage (honest tiers)
- **Tier 1 bundled:** Constitution index — headings for Articles 1–280 transcribed from the official Contents (Ministry of Law 13th Edition, amended to the 26th Amendment, 24 Oct 2024; sindhlaws.gov.pk official PDF), Parts I–XII, plus 13 citizen-article details (9, 10, 10A, 11, 14, 19, 19A, 24, 25, 25A, 175, 184, 199) with official-text excerpts spot-checked line-by-line. NA official PDF: na.gov.pk.
- **Tier 2 provision entries:** 51 entries across 23 acts/instruments; **50 verified_source_checked, 1 pending_legal_review**.
- **Tier 3 registry:** 24 official texts on #/laws with coverage badges; registry-only items link the official full text and are labelled as linked, not bundled.

## Entries per act
Payment of Wages Act 1936 (Punjab-adapted) 2 · Sindh Payment of Wages Act 2015 2 · Punjab Rented Premises Act 2009 2 · Sindh Rented Premises Ordinance 1979 1 · KP/Balochistan eviction framework 1 (pending, no section numbers) · Harassment Act 2010 3 · Constitution 14 (13 details + rights overview) · CPC 1908 2 · Contract Act 1872 1 · Specific Relief Act 1877 1 · MFLO 1961 2 · Family Courts Act 1964 1 · Guardians & Wards Act 1890 1 · PECA 2016 2 · Punjab Consumer Protection Act 2005 1 · Limitation Act 1908 1 · Court Fees Act 1870 1 · Bar Councils Act 1973 1 · LJCP DLECs 1 · ADR Act 2017 1 · CrPC 1898 6 · PPC 1860 4.

## Key verified provisions (official sources)
- Wages: Payment of Wages Act 1936 ss.4/5/7/15 (Punjab-adapted text incl. 2014 Amendment); Sindh Act 2015 ss.5/6/7/15 (sindhlaws.gov.pk).
- Eviction: Punjab Rented Premises Act 2009 ss.5/12/15; Sindh Ordinance 1979 ss.13/15/17 (sindhlaws.gov.pk). "KPK Rented Premises Act 2014" and "Balochistan Rent Restriction Act 2013" could NOT be verified on official sources — not cited.
- Harassment: Act 2010 ss.2(e)/(h)/(n), 3, 4, 7, 8, 10 (pakistancode.gov.pk). 2022 federal amendment: pending confirmation.
- Criminal: CrPC ss.54, 154–155, 61/167, 496, 497, 498/498-A (official court reproductions; ss.497(3)–(5) wording pending — not quoted); PPC ss.332, 378/379, 415/417/420, 503/506 (official PPC text).
- Civil/family/cyber: CPC s.96 + Order XXXIX; Contract s.10; Specific Relief s.42; MFLO ss.7/9 (mora.gov.pk); Family Courts s.5; Guardians s.17; PECA ss.3/21 (na.gov.pk — s.21 punishment figure deliberately not stated pending Gazette confirmation); Punjab Consumer ss.11/16/18/19; Limitation s.3 (no periods stated); Court Fees ss.4/6 (no rates stated); Bar Council legal aid s.13(1)(la) (pakistanbarcouncil.org); ADR Act 2017 (ICT scope noted).
- Judiciary: Supreme Court Rules 1980 and court structure (supremecourt.gov.pk / scp.gov.pk); Federal Constitutional Court under the 27th Amendment (Constitution 14th Ed. 2025, na.gov.pk) — flagged for Hamna re-verification; DLECs (ljcp.gov.pk).

## Pending for Hamna (never invented)
1. KP/Balochistan eviction provision text (entry claims no section numbers).
2. PECA s.21 punishment figure; CrPC ss.497(3)–(5) verbatim; Harassment Act 2022 amendment scope.
3. 27th Amendment FCC operational position; per-act deep links replacing generic Pakistan Code registry links.
4. Urdu/Roman summaries for non-MVP entries (currently labelled English fallback).

Re-verify: open each entry's source_url, compare section text, then record the decision on #/review and export the JSON.

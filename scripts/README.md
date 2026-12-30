# Balloon Comics shorts

These standalone strips are separate from the series on the character pages. Each number identifies one short. Pick a title below, or open a character’s file to see everyone they appear with. A shared scene has one script, linked from every participant’s list.

The three-digit numbers stay with the stories. The shorter numbers in a character’s list simply count their active appearances.

## From page to video

1. Open the strip and follow the cast links to the original portraits. Use the proportions, faces, clothes and accent colours in those drawings. Keep the grey background, uneven black outlines and white fills. Floating Head stays a head. Troubled Girl passes through solid objects.
2. Frame for a vertical phone screen. Give the first action the opening frame. Treat each numbered beat as one comic panel. The ranges include the reaction at the end, so avoid a title sequence.
3. Speak the quoted dialogue following a character’s name. Treat phone alerts, signs and labels as text in the scene. Keep subtitles clear of the prop that carries the joke. In a silent strip, use the specified sounds and timing.
4. Hold the final look long enough to read it. Cut back to the opening composition where the gag loops. Label the export with the three-digit strip number and title.

## Managing the list

- Run `node scripts/queue.mjs done 001` from the repo root after making that video. The script moves to `scripts/archive/` and disappears from the active lists for the whole cast. Keep finished numbers retired.
- To add a solo, append a new numbered section to that character’s Markdown file. For a shared strip, copy the format in `shared/` and put the number and all cast slugs in the filename. Use the next unused number across both active and archived strips.
- Run `node scripts/queue.mjs` after edits to refresh the indexes. The sections between the list comments are generated. Run `node scripts/queue.mjs --check` to validate without writing.
- Everything here is public in GitHub. Keep it outside the website’s imports, page routes and public assets.

## Active strips

<!-- list -->

| No. | Strip | Cast | Time |
| --- | --- | --- | --- |
| 001 | [Can You Hear Me?](shared/001-quiet-guy-and-happy-girlfriend.md) | [Quiet Guy](quiet-guy.md), [Happy Girlfriend](happy-girlfriend.md) | 12s |
| 002 | [Something Different](shared/002-disappointed-wife-and-unloving-husband.md) | [Disappointed Wife](disappointed-wife.md), [Unloving Husband](unloving-husband.md) | 14s |
| 003 | [After You](shared/003-sad-girl-and-uninterested-girl.md) | [Sad Girl](sad-girl.md), [Uninterested Girl](uninterested-girl.md) | 15s |
| 004 | [Up NEPA](shared/004-shocked-guy-and-unfazed-guy.md) | [Shocked Guy](shocked-guy.md), [Unfazed Guy](unfazed-guy.md) | 12s |
| 005 | [One Naira](shared/005-heart-broken-girl-and-inquisitive-girl.md) | [Heart-broken Girl](heart-broken-girl.md), [Inquisitive Girl](inquisitive-girl.md) | 15s |
| 006 | [See Me Outside](shared/006-bully-and-disappointed-teacher.md) | [Bully](bully.md), [Disappointed Teacher](disappointed-teacher.md) | 15s |
| 007 | [Ten Thousand Steps](shared/007-fierce-girl-and-lazy-guy.md) | [Fierce Girl](fierce-girl.md), [Lazy Guy](lazy-guy.md) | 15s |
| 008 | [Photo Booth](shared/008-afro-girl-and-floating-head.md) | [Afro Girl](afro-girl.md), [Floating Head](floating-head.md) | 15s |
| 009 | [Behind Your Ear](shared/009-mischievous-guy-and-rich-girl.md) | [Mischievous Guy](mischievous-guy.md), [Rich Girl](rich-girl.md) | 12s |
| 010 | [Just a Quick Call](shared/010-employed-girl-and-excited-girl.md) | [Employed Girl](employed-girl.md), [Excited Girl](excited-girl.md) | 15s |
| 011 | [Again!](shared/011-troubled-girl-and-excited-guy.md) | [Troubled Girl](troubled-girl.md), [Excited Guy](excited-guy.md) | 15s |
| 012 | [Sound Check](shared/012-excited-guy-and-quiet-guy.md) | [Excited Guy](excited-guy.md), [Quiet Guy](quiet-guy.md) | 15s |
| 013 | [A Chance of Rain](shared/013-sad-girl-and-unfazed-guy.md) | [Sad Girl](sad-girl.md), [Unfazed Guy](unfazed-guy.md) | 15s |
| 014 | [Don’t Guess](shared/014-happy-girlfriend-and-inquisitive-girl.md) | [Happy Girlfriend](happy-girlfriend.md), [Inquisitive Girl](inquisitive-girl.md) | 15s |
| 015 | [Every Year](shared/015-unloving-husband-and-employed-girl.md) | [Unloving Husband](unloving-husband.md), [Employed Girl](employed-girl.md) | 15s |
| 016 | [The Other Receipt](shared/016-disappointed-wife-and-rich-girl.md) | [Disappointed Wife](disappointed-wife.md), [Rich Girl](rich-girl.md) | 15s |
| 017 | [Silent K](shared/017-shocked-guy-and-disappointed-teacher.md) | [Shocked Guy](shocked-guy.md), [Disappointed Teacher](disappointed-teacher.md) | 15s |
| 018 | [Please Crop Him Out](shared/018-heart-broken-girl-and-mischievous-guy.md) | [Heart-broken Girl](heart-broken-girl.md), [Mischievous Guy](mischievous-guy.md) | 15s |
| 019 | [You First](shared/019-lazy-guy-and-uninterested-girl.md) | [Lazy Guy](lazy-guy.md), [Uninterested Girl](uninterested-girl.md) | 15s |
| 020 | [Stand Up](shared/020-bully-and-floating-head.md) | [Bully](bully.md), [Floating Head](floating-head.md) | 10s |
| 021 | [Small Gele](shared/021-excited-girl-and-afro-girl.md) | [Excited Girl](excited-girl.md), [Afro Girl](afro-girl.md) | 15s |
| 022 | [How Low?](shared/022-fierce-girl-and-troubled-girl.md) | [Fierce Girl](fierce-girl.md), [Troubled Girl](troubled-girl.md) | 15s |
| 023 | [The Last Puff-Puff](shared/023-sad-girl-and-quiet-guy-and-rich-girl-and-bully.md) | [Sad Girl](sad-girl.md), [Quiet Guy](quiet-guy.md), [Rich Girl](rich-girl.md), [Bully](bully.md) | 15s |
| 024 | [Through the Wall](shared/024-disappointed-wife-and-unloving-husband-and-inquisitive-girl-and-troubled-girl.md) | [Disappointed Wife](disappointed-wife.md), [Unloving Husband](unloving-husband.md), [Inquisitive Girl](inquisitive-girl.md), [Troubled Girl](troubled-girl.md) | 15s |
| 025 | [Next Slide](shared/025-employed-girl-and-disappointed-teacher-and-unfazed-guy-and-mischievous-guy.md) | [Employed Girl](employed-girl.md), [Disappointed Teacher](disappointed-teacher.md), [Unfazed Guy](unfazed-guy.md), [Mischievous Guy](mischievous-guy.md) | 15s |
| 026 | [Play It Again](shared/026-excited-girl-and-shocked-guy-and-uninterested-girl.md) | [Excited Girl](excited-girl.md), [Shocked Guy](shocked-guy.md), [Uninterested Girl](uninterested-girl.md) | 15s |
| 027 | [Catch!](shared/027-floating-head-and-happy-girlfriend-and-afro-girl.md) | [Floating Head](floating-head.md), [Happy Girlfriend](happy-girlfriend.md), [Afro Girl](afro-girl.md) | 15s |
| 028 | [One More Lap](shared/028-heart-broken-girl-and-lazy-guy-and-fierce-girl-and-excited-guy.md) | [Heart-broken Girl](heart-broken-girl.md), [Lazy Guy](lazy-guy.md), [Fierce Girl](fierce-girl.md), [Excited Guy](excited-guy.md) | 15s |
| 029 | [The Small Bag](sad-girl.md#029-the-small-bag) | [Sad Girl](sad-girl.md) | 12s |
| 030 | [One Last Present](happy-girlfriend.md#030-one-last-present) | [Happy Girlfriend](happy-girlfriend.md) | 10s |
| 031 | [A Few Words](quiet-guy.md#031-a-few-words) | [Quiet Guy](quiet-guy.md) | 12s |
| 032 | [For Safekeeping](unloving-husband.md#032-for-safekeeping) | [Unloving Husband](unloving-husband.md) | 15s |
| 033 | [The Blue Tin](shocked-guy.md#033-the-blue-tin) | [Shocked Guy](shocked-guy.md) | 10s |
| 034 | [Donation Day](heart-broken-girl.md#034-donation-day) | [Heart-broken Girl](heart-broken-girl.md) | 12s |
| 035 | [World’s Best](disappointed-teacher.md#035-worlds-best) | [Disappointed Teacher](disappointed-teacher.md) | 10s |
| 036 | [Five More Minutes](lazy-guy.md#036-five-more-minutes) | [Lazy Guy](lazy-guy.md) | 10s |
| 037 | [Full Length](floating-head.md#037-full-length) | [Floating Head](floating-head.md) | 12s |
| 038 | [Free Delivery](rich-girl.md#038-free-delivery) | [Rich Girl](rich-girl.md) | 12s |
| 039 | [Be Prepared](unfazed-guy.md#039-be-prepared) | [Unfazed Guy](unfazed-guy.md) | 12s |
| 040 | [A Thousand](excited-girl.md#040-a-thousand) | [Excited Girl](excited-girl.md) | 12s |
| 041 | [Moving Target](fierce-girl.md#041-moving-target) | [Fierce Girl](fierce-girl.md) | 15s |
| 042 | [Select All](inquisitive-girl.md#042-select-all) | [Inquisitive Girl](inquisitive-girl.md) | 15s |
| 043 | [Push](mischievous-guy.md#043-push) | [Mischievous Guy](mischievous-guy.md) | 12s |
| 044 | [Exhibit A](disappointed-wife.md#044-exhibit-a) | [Disappointed Wife](disappointed-wife.md) | 15s |
| 045 | [The Commute](employed-girl.md#045-the-commute) | [Employed Girl](employed-girl.md) | 10s |
| 046 | [Victory Speech](excited-guy.md#046-victory-speech) | [Excited Guy](excited-guy.md) | 12s |
| 047 | [Wash Day](afro-girl.md#047-wash-day) | [Afro Girl](afro-girl.md) | 12s |
| 048 | [For the Record](bully.md#048-for-the-record) | [Bully](bully.md) | 12s |
| 049 | [Automatic Doors](troubled-girl.md#049-automatic-doors) | [Troubled Girl](troubled-girl.md) | 10s |
| 050 | [The Corner Seat](uninterested-girl.md#050-the-corner-seat) | [Uninterested Girl](uninterested-girl.md) | 15s |

<!-- /list -->

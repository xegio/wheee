# Stage 3 check: "Letting someone else step in when the person who knows cannot"

Checked on 2026-12-25. 78 sources opened and logged. Every statement of evidence is tagged **verified** (I opened the source in this session and it says this), **reported** (a secondary source or a search result says so) or **inference** (my reasoning or unchecked background knowledge).

## The need

People need someone else to be able to step in and run things (household money, bills, accounts, insurance, the routines of children and other dependants, a small business) if the person who normally does it is suddenly ill, away or dead. And the person who holds that knowledge needs a way to get it out of their head without a large, morbid, one-off project.

The need has two halves, and they come out differently:

1. **A place to put the knowledge, and a way for the right person to get it at the right time.** This exists many times over, free and paid, on paper and in software, and inside the phone.
2. **Getting the knowledge out of the knower's head without a big sit-down project, and keeping it current.** I found nothing in wide use that does this. It is the reason the first half is so little used.

## Search log (all 2026-12-25)

**Web searches (33 queries).** By solution name: digital estate planning vault; digital legacy platform; "family operating system" / "lifehub"; emergency binder / legacy binder / death binder / ICE binder; "in case I die" folder / death file; next-of-kin box (Nokbox); "I'm Dead, Now What?" planner; legacy contact; inactive account manager; password manager emergency access; dead man's switch; ending note (Japan); trusted contact (FINRA); lasting power of attorney; Tell Us Once; carer contingency / back-up plan; small business succession or continuity plan. By problem: "spouse doesn't know finances how do you keep track"; widow "had no idea" husband handled all finances; "what happens to your accounts when you die" Ask HN; "is there an app for" emergency binder; share of adults who have told family where documents are; how people store passwords; couples sharing passwords. By change: what Apple, Google, Microsoft, ChatGPT, Gemini added in 2025 and 2026. By failure: shutdowns, founders' post-mortems, defunct lists.

**Places opened directly.** Apple App Store search API (US store, 24 search terms, rating counts; about a third of the calls came back empty because of rate limiting); Google Play search and listing pages (download bands); GitHub repository search API (stars, last push); Hacker News (Algolia search plus two threads); Amazon product page; company sites and pricing pages (Trustworthy, Everplans, GoodTrust, Prisidio, Nokbox, Kubera, FidSafe, Cake, Lantern/Wellthy, Octopus Legacy, MyWishes, Dead Man's Switch); help pages (Apple, Google, Microsoft, Bitwarden, Proton, 1Password forum, OpenAI forum); GOV.UK (Office of the Public Guardian annual report, Tell Us Once); Pew, Gallup, Ipsos, Which?, Fidelity, U.S. Bank, Security.org; NSF public access repository, arXiv and a CHI paper PDF; University of Manitoba Digital Death Directory; Ask MetaFilter; Monevator; White Coat Investor.

**Refused or unreachable.** Reddit (HTTP 403; the pullpush archive timed out), Etsy (bot wall), Product Hunt (Cloudflare), Medium (Cloudflare, so two founders' post-mortems could not be read), Axios, Business Wire, AllAboutCookies, Northumbria research portal, Kokuyo (403), Facebook help page (error), and the sites of SafeBeyond, Afternote, Estate Map, Biscuit Tin and Legado. See "What I could not check".

## What exists

### A. Dedicated digital vaults ("lifehubs", digital legacy platforms)

**Trustworthy ("The Family Operating System")** - app and web, US.
- Does: encrypted vault for IDs, insurance, estate documents, accounts; "Inbox Autopilot" pulls documents out of email; "Household AI" answers questions about the stored information; reminders; "legacy access" even on the free plan (verified, pricing page).
- Cost: free (1 family member, 2 GB, 10 AI answers a month); Silver $10, Gold $20, Platinum $40 a month billed annually (verified, pricing page).
- Adoption: "Used by thousands of families" in the company's own words (verified, About page). iOS: 119 ratings, 4.3 stars (verified, App Store API, US store). Android: 10K+ downloads, 26 reviews (verified, Google Play). Its own blog cites "dozens of customers" on Trustpilot (verified).
- Falls short: the closest thing to the full job, and the best funded of the vaults, yet by its own account in the thousands of families against roughly 130 million US households (the household figure is inference). The knower still has to set it up and keep it fed. US only in practice.
- Status: active. https://www.trustworthy.com/

**Everplans** - app and web, US.
- Does: structured vault for family documents, IDs, accounts and wishes, sharing with chosen people, reminders, guides (verified, home page; the nine-section layout from the FreeWill comparison of February 2021). Base app free, Premium paid (verified, home page); $75 a year in 2021 (verified, FreeWill).
- Adoption: iOS 29 ratings, 4.2 stars (verified). Android app new in 2026, 100+ downloads (verified, Google Play, updated Oct 19, 2026).
- Falls short: after more than a decade its consumer footprint is tiny. It was sold to National Guardian Life in January 2021, when it also had an "Everplans Pro" offering for financial professionals (verified, WealthManagement.com), and again in October 2024 to Precoa, which "works closely with funeral homes across the country to provide ... funeral insurance policies to more than one million households" (verified, Everplans blog). That it now reaches people mainly through advisers and funeral homes is inference.
- Status: active as a Precoa subsidiary. https://www.everplans.com/

**Prisidio** - vault with guided prompts and sharing with family, advisers, executors (verified, home page). $12.50 a month billed annually (verified via Quicken's May 2026 list). iOS 37 ratings (verified). Its own home page frames the problem as "important, but not urgent - until it suddenly is" (verified). Active. https://www.prisidio.com/

**Quicken LifeHub** - guided "lifehub" for household records with sharing and after-death access; $1.99 a month billed annually (verified, Quicken blog, May 26, 2026, which ranks its own product first, so treat as marketing). Adoption: not found. Quicken's own research: 75% say their essential information is not well organised and 92% have had trouble finding it (verified as stated; company research). Active. https://www.quicken.com/blog/best-document-and-life-event-records-management-apps-2026/

**GoodTrust** - now mainly online wills, trusts and directives with a "Smart Digital Vault"; Estate+ plan $149 (verified, home page). Adoption: not found; no iOS app surfaced in App Store search. Active. https://mygoodtrust.com/

**FidSafe (Fidelity)** - free digital safe, 5 GB, checklists, "the information your family needs is secure and accessible after you've passed" (verified, home page).
- Status: **being retired.** The site says FidSafe "is now in a read-only mode ... uploads to your FidSafe account, new user registrations, and new sharing are no longer supported. This represents the first phase of a long-term transition toward retiring FidSafe due to low adoption and usage" (verified, fidsafe.com, 2026-12-25).
- Why it matters: it was free and came from one of the most trusted financial brands in the US, so neither price nor trust explains the failure. https://www.fidsafe.com/

**Cake** - free end-of-life planning platform. Acquired on September 5, 2024 by Foundation Partners Group, "the second largest provider of funeral services in the United States"; "over 100 million people have used Cake's" articles and tools, which is content traffic, not planners (verified, Foundation Partners release). joincake.com now shows a funeral-home network site (verified, 2026-12-25). That the standalone planning tool is gone is inference from the home page. https://www.joincake.com/

**Lantern** - step-by-step end-of-life planning, founded 2018. Acquired by Wellthy (verified). lantern.co now redirects to a page titled "Retiring Lantern": decommissioned on September 1, accounts no longer available (verified; the page does not give the year). https://wellthy.com/lantern

**Empathy** - sold to life insurers, employers and banks, not to consumers; bereavement support, estate settlement help, a "LifeVault" for planning. $72M Series C in 2025, $162M raised in total; partners give access to "tens of millions of individuals"; launched in Canada and, in December 2025, the UK (verified, company blog; the Series C also verified via FinTech Global). "Access" is eligibility, not use; usage figures not found. Mainly helps after a loss, and only if your insurer or employer bought it. Active. https://www.empathy.com/

**UK: MyWishes, Octopus Legacy** - MyWishes is free: will, "Digital & Social Media Will", advance care plan, funeral wishes, to download, print and share (verified). Octopus Legacy sells wills, trusts, lasting powers of attorney and a "Legacy Box" (verified). Adoption: not found for either. Biscuit Tin and Legado could not be reached.

**Kubera** - paid net-worth tracker with a built-in dead man's switch: "Go silent for too long, and Kubera securely delivers your portfolio to your chosen people" (verified). A feature for wealthy users of one finance product; financial assets only. https://www.kubera.com/

**SecureSafe (DSwiss, formerly DataInherit)** - password and file safe with data inheritance; 19,685 iOS ratings, last iOS update November 2024 (verified, App Store API). Survived the first wave by repositioning away from "digital afterlife" in 2011 (verified, The Digital Beyond, 2014).

**New entrants, 2025 and 2026** - App Store search returns "Emergency Binder", "Parata - Emergency Binder", "Family Emergency Binder", "IfWhen Emergency Binder", "Keepfold - Emergency Binder", all with 0 ratings; "Amaran: Private Family Vault" 13; "CoVault" 7; "When I Die" 1; "Deathwishes" 3; "This is Inevitable" 2 (verified, App Store API). Product Hunt search results list more than a dozen launches (Lifelines Legacy, SafeAfter, Killswitch, Keystone Family Vault, EchoVaults, Ghostfile, Legacy Vault, PingVaults, Goodbye Files, LastVault, Last Notes, Eternal Vault) (reported; pages blocked). People keep building this. None shows traction.

### B. Features inside large products

**Apple Legacy Contact** (iOS 15.2, December 2021).
- Does: named people can get photos, messages, notes, files and device backups after death, with an access key plus a death certificate (verified, Apple Support).
- Does not: "data stored in your iCloud Keychain (payment information, passwords, and passkeys)" and purchases are excluded (verified, Apple Support). Works only after death. Access ends after three years (verified, Digital Death Directory).
- Adoption: Apple publishes nothing. In a TidBITS reader survey (August 2022), 72% had never used it, 20% occasionally, 9% frequently, and that is an audience of Apple enthusiasts (verified).
- Status: active. Apple's support page as fetched on 2026-12-25 still lists these exclusions (verified). https://support.apple.com/102631

**Apple Passwords shared groups** - share passwords and passkeys with trusted people in a group (verified, Apple Support, versions iOS 17 to 27). Covers credentials between people who already share; no emergency release, no record of what the accounts are for.

**Google Inactive Account Manager** (since 2013).
- Does: after a chosen period of inactivity, up to 10 people are notified and can download chosen data: Contacts, Gmail, Chrome, Drive, Gemini, Play Store, Wallet, Maps, Timeline, YouTube (verified, Google help; Android Authority, Dec 7, 2026).
- Does not: no passwords or login; "triggered by inactivity, not death", so it cannot help in the first weeks of an illness (verified).
- Adoption: not published, not found. In an Android Authority reader poll 62% said they would want to hand the account to someone they trust (verified; self-selected readers).

**Facebook and Instagram legacy contacts, memorialisation** - supported (verified, Digital Death Directory; the Meta help page would not load). Covers a social profile, nothing operational.

**Microsoft** - no planning tool. Without the password, a subpoena or court order is needed; Outlook.com and OneDrive are frozen after one year (verified, Microsoft Support). Microsoft's own page says "If you know the account credentials, you can close the account yourself", which makes an informal password hand-over the only workable route.

**University of Manitoba Digital Death Directory** grades eight platforms: Facebook B, Instagram B, Apple C, Google C, LinkedIn F, Amazon F; X and Snapchat have no planning tools (verified).

**Password managers' emergency access.**
- Bitwarden: a trusted contact can request view or takeover access, granted after a wait time unless refused; premium plans only (verified). Android 10M+ downloads (verified).
- Proton Emergency Access: up to five trusted contacts, custom wait time, covers mail, passwords and files, paid plans only (verified, Proton blog); launched August 2025 (reported, press coverage in search results).
- 1Password: none. A feature request, "1Password Access after Death, Legacy Contacts", opened January 2024, runs to at least 13 pages; the pinned staff reply says "we don't have anything new to share about an emergency access feature right now" and suggests sharing a recovery code plus the Emergency Kit (verified).
- LastPass, Keeper, NordPass have emergency access; Dashlane withdrew its version (inference, background knowledge, not opened).
- Reach: 36% of US adults use a password manager, and Google and Apple's built-in ones hold more than 55% of that (verified, Security.org 2024, n over 1,000). How many users switch emergency access on: not found.
- Falls short: passes on keys, not knowledge. A Hacker News poster in 2025: password managers "don't solve the 'what accounts do I even have?' problem, and most families don't know how to use them" (verified).

**General AI assistants (ChatGPT, Claude, Gemini, Copilot).**
- Can do the interviewing: a published prompt begins "Interview me one question at a time" and has the assistant turn the answers into an in-case-of-emergency sheet; "ChatGPT, Claude, or Gemini all work for this" (verified, The Solo Creators). That the result is good is inference; how many people do this is not measured.
- Have no hand-over mechanism of their own: an OpenAI forum request dated December 6, 2026 asks for an inactive-account manager and a "Digital Legacy Contact" (verified); a vendor blog says ChatGPT and Claude have no legacy contact (reported); a 2025-26 paper audits chatbots' handling of dead users' data (verified abstract, arXiv 2509.07375). Gemini data is covered by Google's Inactive Account Manager (verified).
- 30% of Americans say they trust AI more than a human attorney for estate planning guidance, up from 20% in 2025 (verified, Trust & Will 2026; company survey).
- I found no 2025 or 2026 feature from Apple, Google, Microsoft, Samsung, WhatsApp or the AI assistants that hands over household knowledge. Absence is inference from the searches above, not proof.

**Bank and broker "trusted contact"** (FINRA Rule 4512, 2018). About 40% of 2,046 brokerage investors in the 2021 National Financial Capability Study said they had named one (verified, abstract of Sommer and Lim 2024). The firm may call that person about the owner's welfare; it gives no authority and passes on no knowledge.

**Alipay and WeChat Pay** - close family can inherit an Alipay balance with a death certificate, ID and proof of kinship, and WeChat Pay allows the same; most social accounts cannot be inherited under their user agreements; among people who registered wills in 2020, about 11% of those born in the 1980s and 21% of those born in the 1990s mentioned virtual assets (verified, China Daily, January 2022; not rechecked for 2026).

### C. Government and legal instruments

- **Lasting and enduring powers of attorney, England and Wales**: 1,589,500 applications in 2025-26 and 10,620,245 on the register; the register passed 10 million in October 2025 (verified, OPG annual report). One person often registers two, so the number of people is lower (inference). This is the one part of the need with mass uptake, and it grants authority, not knowledge.
- **Tell Us Once (UK)**: one report of a death reaches up to 30 government services; 100% coverage of England, Scotland and Wales since March 2020; 98% satisfaction in 2013 (verified, DWP and GOV.UK). After death only, government only.
- **Wills, US**: 32% of adults have a will, 31% a living will or advance directive, 20% have made funeral arrangements (verified, Pew, 8,750 adults, September 2025). 56% have none of five core estate documents; 11% have a financial power of attorney (verified, Trust & Will 2026; company survey).

### D. Paper kits and templates

- **Nokbox**: a labelled file box with checklists; $69 Lite, $139 Base, $159 Original, $179 Fireproof (verified). The company claims "500,000+ families organized" and "11,000+ five-star reviews" since 2021 (verified as claimed; not independent). Wirecutter reviewed it in August 2025 and the NYT Morning newsletter recommended it in May 2026 (reported, Nokbox press page). https://www.thenokbox.com/
- **"I'm Dead, Now What?" planner** (Peter Pauper Press, 2015, 96 pages): $17.99 (verified). Amazon: 15,191 ratings, 4.6 stars, #69 in Planners (verified, 2026-12-25). Sales are not published; at a guessed 1 to 3 ratings per 100 buyers that is very roughly half a million to 1.5 million copies (inference). A rival, "When I Die Organizer", shows 2,065 ratings (verified).
- **The Big Book of Everything** (Erik Dewey): free fillable PDF. The author: you "could sit down and bang it all out in one sitting but that would take a long time, longer than it takes to do your taxes" (verified).
- **Legacy / ICE binders**: a $40 "In Case of Emergency" binder (reported) and a free Google Docs legacy binder (verified, Budgets Are Sexy); how-to guides from White Coat Investor, August 2025 (verified), Money, Kiplinger, AARP and others (reported, search results). Etsy printables could not be checked.
- **Ending notes, Japan**: sold as notebooks in ordinary shops. More than half of people over 50 know of them, but only 8.0% of people in their fifties, 10.7% in their sixties, 22.5% aged 70 to 74 and 23.3% aged 75 and over have prepared one (verified, Nippon.com, March 2023, survey of 1,000). The highest adoption I found for any dedicated tool, in the country that pushes the practice hardest, and still a minority.
- **Carers' contingency plans (UK)**: Carers UK and many councils publish templates and emergency-card schemes (reported; search results, and the Carers UK page opened but its text did not extract). More than three quarters of the more than 1,200 dementia carers surveyed by Dementia Carers Count had no contingency plan (verified, Care Talk).

### E. Open-source and hosted dead man's switches

LastSignal 788 stars, dead-man-hand 387, deadcheck 336, Aeterna 316, wellness-ping 164, all pushed in late 2026 (verified, GitHub API). Self-hosted, for technical users. deadmansswitch.net is a hosted version; the free account only sends to yourself and real recipients need premium (verified). Hacker News launches in this area got 3 to 6 points (verified, Algolia).

### F. Small firms

- 54% of 1,000 US small-business owners have a formal succession plan; 62% find the process overwhelming (verified, U.S. Bank, June 2025; company survey).
- 74% of employer-owners plan to sell or transfer; among owners without employees 35% plan to transfer, 27% to close, 40% are unsure (verified, Gallup, autumn 2024, n=1,264).
- Both measure retirement succession. I found no figures on plans for the owner being out of action next week.

## What people do without software

- **Nothing written.** 76% of 14,631 Which? members (April 2024) had no plan for their digital assets; 18% had left directions on how to get into their accounts; 3% had put it in a will (verified). Which? members are older and more organised than the general public, so the general figure is probably no better (inference).
- **A folder, file or spreadsheet, and telling a spouse.** 60% of Americans aged 45 to 60 said they had "documented" their important financial account and insurance information, and 58% of them trust a spouse or partner with access (verified, Ipsos for MassMutual, 2016; sponsored and self-reported, and "documented" is undefined).
- **Shared and written-down passwords.** 80% of Americans have shared some password with a partner, streaming services most often (30%); only "about one in five" has shared banking PINs, computer password, phone passcode or email password (verified, ExpressVPN 2023; company survey). A third of people write passwords on paper kept at home and 54% try to memorise them all (verified, Bitwarden survey of 2,400 in six countries, via TechRadar/Yahoo).
- **Talking about wishes.** 68% of parents aged 65 and over have discussed funeral preferences with adult children and 61% what to do with belongings (verified, Pew 2025). These are wishes, not how the household runs.
- **Home-made systems among the technical.** A password-protected web page plus a paper note saying where it is; an encrypted bundle with one child holding the key; a sealed envelope with a lawyer; a Google Doc called PASSWORDS (verified, Hacker News 2018 and 2025, Ask MetaFilter 2016).
- **One person does it.** A Fidelity planner: "For about 80% of the couples I work with, one is far more interested and involved in the finances than the other" (verified; one planner's experience). Only 42% of couples fully combine finances and about one in five keep everything separate, rising among the young, which removes the oldest fallback, the joint account (verified, Fidelity Couples & Money 2026).

**How good is it?** When it exists and is current, it is cheap and it works: "My dad had a Google document called PASSWORDS ... which was very very great to have when he died suddenly" (verified, Ask MetaFilter). It fails in four ways:
1. It is never made (the figures above).
2. It goes stale. I found no measurement of this, only worry about it in every thread.
3. The survivor cannot read it. A 75-year-old widow spent days trying to decipher her late husband's careful spreadsheets and did not know their bank account numbers or passwords (verified, IBTimes UK).
4. Nobody knows what exists once statements stop arriving by post: "the only notification about which accounts are out there are arriving by email to an account an executor does not have access to" (verified, Hacker News 2018).

**Outcome.** 42% of Americans say they would not know what to do if a family member died today (verified, Trust & Will 2026; company survey). The earlier research figure, 61% of bereaved UK adults who did the paperwork had difficulty, was not rechecked here.

## Abandoned attempts and why they died

- **The first wave.** By March 2014, 26 of the 61 digital estate and memorial services listed by The Digital Beyond were gone, "a mortality rate of 42%". The author: "many consumers do not see value in paying for digital afterlife planning services". Survivors repositioned (SecureSafe) or were bought (Entrustet and LifeEnsured by SecureSafe in 2012; Legacy Locker by PasswordBox in November 2013) (verified).
- **PasswordBox** (which had absorbed Legacy Locker): the domain now redirects to True Key (verified). That Intel bought it in 2014 is inference from background knowledge.
- **Deathswitch**: 2006 to October 2015 (verified, Wikipedia; no reason given).
- **Lantern**: bought by an employer caregiving-benefit company and switched off (verified).
- **Cake**: bought by a funeral operator; domain repurposed (verified).
- **Everplans**: sold to a life insurer in 2021 and to a pre-need funeral marketer in 2024 (verified).
- **FidSafe**: free, from Fidelity, retiring "due to low adoption and usage" (verified).
- **Everdays**: iOS app last updated June 2022 (verified); dormant (inference).
- **LifeFolder** and another "death startup" have founders' post-mortems on Medium (reported, search results; blocked, not read).
- **SafeBeyond, Afternote, Estate Map**: sites did not respond from here; status unconfirmed.

**The pattern** (inference from the verified cases): the standalone consumer product does not hold. Companies end up selling through insurers, employers, advisers and funeral homes, or close. Three causes recur in the sources: people will not pay for it; nothing makes today the day to do it; and it asks for a long sit-down project that then needs upkeep. FidSafe shows that removing the price and adding a trusted name does not fix the third.

## Signs of demand

- Hacker News: "Ask HN: How will you manage your digital assets when you die?" 298 points and 171 comments (2018); the subject came back as Show, Tell and Ask HN posts in 2023, 2024 and 2025 (verified).
- 1Password users have kept a legacy-access request open since January 2024 across 13 or more pages (verified). Proton shipped emergency access in 2025 naming "death or illness" (verified).
- OpenAI forum requests for a legacy contact in December 2026 (verified).
- A paper planner from 2015 is still #69 in Amazon's planner category with 15,191 ratings; Nokbox claims 500,000 families and got Wirecutter and NYT coverage (verified, reported).
- A steady stream of new apps and Product Hunt launches in 2025 and 2026 (verified, reported).
- Current how-to coverage: Malwarebytes, November 2026; Android Authority, December 2026 (verified).
- 73% say estate planning is personally important while 56% have no documents (verified, Trust & Will 2026; company survey). People agree it matters and do not act.
- Investors: Empathy has raised $162M (verified).
- Research: a systematic review of two decades of digital legacy work in HCI (Doyle and Brubaker); interviews with 16 older adults that call for "creating awareness" (Thangaraj et al. 2025); CHI 2021: "Preparing for death is not an undertaking that most people eagerly embrace. It can involve tedious planning" (all verified).

Demand is real but it is demand for the outcome. The same sources show weak demand for doing the work.

## The strongest case that the need is already met

Everything needed already exists and is cheap or free. An $18 planner sold in ordinary shops. Free templates (Big Book of Everything, MyWishes, a free legacy binder). Free vault tiers (Trustworthy, Everplans). Legacy features already in the phone (Apple, Google, Facebook). Emergency access in password managers, and shared password groups built into iOS. Joint accounts. More than 10.6 million registered powers of attorney in England and Wales. A general AI assistant will interview you and draft the sheet for nothing. Most people in couples already share some passwords, six in ten of the middle-aged say they have written their accounts down, and most older parents have talked to their children. Estates do get settled: banks and governments have bereavement routes that work without the dead person's notes, and Tell Us Once handles the state's side in the UK. As one Hacker News commenter put it, "If it's important, people will figure something out; if it's not important, who cares?" On this reading the low use of dedicated tools is a revealed preference. A free vault from Fidelity found too few takers to keep open. What remains is procrastination, and no product fixes that.

## The strongest case that it is not

The outcomes say otherwise. Three quarters of an older, organised UK sample have no plan for their digital accounts. More than three quarters of dementia carers have no back-up plan. 42% of Americans would not know what to do if a relative died today.

The mainstream tools leave out exactly what a stand-in needs. Apple excludes passwords, passkeys and payment information. Google waits for months of inactivity. Microsoft wants a court order. All of them act only after death or long silence, so nothing mainstream helps when the person is in hospital for three weeks. None covers what is not an account: which bills are due, who to ring, the children's week, the care routine, how the small firm's invoicing works.

The old fallbacks are weakening: paperless statements, passkeys, and more couples with separate accounts.

Every dedicated tool, on paper or in software, starts by asking for the large one-off project that the need statement says people will not do. The free template's own author says it takes longer than doing your taxes. That is why use stays tiny even when the tool is free and trusted. The half of the need about getting knowledge out of someone's head without that project is not served by anything in wide use.

## Verdict

**Exists but with little adoption.**

Things that do the core job exist in every form, and they pass on cost. They fail on use. The best-known vault apps have 29 to 119 App Store ratings and "thousands of families". Fidelity is retiring its free vault "due to low adoption and usage". Apple's legacy feature had never been used by 72% of an enthusiast audience. Even Japan's ending notes, the most adopted dedicated tool I found, reach 8 to 23% of people over 50.

Parts of the need are met by widely used tools: legal authority (wills, powers of attorney), credentials between people who already share, and telling the state after a death in the UK. The common informal answer, a folder and a spouse who has been told, is partial and fails in the ways listed above.

The open part is the low-effort capture and upkeep of the knowledge, and a way to release it during illness or absence, not only after death. That gap is real. It is also where two decades of products have died, so it should be treated as a hard problem of motivation and effort, not as an empty market.

## What a new attempt would have to do differently

Build and refresh the record as a side effect of things people already do (mail, bills, bank feeds, messages) and deliver it through something they already use, not ask for a sit-down project and a new subscription. Cover a three-week hospital stay and the non-financial routines, not only death, and have a reason it would not go the way of FidSafe, Cake and Lantern.

## What I could not check

- Reddit: every request returned 403 and the pullpush archive timed out, so no Reddit thread was read. Threads on Hacker News, MetaFilter and Monevator stand in.
- Etsy sales counts for emergency binder printables (bot wall).
- Product Hunt pages and upvote counts (Cloudflare); launches seen only as search results.
- Founders' post-mortems on Medium (LifeFolder; "How my death startup died in ten not-so-easy steps"): blocked.
- Axios (February and September 2026), Business Wire, AllAboutCookies, the Northumbria paper, a "best digital legacy platforms 2026" list: blocked.
- Whether SafeBeyond, Afternote, Estate Map, Biscuit Tin and Legado are alive: their sites did not respond or refused from this machine.
- Adoption of Apple Legacy Contact beyond one 2022 reader survey; of Google Inactive Account Manager; of Facebook legacy contacts; of emergency access inside any password manager. None is published as far as I could find.
- User counts for Everplans, GoodTrust, Prisidio, Quicken LifeHub; actual usage of Empathy.
- How many bought planners and boxes are filled in and kept current. No data found. This is the most important unknown on the paper side.
- An independent, general-population measure of how many households have a usable written record. Only sponsored or self-selected surveys were found.
- LastPass, Keeper, NordPass and Dashlane emergency-access details (not opened); Google Password Manager family sharing (help page not found).
- Samsung and WhatsApp: no legacy or hand-over feature found, but no page was opened that says so. WeChat and Alipay: only a 2022 article.
- The 2026 Japanese ending-note survey and Kokuyo's sales figures (pages would not load).
- Emergency continuity (not retirement succession) in small firms: no direct figures found.
- The year Lantern was switched off, and the date FidSafe went read-only.
- The earlier-research figures (61% of bereaved UK adults had difficulty; 6.4 organisations) were not rechecked.
- Nothing in this report comes from project memory. Memory was read only to confirm the reading-log convention.
- For later agents: from this container Reddit, Etsy, Product Hunt, Medium, Axios and Business Wire refuse automated fetches; the App Store search API stops answering after about 16 quick calls; Google Play, Amazon product pages, GOV.UK, Pew and the GitHub and Hacker News APIs work.

## Sources

Dedicated products
1. Trustworthy pricing - https://www.trustworthy.com/pricing
2. Trustworthy About - https://www.trustworthy.com/about
3. Everplans vs. Trustworthy (Trustworthy blog, updated March 19, 2026) - https://www.trustworthy.com/blog/trustworthy-vs-everplans
4. Everplans home - https://www.everplans.com/
5. Everplans Has A New Home (Precoa acquisition, Oct 16, 2024) - https://www.everplans.com/blog/everplans-has-a-new-home
6. National Guardian Acquires Everplans (Jan 26, 2021) - https://www.wealthmanagement.com/estate-planning/national-guardian-acquires-everplans
7. FreeWill, 5 digital vaults (Feb 2021) - https://webflow.freewill.com/learn/comparing-digital-vault-platforms
8. Quicken, Best Document and Life-Event Records Management Apps (May 26, 2026) - https://www.quicken.com/blog/best-document-and-life-event-records-management-apps-2026/
9. Prisidio - https://www.prisidio.com/
10. GoodTrust - https://mygoodtrust.com/
11. FidSafe - https://www.fidsafe.com/
12. Cake home page - https://www.joincake.com/
13. Foundation Partners Group Acquires Cake (Sept 5, 2024) - https://foundationpartners.com/?p=8090
14. GYST is Now Cake - https://coverager.com/gyst-is-now-cake/
15. Wellthy acquires Lantern - https://wellthy.com/blog/wellthy-acquires-innovative-end-of-life-platform-lantern
16. Retiring Lantern - https://wellthy.com/lantern
17. Empathy, 2025 recap (Dec 30, 2025) - https://www.empathy.com/blog/2025-recap
18. FinTech Global, Empathy lands $72m - https://fintech.global/?p=202136
19. Octopus Legacy - https://octopuslegacy.com/
20. MyWishes - https://www.mywishes.co.uk/
21. Kubera - https://www.kubera.com/
22. Dead Man's Switch - https://www.deadmansswitch.net/

App stores and code hosts
23. Apple App Store search API (US store; 24 terms) - https://itunes.apple.com/search?term=everplans&entity=software&country=us&limit=6
24. Google Play listings (Trustworthy, Everplans, Bitwarden, 1Password) - https://play.google.com/store/apps/details?id=com.trustworthy.app&hl=en_US&gl=US
25. GitHub repository search, dead man switch - https://api.github.com/search/repositories?q=dead+man+switch+in:name,description&sort=stars&per_page=12
26. Hacker News search (Algolia) - https://hn.algolia.com/api/v1/search?query=when%20I%20die%20family%20passwords%20accounts&tags=story&hitsPerPage=20

Large platforms and password managers
27. Apple, How to add a Legacy Contact - https://support.apple.com/102631
28. Apple, Share passwords and passkeys with people you trust - https://support.apple.com/guide/iphone/share-passwords-iphe6b2b7043/ios
29. Google, About Inactive Account Manager - https://support.google.com/accounts/answer/3036546?hl=en
30. Android Authority, what happens to your Google account when you die (Dec 7, 2026) - https://www.androidauthority.com/google-account-after-death-3743216/
31. Microsoft, accessing services when someone has died - https://support.microsoft.com/en-us/account-billing/accessing-outlook-com-onedrive-and-other-microsoft-services-when-someone-has-died-ebbd2860-917e-4b39-9913-212362da6b2f
32. Digital Death Directory, University of Manitoba - https://digitaldeathdirectory.cs.umanitoba.ca/
33. Malwarebytes, How to prepare your digital accounts for after your death (Nov 16, 2026) - https://www.malwarebytes.com/blog/how-to/2026/11/how-to-prepare-your-digital-accounts-for-after-your-death
34. TidBITS survey (Aug 8, 2022) - https://tidbits.com/2022/08/08/survey-results-which-ios-15-and-macos-12-monterey-features-do-you-actually-use/
35. Bitwarden, About Emergency Access - https://bitwarden.com/help/emergency-access/
36. Proton, Introducing Emergency Access - https://proton.me/blog/emergency-access
37. 1Password Community, Access after Death, Legacy Contacts - https://www.1password.community/1password-at-home-31/feature-request-1password-access-after-death-legacy-contacts-1114/index13.html
38. FIDO Alliance / WSJ, How to pass on your passwords when you die (2022) - https://fidoalliance.org/wall-street-journal-how-to-pass-on-your-passwords-when-you-die/
39. Security.org, 2024 Password Manager Industry Report - https://security.org/digital-safety/password-manager-annual-report
40. Bitwarden password survey via Yahoo Tech / TechRadar - https://tech.yahoo.com/general/articles/shockingly-high-number-us-still-121814834.html
41. ExpressVPN, 80% in U.S. tell partners their passwords (Jan 2023) - https://www.expressvpn.com/research/u-s-survey-81-have-shared-passwords-with-romantic-partners
42. 1Password, Sharing passwords with a partner - https://1password.com/blog/love-and-logins

AI assistants
43. OpenAI forum, Digital Legacy and Automatic Data Deletion Controls (Dec 6, 2026) - https://community.openai.com/t/feature-request-digital-legacy-and-automatic-data-deletion-controls/1426483
44. arXiv 2509.07375v3, Dead Men Tell No Tales - https://arxiv.org/abs/2509.07375v3
45. MemX, What Happens to Your AI Memory When You Die? - https://memx.app/blog/what-happens-to-ai-memory-when-you-die/
46. The Solo Creators, emergency map prompt - https://thesolocreators.com/prompts/emergency-map-of-where-everything-is-for-family/

Paper kits and templates
47. Nokbox home - https://www.thenokbox.com/
48. Nokbox press - https://www.thenokbox.com/pages/press
49. Peter Pauper Press, I'm Dead, Now What? Organizer - https://peterpauper.com/products/im-dead-now-what-organizer
50. Amazon, I'm Dead, Now What? Planner - https://www.amazon.com/dp/1441317996
51. The Big Book of Everything - https://www.erikdewey.com/bigbook.htm
52. White Coat Investor, Legacy Binder (Aug 28, 2025) - https://www.whitecoatinvestor.com/legacy-binder/
53. Budgets Are Sexy, free legacy binder - https://budgetsaresexy.com/free-legacy-binder/
54. Nippon.com, Ending Notes (Mar 8, 2023) - https://www.nippon.com/en/japan-data/h01598/

Surveys and official statistics
55. Which?, Most people have no plan for 'digital death' (Sept 11, 2024) - https://www.which.co.uk/news/article/most-people-have-no-plan-for-digital-death-which-finds-aCp2c3o0NHXT
56. Pew Research Center, estate planning and end-of-life preferences (Nov 6, 2025) - https://www.pewresearch.org/social-trends/2025/11/06/experiences-with-estate-planning-and-discussing-end-of-life-preferences/
57. Trust & Will, 2026 Estate Planning Report - https://trustandwill.com/learn/estate-planning-report-2026
58. Ipsos for MassMutual (Sept 27, 2016) - https://www.ipsos.com/en-us/node/11111
59. Fidelity 2026 Couples & Money study (May 19, 2026) - https://newsroom.fidelity.com/pressreleases/fidelity--findings--most-couples-feel-confident-about-money---but-there-could-be-more-to-talk-about/s/3561728d-cc8f-4cbf-8c90-3090323e7708
60. Fidelity, What you need to know about your spouse's money (Oct 16, 2026) - https://www.fidelity.com/learning-center/wealth-management-insights/what-spouses-need-to-know
61. Sommer and Lim (2024), trusted contact - https://ideas.repec.org/a/pal/jofsma/v29y2024i2d10.1057_s41264-023-00227-7.html
62. OPG annual report and accounts 2025 to 2026 - https://www.gov.uk/government/publications/opg-annual-report-and-accounts-2025-to-2026/opg-annual-report-and-accounts-2025-to-2026-web-version
63. DWP Digital, Tell Us Once 100% coverage (July 2020) - https://dwpdigital.blog.gov.uk/2020/07/17/100-coverage-an-increase-in-online-users-and-award-nominations-for-tell-us-once
64. GOV.UK, Tell Us Once 98% satisfaction (Nov 2013) - https://www.gov.uk/government/news/award-winning-government-service-achieves-98-satisfaction-rate-amongst-customers
65. Care Talk, dementia carers have no back-up plan - https://www.caretalk.co.uk/news/more-than-three-quarters-of-dementia-carers-have-no-back-up-plan-for-when-they-cant-care/
66. Gallup, Most Small-Business Owners Lack a Succession Plan - https://news.gallup.com/poll/657362/small-business-owners-lack-succession-plan.aspx
67. U.S. Bank small business survey (June 16, 2025) - https://www.usbank.com/about-us-bank/company-blog/article-library/us-bank-survey-looks-at-small-business-stressors-ai-and-succession-plans.html
68. China Daily, Digital inheritance triggers fierce debate (Jan 17, 2022) - https://www.chinadaily.com.cn/a/202201/17/WS61e4acc1a310cdd39bc81534.html

Failures
69. The Digital Beyond, RIP Digital Legacy Startups (Mar 21, 2014) - https://www.thedigitalbeyond.com/?p=3633
70. Wikipedia, Deathswitch - https://en.wikipedia.org/wiki/Deathswitch

People describing the problem
71. Ask HN (2018), How will you manage your digital assets when you die? - https://news.ycombinator.com/item?id=16531492
72. Ask HN (2025), How do you ensure your family can access your digital life if you die? - https://news.ycombinator.com/item?id=44888799
73. Ask MetaFilter (2016) - https://ask.metafilter.com/304285/How-can-I-give-my-family-the-info-theyll-need-in-case-I-die
74. Monevator, Succession plan (Oct 10, 2023; article paywalled, comments read) - https://monevator.com/partner-manage-family-finances-in-the-event-of-your-death/
75. IBTimes UK, 'I Didn't Even Know Our Bank Passwords' - https://www.ibtimes.co.uk/i-didnt-even-know-our-bank-passwords-widow-75-admits-she-had-no-idea-how-manage-finances-1751989

Research
76. Doyle and Brubaker, Digital Legacy: A Systematic Literature Review - https://par.nsf.gov/biblio/10528675
77. Thangaraj, Brubaker, Malkin, Pradhan (2025), older adults and end-of-life data planning - https://par.nsf.gov/biblio/10623812
78. Chen, Vitale, McGrenere (CHI 2021), What Happens After Death? - https://www.cs.ubc.ca/labs/edapt/papers/chen2021.pdf

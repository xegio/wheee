# Round two, hunter: "tried but failed", starting from what changed

Written on 25 December 2026 by one of three hunters. My way in: list what became possible, allowed or cheap for an app since about 2024, then ask which dead or unused product each change would rescue, then check whether someone has already rescued it.

Every statement is marked **verified** (I opened the source in this session and saw it), **reported** (someone else says so, or I recall it and did not open a source today) or **inference** (my own reasoning).

I did not open `build-requirements.md`, did not use any memory tool, and did not look for anything about the person who commissioned the work.

STATUS: work in progress. This file is updated as I go.

## Part 1. What changed, with dates

### Rules

| Change | Date | What it lets an app do | Tag and source |
|---|---|---|---|
| EU Digital Markets Act, Article 6(9): data portability | Obligations from 7 March 2024 | With the user's permission, a third-party app gets "continuous and real-time access" to what the user did on Google, Amazon, Apple's App Store, Booking, TikTok, Meta and LinkedIn. Free of charge. Up to 180 days per permission. | **verified**, [European Commission developer portal](https://digital-markets-act.ec.europa.eu/developer-portal/end-user-data-portability_en). The date is **reported** (recall). |
| Google's Data Portability API | Opened for the DMA in 2024 (**reported**) | Scopes include Search activity, YouTube activity, Chrome history, Maps activity, Play purchases and Shopping activity. All of those are "Restricted": the app needs a security assessment and yearly re-verification. | **verified**, [Google overview](https://developers.google.com/data-portability/user-guide/overview), [scopes](https://developers.google.com/data-portability/user-guide/scopes) |
| Where Google's sharing with third parties works | as of 25 Dec 2026 | The 27 EU countries, Switzerland and the United Kingdom. Not for under-18s. One-off, 30 days or 180 days. Elsewhere only the manual Takeout download. | **verified**, [Google Account Help](https://support.google.com/accounts/answer/14452558) |
| TikTok's Data Portability API | 4 March 2024 | Recurring or one-time transfer of posts, profile, activity and direct messages. Users in the European Economic Area only. The developer must show a "well-defined use case". | **verified**, [TechCrunch](https://techcrunch.com/2024/03/04/tiktok-rolls-out-data-portability-api-ahead-of-europes-dma-regulatory-deadline/) |
| DMA Article 7: messaging interoperability | WhatsApp third-party chats began November 2025; mixed group chats 4 December 2026 | A small messenger can exchange messages with WhatsApp users in Europe, if both sides switch it on. | **verified**, [MacRumors, 4 Dec 2026](https://macrumors.com/2026/12/04/whatsapp-group-chats-balsio-europe) |
| EU digital identity wallets | Deadline 24 December 2026 | Every EU country must offer a wallet. On 16 September 2026 only 3 of 27 had. Italy had almost 8 million monthly users. Germany plans January 2027. The Netherlands put it off to late 2027 after a pilot with 57 users. Businesses must accept the wallet by 24 December 2027. | **verified**, [Euronews, 16 Sep 2026](https://www.euronews.com/my-europe/2026/09/16/eu-digital-wallet-24-of-27-members-will-miss-the-deadline) |

### Abilities built into phones

| Change | Date | Tag and source |
|---|---|---|
| Apple's Foundation Models framework now takes images on the device, and small developers (under 2 million first-time downloads) can use Apple's larger model on Private Cloud Compute "at no cloud API cost" | Announced 9 June 2026 for iOS 27 | **verified**, [Apple Developer](https://developer.apple.com/wwdc26/guides/ios/), [Apple Newsroom](https://www.apple.com/au/newsroom/2026/06/apple-aids-app-development-with-new-intelligence-frameworks-and-advanced-tools/) |
| Android 17: nothing in the list of new features opens a new kind of consumer app. The list is profiling, contact picker, satellite networks, a volume stream for assistants, Handoff, and an indoor-positioning interface (UWB) that needs equipment in the building. | 2026 | **verified**, [Android Developers](https://developer.android.com/about/versions/17/features) |

### Prices

| Change | Date | Tag and source |
|---|---|---|
| Live speech models: Gemini 4 Live costs about $0.005 a minute to listen and $0.018 a minute to speak; video in is about $0.002 a minute. OpenAI's GPT-Live-1.1 is $0.05 a minute. | As of 14 December 2026 | **verified** that a price comparison page says so and cites the makers' price pages; I did not open the makers' pages. [Oflight](https://www.oflight.co.jp/en/columns/voice-ai-api-pricing-comparison-2026-12) |
| **inference**: at these prices an app can listen for an hour for about 30 US cents and watch for an hour for about 12 cents. With Apple's free model for small developers, the cost of the model is no longer what stops a small maker. That is why the tiny apps flood in. | | inference |

(more rows are added below as I verify them)

## Part 2. Cast wide: dead or unused products and the change that might rescue each

(being filled in)

## Part 3. The proper searches

(being filled in)

## Limited searches I ran

(being filled in)

## What I could not find or open

- Digitec's article "Opening up WhatsApp like this achieves nothing" refused automated reading.
- FourWeekMBA's page on GPT-Live-1.2 prices showed only a browser check.

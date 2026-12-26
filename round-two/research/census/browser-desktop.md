# Old browser add-ons and desktop gadgets: notes

By the researcher, 26 December 2026. The rows are in browser-desktop-ledger.md. Tags: **verified** (the source was opened and says so), **reported** (a secondary source or a search result says so), **inference** (the researcher's own reasoning).

## Result

**No candidate.** 3,754 rows were coded, 17 were kept for a closer look (6 K, 11 K?), and none passed. The register is the best kind of data (nearly 20,000 add-ons with user counts, ratings and the makers' own words), and it gives a clear answer: people used add-ons to repair the browser. When an add-on was wanted by many, the browser, the phone or one surviving add-on took it over. When it was wanted by few, it died and is being rebuilt today by single developers whose copies have between 3 and 400 users.

## 1. What was obtained, and from where

| Source | What was got | How complete |
|---|---|---|
| Classic Add-ons Archive, database of March 2019, from the copy on the Internet Archive | All 19,450 add-ons: name, users, reviews, rating, text, makers' notes, dates (verified) | Whole database. The code host refused this session, so the first 30 MB of the Internet Archive copy were read, which hold the database |
| Tucows Software Library on the Internet Archive | All 32,312 rows with descriptions and dates; the lists of rows rated 5 (4,342) and 4 (8,483) (verified) | Whole, but it covers mostly 1998 to 2004, and 7,636 rows are wallpapers and the like |
| "1000 Gadgets for Windows Vista 7" on the Internet Archive | 892 gadget files, 878 different names (verified) | Names only. One person's collection, not Microsoft's gallery |
| Chrome extensions and Chrome Apps that were removed | No list found. Archive Team's page says old-format extensions were removed on 31 August 2026 and marks them as lost (verified) | Three rows added by hand |
| Opera widgets, Google Desktop gadgets, Yahoo widgets, Mac Dashboard gallery | Nothing. The web archive's copies would not open here | Three rows added by hand |
| Download.com and ZDNet editors' picks | Not reached | Not tried after Tucows gave 32,000 rows |

**How rows were chosen.**
- Part 1 (623): the 420 add-ons with most users, and the 420 with most reviews, merged. Language packs left out.
- Part 2 (487): every other add-on with 14 reviews or more and a rating of 3.9 or more, after dropping by keyword those about downloads, tabs, toolbars, looks, mail, passwords and so on.
- Part 3 (854): Tucows Windows programs in about 40 everyday categories (notes, voice, clocks, writing, photos, hobbies, shopping, news). 1,428 rows fit; the first 854 were read.
- Part 4 (653): Tucows programs for Palm, Pocket PC, Psion and Newton with the top rating, without games and reference books. 798 fit; the first 653 were read.
- Part 5 (253): the same for the Macintosh, all read.
- Part 6 (878): the Vista gadgets, by name.
- All 19,450 add-ons were also searched by keyword for unusual ideas: hiding a topic, full-text memory of pages, learning while browsing, live clips, surprise, simpler text, lost text, calm, voice, prices and terms.

**Not reached.** About 18,300 add-ons (few users, few reviews), seen only through keyword searches; 574 everyday Windows programs; 145 Palm rows; most of the 8,483 Tucows rows with rating 4; everything after 2004 in shareware.

**Counts.** L 2,024, G 739, T 324, B 202, A 201, N 152, P 85, U 10, K 6, K? 11. Total 3,754. The codes came from a script that reads words, so they are rough (see the head of the ledger).

## 2. Why these things died, in the makers' words

All **verified**, from the archive database unless another source is named.

- **The platform changed under them.** Firefox 57 (November 2017) dropped the old add-on format. Comment Snob: "Due to the upcoming deprecation of XUL-based add-ons, I am stopping development and support". FEBE (67,269 users): "cannot be written with the WebExtensions platform". Self-Destructing Cookies (260,831 users): "it will not be rewritten".
- **One tired person.** NoSquint: "lack of the proper time to support the continuing evolution of Firefox". Platypus: "in search of a new developer. The position pays nothing but generates lots of grateful emails". SkipScreen: "we can't maintain Skipscreen anymore".
- **Money.** Liquid Words: "I simply could not afford the upkeep".
- **The owner stopped.** iMacros was discontinued by Progress in November 2022 (verified, Wikipedia).

This matters for the project: a platform's death is exactly the "good" cause the brief hopes for. But where the need was large, somebody rebuilt the thing on the new platform within a year or two (inference, from the many "reborn" and "replacement" notes in the database).

## 3. The kept rows, looked at closely

### 3.1 Take this one subject out of my internet. Nearest miss
- **What it did.** You name something you do not want to see and it disappears from every page.
- **Who tried.** *Sarkofree* (France, 2010) removed the president and his wife from every page: 38 reviews, rating 4.4 (verified, database). *Comment Snob* (2008 to 2012) hid badly written comments by spelling mistakes, capitals and swearing: 104 reviews, rating 4.1 (verified). *Unbaby.me* (August 2012) swapped baby photos on Facebook for something else, and was "quickly gaining popularity online" (verified, CTV Edmonton). By November 2013 there was *Rather*, which replaced any disliked subject on Facebook and Twitter (reported, TechCrunch headline; the page refused). That Rather came from the same makers is from recall, not checked. No installation count and no account of its end were found.
- **Why it failed.** Sarkofree was made from a script tied to page addresses. All of them matched words, not meaning (inference). Comment Snob ended with the old Firefox format (verified). None could work inside a phone app (inference).
- **What is different now.** A language model can tell whether a post is about a subject. That removes the word-matching cause.
- **What exists.** *NoJunkFeed* does just this, with rules in plain English ("Hide sports scores until you watch the replay"): **7 users**. *UFilter*: **4 users** (verified, Chrome store, 26 December 2026).
- **Verdict: fails, twice.** The main feeds now do it themselves. Instagram's "Your Algorithm" lets users add subjects and name those they want to avoid, and since June 2026 it covers the main feed. TikTok has "manage topics" sliders, and YouTube has custom feeds (verified, CNN report of 22 October 2026 and Digital Trends of 10 June 2026). And the cause that matters most is untouched: people read in phone apps, where an outside maker cannot remove a post (inference).
- Scores: need 6, would use 3, different now 4, can be built 4.

### 3.2 Never lose what you typed (Lazarus: Form Recovery, 2008 to 2011 in the archive)
- **What it did.** It saved whatever you typed into any web page, so that after a crash or a failed send you could right-click and get it back.
- **Use and love.** 463 reviews, rating 4.0; the maker thanks people "for your donations and your wonderful reviews" (verified). 7,438 users were left in the archive, long after its last version. On a Microsoft forum in 2019 a user asked for it to be built in and counted 39,000 users of two similar add-ons; in December 2024 another wrote "I go hunting for a legitimate Lazarus replacement a few times a year" and that it "genuinely reduced my anxiety" (verified).
- **Why it died.** No farewell from the maker was found. The Chrome version worked on "maybe only 50% of sites", said a user in 2015 (verified, one opinion). The old Firefox format ended in 2017.
- **What exists.** Textarea Cache 3,000 users; a new add-on also called Lazarus, January 2026, **373 users**; Typio NG **135 users** (all verified). The original Typio listing no longer opens.
- **What is different.** Nothing that touches the cause. The new copies are better written, but no new ability was needed.
- **Verdict: fails** on "nothing is different now". It is also insurance: nobody installs it until after the loss, as the 2019 post itself says.
- Scores: need 6, would use 3, different now 2, can be built 7.

### 3.3 A live piece of any web page (Web Clip in the Mac Dashboard, 2007, a year from recall, to 2019; also WebChunks and Check4Change)
- **What it did.** In Safari you cut a rectangle out of any page and it became a small live window.
- **What people said.** On TidBITS Talk in June 2019 one reader wrote: "What I'll really miss though is being able to take any part of a web page and make a widget out of it. Simple minimal interface ... Used that a lot." In the same thread the site's editor wondered "what percentage of Mac users even knew about Dashboard", and said his clips "didn't work very well" (verified). Check4Change, which watched a marked bit of text, had 16,766 users and 180 reviews (verified).
- **Why it died.** Apple removed Dashboard in macOS Catalina (verified, MacRumors and TechRadar).
- **What is different now.** A model can find "the price" or "the water level" on a page after a redesign.
- **What exists.** *Distill Web Monitor*: **400,000 Chrome users**, watches a chosen part of a page and alerts (verified). *Web Widget* for the iPhone, since 2021: **11 US ratings** (verified). Google's "Create My Widget" makes a widget from a sentence, for newer Pixel phones, since November 2026 (verified, Digital Trends). Whether it accepts any web address was not established.
- **Verdict: fails.** The useful half has many users, the pretty half was tried on the iPhone and ignored, and a large company is shipping the general form.
- Scores: need 4, would use 4, different now 5, can be built 6.

### 3.4 Learn a language from the pages you already read (LanguageBob 2010, Language Immersion for Chrome, Toucan)
- **What it did.** It swaps a few words on each page for words of the language you are learning.
- **History.** LanguageBob: "No Time, No Sweat, No Studying", 11 reviews (verified, database). An extension named Language Immersion for Chrome was reviewed by gHacks in February 2014 (reported; its store link no longer leads to a listing found). Toucan was bought by Babbel in September 2023 (reported, tech.eu).
- **What exists.** **Toucan is alive: 200,000 users, about 1,400 ratings, of which 1,100 are five stars**, last updated July 2025 (verified). The complaint repeated in autumn 2026 is that words are "translated out of context" (verified, reviews). A language model would mend that, and at least eight small add-ons now try: 55, 204, 13, 1,000, 174, 3 and 74 users, and one with no count shown (verified, 26 December 2026).
- **Verdict: fails.** It lives on, so it is not a failure. The better copies are ignored. It is worth remembering as the one idea in this register that people plainly love: same-day benefit, no lessons, nothing to keep up. What nobody seems to have solved is the phone, where there is no page to change outside the browser (inference).
- Scores: need 7, would use 5, different now 4, can be built 6.

### 3.5 Search everything you have read (Slogger 2004, Seruku 2004, URLsnap, History Collector, Google Desktop)
- **What it did.** A private full-text index of every page you visited.
- **What exists.** Chrome does it by description, for users in the US with Chrome in English (verified, Google's help page). Firefox has asked users to test search of history by meaning (reported, Mozilla forum titles). *FindThatPage*, May 2026: **13 users**, 4 ratings (verified). An earlier strand (hunters/what-changed.md) counted more such add-ons and called them "a flood with no use".
- **Verdict: fails**, lives on in the browser.

### 3.6 Show it once and it repeats (iMacros, 2006 to 2022), and mend this page for good (Platypus, 2005 to 2008)
- **iMacros** had 563,472 Firefox users in the archive (verified) and was discontinued by its last owner. Its own reviews and text show office work and testing more than home use (inference). Assistants that operate a browser now take the request in words (inference, not tested).
- **Platypus** let you edit a page by hand and kept the change for the next visit. *Tweeks* now does that from a sentence: **7,000 users, rating 4.9 from 45 ratings** (verified). *Tampermonkey*, for scripts, has **12 million** (verified).
- **Verdict: both fail.** Lives on.

### 3.7 The rest
- **StumbleUpon.** Judged in two earlier strands. New copies here: WebWanderlust 3 US ratings, Netsurfer 3, Serendipity 1 (verified). Fails for the same reason as before.
- **Interclue and Liquid Words** (195 and 227 reviews): what is behind this link, and act on any word. Phones and browsers do both when asked (inference).
- **InkSaver** (2002): prints with less ink. No sign of use found in the register, and people print less. Not dug.

## 4. Near misses in one line each

1. Take one subject out of my internet: right idea, but the feeds took it over and phone apps cannot be touched.
2. Lazarus, never lose what you typed: loved, but nothing is different.
3. Live piece of any web page: Distill has 400,000 users, and Google ships widgets made from a sentence.
4. Words swapped as you read: Toucan has 200,000 users.
5. Full-text memory of pages: Chrome does it, and small copies are ignored.
6. Mend this page for good: Tweeks and Tampermonkey.
7. iMacros: assistants and other recorders.

## 5. Leads that perhaps nobody has built (none was searched hard)

- A comment section that shows only the comments that add something not already said in the article or by another comment (from Comment Snob).
- Keep one secret everywhere at once: until you have watched the match or the episode, every notification, widget and page on the phone hides the result, judged by meaning. Apps for spoilers exist, so only the "everywhere" is in question, and an iPhone would probably not allow it.

## 6. What could not be opened

- **web.archive.org**: the lookup service answered and showed copies of the Opera widgets site (December 2010) and the Google Desktop gallery (December 2008), but every page fetched was cut off (connection reset). Not tried again. This is the main hole: no gallery of Opera, Yahoo, Google or Mac gadgets was seen.
- **github.com**: refused this session for the add-on archive's project page. The same database was taken from the Internet Archive.
- **Apple's search service**: refused some of the queries (403), so "website widget", "AI widget maker" and "web page changes" were not counted.
- **TechCrunch, MacRumors forum, vator.tv, Center for Democracy and Technology, Mozilla Connect, Babbel help pages**: 403. New Atlas on Unbaby.me: gone (410).
- **Firefox add-ons store**: pages opened without content, so no user counts from there.

## 7. Sources

- https://archive.org/details/Classic-Add-ons-Archive and https://github.com/JustOff/ca-archive (read-me only)
- https://archive.org/details/tucows
- https://archive.org/details/1000-gadgets-for-windows-vista-7_202101
- https://wiki.archiveteam.org/index.php/Chrome_Web_Store
- https://keyt.com/news/money-and-business/cnn-business-consumer/2026/10/22/taking-back-the-algorithm-social-media-platforms-are-restoring-users-control-of-their-feeds/
- https://www.digitaltrends.com/social-media/you-can-now-tell-instagrams-algorithm-exactly-what-you-want-to-see-on-your-main-feed/
- https://digitaltrends.com/computing/google-opens-early-beta-access-to-gemini-powered-create-my-widget-feature-for-newer-pixel-devices
- https://edmonton.ctvnews.ca/internet-add-on-blocks-baby-photos-on-facebook-1.902013
- https://techcommunity.microsoft.com/discussions/edgeinsiderdiscussions/feature-request-native-text-recovery-for-formstext-boxes-lazarus-typio-textarea-/746613
- https://groups.google.com/a/chromium.org/g/chromium-extensions/c/aoAIue0W47o
- https://talk.tidbits.com/t/dashboard-is-history-in-catalina/8999
- https://support.google.com/chrome/answer/15305774?hl=en
- https://en.wikipedia.org/wiki/IMacros
- Chrome Web Store listings: Toucan, NoJunkFeed, UFilter, Lazarus (2026), Typio NG, Textarea Cache, FindThatPage, Distill, Tweeks, Tampermonkey, Language Immersion, Word Sponge, Mirlo, illa-helper, Immersion AI, Slate, Progressive Immersion, Eddly

Web searches used: 14 of 35.

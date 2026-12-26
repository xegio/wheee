# Your things on other people's computers: the history and the evidence

Notes by the researcher, 26 December 2026. Tags: **verified** (the source was opened and says so), **reported** (a secondary source says so), **inference** (the researcher's own reasoning). 

**In short.** The fetch-everything form was built in 2009 (SocialSafe, later digi.me), on the user's own device and by date, and it turned away from people to firms. It stands as tried but failed, weakly: the new laws do much less than claimed. The watcher form was not found whole. See section 7.

**A limit on this work.** The page-reading allowance is shared by all the researchers and ran out about a third of the way through. The researcher did not go round it. Where a page was found by search but not opened, this file says "found, not opened" and does not rest on it.

## 1. How often services that hold people's things close

**From the project's own ledgers (counted here, 26 December 2026).** The company and country ledgers and both Wikipedia ledgers were searched by program for services that hold what people wrote, posted, stored or sent. Rows from launch lists (Product Hunt, best-apps, YC) and from the post-mortem list were left out, because their years are launch years or loose. Programs, features and false hits were struck out by hand by name. 262 services remain. (inference: a program and one reader made this list; it is a floor, not a census)

| Year | Closed | Year | Closed | Year | Closed |
|---|---|---|---|---|---|
| 2006 | 5 | 2013 | 25 | 2020 | 9 |
| 2007 | 7 | 2014 | 14 | 2021 | 10 |
| 2008 | 15 | 2015 | 15 | 2022 | 5 |
| 2009 | 15 | 2016 | 20 | 2023 | 11 |
| 2010 | 14 | 2017 | 25 | 2024 | 7 |
| 2011 | 5 | 2018 | 13 | 2025 | 7 |
| 2012 | 21 | 2019 | 11 | 2026 | 5 |

- That is about 13 a year since 2008, with peaks in 2013 and 2017. (inference, from the table)
- The fall after 2017 is partly the ledgers growing thin, so it does not show that closing is getting rarer. The next list shows the opposite, for small sites.

**From Archive Team's Deathwatch** (verified, the page's own text was downloaded and counted by program). It lists 213 endings for 2025 and 256 for 2026. By key words, about 65 and 71 of them hold things that members put there: forums, blog hosts, photo sites, free web space, file hosts. The list for 2027 already has 63 entries, about 21 of that kind. Older years are thinned out as entries move off the page, so the years cannot be compared. Most of these are small forums that an ordinary person never used.

**Deleting while staying open** (verified as listed on Deathwatch, with links to each maker's notice; the notices were not opened):
- Google accounts unused for two years, from 1 December 2023, with their photos, documents and blogs.
- Imgur, 15 May 2023: old content not tied to an account.
- Dailymotion, May 2025: "inactive" videos.
- Zapytaj Onet, Poland, 13 March 2025: inactive accounts. The whole site closed in September 2026.
- Ti-da blog, Okinawa, 16 February 2026: inactive free blogs.
- Seesaa Blog, Japan, 1 December 2026: any blog with no new article for six months.
- Flickr, 15 May 2025: free accounts can no longer download their own pictures larger than 1024 pixels. Nothing was deleted, but what comes out is worse than what went in.

## 2. The new laws, and software acting as the user (part one)

**Korea, from 20 February 2027** (verified, ZDNet Korea, 10 December 2026, read in full through a page reader)
- Private companies must send a person their own data when asked, if they have average sales above 180 billion won and also hold data on a million people (or sensitive data on 50,000).
- Not having built an interface is no reason to refuse.
- The data named are records of use, contracts and dealings, courses, bookings and visits. Data that touches other people's rights, and data the company worked out itself, may be left out. **Photos, posts and messages are not named.**
- Only data that already has a download function goes through the transfer request. The rest is handled as an ordinary request to see it, within ten days.
- A business that signs in for the person and collects data automatically must first agree terms with the company that holds the data. That covers purpose, scope, path, allowed addresses, and who pays for harm. The regulator says that this is not an approval of scraping.
- Whether an AI agent counts as the person's agent is still under review. Guidance was promised by the end of 2026.
- In the public sector, 754 scrapers had made 3,164 applications to 129 sites. The top were the government portal, the tax office and the health insurer. So the real use is paperwork, not memories (last sentence: inference).

**What this means (inference).** The law helps with large living companies. It does not reach the small or failing service, which is the kind that closes. It adds a duty, prior agreement with every company, for a maker who fetches from its own servers. A program that runs on the person's own computer and only acts for that person may escape that duty, but the article does not say so.

**United States, 4 August 2026, Amazon v. Perplexity, Ninth Circuit** (verified, law firm Cooley's note; the opinion itself did not open)
- The court lifted the order that kept the agent off Amazon. When the agent works through the person's own machine, the person is the one who "accessed" the site, not the maker. So the computer-crime law was unlikely to fit.
- It set apart the older case Facebook v. Power Ventures, where the maker's own servers talked to Facebook. That older case still stands. It is the very case of a firm that pulled people's own social-network things together for them. (second sentence: from general knowledge, inference)
- Open: breach of the site's terms, other contract claims, and agents run from the maker's servers. It is a ruling on an early order, not the end of the case, and it covers part of one country.

**Europe.** Read by colleagues on this project, not opened again here (their tag: verified; see round-two/research/hunters/what-changed.md, lines 29 to 32 and 159, and candidates/what-you-told-sam.md, line 120).
- Since 7 March 2024 the largest companies must let a person, or an app the person permits, take out data freely and continuously. It reaches Google, Amazon, Apple's store, Booking, TikTok, Meta and LinkedIn only.
- Google gives access once, for 30 days or for 180 days, in the 27 countries, Switzerland and the United Kingdom. An app that wants the restricted kinds needs a security review and a yearly renewal.
- TikTok gives posts and direct messages, in Europe only. WhatsApp's tool gives account details and **not the messages**.
- Almost nobody came. GitHub had 12 projects that name Google's interface, the largest with 29 stars.
- The rule has been in force for almost three years without a well-used product (inference from the above).

## 3. What people lost and said

**The one study made on this exact question: Gould and Wiseman, "Dealing with digital service closure", CSCW 2022** (verified; the page reader covered 100,000 of 104,563 characters, so all but the last references).
- Who: 55 people who filled in an online form, kept from about 390 returns. They came from two Reddit groups, one of them for people who run their own servers, and from Twitter. It is not a fair sample.
- 25 of 55 had been using a service when it closed, 15 of them more than once. 9 more had seen one close after they left. 21 had never seen it. Those without the experience were asked to imagine it.
- Asked to rank seven things a closing service might do, people put **a chance to download what they had made** first (mean rank 2.8 of 7) and a year's notice second (3.6).
- They said: "still sad that this data was taken away from me"; "never really thought of the platform as something which might just not exist some day"; "[t]he time and effort penalty of migrating data" might stop them.
- Some got a download and could not use it: pictures and their details were split over many unsorted files.
- What it does not show: how common loss is, how many of the 55 lost something they cared about, or whether any tool helps. It measured opinion and memory, not an outcome in people's lives. The authors say that their ideas for a remedy are untested.

**From the earlier notes** (verified there): 2.18 million people proved who they were to see how many old photos Cyworld still held, in August 2021. NetEase Album had 5.5 billion photos when it closed in May 2019. "I logged in to back up my Freechal memories and it ended yesterday."

**The larger study does not support the idea: Wunder and others, "Achieving Resilience: Data Loss and Recovery on Devices for Personal Use", CHI 2025** (verified; the page reader covered 100,000 of 120,031 characters, up to and into its section on limits)
- Who: 1,423 adults in the United States, Britain and Germany, by online form, close to each country's mix of age and sex.
- 46% had lost data at least once; of those, 70% lost some for good, and mostly photos or videos.
- But the study asked about **devices**. The causes were broken disks, deleting by mistake, falls and theft. It gives no figure for closed services or closed accounts.
- 77% used cloud services. So for most people the cloud is the rescue, and the disk at home is the danger. A tool that moves everything from the cloud to one device moves it to the riskier place, unless it keeps a second copy (last two sentences: inference).

## 4. Who tried, and why each one ended

**SocialSafe, then digi.me, United Kingdom, 2009 to about 2024. This is the first form of the idea, almost exactly.**
- It began in 2009 after someone the founder knew lost three years of Facebook things. It kept posts, photos and comments **on the user's own device, not on the maker's servers**. It then added a journal by date and one view across Facebook, Twitter, Instagram, LinkedIn, Google+, Viadeo and others (verified: maker's own history, April 2017).
- Its later phone app took in Facebook, Flickr, Instagram, Spotify, Twitter and YouTube, and searched them by date, source and person. The British store page shows four reviews. One person got it "for" having Facebook and Instagram photos on the phone (verified, a stored copy of the store page; the words are the page reader's summary).
- It widened to health and money, and to letting firms ask for your data. By October 2022, when World Data Exchange bought it, the buyer spoke of patents, engineers and tools for businesses and governments, and named no number of users (verified: iTWire).
- The app is gone from the six country stores that a colleague checked. The new app of that name holds Dutch health records (verified: things-prove.md).
- Why it ended: no statement was found. It turned from people to firms (verified), as Backupify did. No user figure was found, so "it had few users" is inference.
- **This matters.** "Now it can sit on your own device, so there is no bill for storage" is not new. SocialSafe did that in 2009.

**Backupify, United States, 2009 to May 2013 for people.** 170,000 users. Its own farewell says that business products had gone from a small part of income to over 90% in three years, and that it would "focus 100 percent" on firms (verified: maker's post; the user figure is from korea.md). Its sister TweetBackup closed the same month (reported: TechCrunch headline). Cause: people did not pay, firms did.

**Memolane, 2010 to 2013** and **Fabric, 2016 to 2 March 2019**: see korea.md and china.md. Fabric blamed "headwinds in the industry". What people had stored there could not be got back (verified there).

**Cubbying, Korea, from August 2013.** Two more searches found the same December 2013 article and nothing on the end. When and why it closed stays unknown. The claimed history "Cubbying died" is true, but it cannot be used to show a cause.

**CyBackup, Korea.** Its one developer stopped when Cyworld asked him to (reported: korea.md). Cause: the service said no.

**Day One's Instagram import, to 4 December 2024.** Meta shut the door for personal accounts (verified: china.md).

**The several "Chinese tools".** What the earlier notes show is downloaders for one site that died with that site, and photo clouds that closed. No Chinese product that gathered from many services was found in the notes. In January 2026 Tencent had about 30 tools taken down that let people read their own chat history (verified: china.md). So the claimed history is weaker for China than it was told to be.

**Trying now, with few users** (a colleague's findings, things-prove.md): Surfer (1.5 thousand stars), DataConnect by Vana (February 2026), Aeon, Own Your Data. Each fetches from a handful of services to the person's own machine. Timelinize lays things out by date but does not fetch.

**Three causes of death** (inference from the above)
1. The service shuts the door or objects: CyBackup, Day One, and the WeChat tools.
2. People do not pay to keep old things safe, and firms do: Backupify, digi.me.
3. The value comes in one evening and then rests for years, so nobody keeps the app: no source states this.

## 5. What is different now, and does it touch the cause of death?

| Change | Touches | Holds up? |
|---|---|---|
| Software can use a site as its owner does | Cause 1 | In part. A United States appeals court leaned that way in August 2026 for programs on the person's own machine. But Timelinize's maker says that Google asked him to sign in again every 10 minutes, so it "can't be automated" (verified by a colleague, October 2025). No test was found of fetching thousands of photos this way. |
| European rule, March 2024 | Cause 1 | Only seven or so giants, only Europe. Almost three years on, nobody has built a used product on it. WhatsApp's messages are left out. |
| Korean rule, 20 February 2027 | Cause 1 | Only large firms. Photos and posts are not named. A business that signs in for you must first agree terms with each company. |
| Own device, no storage bill | Cause 2 | Not new: SocialSafe, 2009. |
| Models that sort and find on the device | Cause 3, perhaps | Not checked. |

**May software sign in and fetch for you?**
- By computer-crime law in the western United States: probably yes, if it works through your own machine and you ask. Early ruling only (verified, Cooley).
- By the services' terms: Meta says that its interfaces are "the only allowable means to access data programmatically, unless you have our prior written permission", signed in or not. That rule is written for makers of software. It does not say that the user's own permission is enough, and it does not speak of a person's own things (verified, Meta's developer page). The likely penalty is a locked account, which would lose the very things to be saved (inference).
- In Korea: with prior agreement; for AI agents not yet settled (verified, ZDNet Korea).
- In Europe: through the official door for the giants. For small sites the general right to a copy applies, but nothing was read on that here.
- Each service's own export button is always allowed. A program that presses it for you and files the result is the safest form (inference).

## 6. The best argument against it

- The first form was built well in 2009, on the user's own device, by date, over many networks, and it won a prize at Le Web in 2013. It turned away from ordinary people. Today's free versions have few users too.
- Loss through closing is real, but its frequency is unknown. The one study of it has 55 people, and 21 of them had never met it. The large study of lost data finds broken disks and slips, not closings.
- Most services that close are small forums and hosts that no law reaches and no ready-made recipe covers. The giants, which the laws do reach, already have an export button.
- What people miss most is on places that have already gone.
- It is insurance. People buy it after the loss. In the study of lost data, 34% of those who back up began because they had lost something.
- It asks to read all your mail and to sign in as you everywhere.
- An assistant that can read mail and use a browser could be asked for the second form as a standing task (inference, not tested).

## 7. Verdict

- **First form (fetch everything, by date, on your device): stands as tried but failed, weakly.** It is not "never done". The history is firm. The one change that touches a cause of death is software that uses a site as its owner does, and nobody has shown that it works in bulk. The two laws do much less than claimed. Confidence that it belongs on the list: 4 of 10. That many people would use it: 3 of 10.
- **Second form (a watcher that knows who holds your things, hears of closings and idle deletions, and gets them out in time): stands as never done, on a thin search.** The halves exist: Paperweight and others list your accounts from your mail, and Shutdown Watch lists closings with export dates. No one was found who joins them. The researcher did not search app stores for it. Confidence that it is new: 5 of 10. That many people would use it: 4 of 10.
- **Strongest form (inference).** A free, silent watcher on the person's own computer. It reads only mail that announces an end. It says in one line what is at stake and by when. Then it presses the service's own export button with the person at hand, and files the result by date in the folder where their photos already live, with a second copy.

## 8. Not done

- The page-reading allowance ran out many times. Not opened: the court's opinion (refused by its site), the Commission's own pages and its 2026 review, ZDNet Korea of 8 December 2026, Google's rules for idle accounts, the Flickr Foundation's report, Yorba. Google Play was not looked at.
- 17 web searches were used. No fair survey was found of how many people lost things to a closing service.
- No figure of users was found for SocialSafe or digi.me.

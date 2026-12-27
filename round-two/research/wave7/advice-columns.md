# Letters to advice columns (wave seven)

Notes of the researcher. 27 December 2026. Tags: [verified] opened and read; [reported] a secondary source says so; [inference] own reasoning.

## Result in three lines

One idea is handed back, "Goodnight from your own station": the closing-down of the day's television, given back to the viewer. It belongs to "tried but failed". The letters themselves hold hardly any wish that a device could grant: they ask for the right words, or for a verdict, and a general assistant gives both when asked.

## The source, and what opened

- **Dear Abby, 1985 to autumn 2017: 20,034 rows** with date, title, address and full text of the letter, collected by The Pudding. No answers. https://github.com/the-pudding/data/tree/master/dearabby [verified: whole file downloaded and searched by script]
- **Dear Deidre (The Sun, Britain): 15,995 rows** with letter and answer. Mostly sex and affairs; every row also carries page furniture, which inflates phrase counts. https://huggingface.co/datasets/c123ian/dear_deidre_agony_aunt [verified: whole file searched by script]
- **Yomiuri "Jinsei Annai" (Japan, running since 1914 [reported])**: the open index page gave about 24 headlines of December 2026 and a page of 30 selected letters on marriage, 2020 to 2022. Letters are behind the paper's own pages and were not read. https://www.yomiuri.co.jp/jinsei/ [verified: headlines only]
- **"Die Gewissensfrage", SZ-Magazin (Germany)**: index page gave 50 question titles. https://sz-magazin.sueddeutsche.de/tag/die-gewissensfrage [verified: titles only]
- **Ikeda 2017**, a study of the Yomiuri letters in sample years 1968 to 2015: worries about the family fall, and worries about oneself rise. https://www.ritsumei.ac.jp/file.jsp?id=346120 [verified: abstract and parts, not in full]
- **Shibasaki**, a study of the same column on nursing at home: 221 letters between 1994 and 2015, about 5 a year at first and more than 20 a year after 2012. https://meigaku.repo.nii.ac.jp/record/469/files/shakaifukushi_145_309-332.pdf [verified in part]
- Refused or empty: uexpress.com (403), askamanager.org (403), zeit.de (403), timesofindia (403 on the column), Hatsugen Komachi ranking (406), The Guardian's interface (401 with the open key), El Pais, Marie Claire, UOL and two Asahi addresses (404). The Wayback Machine is closed to this machine. OpenAlex answered some questions and refused others (503).
- **So France, Spain, Brazil, Korea and India are not covered at all, Japan and Germany by headlines only.** The findings below are about American and British letters.

## How it was sieved

1. About 100 themes were counted by pattern over all 36,029 letters with their dates.
2. For about 30 themes the passages were printed and read: roughly 1,100 passages.
3. A chance sample of 330 short everyday letters, taken from the 7,543 that mention no affair, abuse, illness, wedding, divorce or faith, was read (opening and closing words). A further 150 of the 303 letters with "I wish..." or "is there a way..." were read the same way.
4. In all about 1,600 passages looked at by eye, 120 Dear Abby letters, 14 German and 8 Japanese titles written down.

The counts are pattern counts and most are too high. Where passages were read, true cases were often one in three or fewer. Example: 97 letters matched "guests who do not leave", and six or seven are about that. [verified]

## What recurs

| Theme | Dear Abby (1985-95 / 1996-2006 / 2007-17) | Dear Deidre | How far to trust it |
|---|---|---|---|
| Asks for the right words ("a tactful way to...") | 1,430; 4% of letters around 1985 to 1999, 6% in 2000-04, 9 to 10% from 2005 | 235 | fair |
| "Am I normal / wrong / the only one" | 953 (145 / 244 / 564) | 253 | fair for the wider sense; "the only one" itself is a small part |
| Presents | 1,336 (525 / 415 / 396) | 178 | word count only |
| Loneliness | 346 (149 / 93 / 104) | 444 | word count only |
| "Settle this for us, who is right" | 346 (127 / 93 / 126) | 266 | fair |
| Forgiving | 277 (92 / 91 / 94) | 471 | word count only |
| Nosy questions, how to reply | 251 (74 / 56 / 121) | 16 | fair |
| Cannot stop thinking about someone | 178 (58 / 38 / 82) | 619 | poor for Deidre |
| Thank-you notes | 215 (106 / 55 / 54) | 1 | good |
| One-way talkers | 68, of which about 25 true | 45 | read by eye |
| Print it again (poem, column) | 44 (29 / 13 / 2), about 35 true | 1 | read by eye |
| Guests who stay too long | 97, of which 6 or 7 true | 80 | read by eye |

**What the answers advise** (Deidre only, 15,995 answers): talk to the person, 5,288; counselling, 1,657; confidence, 844; say how you feel, 434; listen, 324; choose a quiet moment, 263; walk away and cool down, 259; write a letter or a list, about 50 each. [verified as pattern counts; whether people manage it is not in the data]

**Reading of it** [inference]: the great recurring wishes are for words, for a verdict and for reassurance. All three are what a chat window gives. What is left over is small, bodily and tied to a time of day: noise, the end of the evening, a call that will not end, pictures one is not in.

## Rows that passed the sieve

- 1985. A clipping kept in the Bible for years, "yellowed and shredded", read hundreds of times; asks for it again. "FOR MOTHER, A PRAYER IS A SPECIAL TRIBUTE". data file (newspaper scan)
- 1985. Grandfather's walk to school grows longer at every telling. "TALK OF LONG WALKS WEARS THIN WITH AGE". data file (newspaper scan)
- 1985. Irritated by a verbal habit. "SOUNDING OFF ON EVERYDAY EXAMPLES OF SLOPPY SPEECH HABITS". data file (newspaper scan)
- 1985. Irritated by a word everyone uses. "SOUNDING OFF ON EVERYDAY EXAMPLES OF SLOPPY SPEECH HABITS". data file (newspaper scan)
- 2003. Lives in the music of youth; "is this normal?". "Father Hesitates to Tell Son His Mother Will Be in Prison". http://www.uexpress.com/dearabby/2003/9/21
- 1985. Makes up tunes, cannot write down what he hears. "FOR THE TUNES IN YOUR HEAD, WHISTLE UP A MUSIC SCHOOL". data file (newspaper scan)
- 1985. New mother worn out by visitors. "IF HAIRY BODIES MAKE YOU WANT TO SPLIT, YOU MIGHT SEEK HELP OR COVER-UP". data file (newspaper scan)
- 1986. Hears the same music over and over for days; reprinted 1986 to 1991. "BROTHERLY LOVE ISN'T NECESSARY". data file (newspaper scan)
- 1986. Music too loud to talk. "PHONY ARREST OF PUPIL FOSTERS YOUTHFUL DISTRUST". data file (newspaper scan)
- 1986. Stock joke answer of a school principal greeted by former pupils. "CRUMBLINGS ALONG THE COOKIE-SALE TRAIL". data file (newspaper scan)
- 1987. Diaries that could hurt, yet are the record of a life. "'FAITHFULS' LEAD THE FIDELITY SURVEY". data file (newspaper scan)
- 1987. Guests until 3 to 5 in the morning. "IT'S NICE TO KNOW THAT THE FAMOUS CAN LOOK FOOLISH". data file (newspaper scan)
- 1987. Has carried a quotation for years and cannot find who said it. "TEEN'S LOVE IS JUST INFATUATION". data file (newspaper scan)
- 1987. Hates being told whom she resembles. "PUT ASIDE ANGER OVER INVITATION". data file (newspaper scan)
- 1987. Husband comes to bed at 2 or 3 after old films. "ORCHARD VENTURE FAILS TO BEAR FRUIT". data file (newspaper scan)
- 1987. Neighbour's chimes. "HIT BOOKS FOR LIFE WITH FATHER". data file (newspaper scan)
- 1987. Office temperature, one against two. "MARRIAGE IS RUINING HIS SLEEP". data file (newspaper scan)
- 1988. Husband never slows down. "HOW CAN SHE SLOW HUSBAND DOWN?". data file (newspaper scan)
- 1988. Is told to smile. "GRUMPY FACE MAY HAVE HAPPY HEART". data file (newspaper scan)
- 1988. Mother at home: "am I crazy? are there others?". "MOM UPSET BY NEW PART-TIME ROLE". data file (newspaper scan)
- 1988. Wife wants to correct him without hurt. "ORCHIDS TO ALL UNSELFISH HUSBANDS". data file (newspaper scan)
- 1989. "Your column starts my day, and many of your articles are on my refrigerator door". "Hide-and-seek could be deadly game". data file (newspaper scan)
- 1989. Cannot read beside a remote-control player. "TV viewer enjoys sound of silence". data file (newspaper scan)
- 1989. Wants to thank whoever sewed two pennies into the lining of a silk suit she bought. "Cruel". data file (newspaper scan)
- 1990. A piece about hugging carried in a wallet until it fell apart; asks for it again. "Friends don't believe woman's hair story". data file (newspaper scan)
- 1990. A poem cut out, framed and hung in the summer cottage. "She's ready to wash him out of her hair". data file (newspaper scan)
- 1990. Another reader with the same trouble. "Help for victims of `music' in their heads". data file (newspaper scan)
- 1990. How to stop a talker. "In search of proper way to address a lady". data file (newspaper scan)
- 1990. Pure curiosity. "Positive self-image lightens her burden". data file (newspaper scan)
- 1990. Wants a remembered poem to frame. "Hostess plea: Please use the guest towels". data file (newspaper scan)
- 1991. Background music hides speech; adverts too loud. "Fear of Household Pets Is Often Disguised as Dislike". http://www.uexpress.com/dearabby/1991/9/10
- 1991. Child's question. "Military wife asks friends to lend an ear". data file (newspaper scan)
- 1991. Same wish, another reader. "Streamlined Postal Service Slows Down Mail at Home". http://www.uexpress.com/dearabby/1991/10/26
- 1992. Cannot sleep if she is the last one awake. "Woman loses sleep over fear of dark". data file (newspaper scan)
- 1992. Married 53 years. "Seniors say more on life, love, loneliness". data file (newspaper scan)
- 1992. Mother kept a poem on the refrigerator; daughter cannot find it after her death. "Ode to the House of They". data file (newspaper scan)
- 1992. What face to make at an ugly present?. "Boss can't find teens willing to work". data file (newspaper scan)
- 1993. Hates being filmed. "WHAT'S RIGHT? `BIRTH' OR `NATURAL' MOTHER?". data file (newspaper scan)
- 1993. Hour-long calls, same stories. "HUSBAND'S LADY COULD BE MORE THAN A FRIEND". data file (newspaper scan)
- 1993. Kind neighbour, one-sided talk. "SERVER'S REQUEST TAKES THE CAKE". data file (newspaper scan)
- 1994. Asks for tips so as not to spoil an album. "HEY, MISSING DADS: SOMEONE IS WAITING". data file (newspaper scan)
- 1994. Boy fears homesickness before a trip. "PARENTS' FEAR THEY'RE IN THE DOGHOUSE NOW". data file (newspaper scan)
- 1994. Widow: people avoid her for want of words. "SOUND OF SILENCE ADDS TO WIDOW"S GRIEF". data file (newspaper scan)
- 1995. Children still quote a column that hung on the refrigerator in the 1960s. "LETTER HAS THE ANTIDOTE FOR BORED TEENAGERS". data file (newspaper scan)
- 1995. Clipping from 1969 found in mother's scrapbook; print again. "`A PARENT'S PRAYER' STILL RELEVANT". data file (newspaper scan)
- 1995. Mind goes blank on an acquaintance's name at a party. "LOVE POEM UNLOCKS CACHE OF MEMORIES". data file (newspaper scan)
- 1996. "Am I the only one who's irritated?". "Fear of 'Coming Out' Kept Son in Unnecessary Pain". http://www.uexpress.com/dearabby/1996/6/30
- 1996. Cannot do it: "am I abnormal?". "Lawyer's Loose Lips Leave Woman With Sinking Feeling". http://www.uexpress.com/dearabby/1996/12/20
- 1996. Dozes on the couch until 2 or 3; "the dozing off feeling is relaxing for him". "Hospital's Oversight Nearly Cancels Organ Donor's Wish". http://www.uexpress.com/dearabby/1996/6/12
- 1996. Remembers only the gist of a brief essay on death; wants the text. "Devil's Advocate Has Sympathy for Cops Who Lose Their Cool". http://www.uexpress.com/dearabby/1996/7/26
- 1997. Family photographer regrets never being in the pictures. "Family Photographer Regrets Not Turning Camera on Herself". http://www.uexpress.com/dearabby/1997/5/22
- 1997. Washes new clothes first; told she is "the only one in the world". "Mom Resents Being Drafted to Provide Free Child Care". http://www.uexpress.com/dearabby/1997/2/12
- 1998. After a sudden death only a handful of pictures of the sister exist. "Carelessness With Cell Phone Causes Death of Beloved Boss". http://www.uexpress.com/dearabby/1998/10/15
- 1998. Asks for a column again to learn it. "Forgiveness Is Divine Idea During Week of Reflection". http://www.uexpress.com/dearabby/1998/2/10
- 1998. Loudspeaker music all summer. "Summertime Ice Cream Trucks Put Gardener in Frosty Humor". http://www.uexpress.com/dearabby/1998/6/1
- 1998. Posted on refrigerator, taken by daughter for friends; wants it back. "Victims in Car Accident Don't Get Second Chance". http://www.uexpress.com/dearabby/1998/12/12
- 1998. Wants a silent commute without offending. "Widower Gets Stuck in Middle of Church Ladies' Tug of War". http://www.uexpress.com/dearabby/1998/11/19
- 1999. Never lets a person finish a sentence. "Garrulous Man Could Prove Perilous to Woman's Health". http://www.uexpress.com/dearabby/1999/3/16
- 1999. Same wish thirteen years later. "Warning Signs Help Parents Identify Drug Abuse in Kids". http://www.uexpress.com/dearabby/1999/1/12
- 2000. Couple quarrel over his repeated stories in company. "Wife Wants to Cut Off Chapters From Husband's Endless Tales". http://www.uexpress.com/dearabby/2000/4/14
- 2000. Visit of an hour becomes five or six. "Wife Bites Her Tongue When Guests Hang Around for Dinner". http://www.uexpress.com/dearabby/2000/3/21
- 2000. Wishes the service had been recorded. "Decision Not to Wear Bra Is More Function Than Fashion". http://www.uexpress.com/dearabby/2000/6/29
- 2002. Colleague speaks every keystroke aloud. "Woman's Play by Play Account at Work Drives Co Worker Nuts". http://www.uexpress.com/dearabby/2002/11/6
- 2002. Regrets not photographing old wallets before they went. "New Wallet Won't Find Its Way Into Husband's Pocket". http://www.uexpress.com/dearabby/2002/5/7
- 2002. Widow finds pictures of the ex-wife and none of herself. "Pictures of Man's Ex Wife Haunt His Grieving Widow". http://www.uexpress.com/dearabby/2002/2/27
- 2004. Bundle of love letters hidden for 50 years; burn or keep?. "Man's Secret Stash of Love Letters Has Uncertain Future". http://www.uexpress.com/dearabby/2004/9/1
- 2004. The other side of the same. "Customers' Crude Remarks Make Work in Upscale Cafe a Downer". http://www.uexpress.com/dearabby/2004/2/25
- 2005. Early sleepers cannot get friends to leave: "how does one let their guests know the party is over?". "Woman Must Take Hard Look Before Leaping Into Relationship". http://www.uexpress.com/dearabby/2005/6/15
- 2005. Looks for a poem remembered only by its gist. "Adult Children Should Let Parents Follow Their Bliss". http://www.uexpress.com/dearabby/2005/9/20
- 2005. Parents keep a film of a marriage she wants forgotten. "Old Wedding Tape Preserves Memories Bitter and Sweet". http://www.uexpress.com/dearabby/2005/9/25
- 2005. Reply for "why are you so quiet?". "Adding Another Dog Is Bone of Contention in Happy Home". http://www.uexpress.com/dearabby/2005/2/21
- 2005. Same quarrel, solved with two rooms. "Couple Finds Marital Harmony by Sleeping in Separate Rooms". http://www.uexpress.com/dearabby/2005/7/14
- 2005. Wants to come home, put her feet up and read. "More Doesn't Mean Merrier in Couple's Crowded Home". http://www.uexpress.com/dearabby/2005/3/19
- 2006. Counts a classmate's "uh-huh". "Gay Brother Takes a Stand by Boycotting Man's Wedding". http://www.uexpress.com/dearabby/2006/6/28
- 2006. Does not introduce her because he has forgotten the names. "Boyfriend Who Can't Remember Names Skips the Introductions". http://www.uexpress.com/dearabby/2006/8/13
- 2006. Falls asleep before the television almost every night. "Wife Who Sleeps Alone Is Trying to Figure Out Why". http://www.uexpress.com/dearabby/2006/10/14
- 2006. Grown woman cannot sleep without it. "Newlywed and Her Blanky Will Not Be Torn Asunder". http://www.uexpress.com/dearabby/2006/7/18
- 2006. How to tell him after fifty years?. "Woman's Reaction to Mom's Death Infuriates Her Sister". http://www.uexpress.com/dearabby/2006/9/29
- 2006. Long-distance driver: why don't radio stations say what town they are in?. "Cross Country Driver Hopes for More Direction on Radio". http://www.uexpress.com/dearabby/2006/1/21
- 2007. Couple quarrel about when the evening ends. "No Sweet Dreams for Couple After Ongoing Bedtime Dispute". http://www.uexpress.com/dearabby/2007/10/1
- 2007. Friend tells the same stories; may one say so?. "Friends' Workout Rivalry Is No Laughing Matter". http://www.uexpress.com/dearabby/2007/10/4
- 2007. Tries an end time on the invitation. "Woman Coping With Past Abuse Fears It's Being Repeated Now". http://www.uexpress.com/dearabby/2007/10/21
- 2007. Why do people lie about height?. "Fourteen Years of Silence Begin With Just One Word". http://www.uexpress.com/dearabby/2007/8/9
- 2008. Cannot bear long stories from colleagues; is she a snob?. "Co Workers' Endless Chatter Drives Impatient Listener Mad". http://www.uexpress.com/dearabby/2008/3/21
- 2008. Dreads small talk at the hairdresser; is a book rude?. "Newspaper Tug of War Could Become Race to the Bathroom". http://www.uexpress.com/dearabby/2008/7/15
- 2008. Fears talking on the telephone. "Girl With Her Own Bedroom Is Bunking With Dad Instead". http://www.uexpress.com/dearabby/2008/3/31
- 2008. When may one correct a word?. "Woman's Good Fortune Is Reason to Pay It Forward". http://www.uexpress.com/dearabby/2008/1/2
- 2009. "I take terrible pictures"; dreads weddings. "Multitasking Daughter Is Driving Toward Disaster". http://www.uexpress.com/dearabby/2009/10/30
- 2009. "If silence cannot be found in the library, where can it be found?". "Man Strives to Put Money Only Where His Mouth Is". http://www.uexpress.com/dearabby/2009/2/15
- 2009. Conversation lags with strangers. "Secret to Great Conversation Is Letting Someone Else Talk". http://www.uexpress.com/dearabby/2009/9/16
- 2009. Dream of all fears coming true before school. "New School Year Challenges Student With a Heavy Load". http://www.uexpress.com/dearabby/2009/8/31
- 2009. Inherited things, guilt at throwing away. "Parents Clash Over Blasting Teen Out of Bed in Morning". http://www.uexpress.com/dearabby/2009/5/23
- 2010. Companion needs music blaring. "Fear of Aids Haunts Future for Woman With Risky Past". http://www.uexpress.com/dearabby/2010/12/15
- 2010. Travels for work, staff greet him, cannot recall names. "Man Is Eager for More Than Tales From Wife's Dating Past". http://www.uexpress.com/dearabby/2010/6/23
- 2010. Twenty years of a husband who improves every story. "Suddenly Squeamish Boyfriend Puts the Kibosh on Kissing". http://www.uexpress.com/dearabby/2010/9/25
- 2011. "Just about every household": what to do with albums nobody wants. "Daughter Abruptly Abandons All Interaction With Family". http://www.uexpress.com/dearabby/2011/4/3
- 2011. Husband needs television, any show, to sleep; wife needs silence. "Couple Clashes Over Bringing Sex Offender Home for Holidays". http://www.uexpress.com/dearabby/2011/10/26
- 2011. Kind friends will not go. "Grieving Mom Gets No Respite From Well Meaning Friends". http://www.uexpress.com/dearabby/2011/1/21
- 2011. Whole family stops ringing grandmother because calls last two hours; nobody tells her. "Family Members Run for Cover From Grandma's Talk Marathons". http://www.uexpress.com/dearabby/2011/6/12
- 2012. How long must parents store them?. "Grown-Up Son Shouldn't Use Childhood Home As Storage Locker". http://www.uexpress.com/dearabby/2012/12/14
- 2012. Laminated sign on the door. "For Workers on Graveyard Shift, Daytime Is Bedtime". http://www.uexpress.com/dearabby/2012/2/7
- 2012. Teacher greeted by grown former pupils; what to say?. "Teacher Needs Cheat Sheet to Recall Former Students". http://www.uexpress.com/dearabby/2012/8/11
- 2013. "The hardest thing I have ever had to do". "Forgiveness Is For You, Not For Them". http://www.uexpress.com/dearabby/2013/5/24
- 2013. Counting to ten and breathing does not work. "Student Needs Instruction on Dealing With Her Anger". http://www.uexpress.com/dearabby/2013/1/23
- 2013. Son-in-law gives so much detail that she is sorry she asked. "Son-In-Law Needs To Get To The Point". http://www.uexpress.com/dearabby/2013/9/22
- 2013. Travel postcards in perfect state, what to do?. "Souvenir Postcards A Treasure Trove For Art Projects". http://www.uexpress.com/dearabby/2013/12/1
- 2014. Cannot end a call with a loved, talkative friend. "Talkative Friend Won't Take A Hint". http://www.uexpress.com/dearabby/2014/4/30
- 2014. Loves making the bed: "am i crazy?". "Mom Gets Great Pleasure From a Well-Made Bed". http://www.uexpress.com/dearabby/2014/10/7
- 2014. Neighbour makes the same joke each day. "Neighbor Longs To Take A Break From Man's Tired Jokes". http://www.uexpress.com/dearabby/2014/8/12
- 2014. Puts the phone down, comes back, the friend is still talking. "Man Is Ready To Hang Up On One-Way Phone Calls". http://www.uexpress.com/dearabby/2014/11/6
- 2014. Says nothing to the bereaved out of panic. "Loss for Words of Sympathy Is Embarrassing for Woman". http://www.uexpress.com/dearabby/2014/5/25
- 2015. Anxious when opening presents, face gives her away. "Teen Becomes Tongue-Tied When She Tries to Say Thanks". http://www.uexpress.com/dearabby/2015/10/3
- 2015. Never alone at home. "Devoted Husband Never Gives Wife A Moment Alone". http://www.uexpress.com/dearabby/2015/3/23
- 2015. Pictures taken of the grandparents never reach the album. "Grandma's Pictures Don't Make the Cut in Mom's Memory Book". http://www.uexpress.com/dearabby/2015/7/26
- 2015. Three widows keep the late husband's voice on the machine. "Husbands' Voices Linger On Widows' Answering Machines". http://www.uexpress.com/dearabby/2015/3/19
- 2016. Downsizing, cannot throw a collection away. "Downsizer Hopes to Find New Life for Old Encyclopedias". http://www.uexpress.com/dearabby/2016/3/18
- 2016. How to leave a conversation at an event. "Business World Newbie Learns the Nuances of Networking". http://www.uexpress.com/dearabby/2016/10/12
- 2017. Cannot take a compliment without sounding vain. "Graciousness Is Key to the Art of Accepting a Compliment". http://www.uexpress.com/dearabby/2017/3/30
- 2017. Has done everything he dreamed of and is bored: "Am I the only person who feels this way?". "After Accomplishing More Than He Dreamed, Man Grows Bored With Life". http://www.uexpress.com/dearabby/2017/6/16
- 2017. Wants a remembered short poem to give to parents-to-be. "One Way to Measure Success Is How Your Kids Describe You". http://www.uexpress.com/dearabby/2017/3/15
- SZ (German, undated in the index; meaning read from the address only). Must one answer loveless Christmas post? `muss-man-auf-lieblose-weihnachtspost-antworten`. https://sz-magazin.sueddeutsche.de/tag/die-gewissensfrage
- SZ (German, undated in the index; meaning read from the address only). May I ask neighbours to be quieter? `darf-ich-meinen-nachbarn-bitten-beim-sex-leiser-zu-sein`. https://sz-magazin.sueddeutsche.de/tag/die-gewissensfrage
- SZ (German, undated in the index; meaning read from the address only). May one laugh at other people's mishaps? `darf-man-ueber-unfaelle-anderer-lachen`. https://sz-magazin.sueddeutsche.de/tag/die-gewissensfrage
- SZ (German, undated in the index; meaning read from the address only). May one simply look somebody up? `darf-man-jemanden-einfach-googeln`. https://sz-magazin.sueddeutsche.de/tag/die-gewissensfrage
- SZ (German, undated in the index; meaning read from the address only). May I have a picture of myself as my phone's background? `darf-ich-ein-foto-von-mir-als-handy-hintergrund-haben`. https://sz-magazin.sueddeutsche.de/tag/die-gewissensfrage
- SZ (German, undated in the index; meaning read from the address only). Should I take back a bad review? `soll-ich-eine-schlechte-bewertung-zuruecknehmen`. https://sz-magazin.sueddeutsche.de/tag/die-gewissensfrage
- SZ (German, undated in the index; meaning read from the address only). A dilemma in a hotel `das-hotel-dilemma`. https://sz-magazin.sueddeutsche.de/tag/die-gewissensfrage
- SZ (German, undated in the index; meaning read from the address only). Must I give the couple what they asked for? `muss-ich-dem-brautpaar-schenken-was-es-sich-wuenscht`. https://sz-magazin.sueddeutsche.de/tag/die-gewissensfrage
- SZ (German, undated in the index; meaning read from the address only). Struggle for a seat `ringen-ums-sitzen`. https://sz-magazin.sueddeutsche.de/tag/die-gewissensfrage
- SZ (German, undated in the index; meaning read from the address only). May one tip in secret (behind a mean companion)? `darf-man-heimlich-trinkgeld-geben`. https://sz-magazin.sueddeutsche.de/tag/die-gewissensfrage
- SZ (German, undated in the index; meaning read from the address only). Double standards in the passenger seat `doppelmoral-auf-dem-beifahrersitz`. https://sz-magazin.sueddeutsche.de/tag/die-gewissensfrage
- SZ (German, undated in the index; meaning read from the address only). Must one join in annoying games? `muss-man-bei-nervigen-spielen-mitmachen`. https://sz-magazin.sueddeutsche.de/tag/die-gewissensfrage
- SZ (German, undated in the index; meaning read from the address only). How to deal with people who run others down `ueber-den-umgang-mit-laestermaeulern`. https://sz-magazin.sueddeutsche.de/tag/die-gewissensfrage
- SZ (German, undated in the index; meaning read from the address only). Presents that wound `vom-schenken-und-kraenken`. https://sz-magazin.sueddeutsche.de/tag/die-gewissensfrage
- 2026-12-07 (Japanese, headline only). Cannot keep up with the digital world. https://www.yomiuri.co.jp/jinsei/
- 2026-12-08 (Japanese, headline only). A friend suddenly stopped answering. https://www.yomiuri.co.jp/jinsei/
- 2026-12-11 (Japanese, headline only). Regret at not being there when a loved grandfather died. https://www.yomiuri.co.jp/jinsei/
- 2026-12-19 (Japanese, headline only). Bound by having to do everything at full strength. https://www.yomiuri.co.jp/jinsei/
- 2026-12-25 (Japanese, headline only). A husband who gets angry over small things. https://www.yomiuri.co.jp/jinsei/
- 2021-04-15 (Japanese, headline only). A husband who cannot throw things away. https://www.yomiuri.co.jp/jinsei/
- 2022-06-22 (Japanese, headline only). Wants to leave the house and be alone (woman in part-time work). https://www.yomiuri.co.jp/jinsei/
- 2022-08-24 (Japanese, headline only). Sorry for the past, wants to soften his wife's feelings. https://www.yomiuri.co.jp/jinsei/

## Second look (24 rows, by group)

1. The end of the evening: guests at 11, guests until 5, stragglers, couch sleeper (two), old movies until all hours, bedtime dispute, TV to sleep.
2. "Am I the only one": mothers alone, new clothes, bed making, kissing the dead, leaf blowers, bored man.
3. One-way talk: put the phone down, goodbye four times, grandmother's two hours, motor-mouth.
4. Print it again: Bible clipping, hugging in the wallet, lost poem of a dead mother.
5. Not in the pictures: camera on herself, sister who hid, wallet without her.
6. Things nobody wants and nobody can throw away: albums, love letters, diaries.

## What exists for the best eight

1. **The evening that signs off.** See the candidate below.
2. **"You are not the only one": type the thing you wonder about, and see sentences strangers really wrote that mean the same.** Dropped. Experience Project (2007 to April 2016) held over 67 million "experiences" and closed over privacy and cost of the law [reported, Wikipedia]. We Feel Fine (May 2006) collected about 12 million "I feel" sentences by 2009 [reported]; its address answered 503 today [verified]. "Just Me? - Relatable Thoughts" (March 2026) has 2 ratings in the US and 0 in GB, JP, DE [verified]; "TypeUps Thoughts" (October 2026) 0 [verified]. A Japanese survey app "Is it only our house?" 0 [verified]. What ends it is that very many people already put the word "reddit" behind such a question, and Reddit answers it. [inference; no figure found]
3. **A tap when it is your turn in an endless call.** Dropped. TalkPilot AI (May 2026, 3 US ratings) listens beside a call and speaks up when the other person stops; it says itself that it cannot hear a call made on the same iPhone [verified]. It also helps a person to pretend to listen to someone who loves them.
4. **The saved clipping that comes back.** Dropped: a feeling for paper that has gone from the letters (29 / 13 / 2), and any text is found by asking an assistant for its gist.
5. **You are never in the pictures.** Belongs to the standing candidate "pictures other people took of you". Rows of 1994, 1997, 1998, 2002, 2009, 2013 and 2015 show the regret, about seven letters in 33 years. That is weak as a count.
6. **Albums, love letters and diaries.** Dropped: a once-in-a-life task; scanning services and apps are many. [inference, stores not searched]
7. **The tale that grows** (keep each telling and hear how it changed). Dropped: a record to keep, and another person's voice recorded.
8. **Practising the reply you only think of later.** Dropped: an assistant does it when asked, and close to an idea already judged.

For the standing candidate "talk that melts into a murmur": letters of 2005 and 2011 describe couples in which one cannot sleep without the television and the other needs silence. Two letters, so an illustration and not a measure. [verified]

## Candidate: Goodnight from your own station (tried but failed)

**What it is.** At the hour you chose, and only when the episode or video you are watching has ended, your television or computer closes down for the night the way stations once did: a calm voice says good night and tells you tomorrow's weather and the first thing in your day, a slow piece of music plays over a picture, the picture shrinks to a dot, and the set goes dark. No next episode comes. Guests understand it too.

**Who did it, and what stopped it.**
- Broadcasters everywhere. In Britain the sequence held tomorrow's programmes, the weather or news, the clock and the anthem. ITV went round the clock in 1986 to 1988, Channel 4 on 6 January 1997, and BBC One stopped in November 1997 when its news channel took over the night. https://en.wikipedia.org/wiki/Television_closedown_routines_in_the_United_Kingdom [reported]
- New Zealand's Goodnight Kiwi ran from 1975 to 19 October 1994. TVNZ began broadcasting 24 hours a day the next day. It came back on TVNZ 6 in 2007 and was on a stamp in 2008. https://en.wikipedia.org/wiki/Goodnight_Kiwi [reported]
- So it stopped because stations no longer went off the air. Nothing found says that viewers were tired of it. [inference]
- On phones: "Oyasumi Announcement" (Hikaru Sawada, Japan, May 2024) plays the shop-closing tune "Hotaru no Hikari" as a notification at your bedtime: 3 ratings in Japan, last changed December 2024. The same maker's "Oyasumi Notice" (December 2023), a teacher telling you lights out: 16 ratings. [verified]
- On computers: "Oyasumi Broadcast" for Windows, a full-screen notice at 21:55 and 22:00, put on GitHub on 24 December 2026, 0 stars. It says it closes nothing. [verified]
- Why the small ones stayed small is not known. They are notices on a phone and do not touch what is playing. [inference]

**Is it wanted?**
- In a representative Dutch sample (N = 2,431), 53.1% went to bed later than they would like on two or more days a week, and among those who did so at all 70.6% found it at least somewhat of a problem. Television was the commonest thing done before bed, 55.3 to 65.5% depending on the day. https://gwern.net/doc/zeo/2014-kroese.pdf [verified, results section read; not every page]
- TikTok lays a calm full-screen exercise over the feed at night. It says 98% of teenagers in its test kept it on, and it then offered it to all ages. https://newsroom.tiktok.com/tiktok-expanding-mental-health-education-fund-and-wellbeing-features?lang=en [verified that the company says so; it was on by default for teenagers, and no number of people is given]
- FieldStation42, a home-made imitation of old television, has 1,773 stars on GitHub [verified] and added sign-off films [reported: title of a project log].
- What this does not show: nobody was found asking for a sign-off of their own, and no trial shows that one gets people to bed.

**What is different now.** The station gave up the ending because it wanted to fill the night. The end of the evening can now belong to the viewer, since a programme on the viewer's own set can step in. PauseMe (April 2026, "0+" installs) shows that an outside developer's app on Android television can pause what plays and cover the screen. https://play.google.com/store/apps/details?id=com.pauseme.tv [verified: the page says so; not tried] And the closing words can be about your own tomorrow and new each night. [inference]

**What large products do.** YouTube has a bedtime reminder, Netflix a timer in its phone app, sets a sleep timer, and TikTok its night exercise [reported from search results, except TikTok]. Each reminds or cuts off, and works inside its own walls. None was found that gives the evening an ending across whatever you watch.

**Best argument against.** People stay up because they want to. A letter of 1996 says it: the husband "really enjoys watching TV and the 'dozing off' feeling is relaxing for him". Whoever wants another episode will press the button that skips the good night, as with every screen-time limit, and by the second week the charm may be gone. It works fully only on Android television and computers; on an iPhone an outside developer can show little, and on Apple's television box nothing was found. The Japanese apps show the idea in small with almost no takers.

**Scores.** New 5, use 4, build 6.

## Not done

- The stores were searched through Apple's interface, which refused more than half of the questions (403). Google Play was seen only through web search. A second searcher should ask both stores again for "sign-off", "closedown", "Sendeschluss" and "fin des programmes".
- No column in French, Spanish, Portuguese, Korean or an Indian language was opened.

Web searches used: 19 of 30. Pages opened with the shared tool: 8, counting one page asked twice.

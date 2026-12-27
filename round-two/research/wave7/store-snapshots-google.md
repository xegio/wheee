# Google's store as it used to be: reading old public snapshots of the shop

By the researcher, 27 December 2026. Tags: [V] verified (I opened it, or counted it with my own script), [R] reported (second hand or a search result), [I] inference (own reasoning).

## What opened and what did not

Opened without signing in, all through the Kaggle download address:

- June 2021, geothomas/playstore-dataset: 450,795 rows. 109,442 have at least 100,000 installs or 1,000 ratings. 63,913 rows (59,200 different apps) are left after dropping games, shops, social, business, finance, news and medical. 118,768 rows could not be parsed, mostly because the rating is missing. [V]
- August 2020, tungmphung/new-google-play-store-android-apps-dataset: 53,732 rows. Opened, not read by eye. [V]
- August 2019, kboghe/android-apps-metadata: 50,217 rows, 17,338 over the bar, 5,472 after the word sieve, 2,241 of them absent from the later lists. [V]
- August 2018, lava18/google-play-store-apps: 10,841 rows, 1,509 after the sieve. [V]
- To see what is alive: abhijitdalal26/google-play-store-app-dataset-2026 (11,176 apps) and fliarbi/google-play-apps-2026 (public sample of 100,013 apps). [V]

Not opened: the 2.3-million-row set of 2021 (over the size limit on Kaggle), the Hugging Face copies (676 MB), Hall of Apps 2017-18 and AppSet on Zenodo (5 GB and up), PlayDrone (not found). The web-page tool was mostly refused because its budget is shared; four pages opened, one of them the wrong page.

**How I sieved.** A list of words removed wallpapers, ringtones, religion, exams, VPNs, cleaners, calculators, translators and remotes. A score for rare words brought odd rows back. At most four apps per developer. **About 8,400 rows were read by eye.** The sieve favours apps with English names, and the 2021 file itself is a sample of the store, not the whole.

**What is still there.** On 27 December 2026 I asked the store's own page for 185 apps of the list below: 114 answered "not found", 71 are still listed. Being listed does not mean being kept up. [V] Of 4,913 apps of 2021 whose maker is in the 2026 sample, 3,647 (74%) are still listed. [V]

## The reading that paid: a register of wishes

A store count of 2021 shows what people installed by the million **although a phone could not do it**. Then the question is which of these became possible. Counts from the June 2021 sample; installs are the store's own lower steps ("1,000,000+"). The clusters are found by words, so most are upper bounds with some false hits. [V, own count]

| Wish | Apps | Installs, millions |
|---|---|---|
| bring back deleted photos and messages | 327 | 362 |
| voice changer | 124 | 198 |
| lie detector | 49 | 132 |
| fortune, palm, coffee cup | 463 | 128 |
| phone as fan, lighter, razor | 100 | 63 |
| find the phone by a clap | 57 | 60 |
| celebrity look-alike | 148 | 30 |
| blood pressure by finger | 136 | 30 |
| transparent screen | 23 | 23 |
| metal detector | 102 | 22 |
| phone as projector | 61 | 22 |
| hologram | 64 | 16 |
| who viewed me | 44 | 13 |
| animal translator | 13 | 11 |
| telescope | 56 | 9 |
| super hearing | 30 | 7.5 |
| weighing scale | 46 | 4 |
| vibration meter | 27 | 2.5 |
| night vision | 18 | 2 |
| pretend heat camera (counted by hand, viewers for real cameras left out) | 5 | 1.3 |
| mosquito repellent | 29 | 1.1 |

**Room thermometer, counted again and cleanly.** My first count (134 apps, 52.5 million) was wrong: it held fever diaries, grill probes and double rows. By title there are 41 thermometer, temperature and humidity apps with 44.2 million installs and 388,391 ratings, some of them only weather. Those whose words claim the room, the house, indoors or "only your phone": **27 apps, 19.9 million installs, 146,647 ratings, mean mark 3.3**. The largest such claim, Smart Thermometer ("using only your phone!"), had 5 million installs and 2.5 stars, and is gone. [V, own count]

## The rows

Form: last update | name | what it says it is | installs, ratings, mark in June 2021 | on the store on 27 December 2026 | app id. The address is https://play.google.com/store/apps/details?id= followed by the id. All [V] from the June 2021 file. A row last updated in 2020-21 is there because it is odd, not because it was quiet.

- 2015 | Timeshift burst | Timeshift burst – always get the best picture | 100,000,000+ installs, 5,847 ratings, 4.2 | gone | com.sonymobile.android.addoncamera.timeshift
- 2018 | Talking Pierre the Parrot | Talking Pierre is in the house! Are you ready for some amazing guitar shredding? | 100,000,000+ installs, 759,468 ratings, 4.2 | still listed | com.outfit7.talkingpierrefree
- 2014 | EZ Voice | EZ Voice, the powerful fun and easy way to sound like a pro | 10,000,000+ installs, 49,994 ratings, 3.7 | gone | com.ikmultimediaus.android.ezvoice
- 2019 | Photos Alive - Jellify | Bring your photos to life by simple touch & shake! | 10,000,000+ installs, 46,325 ratings, 3.9 | still listed | com.vacuapps.jellify
- 2017 | Pixlr-o-matic | Add retro effects to your photos in a snap! | 10,000,000+ installs, 180,135 ratings, 4.2 | gone | pixlr.OMatic
- 2017 | PhotoFunia | PhotoFunia is the best way to add a spark to your photos. | 10,000,000+ installs, 328,958 ratings, 4.6 | still listed | com.photofunia.android
- 2016 | AgingBooth |  AgingBooth, a face aging machine for Android!  | 10,000,000+ installs, 165,031 ratings, 2.9 | gone | com.piviandco.agingbooth
- 2017 | ZombieBooth | 3D Zombifier | 10,000,000+ installs, 139,199 ratings, 3.9 | gone | com.motionportrait.ZombieBooth
- 2016 | Eye Color Studio | Try out ModiFace's high-resolution eye color simulation today! | 10,000,000+ installs, 132,793 ratings, 3.9 | gone | com.modiface.eyecolor
- 2020 | A Call From Santa Claus! + Chat (Simulation) | Call & Chat w/ Santa Claus - Request Call from Santa, Naughty & Nicelist (Sim) | 10,000,000+ installs, 15,402 ratings, 4.1 | still listed | com.powernapps.acallfromsanta
- 2021 | Kaave - Coffee Cup Readings | Send photos of your cup and Gloria tells about your fortune. | 10,000,000+ installs, 1,084,626 ratings, 4.6 | still listed | com.didilabs.kaavefali
- 2021 | FortuneScope: live palm reader and fortune teller | Future horoscope. Love, money, health horoscope by fortune teller & palm readers | 10,000,000+ installs, 72,045 ratings, 2.6 | still listed | com.fortunescope
- 2021 | Palm Secret - Palm Reader, Cartoon Photo, Fun |  What secrets hidden in your palm? Do u want to turn your photos to cartoons? | 10,000,000+ installs, 59,857 ratings, 3.5 | still listed | com.palmsecret.horoscope
- 2017 | How to Tie a Tie | How to tie a tie clear and easy | 10,000,000+ installs, 164,579 ratings, 4.2 | still listed | com.artelplus.howtotie
- 2021 | Clap To Find My Phone | Clap your hands and always find your lost device in this clap to find app. | 10,000,000+ installs, 37,980 ratings, 4.0 | still listed | com.clap.find.my.mobile.alarm.sound
- 2019 | Xperia Assist | As your Xperia gets to know you, it offers convenient advice customized for you. | 10,000,000+ installs, 4,321 ratings, 3.8 | gone | com.sonymobile.assist
- 2021 | Metal Detector | Find the metal, magnetic field and electromagnetic wave around you. | 10,000,000+ installs, 14,982 ratings, 3.9 | still listed | kr.sira.metal
- 2021 | Thermometer++ | A fast and accurate outdoor thermometer with humidity and pressure! | 10,000,000+ installs, 181,382 ratings, 4.3 | not checked | amuseworks.thermometer
- 2016 | MixBooth |  MixBooth, the face mixing machine!  | 5,000,000+ installs, 57,457 ratings, 3.7 | gone | com.piviandco.mixbooth
- 2016 | UglyBooth |  UglyBooth, the app that makes you feel pretty!  | 5,000,000+ installs, 23,561 ratings, 3.7 | gone | com.piviandco.uglybooth
- 2017 | The Walking Dead Dead Yourself | Dead Yourself and watch your walker come to life! | 5,000,000+ installs, 118,171 ratings, 4.6 | gone | com.amctv.thewalkingdead.deadyourself
- 2019 | Fabby Look — hair color changer & style effects | Discover what you'd look like with a new hair color in real time. | 5,000,000+ installs, 30,444 ratings, 3.8 | gone | com.fabbyhair.android
- 2017 | Spray Painter - graffiti | Create wonderfull graffiti on the touch screen of your smartphone or tablet! | 5,000,000+ installs, 26,934 ratings, 3.7 | still listed | pl.netox.spray
- 2021 | Triple A | Triple A is a highly complex, kinetic, and interactive visualizer. | 5,000,000+ installs, 47,649 ratings, 4.3 | still listed | com.sunglab.tripleafree
- 2015 | Starlight Live Wallpaper Free | Wispy clouds drift dreamily across a star-lit landscape. | 5,000,000+ installs, 31,084 ratings, 3.9 | still listed | com.driftwood.wallpaper.starlight.free
- 2017 | Smart Thermometer | Beautiful temperature readings using only your phone! | 5,000,000+ installs, 34,141 ratings, 2.5 | not checked | com.colortiger.thermo
- 2017 | The Whip Sound | Make your whip crack sound like The Big Bang Theory characters! | 1,000,000+ installs, 40,989 ratings, 4.3 | gone | com.developdroid.android.whip
- 2012 | Big Bang Whip | Play with your new virtual whip! | 1,000,000+ installs, 17,239 ratings, 4.3 | gone | com.studio215.bigbangwhip
- 2014 | BLEEP Me! | Dirty mouth? Conversation getting boring? BLEEP it! | 1,000,000+ installs, 17,869 ratings, 3.7 | gone | com.foncannoninc.bleep
- 2018 | Echo | Echo - the instant playback voice recorder, now with echo effect | 1,000,000+ installs, 16,475 ratings, 4.1 | still listed | uk.co.projectneon.echo
- 2015 | My BeatBox | BeatBox machine that creates rhythms from recordings of your voice. | 1,000,000+ installs, 5,141 ratings, 3.8 | still listed | com.bti.myBeatBox
- 2019 | Extra Mic | A microphone with ultra low latency technology. For singing, music, presentation | 1,000,000+ installs, 6,684 ratings, 3.8 | gone | extra.chan.audio.extramic
- 2020 | Shut Up Button 2020 | Shut Up people without having to say it yourself! Just press the Shut Up Button! | 1,000,000+ installs, 13,655 ratings, 3.9 | still listed | com.knowledgequizgames.shutupbutton
- 2019 | Shut Up Button | The button will call it like you see it. | 1,000,000+ installs, 8,762 ratings, 3.7 | gone | com.byolegs.buttonshutup
- 2020 | Sleep Fan App | Sleep well with white noise for sleeping from our sleep fan noise app for free! | 1,000,000+ installs, 12,074 ratings, 3.8 | gone | com.Sleep.Fan.App.Vex
- 2018 | Motion Stills | Life is in motion, your memories should be more than still photographs. | 1,000,000+ installs, 8,239 ratings, 3.4 | gone | com.google.android.apps.motionstills
- 2016 | Microsoft Hyperlapse Mobile | Microsoft Hyperlapse Mobile creates smooth and stabilized time lapse videos. | 1,000,000+ installs, 43,672 ratings, 4.0 | gone | com.microsoft.hyperlapsemobile
- 2018 | Motion Shot | Express moving objects in a single image or animation. | 1,000,000+ installs, 38,789 ratings, 3.8 | gone | com.sony.motionshot
- 2019 | MotionPortrait | MotionPortrait™ can transform any portrait photo into a moving 3D avatar. | 1,000,000+ installs, 6,698 ratings, 3.5 | gone | com.motionportrait.MotionPortrait
- 2019 | Fly Camera - Make you fly | Push the envelope. Make you fly in the air! | 1,000,000+ installs, 9,388 ratings, 3.6 | gone | com.camera.levitation.fly.in.air
- 2019 | Multi Picture Camera | Create twins, triplets of a single person in seconds! | 1,000,000+ installs, 5,791 ratings, 2.6 | gone | com.Fotographers.MultiPictureCamera
- 2018 | KD Pro Disposable Camera | Turns your device into an analog disposable camera with 3d effects | 1,000,000+ installs, 8,002 ratings, 4.0 | gone | com.ginnypix.gudakpro
- 2016 | BoothStache |  BoothStache, the mustache growing machine!  | 1,000,000+ installs, 14,924 ratings, 3.5 | gone | com.piviandco.boothstache
- 2017 | Fatify - Make Yourself Fat App | Get fat, add effects and record funny videos in the photo booth! Become a fatty! | 1,000,000+ installs, 9,830 ratings, 3.0 | gone | ly.appt.fatify
- 2018 | Bald Face | Funny way to instantly make people bald on photo with your Bald Face App. | 1,000,000+ installs, 8,710 ratings, 2.9 | gone | com.make.bald.face.saloon
- 2019 | Narisuyu | Create your own portrait or portrait of a friend and share it with your friends. | 1,000,000+ installs, 33,505 ratings, 4.4 | gone | i.draw.you
- 2019 | Camera51 - a smarter camera | Camera51 - The world's first REAL smart camera. | 1,000,000+ installs, 30,202 ratings, 4.0 | gone | com.camera51.android
- 2017 | iQuarium - virtual fish | iQuarium - the personal virtual fish you can keep in your pocket! | 1,000,000+ installs, 32,607 ratings, 4.2 | gone | pl.idreams.iQuarium
- 2017 | Magic Art | Magic is Art. Art is Magic | 1,000,000+ installs, 55,521 ratings, 4.1 | still listed | com.anb2rw.magicart_free
- 2015 | Jelly Band | Have fun with your kid in a creative way! | 1,000,000+ installs, 28,222 ratings, 4.3 | still listed | pl.idreams.jellyband
- 2016 | Chocolate Finger | Gooey chocolate at the touch of your finger! | 1,000,000+ installs, 9,490 ratings, 3.8 | gone | com.StormhiveGames.Chocolate
- 2019 | Talking Smiling Simon | Funny talking smiley faces! This free and crazy app will give you a lot of fun! | 1,000,000+ installs, 8,579 ratings, 3.9 | still listed | com.kauf.talking.baum.TalkingSmilingSimon
- 2018 | Lightning Art | Lightning Art is a highly complex, kinetic, and interactive visualizer. | 1,000,000+ installs, 3,960 ratings, 4.2 | gone | com.sunglab.neoart
- 2019 | Flasia | Flasia is a interactive visualizer yet it is also a beautiful work of art. | 1,000,000+ installs, 10,493 ratings, 4.3 | still listed | com.sunglab.fluidartfree
- 2020 | Virtual lighter. | Virtual lighter - 4 models lighters 3D. Many interesting features! | 1,000,000+ installs, 2,223 ratings, 3.2 | gone | com.cosmicmobile.app.lighter
- 2013 | Season Zen Free | Enjoy every season in a peaceful park surrounded by the blossoming of new life. | 1,000,000+ installs, 21,283 ratings, 4.2 | gone | com.dualboot.apps.springzenfree
- 2014 | Ocean HD Free | Explore exotic sealife at the depths of the ocean - in true 3D. | 1,000,000+ installs, 32,156 ratings, 4.3 | gone | com.dualboot.apps.oceanfree
- 2016 | Northern Lights FREE (Aurora) | Watch the Northern Lights from the comfort of your own phone! | 1,000,000+ installs, 12,258 ratings, 4.5 | gone | com.lucentvisions.wallpapers.NorthernLightsFree
- 2019 | Vyomy 3D Hologram Projector | 3D Hologram Projector to watch 3D hologram videos. | 1,000,000+ installs, 19,296 ratings, 3.4 | still listed | com.vyom.hologramprojector
- 2015 | Russian Tear-off calendar | Peel off the leaf by leaf noting days. | 1,000,000+ installs, 27,272 ratings, 4.6 | gone | com.doniss.calendar
- 2016 | CHOMP by Christoph Niemann | CHOMP by Christoph Niemann - funny video stories for kids | 1,000,000+ installs, 10,206 ratings, 4.3 | still listed | air.com.foxandsheep.chomp
- 2018 | Google Spotlight Stories | Immerse yourself in a world of storytelling made for mobile. | 1,000,000+ installs, 31,994 ratings, 4.4 | gone | com.google.android.spotlightstories
- 2019 | Personalized Call from Santa (Simulated) | Imagine your child's face when they receive a phone call from Santa! (Simulated) | 1,000,000+ installs, 6,293 ratings, 3.9 | still listed | com.packagefromsanta.callfromsanta
- 2017 | What to Draw? | An app that gives you suggestions for what to draw | 1,000,000+ installs, 12,325 ratings, 4.4 | still listed | llamaze.com.br.whattodraw
- 2017 | Eu Desafio Você | A compilation of random challenges. | 1,000,000+ installs, 24,301 ratings, 4.5 | gone | com.jcrvlh.edv
- 2019 | FML Official | FML: The daily dose of humor that you need! | 1,000,000+ installs, 34,011 ratings, 3.3 | gone | fmlife.activities
- 2019 | VDM Officiel | The daily humor dose you need | 1,000,000+ installs, 38,690 ratings, 2.9 | gone | vdm.activities
- 2018 | Earth-Now | Visualize recent global climate data from NASA's earth science satellites in 3D | 1,000,000+ installs, 11,774 ratings, 4.1 | still listed | gov.nasa.jpl.earthnow.activity
- 2017 | Origami Instructions | How to make origami easy! | 1,000,000+ installs, 44,071 ratings, 3.8 | gone | com.artelplus.origami
- 2019 | Meter for Uber and Lyft | Use Meter for Uber to track how much your Uber costs while you're riding in it! | 1,000,000+ installs, 7,939 ratings, 3.9 | still listed | osacky.ridemeter
- 2019 | Lucky Roulette | Simple roulette application. | 1,000,000+ installs, 22,062 ratings, 4.3 | still listed | com.apptist.luckyroulette
- 2021 | Clap to find my lost / misplaced phone | Find your lost/ misplaced phone at office, home or car with clapping | 1,000,000+ installs, 44,898 ratings, 4.1 | still listed | com.secureapps.clap.findphone
- 2018 | Wave Control | Control Your Phone With a Wave of Your Hand | 1,000,000+ installs, 14,349 ratings, 3.3 | gone | com.MarksThinkTank.WaveControl
- 2016 | Shake Screen On Off FREE | Turn your screen on and off by simply shaking your phone. | 1,000,000+ installs, 15,652 ratings, 4.2 | still listed | shake.screen.on.off
- 2015 | AcDisplay | AcDisplay is a new way of handling notifications in Android. | 1,000,000+ installs, 68,467 ratings, 3.5 | still listed | com.achep.acdisplay
- 2017 | DynamicNotifications | DynamicNotifications - Never miss an important notification again! | 1,000,000+ installs, 42,192 ratings, 3.9 | gone | com.greatbytes.activenotifications
- 2018 | Glance Plus | Bring glance feature from window phone to android | 1,000,000+ installs, 21,697 ratings, 3.5 | gone | com.thsoft.glance
- 2018 | Glimmer (luminous alarm clock) | It wakes you up like the sunrise ! | 1,000,000+ installs, 46,045 ratings, 4.2 | gone | com.vuxia.glimmer
- 2019 | Skip Ads | Auto click Skip Ads to skip YouTube ads, set time to pause YouTube video. | 1,000,000+ installs, 15,944 ratings, 4.2 | gone | com.agooday.skipads
- 2018 | HUDWAY Go — GPS Navigation & Maps with HUD | Helps you drive safer! | 1,000,000+ installs, 3,437 ratings, 3.5 | gone | com.hudway.online
- 2018 | Paint Tester | See how new colors would look on your walls before you paint! | 1,000,000+ installs, 2,382 ratings, 2.8 | gone | com.luminant.painttester
- 2019 | Level Up Life | Boost your motivation and productivity by earning XP from real life challenges! | 1,000,000+ installs, 4,345 ratings, 4.0 | gone | com.lvluplife.lvluplife
- 2019 | Telescope Zoomer | Turn your Android device into telescope or binoculars! | 1,000,000+ installs, 22,341 ratings, 3.6 | gone | com.wisnia.telescope
- 2021 | Vibration Meter | Measure phone's vibration and the earthquake with your phone. | 1,000,000+ installs, 4,025 ratings, 4.4 | still listed | kr.sira.vibration
- 2021 | Metal Detector | Metal Detector allows to identify any metal object in area. | 1,000,000+ installs, 14,725 ratings, 3.6 | still listed | pl.netigen.newmetaldetector
- 2020 | Thermometer for room | Check temperature in your room with precise thermometer | 1,000,000+ installs, 12,962 ratings, 3.4 | not checked | us.B3S.Thermometer
- 2021 | Thermometer - Hygrometer & Ambient Temperature app | A useful Thermometer to obtain the current area temperature and humidity | 1,000,000+ installs, 9,281 ratings, 2.9 | not checked | com.firefly.thermometer
- 2018 | Simple thermometer | Simply check temperature in your room | 1,000,000+ installs, 4,270 ratings, 3.5 | not checked | us.BambooGames.SimpleThermometer
- 2018 | Precision digital scale | Turn your device in a precision digital scale | 1,000,000+ installs, 8,129 ratings, 2.3 | not checked | rascsoft.precisionbalance
- 2014 | Kitchen Scale | Weigh ingredient like salt, sugar, flour, pepper and others. | 1,000,000+ installs, 5,981 ratings, 3.3 | not checked | cz.rosada.ks
- 2021 | The Whip sound | Turn your smartphone into Big Bang Sheldon's whip. Shake your phone! | 500,000+ installs, 2,087 ratings, 4.5 | still listed | com.venezianoapp.frusta
- 2021 | Ear Scout: Super Hearing | Ear Scout amplifies sound from the mic to your headphones for super hearing. | 500,000+ installs, 18,649 ratings, 4.2 | still listed | superhearing.app
- 2012 | Rain On Screen (free) | It's raining now...  So enjoy the rain drops on your frosted screen with sound. | 500,000+ installs, 2,560 ratings, 3.7 | gone | com.anifree.rain.free
- 2018 | Shhh...Sleep in Seconds | Want to Sleep? Plug in your headphones and choose your Sleep Mode. | 500,000+ installs, 3,634 ratings, 3.6 | gone | com.shhhlab.app
- 2017 | Earbits Music Discovery App | Free music discovery app. No ads / commercials. Streaming the hottest new bands. | 500,000+ installs, 7,044 ratings, 4.4 | gone | com.earbits.earbitsradio
- 2016 | Left Right - Stereo Test | If you have unmarked earbuds or often use them in the dark, this app is for you. | 500,000+ installs, 918 ratings, 4.8 | still listed | com.leftrightstereo.nejc.leftrightstereo
- 2015 | XLR8 | Wish you owned an exotic supercar? Now you can with XLR8! | 500,000+ installs, 5,300 ratings, 3.7 | gone | com.twoxlgames.xlr8
- 2021 | Situation Boyfriend -Voice App | Situation Boyfriend-Popular Male Voice Actors x Dummy-head Recording[Voice App] | 500,000+ installs, 21,773 ratings, 4.4 | still listed | jp.sugarapps.situationkareshi
- 2017 | Selfissimo! | Pose for stylish portrait sessions with this automated selfie photographer. | 500,000+ installs, 2,619 ratings, 3.7 | gone | com.google.android.apps.photolab.selfissimo
- 2017 | Storyboard | Transform your videos into comic-style layouts. | 500,000+ installs, 2,990 ratings, 3.1 | gone | com.google.android.apps.photolab.storyboard
- 2014 | Face & Body Warp & Agingbooth | You can make yourself hilarious and unrecognizable with only a few clicks. | 500,000+ installs, 2,819 ratings, 3.8 | still listed | com.dodisoft.facemorp
- 2018 | Drunk Face App - photo booth lorem ipsum | Drunk Face App - photo booth lorem ipsum makes you look drunk | 500,000+ installs, 2,590 ratings, 3.7 | gone | drunk_face.flower_crown.face_app.lorem_ipsum.photo_booth.faceapp
- 2021 | Tiny Planet - Globe Photo Maker | Create your Tiny Planet Photos with Tiny Planet - Globe Photo Maker | 500,000+ installs, 10,370 ratings, 4.1 | gone | com.znstudio.photoeffect.tinyplanet
- 2011 | ANeko | No Neko, No Life. | 500,000+ installs, 932 ratings, 4.4 | gone | org.tamanegi.aneko
- 2016 | Viscosity Liquid Fire | Play with fire, water, goo, and more! | 500,000+ installs, 2,029 ratings, 3.8 | gone | com.StormhiveGames.FlowPlay
- 2018 | Linear Art | Linear Art is a interactive visualizer also an amazingly beautiful work of art. | 500,000+ installs, 415 ratings, 4.2 | gone | com.sunglab.particleartfree
- 2016 | Red Candle | Romantic Candle without Ads | 500,000+ installs, 2,481 ratings, 4.1 | still listed | com.zvboxandroid.game.candle.android
- 2020 | Romantic Fireplaces | Enjoy 4 romantic chimneys with soothing sounds for an intimate moment. | 500,000+ installs, 7,024 ratings, 4.5 | still listed | com.relaxing.fireplaces
- 2019 | Star Words | Make your own Star Wars opening crawl and share it with all the galaxy! | 500,000+ installs, 5,280 ratings, 3.6 | still listed | fr.tokata.scroll_words
- 2017 | Elf Dance - Fun for Yourself | See yourself dancing as an Elf! It's very funny - you will see! | 500,000+ installs, 5,311 ratings, 3.4 | gone | com.kauf.elfdancefunforyourself
- 2017 | How Old You Look | How old do you look in photo | 500,000+ installs, 4,615 ratings, 1.5 | gone | com.carina.howoldyoulook
- 2019 | Sex of your Phone | Now, you can know the sex of your mobile device with our app... Let's try! | 500,000+ installs, 3,142 ratings, 3.9 | still listed | by.avowl.funny.sexofmyphone
- 2017 | Illusions of the brain | Discover how your brain is fooled by the sight of these amazing images! | 500,000+ installs, 5,288 ratings, 4.0 | gone | it.mm.android.illusions
- 2018 | Awoken - Lucid Dreaming Tool | The unique lucidity tool and dream journal app - Learn to master your dreams. | 500,000+ installs, 20,355 ratings, 4.3 | still listed | com.lucid_dreaming.awoken
- 2017 | Book of Mushrooms | A nice collection of all major fungi species. | 500,000+ installs, 9,003 ratings, 4.3 | still listed | com.headcorp.bookofmushrooms
- 2020 | Origami Instructions For Fun | Step-by-step animated 3d instructions - for fun and holidays. | 500,000+ installs, 2,792 ratings, 4.3 | gone | com.mobilicos.howtomakeorigamifun
- 2018 | Whistle Me | If you lose constantly your phone, this app is for you. | 500,000+ installs, 5,291 ratings, 4.0 | still listed | com.progimax.whistleme.free
- 2018 | Air Call Answer | Free your hands with touch free Air Call Answer app! | 500,000+ installs, 8,832 ratings, 3.7 | gone | com.appbasic.aircallanswer
- 2018 | Blip Blip (hourly chime) | Simple time reminder, plays sounds regularly (e.g. every hour) and much more. | 500,000+ installs, 7,597 ratings, 4.2 | gone | it.nadolski.blipblip
- 2021 | MindBell (Mindfulness Bell & Meditation Timer) | Mindfulness bell and meditation timer (ad-free and without network access) | 500,000+ installs, 5,525 ratings, 3.9 | gone | com.googlecode.mindbell
- 2017 | Checky - Phone Habit Tracker | Checky answers a simple question: how many times a day do I check my phone? | 500,000+ installs, 5,676 ratings, 3.7 | gone | com.calm.checky
- 2018 | Walk Me Up! Alarm Clock | An innovative alarm that stops ringing when you walk a few steps | 500,000+ installs, 7,100 ratings, 3.3 | gone | com.moosa.alarmclock
- 2019 | Nights Keeper (do not disturb) | Nights Keeper protect your sleep from night calls! | 500,000+ installs, 17,892 ratings, 3.6 | gone | com.nightskeeper
- 2021 | Thermal Camera Photo Filter Simulator | Add a thermal device filter / effect to your camera | 500,000+ installs, 2,703 ratings, 3.2 | not checked | com.just4funtools.thermalcamerafilter
- 2020 | Thermal Camera  FX : HD Effects Simulation/Prank | Add Thermal Camera effects to your Camera. Record Video and Shoot pics with it. | 500,000+ installs, 2,450 ratings, 3.3 | not checked | ilabs.ThermalCamera
- 2016 | make smartphone projector | With this application you use your  smartphone  or mobile phone as projector | 500,000+ installs, 1,408 ratings, 2.9 | not checked | com.andromo.dev445013.app556031
- 2018 | Real Thermometer | Thermometer app for measuring temperature in house and on street | 500,000+ installs, 973 ratings, 2.8 | not checked | com.yami.realthermometer
- 2014 | Pocket Sitcom | Pocket Sitcom provides the soundtrack for the comedy you call your life. | 100,000+ installs, 1,341 ratings, 4.5 | gone | com.propaganda3.PocketSitcom
- 2020 | Big Bang Whip - Soundboard & Prank Sounds | 550 Sound Effects. Known from KSI's video! Prank your friends with funny sounds! | 100,000+ installs, 967 ratings, 4.5 | still listed | com.peterweissapps.NewBigBangWhip
- 2015 | Vader Breath | Hear Darth Vader, the Sith Lord, breathing! | 100,000+ installs, 781 ratings, 3.4 | still listed | it.xabaras.android.vaderbreath
- 2017 | Rewind: Reverse Voice Recorder | Rewind allows you to passively record your surroundings. | 100,000+ installs, 1,121 ratings, 2.9 | gone | icechen1.com.blackbox
- 2017 | FMS - Audio delay | Enjoy a weird experience. | 100,000+ installs, 600 ratings, 3.3 | gone | eu.thedarken.fms
- 2018 | Humming Composer | Humming Composer | 100,000+ installs, 837 ratings, 2.0 | gone | com.igoogle.euphony
- 2019 | ReSpeak – Reverse Talk | Learn how to talk reverse. Enjoy your backward voice. Record the words backward. | 100,000+ installs, 876 ratings, 3.9 | gone | tuneself.android.reverse.talk.backward.free
- 2020 | Ear Agent Live: Ultimate Super Hearing Aid App | Ear Agent Live powers your ears by amplified sound put to ear. Super Hearing Aid | 100,000+ installs, 1,623 ratings, 4.0 | still listed | com.nainfomatics.microphone.earspy
- 2017 | Dub and Fun - video dubbing | Dubs - video editor is an easy and intuitive app for dubbing and voice change. | 100,000+ installs, 2,954 ratings, 3.6 | gone | pl.dubfun
- 2018 | Dublaj Turka(En Güncel Dublaj) | Making Made Easy Dubbing. Best Replays dubbing with your Turka pocket ... | 100,000+ installs, 1,172 ratings, 3.3 | gone | com.turkadublaj
- 2019 | Bull Button | Perfect for calling out without having to say a word yourself. | 100,000+ installs, 1,244 ratings, 3.7 | gone | com.byolegs.buttonbull
- 2019 | Deja Vu Button | Deja vu, I've just been in this place before. Higher on the street... | 100,000+ installs, 1,242 ratings, 4.4 | gone | jotakupo.dejavubutton
- 2018 | Piano with ocean waves | Sie werden hören, schöne Piano-Sounds mit hoher Qualität zu entspannen | 100,000+ installs, 1,386 ratings, 4.7 | still listed | com.desenvemax.pianosongswithseawaves
- 2018 | Rainy Mood Lite | The world's #1 most popular rain experience. Rain makes everything better! | 100,000+ installs, 1,300 ratings, 4.4 | gone | com.TailoredMusic.RainyMoodFree
- 2016 | Night Light v3 | Constantly changing screen colors and sounds to help you get to sleep at night. | 100,000+ installs, 419 ratings, 4.1 | gone | appinventor.ai_phantomfoot.NightLight10
- 2019 | Sleep Fan White Noise | Sleep aid fan app of white noise sounds for sleeping better. | 100,000+ installs, 1,090 ratings, 3.9 | still listed | com.sleepfansound.whitenoise
- 2020 | Left Right Ear & Speaker Test | Simple tool to test left right channels/speakers/ears. | 100,000+ installs, 559 ratings, 3.3 | gone | org.greh.leftrightearnsoundtest
- 2018 | UltraSound Detector | The App detects ultrasound signals 20-150 KHz in foreground-background modes. | 100,000+ installs, 674 ratings, 3.4 | still listed | com.microcadsystems.serge.ultrasounddetector
- 2018 | InfraSound Detector | InfraSound Detector allows you to detect infrasound signals below 20 Hz. | 100,000+ installs, 708 ratings, 4.1 | still listed | com.microcadsystems.serge.infrasounddetector
- 2016 | Ballet Class | Ballet Class - Piano music for dance lessons, kids and adults studio training | 100,000+ installs, 860 ratings, 3.8 | gone | com.rehegoo.balletclass
- 2017 | Ballet Class | Ballet Class - The Pianist for your classical dance lesson | 100,000+ installs, 545 ratings, 3.8 | still listed | ablal.ballet4
- 2017 | DragFX | Imitate the sound of your favourite car while you drive (requires OBD adapter) | 100,000+ installs, 2,157 ratings, 3.8 | still listed | org.qcontinuum.dragfx
- 2018 | Amazing Slow Downer Lite | Slow down music - no pitch change. | 100,000+ installs, 536 ratings, 3.0 | still listed | com.ronimusic.asdlite
- 2021 | Live Jelly Picture Jellify | Start making your face funny image by live jelly picture jellify moving photo. | 100,000+ installs, 599 ratings, 2.9 | gone | com.ls.livephoto.jellifyapp.jellyphoto.photoapps
- 2015 | Boo! | Cute characters get scared when you see them. An Android Experiment. | 100,000+ installs, 3,752 ratings, 3.9 | gone | com.larvalabs.boo
- 2017 | Clone Camera - Multi Photo | Clone Camera helps to capture several photos & put all together in single photo. | 100,000+ installs, 805 ratings, 2.7 | gone | com.alvina.clonecamera.multiphoto
- 2019 | Clone Camera Twin Photos | Clone Camera Twin Photos; Take two photos with camera & Make one | 100,000+ installs, 325 ratings, 2.9 | gone | com.expertzone.clone.camera_twin.photo
- 2015 | Like Dad or Mom ? Parents look | Like Dad or Mom tell you how you look like parent? Let'ts try and enjoy. | 100,000+ installs, 2,132 ratings, 3.1 | gone | funapp.photoapp.likeparent
- 2018 | Reversal mirror. | A mirror reflecting your true face.  Simple inversion mirror app. | 100,000+ installs, 896 ratings, 4.1 | still listed | jp.co.mirrorselfie.android.app.quick
- 2019 | askAI for Instagram | Tough choice made easy: next best Instagram filter prediction powered by AI | 100,000+ installs, 475 ratings, 3.9 | still listed | com.vicman.askai
- 2019 | Tiny Planet FX Pro | Convert any photo into a tiny planet in only a few seconds with Tiny Planet Fx! | 100,000+ installs, 7,332 ratings, 4.5 | gone | com.lyrebirdstudio.tinyplanet
- 2012 | DroidSkin for ANeko | Android robot skin for ANeko | 100,000+ installs, 599 ratings, 4.1 | gone | org.tamanegi.aneko.skin.droid
- 2018 | KIKY - Magic Book | Change reality using our KIKY - Magic Book app! | 100,000+ installs, 9,764 ratings, 3.8 | gone | org.liveanimations.kiky
- 2018 | Tarabanya - Talking Pet Free | Tarabanya - talking pet. He repeats your voice its funny voice. | 100,000+ installs, 1,536 ratings, 3.9 | gone | com.snowpard.tarabanyafree
- 2016 | Eternal Fire | Enjoy sitting next to a warm crackling fire?  Turn your TV into a fireplace! | 100,000+ installs, 476 ratings, 3.9 | still listed | com.tmsoft.eternalfire
- 2013 | Farm in Thunderstorm Free | A tiny farm in the path of an approaching thunderstorm. | 100,000+ installs, 759 ratings, 4.0 | gone | com.driftwood.wallpaper.homestead.free
- 2019 | Season Zen HD | Enjoy every season in a peaceful park surrounded by the blossoming of new life. | 100,000+ installs, 4,207 ratings, 4.3 | gone | com.dualboot.apps.springzen
- 2014 | Ocean HD | Explore exotic sealife at the depths of the ocean - in true 3D. | 100,000+ installs, 6,635 ratings, 4.3 | gone | com.dualboot.apps.ocean
- 2015 | Nyankoro Live | This wall paper is just cat walk. | 100,000+ installs, 3,161 ratings, 4.4 | gone | em.android.nyankorolive
- 2019 | Vyomy 3D Hologram Electrified | Watch 3D View using 3D hologram projector created using Vyomy 3D Projector App. | 100,000+ installs, 1,595 ratings, 3.7 | still listed | com.vyom.hologramprojector.video8
- 2019 | Honker | Squeeze the bulb to honk the horn! | 100,000+ installs, 605 ratings, 4.2 | still listed | com.appbadger.honker
- 2018 | Hand Shadow Idea | in the old days Hand shadow can be done at the time of the lights | 100,000+ installs, 291 ratings, 3.5 | gone | com.IdeBayanganTangan.sofiahdroid
- 2015 | Zabuza Magic | Perform real magic tricks by using your very android phone | 100,000+ installs, 425 ratings, 3.9 | gone | com.zabuzalabs.magic
- 2017 | Draw a name | Pull a scrap of paper at random ! | 100,000+ installs, 1,095 ratings, 4.3 | gone | com.tirage.au.sort
- 2018 | What Is Your Magic Power | Enter your name and birth date and find out which magic power do you have! | 100,000+ installs, 662 ratings, 3.9 | gone | com.tpc.what.is.your.magic.power
- 2019 | Color of Your Day  - Divination by Fingerprint | Find out the color of your day. | 100,000+ installs, 4,555 ratings, 3.4 | gone | com.DDBros.MoodColor
- 2019 | Attention Test | Classic psychological test of visual attention. | 100,000+ installs, 5,212 ratings, 3.9 | still listed | org.forzadroid.attentiontest
- 2020 | Virink What To Draw | Do not know what to draw? Push the button in the Virink What To Draw app! | 100,000+ installs, 855 ratings, 4.8 | still listed | com.virink
- 2019 | Impossible Choices! - Either | Discover our New Year update with new dilemmas and impossible choices! | 100,000+ installs, 5,932 ratings, 4.0 | still listed | com.valiprod.tupreferes
- 2016 | Studying painting | The application for those who want to better understand the painting | 100,000+ installs, 5,563 ratings, 4.6 | still listed | org.arsborisov.studyingpainting
- 2014 | ISS? | See ISS tonight with the naked eye. I tell you where to look.  I tell you when. | 100,000+ installs, 1,837 ratings, 3.6 | gone | com.androidesimple.iss
- 2020 | TrueWorld Maps | Drag countries around to see their real size. You may be surprised! | 100,000+ installs, 6,196 ratings, 4.4 | still listed | com.ment.truesize
- 2017 | Lucidity - Lucid Dream Journal | Have lucid dreams tonight! Lucidity helps you achieve your lucid dreaming goals. | 100,000+ installs, 6,405 ratings, 4.0 | still listed | ch.b3nz.lucidity
- 2019 | A Faster Reader | AFR lets you read at speed of light. Read text like you're watching a video! | 100,000+ installs, 4,320 ratings, 3.3 | gone | com.basetis.blinkingread.blinkingread
- 2016 | How to Tie a Tie - 3D Animated | 3D Animated step-by-step instructions are wonderfully easy to follow. | 100,000+ installs, 3,957 ratings, 4.4 | gone | com.mobilicos.howtotie
- 2019 | Air Call Receive/Reject | Now Receive or Reject any calls without touch your device . | 100,000+ installs, 2,594 ratings, 3.8 | gone | aircall.autoswipe.answering
- 2020 | Skip Ads | Click "Skip ads" button automatically ! | 100,000+ installs, 1,293 ratings, 3.8 | gone | com.plustwo.skipads
- 2019 | Waaaaay! - Follow the Arrow | Waaaaay! is ultra-simple navigation system for people who can't read maps! | 100,000+ installs, 1,285 ratings, 3.6 | still listed | com.waaaaay
- 2013 | Intersection Explorer | Intersection Explorer helps blind users explore neighborhoods | 100,000+ installs, 3,495 ratings, 4.0 | gone | com.google.android.marvin.intersectionexplorer
- 2017 | Aipoly Vision | Sight for the blind and visually impaired. Your phone as a seeing eye. | 100,000+ installs, 720 ratings, 2.7 | gone | com.aipoly.vision
- 2017 | Vibration Meter | Measure vibrations or earthquakes with your device. | 100,000+ installs, 5,130 ratings, 4.3 | gone | com.gamma.vibrationmeter
- 2021 | Mosquito Sound | Click on the play button to listen to the mosquito sound | 100,000+ installs, 1,413 ratings, 3.2 | not checked | rd.mosquitosound.v2
- 2021 | Color Night Vision Camera Simulator & VR | A serious approach in a more sensitive night vision camera, in color & VR | 100,000+ installs, 1,668 ratings, 3.2 | not checked | com.zirodiv.android.ColorNightVisionEffect
- 2021 | Digital Thermometer For Room Temperature | Indoor and Outdoor Thermometer - Room thermometer - Digital Thermometer | 100,000+ installs, 3,166 ratings, 4.5 | not checked | digital.thermometer.room.temperature
- 2021 | Hygrometer - Relative Humidity | Classic vintage relative humidity meter | 100,000+ installs, 1,050 ratings, 3.1 | not checked | com.bti.hygroMeter
- 2018 | Humidity checker | Check actual humidity in your room with precise hygrometer! | 100,000+ installs, 866 ratings, 2.7 | not checked | us.Candii.Hygrometer
- 2018 | Rainy Mood • Rain Sounds | The #1 rain sounds app. Rain makes everything better! Sleep better tonight! | 50,000+ installs, 3,134 ratings, 4.6 | gone | com.TailoredMusic.RainyMood
- 2021 | LookBehind for Wear | Need to look behind, inside, below? Use Look Behind !! | 50,000+ installs, 1,240 ratings, 3.2 | still listed | com.pixtogram.wear.lookbehind
- 2015 | Gallipoli: the first day | Explore the events of the first day of the Gallipoli Landings. | 50,000+ installs, 2,053 ratings, 3.9 | gone | au.net.abc.gallipoli
- 2013 | Zozulya (Hourly Beeper) | Hourly chime during your working shift with a lunch break. | 50,000+ installs, 1,450 ratings, 3.7 | still listed | com.ochkarik.zozulya
- 2017 | Quiet for Gmail | Silence work emails during your free time | 50,000+ installs, 2,251 ratings, 4.6 | gone | com.sgarcia.quiet_for_gmail
- 2018 | COSMIC WATCH: Time and Space | Experience the sky, planet earth and the solar system like never before | 10,000+ installs, 1,141 ratings, 4.6 | still listed | com.cosmic_watch.cosmicwatch
- 2021 | Mindfulness Bell | Mindfulness Bell: sound to remind us to return to our conscious breathing! | 10,000+ installs, 2,061 ratings, 4.7 | still listed | net.langhoangal.chuongchanhniem
- 2019 | Type Machine | Accidentally erased something? App crashed while typing? No problem. | 10,000+ installs, 1,014 ratings, 2.9 | still listed | fi.rojekti.typemachine

### Rows seen only in the 2018 and 2019 lists (not checked for survival)

- 2019 list | SpeechJammer | 1,000,000+ installs, 34,287 ratings, 4.1 | com.icechen1.speechjammer
- 2019 list | HumOn - Simplest Music Maker | 1,000,000+ installs, 7,024 ratings, 3.4 | com.musicroquis.hum_on
- 2019 list | Air Horn! | 10,000,000+ installs, 64,222 ratings, 3.6 | com.foncannoninc.airhorn
- 2019 list | TrackID - Music Recognition | 10+ million installs, 610.32k+ ratings, 4.3 | com.sonyericsson.trackid
- 2018 list | FaceQ | 10,000,000+ installs, 591411 ratings, 4.4 | 2017
- 2019 list | Cardboard Camera | 5,000,000+ installs, 21,748 ratings, 4.0 | com.google.vr.cyclops
- 2019 list | Fyuse - 3D Photos | 1000+ thousand installs, 33.93k+ ratings, 4.1 | com.fyusion.fyuse
- 2019 list | Google Goggles | 10+ million installs, 350.26k+ ratings, 3.9 | com.google.android.apps.unveil
- 2019 list | CamFind | 1,000,000+ installs, 17,456 ratings, 3.4 | com.msearcher.camfind
- 2019 list | Transparent Screen | 5,000,000+ installs, 38,021 ratings, 4.1 | transparent.screen.theme.wallpaper
- 2019 list | Portable Fan | 1,000,000+ installs, 23,706 ratings, 3.6 | com.holycoder.holyfan
- 2019 list | Juasapp - Joke Calls | 10,000,000+ installs, 199,941 ratings, 4.4 | es.mrcl.app.juasapp
- 2019 list | RunPee. | 100,000+ installs, 3,153 ratings, 3.0 | air.RunPee
- 2019 list | Google Gesture Search | 1000+ thousand installs, 64.82k+ ratings, 4.1 | com.google.android.apps.gesturesearch
- 2019 list | Trusted Contacts | 1,000,000+ installs, 7,106 ratings, 3.6 | com.google.android.apps.emergencyassist
- 2018 list | QuickPic - Photo Gallery with Google Drive Support | 10,000,000+ installs, 847159 ratings, 4.6 | 2017
- 2019 list | Ever - Capture Your Memories | 1,000,000+ installs, 22,764 ratings, 4.5 | com.everalbum.everalbumapp
- 2019 list | Radiooooo | 100,000+ installs, 1,265 ratings, 4.3 | fr.quematech.radiooooo.app
- 2019 list | Snappy Comebacks | 100,000+ installs, 15,649 ratings, 4.7 | com.knightedapps.android.snappycomebacks

## Marked for a second look (24)

Smart Thermometer; Thermometer for room; Thermal Camera Photo Filter Simulator (500,000+ installs, 2,703 ratings, 3.2); Pocket Sitcom; The Whip Sound; SpeechJammer; Boo!; Rewind: Reverse Voice Recorder; Type Machine; Selfissimo!; Motion Shot; Hand Shadow Idea; Talking Pierre the Parrot; Precision digital scale; Kitchen Scale; Transparent Screen; UltraSound Detector; InfraSound Detector; Situation Boyfriend; Humming Composer; Ballet Class; Blip Blip; Intersection Explorer; What to Draw?

## The best eight, against today

1. **Room thermometer.** Goes on as idea 2 below.
2. **Pretend heat cameras.** People install filters that only colour the picture. New ones keep coming on the iPhone: Thermal Camera FX Filter (October 2022) has 805 US ratings, Thermal Camera Filter App (October 2025) has 267. [V] What an ordinary camera really can show is the warm air itself. Goes on as idea 1.
3. **A laugh track for your own life** (Pocket Sitcom, 2009-2015; 100,000+ installs on Android; US iPhone 140 ratings, mark 2.0). Dropped. Laugh at Me (August 2020) already listens and "laughs as soon as you finish telling your jokes": 2 US ratings. Audience AI puts laughter in videos: 5. [V] A joke for one evening.
4. **Hand shadows that come alive** (Hand Shadow Idea, 100,000+ installs). Dropped. Shadow Duel (30 November 2026) turns the hand into a creature with "its own voice"; Shadow Play - home theater (2021, updated November 2025) uses the phone lamp and its notes say "animals (or rather their shadows) make sounds!", 1 US rating; Shadow Pals (May 2026), 5. [V] Google made Shadow Art in 2019. [R]
5. **A parrot that picks up the sounds of the house** (Talking Pierre, 100 million installs, still listed). Dropped: an earlier round of this project had it as The Kitchen Bird, with the same doubt, a microphone that is always open.
6. **The phone as a scale** (46 apps, 4 million installs). Dropped. A phone in a sealed bag does weigh things by its air-pressure sensor; phyphox has the experiment and there is a US patent, 9091585. [R] A kitchen scale costs less than the trouble. [I]
7. **All phases of a movement in one picture** (Sony's Motion Shot, 1 million installs, 38,789 ratings, gone). Dropped. Action Sequence Shot has been on the iPhone since 2017: 0 US ratings. [V] Needs a still camera and a movement that crosses the picture. No new cause found.
8. **A phone you can really see through** (Transparent Screen, 5 million installs, 38,021 ratings in the 2019 list). Dropped. GlassPhone (July 2025) shows the camera behind other apps: 18 US ratings. [V] Purdue built a geometrically right one in 2016 and wrote of it again in 2023. [R] A trick to show once. [I]

Also seen beside real life: Action & Sound, Sonic Motion and Jump Effects put sounds on your movements already. [R]

## Idea 1. See the Air (tried but failed)

**What it is.** Stand the phone up facing a television or laptop that shows a quiet picture with a fine pattern in it. Whatever is held between the two shows the air around it on the phone: the plume over a cup of tea, cold falling from an ice cube, the stream out of a hair dryer, the leak at a window.

**How it works.** Warm air bends light a little. A camera watching a fine pattern sees it shift. The method is background-oriented schlieren, about 26 years old. [V, Pocket Schlieren paper]

**Who tried.**
- kambara, Japan, July 2022: an Android app with a printed pattern, told by Hackaday on 17 July 2022, which called it "a poor man's thermal camera for airflow purposes". [V] The code, kambara/bos-experiment, was made and last touched on 20 July 2022 and has 2 stars. [V] That the two are the same is my reading of name and date. [I]
- **Pocket Schlieren**, Indian Institute of Technology Delhi, April 2024: an Android app that films, works out and shows the flow on the phone. Offered as a file on a research archive: 2,240 downloads, 1,889 of them unique, all versions, by 27 December 2026. [V] Journal paper July 2025, 7 citations. [V, OpenAlex] I did not find it in Google's store: one web search, no hit. No sign of the promised next version was looked for beyond the archive page.
- The US App Store gives no app for "schlieren"; in Japanese one simulated laboratory (December 2026, 0 ratings). [V] Searches of the web in English, Japanese and German gave papers and home-made rigs, no other app. Not found is not proof.

**What held it back, in the makers' words** (arXiv 2404.16060, main text read in full). [V]
- "The smartphone was fixed rigidly on a stand"; the patterns were "printed on a white A4 size paper", lit by a lamp.
- The live view is the weak one: a calm flow "is hard to visualize in CFS approach". The strong one took "10-11 seconds" for a picture on a phone of 2019.
- "The region just above the flame is hottest but corresponding hot air is hardly visible", until they put a sixfold lens on the phone.
- They do not say why few people use it. That a file on a research archive reaches only people who look for it is my inference.

**What is different now.**
- **MoiréLens** (University of Michigan, SenSys, May 2026; shown live as a demo in October 2026). The pattern is hidden in ordinary-looking wallpaper on a display, and the interference between display and camera chip makes tiny shifts large. "Using a 1-megapixel camera, it localizes a 1.5 hPa gas leak at 0.8 m and butane from an unlit lighter at 1 m, extending the sensing range by 3x over background-oriented Schlieren." [V, abstract; I did not get the full paper.] Its code is public: 1 star, no phone app, and a graphics-card set-up. [V, README]
- That touches the printed sheet and the weak signal. The Delhi paper itself says that phones with a built-in long lens "would be very helpful". [V] The slow step is seven years of phone chips away from 10 seconds. [I]
- **Not shown by anybody:** MoiréLens on a phone held or leaned at home, on a glossy television, with the phone's own sharpening and compression in the way.

**Signs of wanting.** The pretend heat cameras above; a Harvard film of the effect, 131 points and 28 comments on Hacker News, 23 November 2014 [V]; Veritasium, NPR, Gizmodo and PetaPixel all ran pieces on it [R, titles only]. This shows that people like to look at it. It does not show that they would set it up themselves, and nobody was found asking for the app.

**Best argument against.** It is a wonderful quarter of an hour that needs two screens, a steady phone and something hot. My own sum: the plume over a hand is some ten degrees warmer than the room, which moves the pattern by roughly one to six hundredths of a pixel for an ordinary phone at 80 cm, so the picture everybody hopes for, one's own warm hand, may not come. [I, not tried] Flames, kettles and hair dryers were shown; tea, breath and window draughts were not. After every hot thing in the house has been looked at, there is little reason for a second week.

**Cheapest test.** One laptop, one phone on a mug, a pattern on the screen, a cup of tea. Film ten seconds, subtract the first picture. An afternoon tells whether tea, breath and hand can be seen.

## Idea 2. The Temperature Right Here (tried but failed)

**What it is.** The phone tells the true temperature of the air where you are, by timing a sound nobody hears between its own speaker and microphones.

**Who tried.** Ondo - Thermometer (SCB Associates Ltd), iPhone, 1.99 euros, version 1.1 of 30 March 2019, no ratings on the French store, no longer sold there. [V, iPhoneAddict listing] I did not see it on the US or UK store in one search each. [V]

**What held it back.** It needed Apple's wired earphones, "an old credit card as a base" and "four elastic bands", and does not work with AirPods; the accuracy, 1 degree, depended on how the headset was fixed. [V, same listing, in the page tool's rendering] That this is why nobody bought it is my inference; the maker gives no reason. The maker's own site did not open.

**What is different.** AcuTe (SenSys 2020) does it with one Android phone and nothing added: median error 0.3 degrees, but after a calibration at one known temperature. [V, README] A Massachusetts thesis of 2021 got 1.2 degrees with a moving reflector, and over 4 degrees at low volume. [V] MobileThermo (December 2026, open Android app) measures change only, theoretical error 0.44 degrees; "physical chamber validation remains future work". [V] Its paper lists the troubles: a breeze of 0.586 m/s looks like one degree, so does a jump of 47 points in humidity. [V]

**Best argument against.** AcuTe has been public for six years and nobody made a product of it, so the elastic bands were not the only obstacle. Each phone must be told the temperature once by a real thermometer, and whoever has one needs no app. A thermometer costs a few euros. The fakes are liked well enough: of the new ones that only estimate from the weather, Thermometer-Room&Indoor Track (July 2025) has 394 US ratings and 4.5 stars. [V] It is useful, not exciting.

## Dropped, with the reason

- Rewind, which always holds the last minutes of sound: exists in several forms. [I, from the list itself]
- Type Machine, which gives back lost typing: only 10,000 installs even then, 2.9.
- Boo!, creatures that hide when you look: an earlier round has the shy animal.
- Selfissimo!, which photographs you when you hold still: close to an idea already judged.
- Humming Composer: song makers do it when asked. [I]
- InfraSound and UltraSound Detector: both still listed; a curiosity.
- Motion Shot, Transparent Screen, Pocket Sitcom, hand shadows, scale, parrot: above.

## Counting

Searches of the web: 22 of 30. Pages opened with the page tool: 4 that answered, one of them the wrong page. Refused: ondo.app, the Shadow Art article, the AcuTe+ paper, a GameStar article on lying thermometer apps, and about a third of Apple's store searches.

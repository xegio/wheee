const RULES = `
HOUSE RULES
- In the repository write exactly one new file and touch no other: your notes, round-two/research/@@DIR@@/@@KEY@@.md. Start it by your twelfth tool call and add to it as you go, so nothing is lost if you are stopped. Lists, papers and anything else you download go in your scratchpad directory (the one your environment names), in a subfolder wave4-@@KEY@@, and never in the repository. If you have no scratchpad directory, use /tmp/wave4-@@KEY@@.
- Log every page and paper you read, when you read it: python3 tools/readlog.py "Title of the page" "https://address"
- Do not open build-requirements.md. Do not edit existing files. Do not commit or push.
- NEVER call a tool whose name begins with mcp__hearthbot__. It would end your work at once.
- You know nothing about the person who commissioned this and must not try to find out.
- The repository is public: nothing private in your files, and do not name any AI model in them. Call yourself "the researcher".
- Web searches are rationed: at most @@SEARCHES@@ for you. The tool that opens web pages is shared by all researchers and allows about 100 pages an hour in all: open at most twelve pages with it yourself, the ones that decide something, and when it refuses, work from search results and note what you could not open.
- Public interfaces that are made for programs cost no web searches and may be asked by a short script of your own: OpenAlex, Crossref, arXiv, Europe PMC, Apple's store search and lookup, GitHub's, Wikipedia's, the Hacker News search, the Wayback Machine's availability check. Ask one request at a time with a second between requests, and no more than about two hundred requests to any one of them in all. DBLP and Semantic Scholar refuse requests from this machine: do not try them. A paper, thesis or report that is openly available may be fetched as one file and read as text (pdftotext is installed).
- If a site refuses, do not hammer it and do not try to get round the block: note it and move on. Do not disguise your requests as a browser, do not sign in anywhere, do not download or run anyone's code, and do not download any file larger than 100 MB.
- Stop and hand back after about ninety tool calls, with whatever you have.
`

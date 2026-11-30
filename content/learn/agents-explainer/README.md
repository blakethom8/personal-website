# Agents explainer: handoff

An animated, click-through explainer of how AI agents work. It starts from one API call, shows that every call re-sends the whole conversation, introduces the harness that runs that messaging pipeline, then goes from chatbot to agent with tools.

Blake is the owner and is driving the story. This folder lets another account, currently the platforms account, pick up the work.

- **Linear:** [BSC-26](https://linear.app/mydoclist/issue/BSC-26/agents-explainer-pick-up-the-storyboard-and-animated-build) in Bay Street
- **Branch:** `agents-explainer`. Do not merge or push this to `main` without Blake: a push to `main` deploys the site.
- **This repository is public.** Keep course material and private notes out of it.

## Where things are

| What | Link | Notes |
|---|---|---|
| Storyboard board | https://claude.ai/artifact/FzV1ByufSkqW24V8eMgCea | Six tabs: Storyboard and Script (Order A), Order B storyboard and script, Order C storyboard and script. Private to Blake until shared. |
| Animated build | https://claude.ai/artifact/AfQkmxuiMRjR6x2h2zhGCj | Order C, frames 1 to 27, playable. Private to Blake until shared. |
| Scene board | https://claude.ai/artifact/DzhWeEdrbVfGfTPTqNtC1C | Whiteboard for working out scenes with Blake: a first sketch of the desk opening, the ten Order C parts with a guessed place for each, and open questions. Private to the platforms account until shared. |
| Animated build, desk look | https://claude.ai/artifact/2Y4We9vQz8TWJbnRucPEpf | The new look. First slice: parts 1 and 2 of Blake's outline. Source in `work/v2/`. Private to the platforms account until shared. |
| Beat sheet | https://claude.ai/artifact/P13vTtTMi4Z6DQjLpC8WMH | The script, one row per beat (73 beats): ID, part, beat, narration, what is on screen, seconds, status. **Blake edits the Narration column here.** Private to the platforms account until shared. |
| First pass | https://claude.ai/artifact/Tf55aSKnwZkCs3ggeHYaJe | One 3D scene of a context tower. Superseded; kept in `archive/`. |
| Style reference | https://claude.ai/artifact/Cy2d8Vn63CnzCtonA1LSah | "The Last Boring Slide", a third-party deck Blake liked for its travel between environments. Not ours; do not copy it. |

Blake needs to share the two private artifacts with platforms@mydoclist.com, with edit access, from each artifact's Share menu. With edit access, a Claude session on that account can read the full page and republish to the same link.

## State on 2026-11-29

- **Three story orders exist** for the same frames, on the board's tabs:
  - **Order A** (the main Storyboard and Script tabs, 47 frames): builds up the moving parts, then asks "who controls the flow?" and names the harness.
  - **Order B** (51 frames): shows the whole harness right after the opening as a six-part map, then covers it part by part.
  - **Order C** (46 frames, newest): makes the re-sent conversation the centre of the opening, then turns it into the question the harness answers. Blake asked for this one; it is the one built as animation.
- **No order is chosen yet.** Record Blake's choice here when he makes it.
- **Blake has broader changes in mind.** The list so far is below; keep adding to it before rebuilding.

### Blake's broader changes

1. **New look (2026-11-29).** Move away from the dark grid-floor "cyberspace" rooms. The first view of the world should be a computer on a desk, in the warm, sunlit style of "The Fable of Clawd" (https://claude.ai/artifact/BkA6dzdGMx796WymCFpRyZ, a third-party film; a reference for the look, not something to copy). Scenes and layout are being worked out on the scene board before any rebuild.
2. **New outline (2026-11-29), written by Blake on the scene board.** It replaces Orders A, B and C unless he says otherwise. The focus is how the system communicates and where things run. Compaction and the context window are dropped for now. The ten parts (the loop, part 8, was added on review):
   1. Opening clip: an agent does a real task in Claude (find a CRM contact not called in two weeks, give talking points from a month of sales), then "let's break down everything that just happened".
   2. A call and response: text in, text out; the model runs on chips on servers; an API is a structured message.
   3. Sessions: each call knows nothing of the last; the code stacks the messages and re-sends them; that packet is the context.
   4. How Claude knows it is you: system context, with early OpenClaw's startup files as the example and a directory of files on screen.
   5. The harness, then where it runs. 5a: the pipeline code is separate from the brain, it is called the harness, and it manages every session and the messages within each. 5b: the harness has to run somewhere, in the cloud or on your computer.
   6. How text takes action: a tool call is a structured message run by another process; the ordering-at-a-counter analogy; a worked example against a separate database.
   7. How Claude knows its tools: the harness puts the tool list in the system context; long or similar tool lists confuse the model.
   8. The loop: chaining tool calls. The brain asks for a tool, the harness runs it and puts the result on the stack, the brain reads the stack and asks for the next, until it replies in plain words. Worked on the opening CRM request.
   9. Claude Code: code is text files, so a few file and command tools are enough.
   10. Putting it together: a simple online session, an online session where the agent has its own computer, and a local session.

   A first narration and visuals draft for each part sits beside Blake's notes on the scene board.
3. **Terms (2026-11-29).** Call the model **the brain** and the program around it **the harness**. This replaces "text engine" above. Do not use "node": say "where the harness runs".

4. **Where the harness runs (2026-11-29).** Part 5 only plants the idea that the harness is code and has to run somewhere, in the cloud or on your computer. The detail of what each place can reach waits for part 10.

5. **One example throughout (2026-11-29).** The CRM from the opening clip is the example in every part, with three tools: find contacts, get sales history, and log a call. The party invite list in Blake's board notes is replaced by it.

Nothing from the review is still open.

### Beats

Each part is being split into beats on the scene board: one frame per idea, with the narration line, the camera move and a running time under it. Done so far:

- **Part 1, the opening clip: six beats, about 37 seconds.** The desk (wide); push in on the laptop; the ask types itself; the work (Claude and the CRM side by side, two tool calls, no voice); the answer; freeze, with four empty tags that later parts fill in (the ask, the tool calls, the link, the CRM). On-screen example data is invented: Lakeside Clinic, Dana Reyes, last called 16 days ago.
- **Part 2, a call and response: six beats, about 33 seconds.** Text in, text out (a page into the brain, a different page out); not on your computer (a wire leaves the laptop and runs out of the window); the brain (an aisle of servers, one chip lifted out, the network lit above); the message (a card travels the wire); inside the message (the card opens: your words lit, the fields around them are the rules); out and back (one card each way, and the "link" tag from the opening freeze now reads "API call"). The brain is sketched as a network of nodes, not an anatomical brain.
- **Part 3, sessions and context: six beats, about 31 seconds.** A blank slate (a second card on the wire, the first already faded, an empty shelf above the brain); only the packet (the room dims, one cone of light on the card, earlier cards unseen outside it); the session (messages and replies file into a tray beside the laptop, labelled "session"); stack it (the cards rise into one stack, a new one slides in at the bottom); send it all again (three calls, each packet taller, earlier cards grey and only the newest bright); context (a bracket around the whole stack, tagged "context", bars rising per turn). The "ask" tag from the opening freeze now reads "the newest line of the context".
- **Part 4, how it knows you: six beats, about 31 seconds.** It already knows you (a fresh chat whose greeting has your name in it); already on top (the empty packet, with one block sitting at the top before anything is typed); on every call (the three growing packets, each with the same dark block on top, tagged "system context"); a few plain files (a folder on the desk opens and three sheets rise out); who, how, what (the sheets lie flat: USER.md, INSTRUCTIONS.md, MEMORY.md, each ordinary written notes); same brain, different assistant (two folders feed the one brain and two replies come out, different in tone). The file names are Blake's stand-ins, not OpenClaw's real ones.
- **Part 5 is split in two (Blake, 2026-11-29): nine beats, about 53 seconds.**
  - *5a, the harness (six beats, about 35 seconds).* Something else (the stack, the unnamed gear from part 3, the brain; a ring closes on the gear); ordinary code (the gear opens into a window of plain code, kept apart from the brain by a dashed line); the harness (a shell closes around the tray, the stack and the notes folder, tagged "harness"); all of them (inside the harness the one tray becomes a row of trays, one gear serving them all); each chat is a session (the app window's sidebar beside the harness, each chat linked to its own stack, the same dark block on top of every stack and different messages under it); only that stack (the second chat is opened, its messages fill the window, and its stack alone lifts out and goes to the brain). The three session beats were added at Blake's request: the harness manages every session, and the messages within each.
  - *5b, where the harness runs (three beats, about 18 seconds).* It has to run somewhere (the harness lifts and hovers over two empty outlines, a laptop and a cloud); two places (side by side: harness in the cloud with the laptop only talking to it, or harness inside the laptop); hold on to that (the two options shrink onto a card pinned above the desk, which part 10 takes down again).
- **Part 6, how text takes action: twelve beats in two rows, about 61 seconds.**
  - *6a, the counter (six beats, about 30 seconds).* Only text (the brain puts out a page; the CRM sits beyond a line the page cannot cross); a tool call (the page folds into a ticket with named fields, handed to a separate program); the counter (a menu board, one line lit, an order pad); the kitchen (the ticket on the rail in the hatch, a pan on the flame); the meal (a covered plate on the sill, the ticket spiked); it never cooks (the same scene with the brain at the counter and four tags: menu is the tool list, ticket is the tool call, kitchen is another system, plate is the result).
  - *6b, the CRM (six beats, about 31 seconds).* A different machine (laptop with harness, brain, and the CRM on a machine of its own); three tools (the CRM hangs out its menu: find contacts, get sales history, log a call); inputs ("log a call" opens into a form with three empty fields); the brain fills it in (the fields fill, and the brain stops at the edge of the form); the harness sends it (the ticket goes on the wire to the CRM); the result comes back (a new row in the CRM, a result card lands on the stack). Two tags from the opening freeze fill in: "tool call" and "another system".
- **Part 7, the tool menu: six beats, about 33 seconds.** The harness tells it (the harness holds out the menu from part 6 and passes it toward the brain); in the system context (the menu drops into the dark block on top of the stack, beside the notes from part 4); a plain list (close on the list: a name and a line of description per tool, no icons); looking down the list (a pointer steps down, passes two rows and stops on the third, which lights up); too many, too alike (the list runs off the frame, two near-identical rows light together and the request forks between them); no match (a fuzzy request, the pointer runs the whole list and nothing lights, and the brain answers in plain text).
- **Part 8, the loop: nine beats, about 53 seconds.** From one call to a loop (the single order from part 6 beside the same pieces bent into a ring, brain at the top and harness at the bottom); two jobs in one ask (the opening request, its two halves lit in two colours and pointing at two different tools); first tool (the brain sends an order down the ring; first of three dots lights); run it, stack it (the harness goes out to the CRM and back, and the result drops onto the stack); read again, next tool (the taller stack travels up, a second order comes down; second dot); stack it again (the stack is now six cards); answer and stop (the stack goes up a third time, no order comes down, a page of plain text leaves the ring; third dot); three full calls (the three calls side by side on the wire: two cards, four, six); who does what (the ring with "decides" on the brain and "runs" on the harness, and the fork at the brain: an order goes round again, plain words leave and it stops). The ring layout is the same in every frame so only the active part changes.
- **Part 9, Claude Code: five beats, about 17 seconds.** Claude Code (the same laptop on the same desk, with a terminal open in place of the chat); code is text (a folder of files, one opened as lines of plain text, like the notes files from part 4); a few tools (the tool menu with five rows: create, edit, find, move, run); words from the brain (a page of code travels down the wire from the brain to the laptop); files on your machine (inside the dashed edge of your machine the loop turns, the file tree grows a file at a time and an app window fills in).
- **Part 10, three setups: eight beats, about 40 seconds, then the opening clip replays.** Three setups (the card pinned up in part 5 comes off the wall and opens into three panels wired to the one brain); a chat in the cloud (the harness in a cloud, its reach a page of text and nothing else); its own computer (a machine with a terminal appears beside the harness, the reach widens, files appear and an app comes out); not your files (your laptop on the near side of a line the cloud machine cannot cross); on your computer (the harness inside your laptop, its reach running right round the screen); useful, and careful (a prompt with two buttons between the harness and your files, a lock on the folder until you choose); same brain (the three side by side under one band across three identical brains, with a bar for each one's reach); watch it again (the opening clip replays with all four tags filled in: context, tool call, API call, another system).

All ten parts are now storyboarded on the scene board: 84 beats, a little over 6 minutes of narration.

### The new animated build (desk look)

- **Built so far: five chapters of seven, thirty-three beats, about 3 minutes 20 seconds with the current voice.** Published privately at https://claude.ai/artifact/2Y4We9vQz8TWJbnRucPEpf (owned by the platforms account; share it from its Share menu to open it from another account).
- **Source:** `work/v2/agents-desk.html`, one self-contained file. It loads three.js r128 from cdnjs and three Google fonts; nothing else.
- **How it works:** one lit 3D set (the study: desk, laptop, lamp, plant, picture, shelf, window frame) and a second one (the data centre) joined by the wire. The laptop screen is a 2D canvas drawn live (chat, tool calls, the CRM, the freeze marks) and mapped onto the screen. Diagram pieces (pages, the brain disc, the message card) are flat cut-outs standing inside the lit set. Labels are HTML placed over the 3D scene.
- **Timing model:** `beats` is the list of beats (title, narration, duration, camera). `stateAt(beat, seconds)` returns everything on screen as a pure function of the beat and the time into it, so stepping back, jumping and autoplay all work the same way. To add a part, add beats and extend `stateAt`.
- **To check it headless:** load the file wrapped in a bare HTML page in Playwright with `--use-gl=swiftshader --enable-unsafe-swiftshader`, then call `window.__desk.go(beatIndex, true)` and `window.__desk.seek(seconds)` and screenshot.
- **Two ways to watch (2026-11-30).** The page opens on a start card: "Play with narration" runs every beat in order and can be paused; "Step through" advances one beat per click. A Voice button turns narration off.
- **The script lives in two places that must agree.** The beat sheet (link above) is where Blake edits the words; he works on its second sheet, **"Beats (copy)"**, not the first. `work/v2/beats.json` is the copy the tools read: one entry per beat with `id`, `part`, `title`, `say`, `show` and `sec`. To take in his edits, a Claude session reads the sheet through the Claude Docs connector, writes the changed lines into `beats.json`, updates the matching `say` in the page's scene list, runs `make-voice.py`, copies the new clip lengths into `VOICE` in the page, and republishes.
- **Edits taken in on 2026-11-30, through b19.** Blake deleted b03 and b04 (the ask, the work) and emptied b05 and b09, so the demo now runs in the background under the opening narration instead of being narrated; b08 carries the wire and the data centre in one beat; b13 became a terminal showing one raw call and response; b14 merged the "blank slate" and "only the packet" lines; b06, b07, b10, b11, b12, b15 and b19 were reworded. Light grammar fixes were made to the voiced text and are **not** yet in his sheet: b01 "As a sales rep" to "For a sales rep"; b07 "In its most simplest term" to "In the simplest terms"; b11 "Looking at simple message request" to "Looking at a simple message request"; b12 split at "However"; b15 "Well there" to "Well, there"; b19 "tell it that session" to "tell it in that session". Blake then asked for the on-screen titles to be updated: b01 "Agents at work", b02 "Knowing how they work", b06 "Start with one conversation", b08 "A network in a data centre", b10 "Through an API", b12 "The brain, and its limit", b13 "Message in, message out", b14 "Each call starts blank", b19 "How does it know you?". These are in the page, `beats.json` and column C of "Beats (copy)". Beats from b20 on are unedited.
- **Second round of edits, 2026-11-30.** b05 and b06 became an overview: "Let's look at the system at a high level", then the system broken into three parts (the language model, the agent harness, the messaging platform). They play on the side-on wide view, with the wire and the network lit from here on, a translucent harness box on the wire, and a label on each part as it is named. The freeze with its four "?" marks is gone. b14 gained "The conversation isn't stored on the LLM server." Voiced wording differs slightly from the sheet for b06 ("a few parts", and the three parts as a list). **Open question for Blake:** what "messaging platform" covers. It is drawn as the desk and laptop, where you type, and the guide has no section of its own for it.
- **Messaging platform (2026-11-30).** Blake settled the open question: it means the chat app or channel a message arrives through, and it shows how the harness takes different kinds of message and structures them for the model. Three new beats, b74 to b76 (part `5c`), play after "Only that stack": many ways in (a chat app, a team channel and a text message each send a different-looking message to the harness); one shape out (inside the harness each lands on a stack of the same shape: notes, history, new message); all the brain sees (the platforms dim and one packet is held up between harness and brain). They are scenes 33 to 35 in the page with explicit ids, and are in `beats.json` and rows 30 to 32 of "Beats (copy)". The overview also shows three small platform cards over the desk.
- **Chapters (2026-11-30).** Blake chose to make the three parts of his overview the top level. The chapter strip at the top right now reads: Overview, Language model, Agent harness, Messaging platform, Where it runs, Taking action, Putting it together. Each scene carries a chapter number `ch` (set from its scene number in the page); `CH` holds the names. The current chapter is lit and unbuilt ones (Taking action, Putting it together) are dimmed; on narrow screens only the current name shows. The old ten parts are now sections inside chapters: part 2 is Language model; parts 3, 4 and 5a are Agent harness; 5c is Messaging platform; 5b is Where it runs; parts 6, 7 and 8 will be Taking action; parts 9 and 10 Putting it together. Still to decide: whether part 5b should move to sit with parts 9 and 10.
- **Scenes and play order.** The page keeps every scene in `SC` under its original number and plays `ORDER`, a list of scene numbers. Folded scenes (2, 3 and 8) stay in `SC` so the state code's numbering does not shift. A scene's voice clip is `b` plus its scene number plus one, which matches the beat IDs in the sheet.
- **Narration.** One MP3 per beat from ElevenLabs, model `eleven_multilingual_v2`. Three takes so far: the cloned voice "Blake - Elevenlabs" at speed 1.0 (731 characters) and at 1.15 (2,208 plus 1,757 after his edits), which Blake found off in timing and spacing; then the stock voice **Sarah** (`EXAVITQu4vr4xnSDxMaL`) at 1.05 (3,084 characters) and, at Blake's request, at 1.2 (3,084 more), which is what is published now: 153 seconds of speech for parts 1 to 5. Blake first named a voice that could not be matched to one on the account; Sarah was a guess that he then kept. Command: `make-voice.py <outDir> --parts 1,2,3,4,5a,5b --voice <id> --speed 1.05`; it keeps a clip whose voice, words and speed are unchanged. Clips are published with the artifact under `voice/` and are not committed here.
- **How the picture follows the voice.** `VOICE` in the page lists each clip's length. In a played run a beat lasts its clip plus a quarter of a second (never less than 45% of its drawn length, and never less than its `min` when it has one), and the picture is paced to fit. The gap after a beat is 0.34 seconds, or 0.1 when its line runs on into the next beat without ending a sentence. A beat with no clip falls back to the device's built-in voice. Stepping through keeps the drawn lengths.
- **Parts 3 to 5 are drawn on a floating board.** One 1920 by 1080 canvas (`BD[beatIndex](g, seconds)`) is mapped onto a plane in the scene. It hangs either over the desk (`board:'desk'`, with a paper backing) or in the gap between the study and the data centre (`board:'sky'`), and the camera frames it above the caption. The helpers (`row`, `stack`, `brainDisc`, `tray`, `chatwin`, `shell`, `packets`, `sessView` and so on) draw the recurring pieces: message cards, the growing stack, the session tray, the harness shell, the app window with its sidebar of chats. Part 4 beat 1 and the last beat of part 5 use the real 3D set instead (the laptop screen, and a card pinned to the wall).
- **Rendering a video.** `node export-video.js <voiceDir> <outDir>` draws every frame headless with `window.__desk.filmAt(seconds)`, then joins the frames and the clips with ffmpeg. Parts 1 and 2 at the first voice speed came out at 65 seconds, 1280 by 720 at 24 frames a second, in about three and a half minutes of rendering. The MP4 is not committed.
- **Where the key came from.** Blake asked to use the 1Password key. The session's read-only service account resolved the existing agent-media ElevenLabs item in the Provider Search - Development vault with `op run` and a refs file kept in scratch; the value was never printed or written to disk. Calls went to `api.us.elevenlabs.io`, because the cloud environment adds a stale `Authorization` header to `api.elevenlabs.io` that ElevenLabs rejects. That network secret still needs fixing or removing in the environment's settings. The key is restricted: it can list voices and make speech, but cannot read the account's quota or model list.
- **Not built yet:** parts 6 to 10, music and sound effects, word-level timing of the picture to the voice, and any motion beyond camera moves, reveals and the travelling card.
- The older build (`work/how-agents-work.html`, the dark grid look, Order C) is unchanged and still published at its own link.

## Decisions Blake has made

The story

- Call the model a **text engine**, not a black box.
- A conversation **never starts blank**: settings and startup context are in place before the user types. Show the system context **on top of the stack** whenever the stack appears.
- Show that the startup files (OpenClaw's `SOUL.md`, `USER.md`, `AGENTS.md`, `MEMORY.md`) are **plain Markdown, just written notes**.
- Make the point that **each call doesn't magically remember**: all past messages are included every time. This should carry the opening (Order C).
- Explain **sessions**: each conversation has its own history. Show the spine of an AI app with a session store (Redis or a database), and **show the messages as database rows** next to the message cards.
- The **harness** wraps around the model, **controls the flow of messages** and how the system behaves. It is not a black box; it runs on clear rules. Name its key parts: interface, sessions, startup files, compaction, rules, tools.
- Before naming the harness, there should be a **question moment**: how do we control this flow of messages? What is the system around the model?
- Cover the **context window** and that **window sizes differ by model**, then **compaction**, whose rules are set by the harness.
- Show **tokens in and tokens out**, and what each contains.
- Show that **one model runs in many harnesses**: a Claude model in the Claude app, and the same model in Perplexity, Cursor or your own harness.
- Frame the next part as **going from a chatbot to an agent that can do things**. First show how text out can drive systems; build a tool call by hand; show that the other system publishes its own rules; then the standard menu of tools. Explain a standard tool call **before** grep; grep comes later, for coding agents.
- In the agent part, go deeper on **when the loop stops**, and on **where the code runs**: your computer, or a prepared Linux box (a virtual machine) in the cloud.

The look

- Box-and-arrow thinking from the two reference documents (below), rendered as **lit 3D**, not flat wireframes.
- **Travel between environments**, as in the style reference, not one view throughout.
- Show **the Claude app itself** and **a user's computer** where it helps.
- Real Claude screenshots were suggested (for example `/context` in Claude Code). None have been collected yet.

## Open decisions

These are marked in yellow on the board.

- Which story order: A, B or C.
- "Text engine", or another name such as "text predictor" or "the writer".
- The opening API example uses OpenAI's format, as Blake's notes said; the laptop pilot frames use Claude's. Pick one.
- Call the model's tool request an "order" (a kitchen ticket) or a "prescription" (the doctor writes it, the pharmacy fills it).
- OpenClaw's files as the startup-files example, or Claude Code's `CLAUDE.md`, or both.
- Name Redis on screen, or just "session store".
- Real database rows from a QA persona's conversation in hosted development, or the example rows.
- Which current models to show on the window-size chart. The chart uses launch figures from 2020 to 2024; look up current sizes before naming 2026 models.
- How generic the Claude app window should look.
- Ways out of the loop beyond the four shown: the context fills, a tool keeps failing, the user presses stop.
- Workflows versus agents: one frame, or its own section.
- Length: Order C is about 19 minutes of narration. Consider splitting at "from chatbot to agent".

## How it's built

Everything that runs lives in `work/`. Run commands from that folder. You need Node and Playwright with Chromium, which are preinstalled in Claude cloud sessions.

**The storyboard board** (`agents-narration-board.html`)

- Frame data lives in `frames.js`: one entry per frame with title `t`, narration `say`, moves `mv`, an optional question `ask` (shown in yellow), and a diagram spec `d`.
- The diagram spec places things on a 320 by 180 grid:
  - `n` boxes: `[id, x, y, width, label, kind]`
  - `e` arrows between boxes: `[from, to, label, dashed, curve]`
  - `a` free arrows: `[x1, y1, x2, y2, label, dashed]`
  - `c` code panels: `[x, y, width, lines, highlightedLineIndexes]`
  - `z` zones: `[x, y, w, h, label]`
  - `b` bars: `[y, segments, showLimit]`, where each segment is `[width, kind, label]`
  - `t` text: `[x, y, text, anchor]`
  - `lap` a laptop running the app

  Box kinds set the colour: `io` (coral) is a person, an input or an output; `llm` (green) is a model call; `code` (violet) is ordinary code such as the harness, tools or memory; `plain` (slate) is a place or a system.
- The board embeds its own copy of `frames.js`. After editing `frames.js`, run `node sync-board.js`.
- `node rf.js` re-renders every still into `frames/NN.jpg` using `render.html`. `rfb.js` and `rfc.js` render the extra images used only by Orders B and C (`frames/b-*.jpg` and `frames/c-*.jpg`) from `frames_b.js` and `frames_c.js`.
- The Order B and Order C lists, and their reworded narration, are inside the board page itself (search for `const OB=[` and `const OC=[`).
- `node nb.js` loads the board headless and reports the frame count and any script errors.

**The animated build** (`how-agents-work.html`)

- Made of three parts: `explainer_head.html` (page and styles), `explainer_data.js` (the frames) and `explainer_engine.js` (the 3D engine: rooms per section, wipes, staggered reveals, typing code panels, camera fitting above the caption, sound, autoplay).
- `node mkdata.js 27` resolves Order C frames 1 to 27 from `frames.js`, `frames_c.js` and the board's Order C list into `explainer_data.js`. Change 27 to build further.
- `node build-explainer.js` assembles the page.
- `node ex.js 2 8 13` screenshots the listed frames after their reveal; `node exback.js` stress-tests fast forward and back.

**Publishing**

- Publish with Claude's Artifact tool, passing the existing artifact URL so the link stays the same.
- The board is published with `frames/*.jpg` as supporting files at the same relative paths. The animated build is a single file.

## What to do next

1. Get Blake's broader changes and his choice of order, and write both here.
2. Give the five frames that carry the argument their own animation instead of the generic pop-in:
   - call 1 growing into call 2 and call 3, as one card that keeps extending
   - the stack flying to the model
   - the token bars growing
   - a packet travelling the pipeline loop
   - the harness shell closing around the model
3. Extend the animated build past frame 27 into the chatbot-to-agent section.
4. Optional voiceover. ElevenLabs was connected in Blake's session; it is a paid call, so ask Blake first.

## Known gaps

- The animation uses one generic pop-in for every frame, and frames don't carry over into each other.
- The side labels in scenes are small, especially on a phone.
- Reworded frames in Orders B and C still show their original image.
- The board's last sections (Memory, Tools, Where it runs) are left over from earlier drafts and repeat material; Orders B and C reorganise them.

## Source material

- Blake's guide in this repository, "How AI Agents Actually Work": `content/learn/learn-agents-guide/`. It has the engine-and-car framing, the package analogy, the goldfish problem and the calendar example.
- Anthropic, "Building effective agents": https://www.anthropic.com/research/building-effective-agents. Blake likes its diagram style: the augmented LLM, the workflow patterns and the agent loop.
- Datalumina GenAI Accelerator, week 2, "Types of LLM-Based AI Systems", by Dave Ebbelaar. A paid course deck, so it is not in this repository; ask Blake for it. What helped: five system types (chatbots, content generation, document intelligence, augmented workflows, autonomous agents), each paired with a real screenshot or client diagram laid out as input, processing and output.
- Blake's notes, emailed to himself on 2026-11-25, summarised here:
  - The frame: business software is changing in three areas, tools and interfaces, business models and customer engagement, and security and agents.
  - The guide: you need only a small amount of knowledge, mostly how the pieces connect.
  - The flow he outlined: tokens in and text out, using a ChatGPT API call as the example; then messages and context; the agent loop; memory; tools; and finally how it all reaches your computer and where the "core node" of functionality lives.

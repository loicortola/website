export type Project = {
  slug: string;
  title: string;
  summary: string;
  /** Markdown */
  body: string;
  website?: string;
  stack: string[];
  images?: { src: string; alt: string }[];
  /** Card image on the home page; defaults to the first image. */
  cover?: string;
};

export const featured: Project[] = [
  {
    slug: "karaband",
    title: "Karaband",
    summary: "Live karaoke nights run from the audience's phones: form a band, pick a song, get on stage.",
    body: "**Karaband** turns a karaoke night into a show. The audience joins from a phone with a code, forms a band with a name and an avatar, then searches the song library and asks for the songs it wants to sing. Everyone follows the running order live, and knows when it's time to head backstage.\n\nThe host runs the night from a control room: accept or refuse requests, reorder the queue by drag and drop, add a band that has no phone, move on to the next one. A venue screen shows who is on stage, who is next and how to join. Everything updates in real time, in French and in English.",
    website: "https://karaband.com",
    cover: "/images/karaband-cover.jpg",
    stack: ["Angular", "Kotlin", "Spring Boot", "Firebase", "PostgreSQL"],
    images: [
      { src: "/images/karaband-live.jpg", alt: "The venue screen with the band on stage and the next ones, and a player's phone" },
      { src: "/images/karaband-host.jpg", alt: "The host's control room: the song on stage, the requests and the running order" },
    ],
  },
  {
    slug: "lika",
    title: "Lika",
    summary: "An open-source deeplink platform: short links on as many domains as you own, managed by your team, your apps and your AI assistant.",
    body: "**Lika** is a multi-domain deeplink and permalink manager. Point any number of domains at it, and each one serves its own short links: a readable or random slug that redirects to a target URL. A link can be scheduled to go live at a given time (with a fallback target until then), set to expire, locked behind a password, and labelled with free metadata to find it again.\n\nPeople are invited per domain as viewer, editor or manager, so each team only sees its own links. Applications create and read links through a REST API with scoped API keys, and an MCP server lets an AI assistant do the same in plain language. Everything can be exported as a single archive. Open source, under AGPL-3.0.",
    website: "https://lika.li",
    cover: "/images/lika-cover.jpg",
    stack: ["Next.js", "React", "Spring Boot", "REST API", "MCP"],
    images: [
      { src: "/images/lika-new-link.jpg", alt: "Creating a link in Lika: domain, slug, password, scheduled activation, expiry and metadata" },
      { src: "/images/lika-api.jpg", alt: "The Lika REST API, documented with OpenAPI" },
    ],
  },
  {
    slug: "local-cert",
    title: "local-cert",
    summary: "The end of non-verified TLS certificates in your LAN: a private ACME registry and certificate manager for local services.",
    body: "**local-cert** is both a private ACME registry and a certificate manager. It closes the gap between DNS-01 ACME challenges and API-driven TLS certificate generation for services that never face the internet: it creates the subdomain records, answers the challenge, and hands back a certificate every browser trusts.\n\nI use it to generate valid TLS certificates and subdomain records for the platforms that live in my LAN. ACME clients such as nginx or Dokploy register with their own EAB credentials and renew on their own, while applications call the API with keys scoped to a domain and to precise rights: read, issue, renew or export a certificate, write DNS records. One console lists certificates, domains, keys and rights.",
    cover: "/images/local-cert-cover.jpg",
    stack: ["ACME", "DNS-01", "TLS", "PostgreSQL"],
    images: [
      { src: "/images/local-cert-keys.jpg", alt: "The local-cert console: API keys scoped by domain and rights, and EAB credentials for ACME clients" },
    ],
  },
  {
    slug: "aiconmigo",
    title: "Aiconmigo",
    summary: "An MCP gateway to my in-house services: one secure runtime for a set of atomically small connectors.",
    body: "**Aiconmigo** is an MCP gateway to specific services developed in-house. It started as a way to automate the generation of smart lock PIN codes for my Airbnb guests, and has become the secure platform runtime that runs all my atomically small MCP connectors.\n\nEach connector does one thing: manage the keypad PIN codes of EZVIZ locks, or of Matter locks through Home Assistant, read and send messages from a WhatsApp Business number, read items in a 1Password vault. An enabled connector runs in its own sandboxed process, a disabled one runs no code at all, and read or write access is granted per application and per resource, down to a single lock or vault.",
    cover: "/images/aiconmigo-cover.jpg",
    stack: ["MCP", "Home Assistant", "WhatsApp Business", "1Password"],
    images: [
      { src: "/images/aiconmigo-connectors.jpg", alt: "The Aiconmigo connectors page: WhatsApp Business, 1Password, EZVIZ locks and Home Assistant locks" },
    ],
  },
  {
    slug: "home-guide",
    title: "home-guide",
    summary: "A digital, multilingual house guide for the Airbnb guests and friends who stay in my home.",
    body: "**home-guide** replaces the printed welcome booklet with a digital, multilingual, user-friendly and dynamic app, for Airbnb guests or friends who sometimes stay in my home. It walks them through the whole stay: getting here, sleeping, cooking, heating, lights and shutters, what to do before leaving, and a map of the restaurants and shops worth knowing nearby.\n\nAnyone can read the general guide. The parts that matter only to a guest, such as how to get in, the Wi-Fi or who to call, stay locked until they enter the stay code their hosts sent them, and then show the details of their own stay.",
    cover: "/images/home-guide-cover.jpg",
    stack: ["MapLibre", "Jawg Maps", "OpenStreetMap"],
    images: [
      { src: "/images/home-guide-guide.jpg", alt: "The guide: a stay code form, the list of sections with guest-only ones locked, and the map of nearby places" },
    ],
  },
  {
    slug: "hagw",
    title: "HAGW",
    summary: "Google Assistant and Alexa for Home Assistant, without opening a single port on your home network.",
    body: "**HAGW**, the Home Assistant Gateway, lets cloud integrations such as Google Assistant and Amazon Alexa reach a Home Assistant that has no inbound port open to the internet. Each home gets its own public HTTPS subdomain and certificate on the gateway, and the Home Assistant integration dials *out* to it over a single encrypted gRPC stream: the gateway receives the voice assistant's call, hands it down the tunnel, and the integration replays it on the local Home Assistant.\n\nOnly the calls of the services you switched on get through. Everything else, from bots scanning for `/api/states` to the Home Assistant interface itself, is answered `404` at the gateway and recorded. A web panel shows whether the home is connected, the calls received per integration over time, and every call with its result, status, timing and caller. It is multi-user, with a super admin who sees each user's statistics but never their calls. The [Home Assistant integration](https://github.com/resourcepool/hagw-integration) is open source, under MIT, and installs through HACS.",
    website: "https://hagw.link",
    cover: "/images/hagw-cover.jpg",
    stack: ["Go", "gRPC", "Next.js", "Python", "Home Assistant"],
    images: [
      { src: "/images/hagw-overview.jpg", alt: "The HAGW panel overview: cloud services, gateway and Home Assistant connection, and the calls received over the last 24 hours per integration" },
      { src: "/images/hagw-activity.jpg", alt: "The HAGW activity log: every call received on the home's subdomain, answered or blocked, with status, timing and caller" },
    ],
  },
  {
    slug: "rxsampler",
    title: "RXSampler",
    summary: "A pad sampler for iPhone and Android: load a bank, tap the pads, play your set.",
    body: "**RXSampler** turns a phone into a pad sampler in the spirit of the AKAI MPX8. Pads fire the instant your finger lands, hits stack on top of each other, and a playing pad's outline drains clockwise with the time left on the sample, readable from a metre away.\n\nIt's built for a live set: banks of 2 to 16 pads, eight settings per pad (gain, loop, touch behaviour, choke, fade-out...), a stage lock so only the pads respond, and playback that keeps going with the screen off. Import WAV, MP3, AAC, OGG or FLAC, and share whole banks as a single ZIP. Free, with no account, no ads and no network access, installed straight from the site.",
    website: "https://rxsampler.com",
    cover: "/images/rxsampler-cover.jpg",
    stack: ["iOS", "Android", "Audio"],
    images: [
      { src: "/images/rxsampler-portrait.jpg", alt: "An eight-pad live set, with two pads playing" },
      { src: "/images/rxsampler-landscape.jpg", alt: "Landscape layout: four columns, master fader on the left" },
    ],
  },
  {
    slug: "fastloader",
    title: "FastLoader",
    summary: "Send heavy files with one simple link, protected if needed and deleted when it expires.",
    body: "**FastLoader** is a file transfer service in the spirit of WeTransfer, hosted in France. Drop your files, give them a title and a note, and share the link. Each transfer can be locked with a password, capped at a number of downloads, and set to expire: files are deleted automatically soon after.\n\nNo account is needed to send a transfer that lasts up to three days. With an account, you keep track of your transfers, change their settings, and create API keys to send files from your own tools. No ads, no third-party analytics, no tracking: files are only stored to be delivered to the people who have the link.",
    website: "https://fastloader.eu",
    cover: "/images/fastloader-cover.jpg",
    stack: ["Next.js", "React", "Firebase Auth", "OVHcloud"],
    images: [
      { src: "/images/fastloader-home.jpg", alt: "The FastLoader home page, with the upload form next to the headline" },
      { src: "/images/fastloader-mobile.jpg", alt: "The upload form on a phone: password, expiry and download limit" },
    ],
  },
  {
    slug: "decoupano",
    title: "DécouPano",
    summary: "Free online cutting plans for wood panels, from your first cabinet to a whole kitchen.",
    body: "**DécouPano** plans panel cuts in the browser, for free and without an account: enter your panels and parts, or describe a cabinet or a drawer by its overall dimensions, and it builds the cutting plan, the list of panels to order and a 3D preview.\n\nIt doesn't hand you just one plan: it compares several on price, number of cuts, offcut area and largest reusable offcut, and flags the best one. Edge banding, saw kerf, grain direction and every common panel type (melamine, MDF, plywood, chipboard, solid wood) are supported. The site is in French.",
    website: "https://decoupano.com",
    cover: "/images/decoupano-cover.jpg",
    stack: ["Next.js", "React"],
    images: [
      { src: "/images/decoupano-home.jpg", alt: "Cutting plans laid out in 3D on the DécouPano home page" },
      { src: "/images/decoupano-app.jpg", alt: "Designing a tall cabinet by its overall dimensions" },
    ],
  },
  {
    slug: "surroundify",
    title: "Surroundify",
    summary: "A self-hosted spatial audio player: build a room, place your sounds in it, drive it from your phone.",
    body: "**Surroundify** turns the computer wired to your speakers into a spatial audio player. Describe your room once, drag each speaker to where it really stands, then place every layer of a soundscape where you want to hear it: a forest with the stream on your left, rain outside every window.\n\nIt works with whatever you own, from a built-in output to an 8-output USB interface, an HDMI receiver or a Bluetooth speaker. Any phone on the network is the remote, with nothing to install. No cloud, no telemetry, no account: it installs with one `npx` command and runs on macOS, Linux and Windows.",
    website: "https://surroundify.co",
    cover: "/images/surroundify-room.jpg",
    stack: ["Next.js", "React", "Node.js", "SQLite", "WebSockets", "ffmpeg"],
    images: [
      { src: "/images/surroundify-home.jpg", alt: "The Surroundify home page" },
      { src: "/images/surroundify-room.jpg", alt: "A 5.0 living room with wind, stream and birds placed around the listener" },
    ],
  },
  {
    slug: "homex",
    title: "Homex",
    summary: "Room automations for Home Assistant, built from one panel, without YAML.",
    body: "**Homex** is a Home Assistant integration that turns each room into a switch, a light group and native scenes. Wall switches, remotes and roller shutters are wired up in a few clicks from a single sidebar panel, and you never open a YAML file.\n\nEvery room and group gets plain, predictably named entities you can use in dashboards, voice assistants or your own automations. It runs entirely on your own instance: no cloud service, no outside network calls. Free, with its source on GitHub, and installed through HACS.",
    website: "https://homex.resourcepool.io",
    cover: "/images/homex-cover.jpg",
    stack: ["Home Assistant", "Python", "TypeScript"],
    images: [
      { src: "/images/homex-demo.jpg", alt: "Room switches driving the lights and shutters of a floor plan" },
      { src: "/images/homex-panel.jpg", alt: "The Homex panel in Home Assistant, with a room's lights, switches and shutters" },
    ],
  },
  {
    slug: "deadlock",
    title: "Deadlock",
    summary: "An open-source coding and hacking game platform.",
    body: "My biggest project. **Deadlock** is the first open-source coding and hacking game platform. The goal: reinvent the way people learn computer science, and the way companies find their new recruits.\n\nWant to take part? Send me a message. Want to try it? It's live.",
    website: "https://www.deadlock.io",
    stack: ["Java", "JavaFX", "Spring Boot", "Docker", "Ansible", "React", "Redux", "Webpack", "Sass"],
    images: [
      { src: "/images/deadlock-1.jpg", alt: "Deadlock player dashboard" },
      { src: "/images/deadlock-2.jpg", alt: "Deadlock story hall" },
    ],
  },
  {
    slug: "takahoot",
    title: "Takahoot",
    summary: "A physical, Nerf-proof controller for Kahoot quizzes.",
    body: "[Kahoot](https://www.kahoot.com) is a great quiz platform, mostly used in education. For Takima we wanted a better, cooler controller than a phone, so we made [Takahoot](https://github.com/resourcepool/takahoot): a physical target that plays Kahoot like a normal player and is triggered by a nice shot from your favourite Nerf gun.\n\nEverything was made from scratch: 3D STL models, 3D-printed and laser-cut parts, an Arduino controller speaking a simple serial protocol, and a friendly Electron and Angular client.",
    website: "https://github.com/resourcepool/takahoot",
    stack: ["Electron", "Angular", "WebSockets", "SolidWorks", "Arduino"],
    images: [
      { src: "/images/takahoot-box.jpg", alt: "The Takahoot box" },
      { src: "/images/takahoot-triggers.jpg", alt: "Takahoot triggers before mounting" },
    ],
  },
  {
    slug: "goblindtest",
    title: "GoBlindtest",
    summary: "Live music quizzes for several thousand players at once, answered from their phones.",
    body: "I love playing live music, and with some friends we came up with a concept: live blind tests. Guessing is easy and fun with 20 people. Not so with a full concert hall.\n\nSo we built **GoBlindtest**. The band plays, the audience answers from a phone with nothing to install, plays jokers and follows the leaderboard on the big screen. Backstage, the host prepares the quizzes and runs the show: artist and title, lyrics to complete, multiple choice, bonus points. It supports several thousand participants in the same game, and is used by dozens of musicians from all over Europe.",
    website: "https://frogconnexion.com/animations/blindtest",
    cover: "/images/goblindtest-cover.jpg",
    stack: ["Angular", "Kotlin", "Spring WebFlux", "Firebase", "PostgreSQL", "WebSockets"],
    images: [
      { src: "/images/goblindtest-player.jpg", alt: "A player's phone: naming the artist and the title while the band plays" },
      { src: "/images/goblindtest-admin.jpg", alt: "The host's dashboard: the game under way and the quizzes ready to play" },
      { src: "/images/goblindtest-leaderboard.jpg", alt: "The leaderboard on the venue's big screen" },
    ],
  },
  {
    slug: "iot",
    title: "IoT projects",
    summary: "Libraries and hardware from my Fablab evenings.",
    body: "- **[SSDP Java client](https://github.com/resourcepool/ssdp-client)**: asynchronous, lightweight and bullet-proof, because I couldn't find a good one.\n- **[JSON-RPC 2.0 Java client](https://github.com/resourcepool/jarpic-client)**: a full, lightweight implementation, compatible with Java 6+ and available on Maven Central.\n- **[nodemcu-espress](https://github.com/loicortola/nodemcu-espress)**: a memory-efficient Lua HTTP server for NodeMCU and ESP8266, with a Node-like, middleware-compatible API.\n- **[LED controller](https://github.com/loicortola/led-controller)**: an end-to-end 5050 LED controller with PCB, hardware list, firmware and Android app.",
    stack: ["C++", "PCB", "Lua", "Java", "Android"],
    images: [
      { src: "/images/ledcontroller-remote-app.jpg", alt: "Remote control app for the LED controller" },
      { src: "/images/ledcontroller-pcb.jpg", alt: "LED controller PCB v1 and v2" },
    ],
  },
];

export const more: Project[] = [
  {
    slug: "student-trainings",
    title: "Student trainings",
    summary: "Hackathon-style Java and JEE projects for university students.",
    body: "[Code review scheduler](https://github.com/resourcepool/training-welcomepool) (1 week), [Mood of the month](https://github.com/resourcepool/training-welcomepool-2) (1 week), [Room booking](https://github.com/resourcepool/training-welcomepool-3) (2 weeks), [CV administration](https://github.com/resourcepool/training-welcomepool-cv) (2 weeks).",
    website: "https://github.com/resourcepool",
    stack: ["Java", "JEE", "HTML5", "CSS3", "Git"],
  },
  {
    slug: "handson",
    title: "Hands-on training material",
    summary: "Workshops you can run on your own.",
    body: "[Android training](https://github.com/resourcepool/handson-android) and [DevOps, Docker and CI/CD pipeline](https://github.com/resourcepool/handson-your-delivery-pipeline).",
    stack: ["Java", "Android", "DevOps", "CI"],
  },
  {
    slug: "little-bob",
    title: "Little Bob",
    summary: "Random name and sentence generator for Java, in English and French.",
    body: "",
    website: "https://github.com/resourcepool/little-bob",
    stack: ["Java"],
  },
  {
    slug: "this-website",
    title: "This website",
    summary: "A statically exported Next.js and shadcn/ui site, rebuilt from a 2018 React and Redux one.",
    body: "",
    website: "https://github.com/loicortola/website",
    stack: ["Next.js", "React", "shadcn/ui", "Tailwind CSS", "TypeScript"],
  },
  {
    slug: "other",
    title: "Other contributions",
    summary: "Android libraries, Gulp plugins, a NodeMCU library, a Spotify Java API for Docker, a dashboard TV, and more.",
    body: "",
    website: "https://github.com/loicortola",
    stack: ["Java", "Android", "IoT"],
  },
];

/** Projects currently showcased on the About page. */
export const showcased = ["decoupano", "surroundify", "homex", "deadlock"].map((slug) => {
  const project = featured.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown showcased project: ${slug}`);
  return project;
});

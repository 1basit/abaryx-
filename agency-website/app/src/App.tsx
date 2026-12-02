import MarginaliaPortfolioTemplate from "@/components/ui/marginalia-portfolio-template"

/** Short-form thumbnails double as the phone screens. */
const S = "/work/img/"

export default function App() {
  return (
    <MarginaliaPortfolioTemplate
      name="Abaryx"
      role="Social Media & Video Editing"
      year="2026"
      location="Remote"
      title="Abaryx"
      docLabel="Showreel"
      portrait={S + "mark.webp"}
      portraitMark
      traits={["strategy-led", "hook-obsessed", "retention-first", "fast", "precise", "relentless"]}
      greeting="Hey."
      bio={
        "We are a content team for brands and creators who want to grow on purpose. " +
        "Strategy, scripts and editing are handled end to end, so *every post earns its place in the feed*. " +
        "Thirty-plus creators, two hundred videos, and the thing we care about most is still [the first three seconds]."
      }
      /* ---- Process (template's "education" sheet, relabelled) ---- */
      educationIntro="Four phases, every month, for every channel we run."
      education={[
        { title: "Discovery", place: "Audience research, content audit, growth goals", period: "01" },
        { title: "Strategy", place: "Content calendar, format mix, hook bank", period: "02", circled: true },
        { title: "Scripts & Production", place: "Full scripts, shot lists, filming guide", period: "03" },
        { title: "Edit & Publish", place: "Final edits, thumbnails, performance review", period: "04" },
      ]}
      cvUrl="https://www.linkedin.com/company/abaryx"
      cvNote="scan for our LinkedIn"
      languages={[
        { name: "YouTube", level: "long & short", value: 1 },
        { name: "TikTok", level: "short-form", value: 0.9 },
        { name: "Instagram", level: "reels", value: 0.85 },
        { name: "Podcast", level: "clipping", value: 0.7 },
      ]}
      /* ---- Services (template's "skills" sheet) ---- */
      tools={[
        /* Adobe's own icons are initials on a coloured tile, so Pr/Ae/Ai stay
           as marks and already read as the real thing. The rest use the
           supplied logos. */
        { name: "Premiere Pro", mark: "Pr", bg: "#2a1a4a", fg: "#eea4fa", note: "where most long-form lives" },
        { name: "After Effects", mark: "Ae", bg: "#1a1a3a", fg: "#9a9aff", note: "motion graphics and titles" },
        { name: "Illustrator", mark: "Ai", bg: "#330000", fg: "#ff9a00", note: "logos and vector graphics" },
        { name: "Photoshop", mark: "/tools/photoshop.webp", bg: "#001e36", fg: "#31a8ff", note: "thumbnails and key art" },
        { name: "DaVinci Resolve", mark: "/tools/davinci.webp", bg: "#ffffff", fg: "#1f1f24", note: "grading and finishing" },
        { name: "CapCut", mark: "/tools/capcut.webp", bg: "#ffffff", fg: "#111317", note: "fast turnarounds on shorts" },
        { name: "Canva", mark: "/tools/canva.webp", bg: "#00c4cc", fg: "#ffffff", note: "templates your team can edit" },
        { name: "Figma", mark: "figma", bg: "#1e1e1e", fg: "#ffffff", note: "brand kits and layout" },
        { name: "Notion", mark: "/tools/notion.webp", bg: "#ffffff", fg: "#111111", note: "calendars, briefs and scripts" },
        { name: "Slack", mark: "/tools/slack.webp", bg: "#ffffff", fg: "#4a154b", note: "where you reach us day to day" },
        { name: "Frame.io", mark: "/tools/frameio.webp", bg: "#5b53ff", fg: "#ffffff", note: "reviews with timestamped notes" },
      ]}
      toolNote="hover a tool"
      skillsIntro="What a retainer actually covers."
      skills={[
        "Content strategy & calendars",
        "Scriptwriting & hook testing",
        "Short-form editing",
        "Long-form & podcast editing",
        "Motion graphics & VFX",
        "Thumbnails & packaging",
        "Social media management",
        "Analytics & reporting",
      ]}
      books={[
        { title: "Hook, retain, pay off", color: "#112532" },
        { title: "Formats beat novelty", color: "#e0680e" },
        { title: "Cadence over volume", color: "#f1ece3" },
      ]}
      booksNote="three rules we edit by"
      /* ---- The Work ---- */
      projectsNote="three things we make"
      projects={[
        {
          name: "Long-Form",
          tagline: "Vlogs, explainers, podcasts.",
          kind: "YouTube & podcast editing",
          year: "2026",
          summary:
            "Full videos cut around [the retention curve] — dead air tightened, chapters shaped, B-roll and graphics carrying the parts talking cannot. The ones that work *earn the next video*, not just this one.",
          challenge: "Hold a viewer past the ten-minute mark.",
          stats: [
            { value: 62, suffix: "%", label: "average retention" },
            { value: 24, suffix: "h", label: "turnaround" },
          ],
          images: [S + "yt-EY2Oz_BBRPQ.webp", S + "yt-pCbZYe2yoDo.webp", S + "yt-bmEtZ7z_G5U.webp"],
          captions: [
            { title: "Is Croatia in Trouble?", meta: "HRVizak \u00b7 World Cup vlog", href: "https://www.youtube.com/watch?v=EY2Oz_BBRPQ" },
            { title: "I Tried to Code Chess", meta: "commonLuke \u00b7 story-driven edit", href: "https://www.youtube.com/watch?v=pCbZYe2yoDo" },
            { title: "Can My Viewers Vibe Code?", meta: "uncommonLuke \u00b7 challenge edit", href: "https://www.youtube.com/watch?v=bmEtZ7z_G5U" },
          ],
          screens: ["media", "media", "media"],
          frame: "wide",
          accent: "#e0680e",
          tag: "16:9",
        },
        {
          name: "Short-Form",
          tagline: "Reels, Shorts, TikToks.",
          kind: "Vertical editing for the feed",
          year: "2026",
          summary:
            "Cut for the scroll: a hook inside three seconds, burned-in captions, and movement on every beat. The feed gives you [no second chance], so the first frame does the selling.",
          challenge: "Fit a whole argument into forty seconds.",
          stats: [
            { value: 200, suffix: "+", label: "videos delivered" },
            { value: 30, suffix: "+", label: "creators" },
          ],
          images: [S + "yt-zOsqCmP2x-0.webp", S + "yt-_CQvQNGEYcg.webp", S + "short-joe-rogan.webp"],
          captions: [
            { title: "Predicting Belgium's XI", meta: "Matchday \u00b7 football short", href: "https://www.youtube.com/watch?v=zOsqCmP2x-0" },
            { title: "Tyla at the World Cup", meta: "Gold Island Music", href: "https://www.youtube.com/watch?v=_CQvQNGEYcg" },
            { title: "Joe Rogan on Food", meta: "podcast clip", href: "/work/video/joe-rogan-food.mp4" },
          ],
          screens: ["media", "media", "media"],
          frame: "phone",
          accent: "#112532",
          tag: "9:16",
        },
        {
          name: "Illustration",
          tagline: "Stories drawn, not filmed.",
          kind: "Motion graphics & animation",
          year: "2026",
          summary:
            "When there is no footage, we draw it. Transfer sagas, football history and stat-heavy explainers animated end to end, where *the graphics are the story* rather than decoration.",
          challenge: "Explain a number without losing the room.",
          stats: [
            { value: 18, suffix: "min", label: "longest animated edit" },
            { value: 4, label: "platforms per cut" },
          ],
          images: [S + "short-donnarumma.webp", S + "short-match-forfeit.webp", S + "short-toilet-rush.webp"],
          captions: [
            { title: "Did PSG Scam Man City?", meta: "transfer story, animated", href: "/work/video/donnarumma.mp4" },
            { title: "149 Own Goals on Purpose", meta: "football history", href: "/work/video/match-forfeit.mp4" },
            { title: "The Match That Drained Tokyo", meta: "stat explainer", href: "/work/video/toilet-rush.mp4" },
          ],
          screens: ["media", "media", "media"],
          frame: "phone",
          accent: "#8a5a2b",
          tag: "animated",
        },
      ]}
      /* ---- Fun facts ---- */
      factsNote="off the timeline"
      facts={[
        { doodle: "coffee", text: "Most edits start at 2am and end at 4" },
        { doodle: "headphones", text: "Sound design before colour, always" },
        { doodle: "camera", text: "We watch the retention graph before the video" },
        { doodle: "globe", text: "Creators in six countries, one Discord" },
      ]}
      /* ---- Contact ---- */
      thanks="Thanks for scrolling"
      email="abdulbasit@abaryx.com"
      links={[
        { label: "Start a Project", href: "/start-project" },
        { label: "Full Work", href: "/work" },
        { label: "Services", href: "/services" },
      ]}
      letter={
        "Thanks for reading this far — that already tells us something about how you think about your channel.\n\n" +
        "If you are posting and it is not compounding, the problem is usually upstream of the edit. Tell us what you are making now and where you want it to go, and we will come back with the strategy, the formats and a schedule you can actually hold.\n\n" +
        "We will take it from the blank page to the final cut."
      }
      signature="Abaryx"
      colors={{ paper: "#F1ECE3", night: "#112532", ink: "#1C2630", pen: "#E0680E" }}
    />
  )
}

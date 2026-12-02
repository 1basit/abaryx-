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
      portrait={S + "portrait.webp"}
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
      cvUrl="https://abaryx.com/work"
      cvNote="scan for the full reel"
      languages={[
        { name: "YouTube", level: "long & short", value: 1 },
        { name: "TikTok", level: "short-form", value: 0.9 },
        { name: "Instagram", level: "reels", value: 0.85 },
        { name: "Podcast", level: "clipping", value: 0.7 },
      ]}
      /* ---- Services (template's "skills" sheet) ---- */
      tools={[
        { name: "Premiere", mark: "Pr", bg: "#2a1a4a", fg: "#eea4fa", note: "where most long-form lives" },
        { name: "After Effects", mark: "Ae", bg: "#1a1a3a", fg: "#9a9aff", note: "motion graphics and titles" },
        { name: "DaVinci", mark: "Dv", bg: "#1f1f24", fg: "#f4b044", note: "grading and finishing" },
        { name: "CapCut", mark: "Cc", bg: "#111317", fg: "#ffffff", note: "fast turnarounds on shorts" },
        { name: "Figma", mark: "figma", bg: "#1e1e1e", fg: "#ffffff", note: "thumbnails and brand kits" },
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
      projectsNote="a few we are proudest of"
      projects={[
        {
          name: "HRVizak",
          tagline: "Football, told in motion.",
          kind: "Football & Sports · 316K+ subscribers",
          year: "2026",
          summary:
            "Travel vlogs and match breakdowns built around [a hook in the first three seconds], with motion graphics carrying the stats so the edit *never stops to explain itself*.",
          challenge: "Make a stat-heavy football breakdown survive the scroll.",
          stats: [
            { value: 316, suffix: "K+", label: "subscribers" },
            { value: 62, suffix: "%", label: "average retention" },
          ],
          images: [S + "yt--Ce-KLVQUmA.webp", S + "yt-EY2Oz_BBRPQ.webp", S + "short-match-forfeit.webp"],
          screens: ["stats", "cover", "detail"],
          accent: "#e0680e",
          tag: "long + short",
        },
        {
          name: "commonLuke",
          tagline: "Code, with a story.",
          kind: "Coding & Tech · 57K+ subscribers",
          year: "2026",
          summary:
            "Long-form challenge edits where the pacing does the work. We tighten dead air, cut to the next beat early, and let [the frustration land] before the payoff does.",
          challenge: "Hold a non-technical audience through a coding video.",
          stats: [
            { value: 57, suffix: "K+", label: "subscribers" },
            { value: 24, suffix: "h", label: "turnaround" },
          ],
          images: [S + "yt-pCbZYe2yoDo.webp", S + "yt-bmEtZ7z_G5U.webp", S + "short-intro.webp"],
          screens: ["cover", "detail", "feed"],
          accent: "#112532",
          tag: "long-form",
        },
        {
          name: "Matchday",
          tagline: "Shorts that settle arguments.",
          kind: "Football · 64K+ subscribers",
          year: "2026",
          summary:
            "Squad predictions and transfer stories as pure short-form. Every frame is *burned-in captions and movement*, because the feed gives you [no second chance].",
          challenge: "Fit a full argument into forty seconds.",
          stats: [
            { value: 64, suffix: "K+", label: "subscribers" },
            { value: 200, suffix: "+", label: "videos delivered" },
          ],
          images: [S + "yt-zOsqCmP2x-0.webp", S + "short-donnarumma.webp", S + "short-toilet-rush.webp"],
          screens: ["feed", "cover", "detail"],
          accent: "#1f6f6b",
          tag: "short-form",
        },
        {
          name: "Gold Island Music",
          tagline: "Music clips that travel.",
          kind: "Music · 165K+ subscribers",
          year: "2026",
          summary:
            "Performance clips cut for socials, where the edit has to *get out of the music's way* while still giving the feed [something to stop on].",
          challenge: "Cut to the beat without burying the artist.",
          stats: [
            { value: 165, suffix: "K+", label: "subscribers" },
            { value: 4, label: "platforms per cut" },
          ],
          images: [S + "yt-_CQvQNGEYcg.webp", S + "short-joe-rogan.webp", S + "yt-BSRTGrSY-f8.webp"],
          screens: ["cover", "feed", "stats"],
          accent: "#8a5a2b",
          tag: "music",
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

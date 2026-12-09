export type ProjectCategory = "illustrations" | "animatronics" | "apps";
export type ProjectSize = "small" | "medium" | "large" | "wide" | "tall";

export type Project = {
  name: string;
  slug: string;
  shortDesc: string;
  description: string;
  role: string;
  link?: string;
  videoUrl?: string;
  img: string;
  tags: string[];
  year: string;
  category: ProjectCategory;
  size?: ProjectSize;
  team?: string;
  designDocImages?: string[];
  designDocLink?: string;
  designDocNote?: string;
};

export const otherProjects: Project[] = [
  {
    name: "Doodle Noodle",
    slug: "doodle-noodle",
    shortDesc: "A GenAI-free artist prompt generator with an inspo board!",
    description:
      "Amidst a long art block period, I decided to make a browser app for inspo that didn't consist of AI-generated pieces or " +
      "ads, so Doodle Noodle was that! " + 
      "Users are greeted by what type of art they are looking to make and pick out genres to work with. " + 
      "Hitting 'Generate' gives the user a prompt made of aesthetic and general tone, along with a board of inspo images from " + 
      "different image clouds!",
    role: "Full-Stack Developer",
    link: "https://www.doodlenoodle.dev",
    img: "/img/doodle-noodle.png",
    tags: ["TypeScript", "Next.js", "AWS"],
    year: "Jul 2025",
    category: "apps",
  },
  {
    name: "Deep Learning 4 Games",
    slug: "dl4g",
    shortDesc: "Can a horror game tell when you're scared?",
    description:
      "For our Deep Learning final, my team tested whether a horror game could read a player's fear through a webcam, comparing pretrained models (CLIP, DINOv3, ResNet-50) against a small CNN on the FER-2013 face dataset. " +
      "I cleaned the data and trained the CNN from scratch, which beat ResNet-50 at 0.58 accuracy, though every model only caught about a third of the fear faces. " +
      "Running it on a streamer's horror gameplay, it caught all three jump scares but read them as surprise, so a game would need a combined 'startle' score instead!",
    role: "Built small CNN",
    link: "https://github.com/gar018/dl4m_final",
    img: "/img/startle_timeline.png",
    tags: ["Python", "TensorFlow", "CNN"],
    year: "Dec 2026",
    category: "apps",
  },
  {
    name: "[NDA] WEBTOYS OS",
    slug: "webtoys-os",
    shortDesc: "Collaborative desktop for users to create apps and games",
    description:
      "Webtoys OS is a commission by a Disney Mobile veteran, where I brainstormed and pitched the frontend visuals of the app. " + 
      "Upon approval, I sketched the final idea and proceeded to execute the interface in TypeScript and Next.js, which was fun to experiment with!",
    role: "Product Designer",
    link: "https://github.com/lamarjambi/webtoys-os",
    img: "/img/webtoys-os.png",
    tags: ["TypeScript", "Next.js"],
    year: "Sep 2025",
    category: "apps",
  },
  {
    name: "Script Doctor",
    slug: "script-doctor",
    shortDesc: "AI puzzle solver agent that navigates scripts using A* pathfinding",
    description:
      "During my time at NYU's Game Innovation Lab, I analyzed 5+ AI algorithms including A* Search, evaluating trade-offs in speed and memory usage for game logic. " +
      "I trained AI agents on puzzle-solving tasks and evaluated their generative performance across PuzzleScript environments. " +
      "Script Doctor was born from this research, an AI agent that navigates PuzzleScript levels using A* pathfinding and GPT-4 to interpret and solve puzzle scripts autonomously.",
    role: "Research Intern",
    link: "https://github.com/lamarjambi/ScriptDoctor-Python",
    img: "/img/script-doctor.png",
    tags: ["Python", "GPT-4", "A*"],
    year: "Feb 2025",
    category: "apps",
  },
];

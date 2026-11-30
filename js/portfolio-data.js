/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION
 * ============================================================================
 * Edit this file directly OR use the built-in "Manage Content" button on the
 * website to add/edit/remove projects, games, and skills, then click
 * "Download portfolio-data.js" to save your changes permanently.
 */

window.DEFAULT_PORTFOLIO_DATA = {
  profile: {
    name: "Mohd Sheharyar",
    title: "Game Developer & Technical Designer",
    subtitle: "Unreal Engine 5 • Unity • VR • Gameplay & Cinematics",
    heroImage: "assets/images/cc4989ab-8a2a-40af-872d-ff6665a2b839-chatgpt_imag.jpg",
    about: "Hi, I'm Mohd Sheharyar, a passionate game developer currently in my third year of college. Over the past few years, I have worked on multiple game development projects, ranging from immersive Unreal Engine 5 cinematics to fast-paced action and gameplay-driven experiences. I enjoy experimenting with new ideas, designing engaging mechanics, and pushing the boundaries of interactive gameplay. I am constantly motivated to learn, grow, and collaborate with others who share the same passion for creating games.",
    aboutClosing: "I am always eager to explore new technologies, improve my craft, and contribute creatively and technically to meaningful game development projects.",
    credits: "Mohd Sheharyar"
  },

  skills: [
    "Unreal Engine 5 & Blueprints (Gameplay Systems, Visual Scripting, Cinematics)",
    "C++ (Gameplay & System-Level Programming)",
    "C# (Unity Scripting, Custom Tools & SDK Extensions)",
    "Animation in Unity & Unreal Engine (State Machines, Animation Blueprints, Animator & Sequencing)",
    "AI Proficiency & Game AI (Effective AI Tooling Workflows + In-Game AI Behavior & Logic)",
    "XR / VR Development (Interaction Systems, World-Space UI, Gameplay Mechanics)",
    "Gameplay Mechanics & Combat System Design",
    "Cinematic Direction & MetaHumans Sequencing",
    "Android Game Development",
    "UI/UX for Games (HUDs, Interactive UI, World-Space UI)",
    "Game Prototyping & Rapid Iteration",
    "Optimization & Debugging",
    "Team Leadership & Cross-Team Communication"
  ],

  experience: [
    {
      id: "8chili-intern",
      role: "XR / VR Developer Intern",
      company: "8chili",
      period: "Internship",
      highlights: [
        "Worked across multiple XR/VR projects, contributing to interactive experiences and core VR workflows.",
        "Built custom internal tools using C# to streamline development and improve team productivity.",
        "Modified and extended the company's SDK to support new project requirements.",
        "Took ownership and led key development tasks, coordinating effectively with team members through clear communication."
      ]
    },
    {
      id: "freelance-dev",
      role: "Freelance Game Developer & Cinematic Artist",
      company: "Self-Employed",
      period: "Freelance",
      highlights: [
        "Created a Dissolve Effect shader/tool, delivering a polished VFX asset for client use.",
        "Produced a full cinematic advertisement for a client using Unreal Engine 5, handling direction, rendering, and post-processing.",
        "Managed end-to-end client communication, revision cycles, and final delivery independently.",
        "Developed and published multiple indie games on Google Play Store and Itch.io."
      ]
    },
    {
      id: "pluto-money-freelance",
      role: "Freelance Content Creator & Writer",
      company: "Pluto Money",
      period: "Jan 2025 – Jul 2025",
      highlights: [
        "Created and wrote engaging content for Pluto Money, maintaining consistent quality and tone across deliverables.",
        "Applied strong hands-on knowledge of AI tools and modern AI models to research, draft, and accelerate content workflows."
      ]
    }
  ],

  videoProjects: [
    {
      id: "swordedge-teaser",
      title: "Teaser For My Game (SwordEdge)",
      description: "Official game teaser showcasing the atmosphere and combat style of SwordEdge.",
      youtubeUrl: "https://youtu.be/I81DAWZAla0",
      category: "Unreal Engine 5"
    },
    {
      id: "swordedge-mechanics",
      title: "Demonstration Video of My Game Mechanics",
      description: "A deep dive into core gameplay systems and interactive combat mechanics.",
      youtubeUrl: "https://youtu.be/IKVC5y49cX4",
      category: "Gameplay"
    },
    {
      id: "devils-advocate-remake",
      title: "The Devil's Advocate Speech Scene Remake",
      description: "A remake of The Devil's Advocate movie speech scene created using MetaHumans in Unreal Engine 5.",
      youtubeUrl: "https://youtu.be/ZOoy9sbLd50",
      category: "Cinematics"
    },
    {
      id: "tale-of-horse",
      title: "A Tale of Horse",
      description: "A cinematic short created in Unreal Engine.",
      youtubeUrl: "https://youtu.be/IpI84-kGe5E",
      category: "Cinematics"
    },
    {
      id: "stealth-hunt",
      title: "Stealth Hunt — Hide, Deceive, Survive",
      description: "A multiplayer stealth game project focused on deception and survival.",
      youtubeUrl: "https://youtu.be/ei_dmUypdf8",
      category: "Gameplay"
    },
    {
      id: "auto-game",
      title: "Auto Game — Built From Scratch (Team Project)",
      description: "A complete game project built from scratch in collaboration with a team.",
      youtubeUrl: "https://youtu.be/VcZTyBn5G3A",
      category: "Gameplay"
    },
    {
      id: "fight-club-remake",
      title: "Fight Club Speech Scene Remake",
      description: "A remake of the Fight Club movie speech scene created using MetaHumans in Unreal Engine 5.",
      youtubeUrl: "https://youtu.be/tKgLN8_9498",
      category: "Cinematics"
    },
    {
      id: "freelance-cinematic-ad",
      title: "Freelance Cinematic Ad",
      description: "A freelance project where I created a cinematic advertisement for a client.",
      youtubeUrl: "https://youtu.be/SqIHGGDshEU",
      category: "Cinematics"
    },
    {
      id: "snow-environment-unity",
      title: "Snow Environment Made in Unity",
      description: "Atmospheric snow environment and lighting showcase built in Unity.",
      youtubeUrl: "https://youtu.be/HiRkkngyg5Q",
      category: "Unity & VR"
    },
    {
      id: "vr-clothing-tryon",
      title: "VR Clothing Try-On Simulation",
      description: "Interactive VR simulation allowing users to try on clothing in virtual reality.",
      youtubeUrl: "https://youtube.com/shorts/zhQ2uUXxvG8",
      category: "Unity & VR"
    }
  ],

  playStoreGames: [
    {
      id: "3d-dodger",
      title: "3D Dodger",
      url: "https://play.google.com/store/apps/details?id=com.mskstudios.dodger",
      buttonText: "Play on Google Play",
      images: [
        "assets/images/d0b7b9be-1c66-4bf7-bcfe-ee07eb0d6597-3d_dodger_pn.jpg"
      ]
    },
    {
      id: "mind-check",
      title: "Mind Check",
      url: "https://play.google.com/store/apps/details?id=com.mskstudios.mindcheck",
      buttonText: "Play on Google Play",
      images: [
        "assets/images/03ac22e0-42ed-45d5-80ca-84386deaad15-icon_512x512.jpg"
      ]
    }
  ],

  itchGames: [
    {
      id: "key-to-escape",
      title: "Key to Escape",
      url: "https://mohd-sheharyar.itch.io/key-to-escape",
      buttonText: "Play on Itch.io",
      images: [
        "assets/images/da44162b-5170-494a-b547-b46e7f0534ee-pie_zh_png.jpg",
        "assets/images/a35899dd-da61-4ad7-895b-f8d019cf3665-_t_qaf_png.jpg",
        "assets/images/68679892-54e2-460b-b293-733029d65530-srqro__png.jpg"
      ]
    },
    {
      id: "dragon-curse",
      title: "Dragon Curse",
      url: "https://mohd-sheharyar.itch.io/dragons-curse",
      buttonText: "Play on Itch.io",
      images: [
        "assets/images/b4f21cf1-a4ee-4ec0-a6c0-a1ff0e6f5731-screenshot_2.jpg",
        "assets/images/0c3b762e-6135-4806-8149-91b905e0dccc-screenshot_2.jpg"
      ]
    },
    {
      id: "blink-forest",
      title: "Blink Forest",
      url: "https://mohd-sheharyar.itch.io/blink-forest",
      buttonText: "Play on Itch.io",
      images: [
        "assets/images/fb7518cf-b4a4-4cbe-90c5-6641f6123036-screenshot_2.jpg"
      ]
    }
  ],

  contact: {
    email: "Sheharyar1524@gmail.com",
    phone: "6397602074",
    linkedin: "https://www.linkedin.com/in/mohd-sheharyar",
    itchProfile: "https://itch.io/profile/mohd-sheharyar",
    backgroundImage: "assets/images/a5ab1ea4-72fe-4302-b458-8a92c717526c.jpg"
  }
};

// All site content lives here; both home variants render from it.
// Algolight / Tehiru lines mirror Itai's public LinkedIn text and nothing more (PRODUCT.md).

export const person = {
  name: "Itai Mizlish",
  title: "ML & Computer Vision Engineer",
  tagline: "Building perception systems that see and decide in real time.",
  email: "itaimizlish@gmail.com",
  linkedin: "https://www.linkedin.com/in/itai-mizlish/",
  github: "https://github.com/itaim18",
  huggingface: "https://huggingface.co/itaimizlish",
  whatsapp: "https://wa.me/972542258899",
};

export type Link = { label: string; href: string };
export type Photo = { src: string; alt: string; video?: string }; // src doubles as the video poster

export const flagship = {
  id: "seeing-to-drive",
  title: "Seeing to Drive",
  line: "Depth Anything quality, in real time, on a Raspberry Pi 5.",
  body:
    "Quantizing the depth transformer fails on the Hailo-8L: 91% of its attention weights fall below one int8 step and get rounded away. So I distilled it into an attention-free student that runs on the chip, then built mapping, planning and SLAM on top of it.",
  facts: [
    "27.1 FPS on the Hailo-8L",
    "int8 output matches float, r = 0.99993",
    "8.2 of 10 goals reached without contact, real board in the loop",
  ],
  credit: "M.Sc. thesis, Ariel University, with Prof. Boaz Ben-Moshe",
  sketch: "/media/sketch-pi.webp",
  clip: {
    video: "/media/clip-pi-loop.mp4",
    poster: "/media/clip-pi-loop.webp",
    caption: "Real Pi 5 + Hailo-8L in the loop: it plans around a box and a person, no contact.",
  },
  links: [
    { label: "Paper", href: "https://arxiv.org/abs/2611.32718" },
    { label: "Code", href: "https://github.com/itaim18/DANIEL" },
    { label: "Project page", href: "https://itaim18.github.io/seeing-to-drive/" },
    { label: "Model", href: "https://huggingface.co/itaimizlish/daniel-student-depth" },
    { label: "LinkedIn post", href: "https://www.linkedin.com/posts/itai-mizlish_depthanything-edgeai-computervision-ugcPost-7531285961318592512-25Z9/" },
  ] as Link[],
  scrub: {
    rgb: "/media/park-rgb.webp",
    depth: "/media/park-depth.webp",
    caption: "A real frame from the robot's camera, and the depth its network computed on the Hailo-8L.",
  },
};

const talk: Link = { label: "Watch the talk", href: "https://youtu.be/q1AbvlfewmQ" };

export const projects: { id: string; title: string; line: string; body: string; photos: Photo[]; sketch: string; links: Link[] }[] = [
  {
    id: "real2sim-rover",
    title: "A rover that learned in a scanned yard",
    line: "Real yard → Gaussian splats → Isaac Sim → a policy that drives from one camera.",
    body:
      "I scanned a real yard, rebuilt it as 3D Gaussian splats and dropped it into Isaac Sim, so the robot trains in the world it will actually drive in. There, an RL policy learned to take one camera frame and a colour and output steering and speed. The same network finds red, green or blue cones, and when the cone is hidden it learned to search on its own.",
    photos: [
      { src: "/media/clip-rover-cone.webp", video: "/media/clip-rover-cone.mp4", alt: "The rover driving to a green cone in the scanned yard" },
      { src: "/media/clip-yard-orbit.webp", video: "/media/clip-yard-orbit.mp4", alt: "Orbiting the Gaussian-splat scan of the yard" },
    ],
    sketch: "/media/sketch-yard.webp",
    links: [talk],
  },
  {
    id: "avata360",
    title: "Avata 360 reconstructions",
    line: "Two drone flights, rebuilt as splats, meshes and point clouds.",
    body:
      "360° footage from a DJI Avata 360 over a eucalyptus park and a parking garage, reconstructed and explorable in the browser along the flight path.",
    photos: [{ src: "/media/clip-avata.webp", video: "/media/clip-avata.mp4", alt: "Flying through the Gaussian-splat reconstruction of the eucalyptus park" }],
    sketch: "/media/sketch-drone.webp",
    links: [
      { label: "Open the viewer", href: "https://itaim18.github.io/avata360-viewer/" },
      { label: "Code", href: "https://github.com/itaim18/avata360-viewer" },
    ],
  },
  {
    id: "doorlock",
    title: "AI door lock",
    line: "Face recognition on a Raspberry Pi 5 AI camera, opening a real gate.",
    body:
      "The IMX500 camera runs detection on the sensor; face recognition and a YOLO model that learns couriers decide when the relay opens. A React dashboard shows the log and controls it from anywhere.",
    photos: [{ src: "/media/clip-doorlock.webp", video: "/media/clip-doorlock.mp4", alt: "The door lock on a garden gate, unlocking as the gate opens" }],
    sketch: "/media/sketch-gate.webp",
    links: [
      { label: "Write-up", href: "/blog/rpi5-doorlock" },
      { label: "Video", href: "https://youtu.be/YSktRSgZsw4" },
      { label: "Code", href: "https://github.com/itaim18/RPI5-AI-Doorlock" },
      { label: "LinkedIn post", href: "https://www.linkedin.com/posts/itai-mizlish_%D7%91%D7%A2%D7%99%D7%A6%D7%95%D7%9E%D7%9D-%D7%A9%D7%9C-%D7%9C%D7%99%D7%9E%D7%95%D7%93%D7%99-%D7%94%D7%AA%D7%95%D7%90%D7%A8-%D7%A9%D7%9C%D7%99-%D7%A4%D7%99%D7%AA%D7%97%D7%AA%D7%99-%D7%A4%D7%A8%D7%95%D7%99%D7%A7%D7%98-ugcPost-7300874773138403329-KwM4/" },
    ],
  },
  {
    id: "fridge",
    title: "Smart fridge",
    line: "A Pi 5 that knows when the milk is gone.",
    body:
      "An ultrasonic sensor wakes a YOLOv8 model on the IMX500 camera whenever the door opens, and the inventory streams live to a React page over Socket.IO.",
    photos: [{ src: "/media/clip-fridge.webp", video: "/media/clip-fridge.mp4", alt: "Live detection of a bottle taken out of the fridge" }],
    sketch: "/media/sketch-fridge.webp",
    links: [
      { label: "Write-up", href: "/blog/rpi5-fridge" },
      { label: "Code", href: "https://github.com/itaim18/PI-AI-fridge" },
      { label: "LinkedIn post", href: "https://www.linkedin.com/posts/itai-mizlish_%D7%90%D7%99%D7%9A-%D7%A0%D7%95%D7%9C%D7%93-%D7%94%D7%9E%D7%A7%D7%A8%D7%A8-%D7%94%D7%97%D7%9B%D7%9D-%D7%A9%D7%9C%D7%99-%D7%9E%D7%94%D7%A8%D7%92%D7%A2-%D7%94%D7%A8%D7%90%D7%A9%D7%95%D7%9F-ugcPost-7305559144248311809-LJ-B/" },
    ],
  },
];

export const experience = [
  {
    role: "Machine Learning and Algorithm Engineer",
    org: "Algolight",
    when: "2026 –",
    line: "Developing real-time computer vision and edge-AI systems for autonomous platforms, from sensor integration to deployment on NVIDIA Jetson.",
  },
  {
    role: "Research and Development Engineer",
    org: "K&CG Lab, Ariel University",
    when: "2024 –",
    line: "Perception for autonomous vehicles: on-device depth estimation and hardware-software integration.",
  },
  {
    role: "Machine Learning Engineer",
    org: "Tehiru Aerial Systems",
    when: "2025 – 2026",
    line: "Building real-time AI solutions for edge devices in autonomous systems.",
  },
  {
    role: "Full Stack Developer",
    org: "StartAch",
    when: "2023",
    line: "Apps for non-profits, including the Yedidim apps with 70k+ users.",
  },
  {
    role: "Software Engineer",
    org: "Freelance",
    when: "2022 – 2023",
    line: "Full-stack web apps in React and Firebase.",
  },
];

export const education = {
  degree: "M.Sc. Computer Science",
  org: "Ariel University",
  when: "2026",
  line: "Thesis: Seeing to Drive on a Single Board. Advisor: Prof. Boaz Ben-Moshe.",
};

export const talks = [
  {
    title: "Nobody builds the sim anymore",
    where: "STATE16 Physical AI webinar",
    when: "2026",
    line: "Agents, 3D Gaussian splatting and world models for building robot training worlds.",
    href: "https://youtu.be/q1AbvlfewmQ",
    post: "https://www.linkedin.com/posts/itai-mizlish_physicalai-robotics-sim2real-share-7517505687397150720-iZ1u/",
  },
  {
    title: "Seeing to Drive on a Single Board",
    where: "M.Sc. thesis defense, Ariel University",
    when: "2026",
    line: "Attention-free depth for onboard robot navigation.",
    href: "https://arxiv.org/abs/2611.32718",
  },
  {
    title: "An AI door lock on a Raspberry Pi 5",
    where: "YouTube tutorial",
    when: "2025",
    line: "Face recognition and YOLO on the Pi AI camera, end to end.",
    href: "https://youtu.be/YSktRSgZsw4",
  },
];

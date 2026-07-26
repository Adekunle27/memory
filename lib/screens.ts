export type Screen = {
  id: string;
  src: string;
  width: number;
  height: number;
  room: string;
  title: string;
  caption: string;
};

// Each entry corresponds to one exported Flowstep screen, treated as a
// single application route. Order defines the guided-visit sequence used
// by the interactive PhoneFrame prototype.
export const screens: Screen[] = [
  {
    id: "welcome",
    src: "/screens/screen_03.png",
    width: 402,
    height: 874,
    room: "Entrance",
    title: "Welcome",
    caption: "Imagine every life you almost lived.",
  },
  {
    id: "threshold",
    src: "/screens/screen_04.png",
    width: 402,
    height: 874,
    room: "Entrance",
    title: "The Museum of Possible Lives",
    caption: "Every choice creates another version of you.",
  },
  {
    id: "lives",
    src: "/screens/screen_01.png",
    width: 402,
    height: 3341,
    room: "The Wing of Lives",
    title: "Every Life Explored",
    caption: "Eight doors. Eight lives you might have lived.",
  },
  {
    id: "life-detail",
    src: "/screens/screen_02.png",
    width: 402,
    height: 1179,
    room: "The Wing of Lives",
    title: "The House You Never Left",
    caption: "A road you stood before, then let the fog take back.",
  },
  {
    id: "hallway",
    src: "/screens/screen_05.png",
    width: 402,
    height: 4273,
    room: "The Hallway",
    title: "Eight Doors",
    caption: "Eight lives you might have lived, brick by choice.",
  },
  {
    id: "architect-exhibits",
    src: "/screens/screen_06.png",
    width: 402,
    height: 2993,
    room: "The Architect",
    title: "A Quiet Room Holding the Life You Built",
    caption: "Every rectangle turned into a decision, once.",
  },
  {
    id: "acceptance-letter",
    src: "/screens/screen_07.png",
    width: 402,
    height: 1019,
    room: "The Architect",
    title: "Exhibit 01 — Acceptance Letter",
    caption: "Touch a milestone to trace the destiny it set in motion.",
  },
  {
    id: "life-unfolding",
    src: "/screens/screen_08.png",
    width: 402,
    height: 1028,
    room: "The Architect",
    title: "A Life Unfolding",
    caption: "Destiny, traced one choice at a time.",
  },
  {
    id: "life-kept",
    src: "/screens/screen_09.png",
    width: 402,
    height: 2026,
    room: "Memory Gallery",
    title: "A Life, Kept",
    caption: "Every fragment carefully preserved, priceless in its own quiet way.",
  },
  {
    id: "listening-room",
    src: "/screens/screen_10.png",
    width: 402,
    height: 950,
    room: "The Listening Room",
    title: "Final Voice Recording",
    caption: "\u201cI lived a beautiful life.\u201d",
  },
  {
    id: "curators-note",
    src: "/screens/screen_11.png",
    width: 402,
    height: 874,
    room: "A Quiet Museum Corner",
    title: "Curator\u2019s Note",
    caption: "A single decision transformed an ordinary future into an extraordinary one.",
  },
  {
    id: "current-life",
    src: "/screens/screen_12.png",
    width: 402,
    height: 874,
    room: "A Mystery Room",
    title: "Current Life",
    caption: "Every possibility deserves remembrance.",
  },
  {
    id: "forbidden-room",
    src: "/screens/screen_13.png",
    width: 402,
    height: 1057,
    room: "A Forbidden Room",
    title: "Which Life Would You Choose?",
    caption: "Every life gets explored. Every possibility, amplified.",
  },
  {
    id: "farewell",
    src: "/screens/screen_14.png",
    width: 402,
    height: 1071,
    room: "A New Farewell",
    title: "Not Every Life Gets Lived",
    caption: "Every life changes us. Still yours to write.",
  },
];

export const totalScreens = screens.length;

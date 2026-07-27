export interface AudioMessage {
  id: number;
  title: string;
  from: string;
  role: string;
  src: string;
  color: string;   // accent colour for this card
  gradient: string;
  duration?: string;
}

export const audioMessages: AudioMessage[] = [
  {
    id: 1,
    title: "A Voice From the Heart",
    from: "Manasa Mam",
    role: "Teacher · Mentor · Well-Wisher",
    src: "/audio/Manasa Mam Voice.m4a",
    color: "#F9A8D4",
    gradient: "linear-gradient(135deg, rgba(249,168,212,0.18), rgba(167,139,250,0.10))",
  },
  {
    id: 2,
    title: "A Special Message",
    from: "Mohan Bro",
    role: "Friend · Brother Figure",
    src: "/audio/Mohan Bro Voice.m4a",
    color: "#7DD3FC",
    gradient: "linear-gradient(135deg, rgba(125,211,252,0.18), rgba(56,189,248,0.08))",
  },
  {
    id: 3,
    title: "Words of Love",
    from: "Roshan Bro",
    role: "Friend · Brother Figure",
    src: "/audio/Roshan Bro Voice.m4a",
    color: "#F8D56B",
    gradient: "linear-gradient(135deg, rgba(248,213,107,0.18), rgba(167,139,250,0.08))",
  },
  {
    id: 4,
    title: "A Birthday Blessing",
    from: "Balaji Sir",
    role: "Teacher · Guide · Well-Wisher",
    src: "/audio/Balaji Sir Audio.m4a",
    color: "#6EE7B7",
    gradient: "linear-gradient(135deg, rgba(110,231,183,0.18), rgba(125,211,252,0.08))",
  },
];

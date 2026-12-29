import Svg, { Circle, G, Path } from "react-native-svg";

/** Jednoduché obrysové ikony (vlastní kresba, 24×24). */
export type IconName = "banner" | "book" | "gear" | "plus" | "minus" | "back" | "search" | "more" | "chevronDown" | "chevronUp" | "chevronRight" | "close" | "share" | "copy" | "import" | "refresh" | "trash" | "check" | "alert" | "dice" | "roll" | "saved" | "cloud" | "cloudCheck" | "cloudUp" | "cloudOff";

const PATHS: Record<IconName, string[]> = {
  banner: ["M5 3h14v11l-7 7-7-7z"],
  book: ["M4 4h6a2 2 0 012 2v14a2 2 0 00-2-2H4z", "M20 4h-6a2 2 0 00-2 2v14a2 2 0 012-2h6z"],
  gear: [
    "M19 12a7 7 0 00-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 00-2-1.2L14 3h-4l-.5 2.6a7 7 0 00-2 1.2l-2.4-1-2 3.4 2 1.6a7 7 0 000 2.4l-2 1.6 2 3.4 2.4-1a7 7 0 002 1.2L10 21h4l.5-2.6a7 7 0 002-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z",
  ],
  plus: ["M12 5v14", "M5 12h14"],
  minus: ["M5 12h14"],
  back: ["M15 5l-7 7 7 7"],
  search: ["M20 20l-4-4"],
  more: [],
  chevronDown: ["M6 9l6 6 6-6"],
  chevronUp: ["M6 15l6-6 6 6"],
  chevronRight: ["M9 6l6 6-6 6"],
  close: ["M6 6l12 12", "M18 6L6 18"],
  share: ["M12 3v12", "M7 8l5-5 5 5", "M5 13v7h14v-7"],
  copy: ["M9 9h11v11H9z", "M5 15H4V4h11v1"],
  import: ["M12 3v12", "M7 10l5 5 5-5", "M5 19h14"],
  refresh: ["M20 12a8 8 0 11-2.3-5.7", "M20 4v5h-5"],
  trash: ["M4 7h16", "M9 7V4h6v3", "M6 7l1 13h10l1-13"],
  check: ["M5 12l5 5 9-10"],
  cloud: ["M7 18a4.5 4.5 0 01-.6-9 6 6 0 0111.3 1.6A4 4 0 0117 18z"],
  cloudCheck: ["M7 18a4.5 4.5 0 01-.6-9 6 6 0 0111.3 1.6A4 4 0 0117 18z", "M9.3 13.4l1.9 1.9 3.6-3.8"],
  cloudUp: ["M7 18a4.5 4.5 0 01-.6-9 6 6 0 0111.3 1.6A4 4 0 0117 18z", "M12 16v-5", "M9.8 13l2.2-2.2 2.2 2.2"],
  cloudOff: ["M7 18a4.5 4.5 0 01-.6-9 6 6 0 0111.3 1.6A4 4 0 0117 18z", "M4 4l16 16"],
  saved: ["M12 3l7 3v5c0 4.5-3 7.8-7 10-4-2.2-7-5.5-7-10V6z", "M8.8 12l2.2 2.2 4.2-4.4"],
  dice: ["M7 4h10a3 3 0 013 3v10a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3z"],
  roll: [],
  alert: ["M12 8v5", "M12 16.5v.5", "M10.3 3.9L2.5 18a2 2 0 001.7 3h15.6a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"],
};

export function Icon({ name, size = 22, color, strokeWidth = 2 }: { name: IconName; size?: number; color: string; strokeWidth?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {name === "search" && <Circle cx={11} cy={11} r={7} />}
      {name === "gear" && <Circle cx={12} cy={12} r={3} />}
      {name === "dice" && [[9, 9], [15, 9], [9, 15], [15, 15]].map(([x, y]) => <Circle key={`${x}-${y}`} cx={x} cy={y} r={1.3} fill={color} stroke="none" />)}
      {name === "roll" && (
        <G transform="rotate(-12 12 12)">
          <Path d="M7.6 4h8.8A3.6 3.6 0 0120 7.6v8.8a3.6 3.6 0 01-3.6 3.6H7.6A3.6 3.6 0 014 16.4V7.6A3.6 3.6 0 017.6 4z" />
          {[[8.4, 8.4], [15.6, 8.4], [12, 12], [8.4, 15.6], [15.6, 15.6]].map(([x, y]) => <Circle key={`${x}-${y}`} cx={x} cy={y} r={1.45} fill={color} stroke="none" />)}
        </G>
      )}
      {name === "more" && [5, 12, 19].map((y) => <Circle key={y} cx={12} cy={y} r={1.6} fill={color} stroke="none" />)}
      {PATHS[name].map((d) => (
        <Path key={d} d={d} />
      ))}
    </Svg>
  );
}

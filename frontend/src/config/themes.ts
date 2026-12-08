import {
  type BrandVariants,
  createDarkTheme,
  createLightTheme,
  type Theme,
} from "@fluentui/react-components";

const brandColors: BrandVariants = {
  10: "#24100B",
  20: "#3C1710",
  30: "#571F15",
  40: "#72281B",
  50: "#8D3020",
  60: "#A83925",
  70: "#C3422A",
  80: "#D94C30",
  90: "#E85A37",
  100: "#F06B43",
  110: "#F47D59",
  120: "#F79273",
  130: "#F9A98F",
  140: "#FBC1AE",
  150: "#FCD8CC",
  160: "#FDEBE5",
};

export const lightTheme: Theme = {
  ...createLightTheme(brandColors),
  colorNeutralBackground1: "#FBF7EC",
  colorNeutralBackground2: "#F4EBD7",
  colorNeutralBackground3: "#E9D9B9",
  colorNeutralBackground4: "#DCC9A3",
  colorNeutralForeground1: "#30271C",
  colorNeutralForeground2: "#594A36",
  colorNeutralForeground3: "#78684F",
  colorNeutralStroke1: "#CBB994",
  colorNeutralStroke2: "#E1D4B8",
  colorBrandForeground1: brandColors[60],
  colorBrandForeground2: brandColors[70],
  colorBrandForegroundLink: brandColors[60],
};

export const darkTheme: Theme = {
  ...createDarkTheme(brandColors),
  colorNeutralBackground1: "#211A14",
  colorNeutralBackground2: "#2D241B",
  colorNeutralBackground3: "#3A2E22",
  colorNeutralBackground4: "#493A2A",
  colorNeutralForeground1: "#F6EBD5",
  colorNeutralForeground2: "#D9C7A7",
  colorNeutralForeground3: "#B8A17D",
  colorNeutralStroke1: "#79664A",
  colorNeutralStroke2: "#594A37",
  colorBrandForeground1: brandColors[130],
  colorBrandForeground2: brandColors[140],
  colorBrandForegroundLink: brandColors[140],
};

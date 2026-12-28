import sharp from "sharp";

const scenes: Record<string, { label: string; fill: string; shape: string }> = {
  "glass-jar": { label: "SAMPLE glass jar", fill: "#d7efe4", shape: '<rect x="150" y="70" width="100" height="160" rx="18" fill="#7eb8a2"/>' },
  "plastic-bottle": { label: "SAMPLE plastic bottle", fill: "#e7f0d8", shape: '<rect x="175" y="50" width="50" height="190" rx="16" fill="#8fbf6a"/>' },
  "textile-scrap": { label: "SAMPLE textile", fill: "#f3e6d4", shape: '<path d="M90 180c40-80 180-80 220 0v40H90z" fill="#c9845a"/>' },
  "blocked-drain": { label: "SAMPLE blocked drain", fill: "#e4ece8", shape: '<circle cx="200" cy="140" r="70" fill="#5d7268"/><path d="M150 140h100" stroke="#d7efe4" stroke-width="10"/>' },
};

export const sampleImageKeys = Object.keys(scenes);

export async function renderSampleImage(key: string): Promise<Buffer> {
  const scene = scenes[key];
  if (!scene) throw new Error("Unknown sample image.");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="280">
    <rect width="400" height="280" fill="${scene.fill}"/>
    ${scene.shape}
    <text x="20" y="250" font-size="22" fill="#14362b">${scene.label}</text>
  </svg>`;
  return sharp(Buffer.from(svg)).jpeg({ quality: 80 }).toBuffer();
}

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

const ENTRY = [
  "MILO FORMULA \u2014 SCENE-LOCKED ANIMATION",
  "",
  "CHARACTER LOCK (paste verbatim in every scene): \"Milo, small orange tabby, round face, amber eyes, white chest, pink nose, short tail, dark tip; Pixar-style, soft fur, body 1.5 heads tall.\" Never reword.",
  "",
  "SOUND LOCK: rain -18dB always; lantern hum 220Hz, -24dB, every scene; piano + strings, 72 BPM, same motif; Milo meows on cue only.",
  "",
  "TEMPLATE: \"[CHARACTER LOCK] + [SCENE] + amber lantern light vs blue rain, 16:9, cinematic. Negative: extra limbs, deformed face, text.\"",
  "",
  "TOOLS: Midjourney v6 (--ar 16:9 --seed 4242 --style raw) > Runway Gen-4 (24fps, 5s/clip, camera lock) > ElevenLabs (stability 0.5) > DaVinci Resolve (teal shadows/amber highlights, LUT \"RainGlow\").",
  "",
  "SCENES: 1) Rainy street: Milo under an awning, wide shot. 2) Alley: close-up, lantern flickers on, hum rises. 3) Lantern glow: Milo touches the lantern, amber floods the frame, slow push-in. 4) Home: Milo asleep by the glowing lantern, warm interior. Verify each clip vs the locks.",
].join("\n");

function validate(text) {
  if (typeof text !== "string") throw new Error("entry is not a string");
  const trimmed = text.trim();
  if (trimmed.length === 0) throw new Error("entry is only whitespace");
  if (text.length < 1 || text.length > 1000) {
    throw new Error("entry length " + text.length + " outside 1-1000");
  }
  return text;
}

function main() {
  const text = validate(ENTRY) + "\n";
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, text, "utf8");
}

main();

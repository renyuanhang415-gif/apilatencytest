// fal rates in 1/10,000 USD per 1,000 tokens, [no video, with video].
// Sources: https://fal.ai/models/bytedance/seedance-2.6/reference-to-video/api
//          https://fal.ai/models/bytedance/seedance-2.6/flash/text-to-video/api
//          https://fal.ai/models/bytedance/seedance-2.6/flash/image-to-video/api
//          https://fal.ai/models/bytedance/seedance-2.5/reference-to-video/api
export const rates = {
  "2.6": { "720p": [234, 140], "1080p": [256, 154], "4K": [104, 64] },
  // The Flash reference endpoint labels both tiers "without video input".
  "2.6-flash": { "720p": [94], "1080p": [84] },
  "2.5": { "480p": [214, 128], "720p": [214, 128], "1080p": [234, 140], "4K": [94, 58] },
};

// fal's 480p dimensions take precedence over ModelArk's 854×480 preset.
// https://ai.byteplus.com/ark/region%3Aap-southeast-1/docs/seedance-2-5-and-2-6
const sizes = {
  "480p":  { "16:9": [864, 496],   "4:3": [752, 560],   "1:1": [640, 640],   "21:9": [992, 432] },
  "720p":  { "16:9": [1280, 720],  "4:3": [1112, 834],  "1:1": [960, 960],   "21:9": [1470, 630] },
  "1080p": { "16:9": [1920, 1080], "4:3": [1664, 1248], "1:1": [1440, 1440], "21:9": [2206, 946] },
  "4K":    { "16:9": [3840, 2160], "4:3": [3326, 2494], "1:1": [2880, 2880], "21:9": [4398, 1886] },
};

// Pixel-frames in milliseconds / 1,024,000 gives tokens. One rate unit
// costs 1/100,000 of a cent per token. Round only the final charge.
function dollars(pixelTime, rateUnits, divisor = 1) {
  const denominator = 1_024_000n * 100_000n * BigInt(divisor);
  const numerator = BigInt(pixelTime) * BigInt(Math.abs(rateUnits));
  const cents = (numerator + denominator / 2n) / denominator;
  return Math.sign(rateUnits) * Number(cents) / 100;
}

export function estimate({ version, resolution, aspect, duration, reference, clips, retries }) {
  const rate = rates[version][resolution]?.[reference > 0 ? 1 : 0];
  if (rate == null) return null;
  const landscape = { "9:16": "16:9", "3:4": "4:3" }[aspect];
  const [w, h] = sizes[resolution][landscape || aspect];
  const [width, height] = landscape ? [h, w] : [w, h];
  const milliseconds = duration * 1000 + Math.round(reference * 1000);
  const seconds = milliseconds / 1000;
  const pixelTime = width * height * 24 * milliseconds;
  const tokens = pixelTime / 1_024_000;
  const requests = (1 + retries) * clips;
  // Keep fractional tokens and sub-cent charges until the requested total is displayed.
  const run = tokens * rate / 1e7;
  return { width, height, seconds, tokens, rate: rate / 10000, requests, run,
    perClip: run * (1 + retries), total: run * requests,
    usd: {
      run: dollars(pixelTime, rate),
      second: dollars(pixelTime, rate, duration),
      perClip: dollars(pixelTime, rate * (1 + retries)),
      total: dollars(pixelTime, rate * requests),
    },
  };
}

// The same shot uses the same token count. Compare integer rates so an exact
// tie (e.g. 47 standard runs and 117 Flash runs at 720p) stays a tie.
export function compareFlash({ resolution, clips }, standard, flash) {
  const standardRate = rates["2.6"][resolution][0];
  const flashRate = rates["2.6-flash"][resolution][0];
  const runs = standard.requests / clips;
  const firstHigher = Math.floor(runs * standardRate / flashRate) + 1;
  const pixelTime = standard.width * standard.height * 24 * standard.seconds * 1000;
  const savings = dollars(pixelTime, standard.requests * standardRate - flash.requests * flashRate);
  return { runs, firstHigher, savings };
}

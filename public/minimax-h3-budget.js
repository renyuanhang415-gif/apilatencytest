// FL2VA video, not H3 Image or Ref2VA. HF file metadata, 2026-12-22.
// Comfy-Org/MiniMax-H3 @ 7361244d; unsloth/MiniMax-H3-GGUF @ babc040e.
const comfy = "https://huggingface.co/Comfy-Org/MiniMax-H3/blob/main/";
const unsloth = "https://huggingface.co/unsloth/MiniMax-H3-GGUF/blob/main/";
const GiB = 2 ** 30;

function file(path, bytes) {
  return { name: path.split("/").pop(), bytes, url: (path.endsWith(".gguf") ? unsloth : comfy) + path };
}

const video = file("vae/minimax_h3_video_vae_fp16.safetensors", 5207808496);
const audio = file("vae/minimax_h3_audio_vae_fp32.safetensors", 605254808);

export const profiles = {
  q2: [
    file("minimax_h3_fl2va_pruned-Q2_K.gguf", 6724190304),
    file("qwen3vl_32b_minimax_h3-Q2_K_M.gguf", 13102161024),
    video, audio
  ],
  q4: [
    file("minimax_h3_fl2va_pruned-Q4_K.gguf", 11420663904),
    file("qwen3vl_32b_minimax_h3-Q4_K_M.gguf", 18218065024),
    video, audio
  ],
  pruned: [
    file("diffusion_models/minimax_h3_fl2va_pruned_int8_convrot.safetensors", 20970379616),
    file("text_encoders/qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors", 15687142551),
    video, audio
  ],
  int8: [
    file("diffusion_models/minimax_h3_fl2va_int8_convrot.safetensors", 34038892334),
    file("text_encoders/qwen3vl_32b_minimax_h3_int8_convrot.safetensors", 27141342152),
    video, audio
  ],
  bf16: [
    file("diffusion_models/minimax_h3_fl2va_bf16.safetensors", 66280487368),
    file("text_encoders/qwen3vl_32b_minimax_h3_bf16.safetensors", 51506295256),
    video, audio
  ]
};

// ComfyUI dd235f0d: nodes_minimax_h3.temporal_shape, pack_latents,
// MiniMaxH3.memory_usage_factor and BaseModel.memory_required (BF16, flash).
// This is a scheduler allowance for one sample, not a measured high-water mark.
export function budget({ profile, size, frames, reserve }) {
  const [width, height] = size.split("x").map(Number);
  const steps = Math.ceil((frames - 5) / 17);
  const count = 5 + 17 * steps;
  const videoElements = 24 * (2 + 5 * steps) * (height / 16) * (width / 16);
  const audioElements = 32 * 2 * Math.round(count / 24 * 40);
  const work = (videoElements + audioElements) * 2 * 0.01 * 0.114 / 1024;
  const files = profiles[profile];
  const gguf = files[0].name.endsWith(".gguf");
  const weights = files[0].bytes / GiB;
  const encoder = gguf ? 0 : files[1].bytes / GiB;
  const decoder = (video.bytes + audio.bytes) / GiB;
  const bytes = files.reduce((sum, f) => sum + f.bytes, 0);
  // Compare separate phases. Keep a single copy of each file in the RAM scenario.
  const staged = (branches) => Math.max(encoder, decoder, weights + Math.max(0.8, branches * work)) + reserve;
  return {
    files, gguf, count, bytes, weights, work, encoder, decoder,
    low: staged(1), high: staged(2), host: bytes / GiB + 6
  };
}

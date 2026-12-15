/* A common twelve-beat action clock. The combat camera, spell and impact
   animate separately. Movement here is local to a creature's bones. */
window.pixelPose = (() => {
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const cache = new Map();
  return function pixelPose(pose = 'idle', phase = 0) {
    const step = pose === 'idle' || pose === 'fallen' ? 0 : Math.round(12 * clamp(phase));
    const key = pose + '-' + step;
    if (cache.has(key)) return cache.get(key);
    const cue = (...values) => {
      const x = (step * (values.length - 1)) / 12;
      const i = Math.floor(x),
        f = x - i;
      return values[i] * (1 - f) + (values[i + 1] ?? values[i]) * f;
    };
    const attack =
      pose === 'attack'
        ? cue(0, -0.25, -0.52, -0.44, -0.08, 0.64, 1, 0.99, 0.82, 0.55, 0.32, 0.12, 0)
        : 0;
    const cast =
      pose === 'cast' ? cue(0, 0.2, 0.44, 0.71, 0.92, 1, 1, 0.96, 0.85, 0.62, 0.4, 0.18, 0) : 0;
    const defend =
      pose === 'defend' ? cue(0, 0.35, 0.7, 0.93, 1, 1, 1, 0.99, 0.94, 0.85, 0.64, 0.31, 0) : 0;
    const hurt =
      pose === 'hurt'
        ? cue(0, 0.54, 0.91, 1, 0.95, 0.82, 0.65, 0.42, 0.27, 0.18, 0.12, 0.05, 0)
        : 0;
    const fallen = pose === 'fallen' ? 1 : 0;
    const windup =
      pose === 'cast' || pose === 'attack'
        ? cue(0, 0.4, 0.84, 1, 0.7, 0.12, 0, 0, 0, 0, 0, 0, 0)
        : 0;
    const power = Math.max(attack, cast);
    const frame = Math.round((step * 8) / 12) & 7;
    const motion = { step, frame, attack, cast, defend, hurt, fallen, power, windup };
    cache.set(key, motion);
    return motion;
  };
})();

// The three venues. Each is a photo plate (made in ChatGPT, lights off) with the camera that took it worked out
// from the picture: horizon row, focal length in plate pixels and the eye height. Everything live (crowd, beams,
// light on the floor, mirror-ball dots) is placed in metres in that camera's world, so it lands on the photo exactly.
// World: camera at (0, h, 0) looking down -Z, floor at y = 0.

export const VENUES = {
  loft: {
    name: 'The Loft', sub: 'The Depot, SE1 • upstairs', night: 'Tuesday, 10:40pm',
    plate: 'plates/loft.jpg', W: 1672, H: 941, f: 800, cx: 836, cy: 349, h: 1.7,
    // room box for light hits: x from left wall to right wall, back wall z, ceiling y
    box: { x0: -5.6, x1: 4.3, z1: -11.0, y1: 2.75 },
    floor: [[-4.6, -3.8], [3.0, -3.8], [3.6, -10.2], [-4.9, -10.2]],   // where people can stand (x, z)
    keepOut: [[-6, -2, -4.3, -11]],                                     // bar counter strip
    crowd: { start: 12, max: 46 },
    view: { u: 0.5, hz: 0.42, zoom: 1.0 },
    led: [0.85, 0.06, 0.03], wash: [0.55, 0.05, 0.03],
    lights: {
      ball: { x: -0.2, y: 2.45, z: -6.2 },
      spots: [ { x: -1.9, y: 2.6, z: -3.4 }, { x: 1.6, y: 2.6, z: -3.6 }, { x: -1.2, y: 2.65, z: -8.4 }, { x: 1.9, y: 2.65, z: -8.4 } ],
    },
    // v0.9 video crowd: two Flow stills from behind the booth (quiet room, busy room), three clips each.
    // The photo's own decks sit below row 556, so the view stops there (texH is the frame's full height).
    video: {
      poster: 'video/loft/quiet.jpg', W: 1280, H: 556, texH: 720, f: 950, cx: 640, cy: 248, h: 2.0, cut: 1.4,
      box: { x0: -4.5, x1: 4.5, z1: -10.5, y1: 3.0 },
      view: { u: 0.5, hz: 0.36, zoom: 1.0 },
      clips: {
        quiet_bored: 'video/loft/quiet_bored.mp4', quiet_groove: 'video/loft/quiet_groove.mp4', quiet_build: 'video/loft/quiet_build.mp4',
        busy_groove: 'video/loft/busy_groove.mp4', busy_drop: 'video/loft/busy_drop.mp4', busy_singalong: 'video/loft/busy_singalong.mp4', busy_build: 'video/loft/busy_build.mp4',
      },
      sets: {
        quiet: { poster: 'video/loft/quiet.jpg', moods: { bored: 'quiet_bored', groove: 'quiet_groove', steady: 'quiet_groove', build: 'quiet_build', drop: 'quiet_build', singalong: 'quiet_build' } },
        busy: { poster: 'video/loft/busy.jpg', moods: { groove: 'busy_groove', steady: 'busy_groove', bored: 'busy_groove', build: 'busy_build', drop: 'busy_drop', singalong: 'busy_singalong' } },
      },
      // the six little spots on the beams and the mirror ball, from the still (pixel x, y, height in m)
      // v0.11: a filmed floor-view shot the game cuts to on big drops
      cutaway: 'video/cut/loft.mp4',
      heads: [[257, 67, 2.9], [1042, 67, 2.9], [416, 160, 2.9], [869, 160, 2.9], [470, 197, 2.8], [805, 197, 2.8]],
      ball: [647, 152, 2.5],
    },
    acoustics: 'small', energyTarget: [0.25, 0.55],
  },
  box: {
    name: 'The Box', sub: 'The Depot, SE1 • main room', night: 'Saturday, 1:15am',
    plate: 'plates/box.jpg', W: 1672, H: 941, f: 650, cx: 836, cy: 470, h: 1.7,
    box: { x0: -14.5, x1: 14.5, z1: -15.8, y1: 9.5 },
    floor: [[-9.8, -2.9], [9.8, -2.9], [13.2, -15.0], [-13.2, -15.0]],
    keepOut: [],
    crowd: { start: 380, max: 520 },
    // balcony along the back wall (rail front at z -15.8, floor 3.45 m, rail top 4.5 m), worked out from the plate
    balcony: { y: 3.45, front: -15.8, z0: -16.1, z1: -17.4, x0: -8.6, x1: 9.7, n: 40, top: 4.5 },
    view: { u: 0.5, hz: 0.6, zoom: 1.0 },
    led: [1.0, 0.1, 0.05], wash: [0.7, 0.07, 0.04],
    lights: {
      // moving heads on the square truss (front and back bars), worked out from the plate at 6.2 m
      heads: [
        [520, 197, 6.0], [662, 172, 6.0], [858, 167, 6.0], [1022, 172, 6.0], [1210, 197, 6.0],
        [677, 283, 6.0], [779, 283, 6.0], [940, 283, 6.0], [1010, 283, 6.0],
      ],
      lasers: [[836, 118, 6.3]],
    },
    // v0.9: the video crowd. One Flow still from behind the booth plus mood clips that start and end on it.
    // Its own camera (worked out from the still): eye 2.1 m up behind the booth, horizon row 335.
    video: {
      poster: 'video/box/plate.jpg', W: 1280, H: 720, f: 1000, cx: 640, cy: 335, h: 2.1,
      box: { x0: -5.2, x1: 5.4, z1: -17.0, y1: 6.6 },
      view: { u: 0.5, hz: 0.3, zoom: 1.0 },
      clips: {
        groove: 'video/box/groove.mp4', steady: 'video/box/steady.mp4', drop: 'video/box/drop.mp4', build: 'video/box/build.mp4',
        bored: 'video/box/bored.mp4', wince: 'video/box/wince.mp4', singalong: 'video/box/singalong.mp4', breakdown: 'video/box/breakdown.mp4', drop2: 'video/box/drop2.mp4',
      },
      // moods with more than one take: play them in turn
      alt: { groove: ['steady', 'groove'], drop: ['drop', 'drop2'] },
      cutaway: 'video/cut/box.mp4',
      // moving heads on the truss in the still (pixel x, y, height in m)
      heads: [[395, 102, 5.2], [474, 79, 5.4], [551, 72, 5.5], [650, 76, 5.5], [754, 88, 5.5], [828, 79, 5.4], [917, 66, 5.4]],
    },
    acoustics: 'main', energyTarget: [0.6, 0.9],
  },
  field: {
    name: 'Estuary Weekender', sub: 'Main stage • Thames Estuary', night: 'Saturday, 8:20pm',
    plate: 'plates/field-sunset.jpg', plateNight: 'plates/field-night.jpg', W: 1914, H: 822, f: 1100, cx: 957, cy: 434, h: 3.0,
    box: null,
    floor: [[-16, -6], [16, -6], [60, -70], [-60, -70]],
    keepOut: [],
    crowd: { start: 1150, max: 1150, far: 5200 },
    view: { u: 0.5, hz: 0.5, zoom: 1.0 },
    led: [1.0, 0.55, 0.2], wash: [1, 1, 1],
    lights: {},
    // v0.9 video crowd: a Flow still from the stage at sunset and the same shot after dark, three clips each.
    // The stage desk in the photo sits below row 596, so the view stops there.
    video: {
      poster: 'video/fest/sunset.jpg', W: 1280, H: 596, texH: 720, f: 1000, cx: 640, cy: 220, h: 3.0, cut: 4.0,
      box: null,
      view: { u: 0.5, hz: 0.24, zoom: 1.0 },
      clips: {
        sunset_groove: 'video/fest/sunset_groove.mp4', sunset_build: 'video/fest/sunset_build.mp4', sunset_drop: 'video/fest/sunset_drop.mp4',
        night_groove: 'video/fest/night_groove.mp4', night_drop: 'video/fest/night_drop.mp4', night_singalong: 'video/fest/night_singalong.mp4', night_build: 'video/fest/night_build.mp4',
      },
      sets: {
        sunset: { poster: 'video/fest/sunset.jpg', moods: { groove: 'sunset_groove', steady: 'sunset_groove', bored: 'sunset_groove', build: 'sunset_build', drop: 'sunset_drop', singalong: 'sunset_drop' } },
        night: { poster: 'video/fest/night.jpg', moods: { groove: 'night_groove', steady: 'night_groove', bored: 'night_groove', build: 'night_build', drop: 'night_drop', singalong: 'night_singalong' } },
      },
      // the lamps on the two delay towers (pixel x, y, height in m, 1 = a tower with four heads)
      cutaway: 'video/cut/fest.mp4',
      heads: [[386, 125, 9.0, 1], [898, 125, 9.0, 1]],
    },
    acoustics: 'festival', energyTarget: [0.65, 1.0],
  },
};

// plate pixel -> world point at a given height above the floor (on the ray through that pixel)
export function pixToWorld(v, px, py, y) {
  const dy = -(py - v.cy) / v.f, dx = (px - v.cx) / v.f;
  const t = (y - v.h) / dy;
  return { x: dx * t, y, z: -t };
}
// world -> plate pixel
export function worldToPix(v, p) {
  const z = -p.z; return { x: v.cx + v.f * p.x / z, y: v.cy - v.f * (p.y - v.h) / z };
}

# register a clip onto the plate, match its colour, and ramp its first/last K frames into the exact plate,
# so every clip starts and ends on the same picture and any clip can follow any other.
import cv2, numpy as np, subprocess, sys
src, dst, K = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 6
W, H = 1280, 720
P = cv2.cvtColor(cv2.imread(sys.argv[4] if len(sys.argv) > 4 else '/tmp/ffv/plate0.jpg'), cv2.COLOR_BGR2RGB)
if P.shape[:2] != (H, W): P = cv2.resize(P, (W, H), interpolation=cv2.INTER_AREA)
raw = subprocess.run(['ffmpeg','-v','error','-i',src,'-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
F = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3); N = len(F)
a0 = cv2.cvtColor(F[0], cv2.COLOR_RGB2GRAY); pg = cv2.cvtColor(P, cv2.COLOR_RGB2GRAY)
M = np.float32([[1,0,0],[0,1,0]])
if np.abs(a0.astype(np.int16) - pg).mean() > 3:
    sift = cv2.SIFT_create(6000); k1,d1 = sift.detectAndCompute(a0,None); k2,d2 = sift.detectAndCompute(pg,None)
    mm = cv2.BFMatcher().knnMatch(d1,d2,k=2); m = [x for x,y in mm if x.distance < 0.7*y.distance]
    s = np.float32([k1[x.queryIdx].pt for x in m]); d = np.float32([k2[x.trainIdx].pt for x in m])
    M, inl = cv2.estimateAffine2D(s, d, ransacReprojThreshold=1.5)
warp = lambda f: cv2.warpAffine(f, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
w0 = warp(F[0]).astype(np.float32)
gain = (P.reshape(-1,3).mean(0) + 1) / (w0.reshape(-1,3).mean(0) + 1)
lut = [np.clip(np.arange(256) * g, 0, 255).astype(np.uint8) for g in gain]
enc = subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','24','-i','-','-an','-c:v','libx264','-preset','slow','-crf','23','-pix_fmt','yuv420p','-g','24','-movflags','+faststart',dst], stdin=subprocess.PIPE)
last = N - 1
for i in range(N - 1):          # drop the final frame: the next clip's first frame (the plate) stands in for it
    f = warp(F[i])
    for c in range(3): f[..., c] = lut[c][f[..., c]]
    a = 0.0
    if i < K: a = 1 - i / K                       # frame 0 = plate exactly
    elif i > last - 1 - K: a = (i - (last - 1 - K)) / K
    if a > 0: f = (f.astype(np.float32) * (1 - a) + P.astype(np.float32) * a).round().astype(np.uint8)
    enc.stdin.write(f.tobytes())
enc.stdin.close(); enc.wait()
print(dst, N - 1, 'frames', 'M', np.round(M, 4).tolist(), 'gain', np.round(gain, 3).tolist())

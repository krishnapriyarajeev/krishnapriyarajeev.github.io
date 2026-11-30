/* ============================================================
   AI Playground — live, in-browser computer vision
   MediaPipe Tasks Vision (object detection, pose, face mesh)
   Runs fully client-side. Camera feed never leaves the device.
   ============================================================ */
import {
  FilesetResolver,
  ObjectDetector,
  PoseLandmarker,
  FaceLandmarker,
  DrawingUtils,
} from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14";

const WASM = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm";
const MODELS = {
  object: {
    label: "EfficientDet-Lite0 · WASM",
    url: "https://storage.googleapis.com/mediapipe-models/object_detector/efficientdet_lite0/float16/1/efficientdet_lite0.tflite",
    node: "object_detector",
  },
  pose: {
    label: "BlazePose Lite · WebGL",
    url: "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",
    node: "pose_landmarker",
  },
  face: {
    label: "Face Landmarker · 468 pts",
    url: "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
    node: "face_landmarker",
  },
};

const $ = (s) => document.querySelector(s);
const el = {
  stage: $("#labStage"),
  video: $("#labVideo"),
  image: $("#labImage"),
  canvas: $("#labCanvas"),
  status: $("#labStatus"),
  statusText: $("#labStatusText"),
  badge: $("#labBadge"),
  camBtn: $("#labCamBtn"),
  file: $("#labFile"),
  modes: $("#labModes"),
  model: $("#labModel"),
  logLive: $("#labLogLive"),
  log: $("#labLog"),
  mFps: $("#mFps"),
  mLatency: $("#mLatency"),
  mCount: $("#mCount"),
};

if (el.stage) initLab();

function initLab() {
  const ctx = el.canvas.getContext("2d");
  const draw = new (DrawingUtils)(ctx);

  let vision = null;
  const detectors = {}; // key: `${mode}:${runningMode}`
  let mode = "object";
  let source = null; // 'video' | 'image'
  let stream = null;
  let raf = null;
  let lastVideoTime = -1;
  let busy = false;

  // FPS + log throttling
  let frames = 0, fpsClock = performance.now(), lastLog = 0;

  /* ---------------- status + logging ---------------- */
  function status(text, isError) {
    if (!text) { el.status.classList.add("is-hidden"); return; }
    el.status.classList.remove("is-hidden");
    el.status.classList.toggle("is-error", !!isError);
    el.statusText.textContent = text;
    el.status.querySelector(".lab__status-icon").textContent = isError ? "⚠️" : "⚡";
  }
  function setLive(on) {
    el.logLive.textContent = on ? "● live" : "idle";
    el.logLive.classList.toggle("is-live", on);
    el.camBtn.classList.toggle("is-live", on && source === "video");
  }
  function ts() {
    const d = new Date();
    return d.toTimeString().slice(0, 8) + "." + String(d.getMilliseconds()).padStart(3, "0");
  }
  function log(level, msg) {
    const line = document.createElement("div");
    line.className = "lab__log-line";
    line.innerHTML = `<span class="lab__log-t">[${ts()}]</span> <span class="lvl-${level.toLowerCase()}">CVSEVENT ${level}</span> ${msg}`;
    el.log.appendChild(line);
    while (el.log.children.length > 40) el.log.removeChild(el.log.firstChild);
    el.log.scrollTop = el.log.scrollHeight;
  }

  /* ---------------- model loading ---------------- */
  async function ensureVision() {
    if (vision) return vision;
    status("Loading MediaPipe runtime…");
    vision = await FilesetResolver.forVisionTasks(WASM);
    return vision;
  }

  async function getDetector(m, runningMode) {
    const key = `${m}:${runningMode}`;
    if (detectors[key]) return detectors[key];
    await ensureVision();
    status(`Loading ${MODELS[m].label.split(" · ")[0]} model…`);
    const base = { modelAssetPath: MODELS[m].url };
    const make = async (delegate) => {
      const opts = { baseOptions: { ...base, delegate }, runningMode };
      if (m === "object") return ObjectDetector.createFromOptions(vision, { ...opts, scoreThreshold: 0.45, maxResults: 10 });
      if (m === "pose") return PoseLandmarker.createFromOptions(vision, { ...opts, numPoses: 2 });
      return FaceLandmarker.createFromOptions(vision, { ...opts, numFaces: 1, outputFaceBlendshapes: false });
    };
    let det;
    try { det = await make("GPU"); }
    catch { det = await make("CPU"); }
    detectors[key] = det;
    return det;
  }

  /* ---------------- sizing ---------------- */
  function fitStage(sw, sh) {
    if (!sw || !sh) return;
    el.stage.style.aspectRatio = `${sw} / ${sh}`;
    el.canvas.width = sw;
    el.canvas.height = sh;
  }

  /* ---------------- drawing ---------------- */
  function clear() { ctx.clearRect(0, 0, el.canvas.width, el.canvas.height); }

  function drawObjects(res) {
    const dets = res.detections || [];
    ctx.lineWidth = Math.max(2, el.canvas.width / 320);
    ctx.font = `${Math.max(13, el.canvas.width / 45)}px 'JetBrains Mono', monospace`;
    ctx.textBaseline = "top";
    dets.forEach((d) => {
      const b = d.boundingBox;
      const c = d.categories[0];
      const hue = (hashStr(c.categoryName) % 360);
      const color = `hsl(${hue} 90% 65%)`;
      ctx.strokeStyle = color;
      ctx.strokeRect(b.originX, b.originY, b.width, b.height);
      const label = `${c.categoryName} ${(c.score * 100) | 0}%`;
      const pad = 6;
      const tw = ctx.measureText(label).width + pad * 2;
      const th = parseInt(ctx.font) + pad;
      ctx.fillStyle = color;
      ctx.fillRect(b.originX, Math.max(0, b.originY - th), tw, th);
      ctx.fillStyle = "#04050d";
      ctx.fillText(label, b.originX + pad, Math.max(0, b.originY - th) + pad / 2);
    });
    return dets.length;
  }

  function drawPose(res) {
    const all = res.landmarks || [];
    all.forEach((lm) => {
      draw.drawConnectors(lm, PoseLandmarker.POSE_CONNECTIONS, { color: "rgba(0,210,255,0.85)", lineWidth: Math.max(2, el.canvas.width / 360) });
      draw.drawLandmarks(lm, { color: "#ff6b9d", fillColor: "#ff6b9d", radius: Math.max(2.5, el.canvas.width / 240) });
    });
    return all.length;
  }

  function drawFace(res) {
    const faces = res.faceLandmarks || [];
    const lw = Math.max(0.8, el.canvas.width / 900);
    faces.forEach((lm) => {
      draw.drawConnectors(lm, FaceLandmarker.FACE_LANDMARKS_TESSELATION, { color: "rgba(108,92,231,0.35)", lineWidth: lw });
      draw.drawConnectors(lm, FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE, { color: "#00d2ff", lineWidth: lw * 2 });
      draw.drawConnectors(lm, FaceLandmarker.FACE_LANDMARKS_LEFT_EYE, { color: "#00d2ff", lineWidth: lw * 2 });
      draw.drawConnectors(lm, FaceLandmarker.FACE_LANDMARKS_FACE_OVAL, { color: "#ff6b9d", lineWidth: lw * 2 });
      draw.drawConnectors(lm, FaceLandmarker.FACE_LANDMARKS_LIPS, { color: "#ff6b9d", lineWidth: lw * 2 });
    });
    return faces.length;
  }

  function render(res) {
    clear();
    if (mode === "object") return drawObjects(res);
    if (mode === "pose") return drawPose(res);
    return drawFace(res);
  }

  /* ---------------- metrics ---------------- */
  function updateMetrics(latencyMs, count) {
    el.mLatency.innerHTML = `${Math.round(latencyMs)}<small>ms</small>`;
    el.mCount.textContent = count;
    frames++;
    const now = performance.now();
    if (now - fpsClock >= 500) {
      el.mFps.textContent = Math.round((frames * 1000) / (now - fpsClock));
      frames = 0; fpsClock = now;
    }
  }
  function resetMetrics() {
    el.mFps.textContent = "0"; el.mLatency.innerHTML = "0<small>ms</small>"; el.mCount.textContent = "0";
  }

  function maybeLog(count, latency) {
    const now = performance.now();
    if (now - lastLog < 700) return;
    lastLog = now;
    const noun = mode === "object" ? "objects" : mode === "pose" ? "poses" : "faces";
    log("INFO", `node=${MODELS[mode].node} ${noun}=${count} latency=${Math.round(latency)}ms`);
  }

  /* ---------------- run loops ---------------- */
  async function loopVideo() {
    if (source !== "video") return;
    const v = el.video;
    if (v.readyState >= 2 && v.currentTime !== lastVideoTime && !busy) {
      lastVideoTime = v.currentTime;
      busy = true;
      try {
        const det = await getDetector(mode, "VIDEO");
        status(null);
        const t0 = performance.now();
        const res = det.detectForVideo(v, performance.now());
        const dt = performance.now() - t0;
        const count = render(res);
        updateMetrics(dt, count);
        maybeLog(count, dt);
      } catch (e) {
        console.error(e);
      } finally { busy = false; }
    }
    raf = requestAnimationFrame(loopVideo);
  }

  async function runImage() {
    if (source !== "image") return;
    try {
      const det = await getDetector(mode, "IMAGE");
      status(null);
      const t0 = performance.now();
      const res = det.detect(el.image);
      const dt = performance.now() - t0;
      const count = render(res);
      el.mLatency.innerHTML = `${Math.round(dt)}<small>ms</small>`;
      el.mCount.textContent = count;
      el.mFps.textContent = "—";
      log("INFO", `node=${MODELS[mode].node} source=image ${count} result(s) latency=${Math.round(dt)}ms`);
    } catch (e) {
      console.error(e);
      status("Could not run the model on that image.", true);
    }
  }

  /* ---------------- camera ---------------- */
  async function startCamera() {
    if (source === "video") { stopCamera(); return; }
    if (!navigator.mediaDevices?.getUserMedia) {
      status("Your browser doesn't expose a camera API. Try uploading an image instead.", true);
      return;
    }
    try {
      stopImage();
      status("Requesting camera permission…");
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } } });
      el.video.srcObject = stream;
      el.video.hidden = false;
      el.image.hidden = true;
      if (el.video.readyState < 1) {
        await new Promise((res) => el.video.addEventListener("loadedmetadata", res, { once: true }));
      }
      await el.video.play();
      fitStage(el.video.videoWidth || 1280, el.video.videoHeight || 720);
      source = "video";
      lastVideoTime = -1;
      el.camBtn.lastChild.textContent = " Stop camera";
      el.badge.hidden = false;
      el.badge.textContent = MODELS[mode].label;
      setLive(true);
      log("ENTRY", `node=${MODELS[mode].node} source=webcam res=${el.video.videoWidth}x${el.video.videoHeight}`);
      loopVideo();
    } catch (e) {
      console.error(e);
      status("Camera access was blocked. Allow it in your browser, or upload an image.", true);
    }
  }

  function stopCamera() {
    if (raf) cancelAnimationFrame(raf), (raf = null);
    if (stream) { stream.getTracks().forEach((t) => t.stop()); stream = null; }
    el.video.srcObject = null;
    el.video.hidden = true;
    source = null;
    clear();
    resetMetrics();
    setLive(false);
    el.badge.hidden = true;
    el.camBtn.lastChild.textContent = " Start camera";
    log("EXIT", `node=${MODELS[mode].node} session closed`);
    status("Pick a task, then start your camera or upload an image.");
  }

  function stopImage() {
    el.image.hidden = true;
    el.image.removeAttribute("src");
  }

  /* ---------------- file upload ---------------- */
  function handleFile(file) {
    if (!file) return;
    stopCamera();
    const url = URL.createObjectURL(file);
    el.image.onload = () => {
      fitStage(el.image.naturalWidth, el.image.naturalHeight);
      el.image.hidden = false;
      el.video.hidden = true;
      source = "image";
      el.badge.hidden = false;
      el.badge.textContent = MODELS[mode].label;
      setLive(true);
      log("ENTRY", `node=${MODELS[mode].node} source=upload res=${el.image.naturalWidth}x${el.image.naturalHeight}`);
      runImage();
      URL.revokeObjectURL(url);
    };
    el.image.onerror = () => status("That file couldn't be loaded as an image.", true);
    el.image.src = url;
  }

  /* ---------------- mode switching ---------------- */
  async function setMode(m) {
    if (m === mode) return;
    mode = m;
    [...el.modes.children].forEach((b) => {
      const on = b.dataset.mode === m;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on);
    });
    el.model.textContent = MODELS[m].label;
    if (el.badge && !el.badge.hidden) el.badge.textContent = MODELS[m].label;
    clear();
    el.mCount.textContent = "0";
    if (source === "image") runImage();
    // video loop picks up the new mode automatically
  }

  /* ---------------- wire up ---------------- */
  el.modes.addEventListener("click", (e) => {
    const b = e.target.closest(".lab__mode");
    if (b) setMode(b.dataset.mode);
  });
  el.camBtn.addEventListener("click", startCamera);
  el.file.addEventListener("change", (e) => handleFile(e.target.files[0]));
  window.addEventListener("beforeunload", () => { if (stream) stream.getTracks().forEach((t) => t.stop()); });

  // Pause the camera loop when the section scrolls out of view (saves battery)
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting && source === "video" && raf) { cancelAnimationFrame(raf); raf = null; }
      else if (en.isIntersecting && source === "video" && !raf) { loopVideo(); }
    });
  }, { threshold: 0.05 });
  io.observe(el.stage);

  el.model.textContent = MODELS[mode].label;
}

function hashStr(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

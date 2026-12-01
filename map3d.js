import * as THREE from "./assets/three.module.js";

const canvas = document.querySelector("#terrain-canvas");
const wrapper = canvas?.parentElement;
const loading = document.querySelector("#map-loading");
const locateButton = document.querySelector("#locate-button");
const resetButton = document.querySelector("#map-reset");
const positionChip = document.querySelector("#position-chip");
const mapStatus = document.querySelector("#map-status");

if (canvas && wrapper) {
  const motionAllowed = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "low-power" });
  } catch {
    loading.textContent = "Thiết bị này chưa bật hỗ trợ đồ họa 3D.";
    loading.classList.add("map-error");
  }

  if (renderer) {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#142920");
    scene.fog = new THREE.FogExp2("#142920", 0.023);

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 180);
    let cameraYaw = Math.PI / 4;
    let cameraRadius = 26;
    const target = new THREE.Vector3(0, 1.2, 0);
    const updateCamera = () => {
      camera.position.set(
        target.x + Math.sin(cameraYaw) * cameraRadius,
        target.y + cameraRadius * 0.68,
        target.z + Math.cos(cameraYaw) * cameraRadius
      );
      camera.lookAt(target);
    };
    updateCamera();

    scene.add(new THREE.HemisphereLight("#dce9c0", "#14231c", 2.2));
    const sunlight = new THREE.DirectionalLight("#ffe2a2", 2.3);
    sunlight.position.set(-8, 16, 9);
    scene.add(sunlight);

    const terrainSize = 23;
    const divisions = 90;
    const terrainGeometry = new THREE.PlaneGeometry(terrainSize, terrainSize, divisions, divisions);
    terrainGeometry.rotateX(-Math.PI / 2);
    const positions = terrainGeometry.attributes.position;
    const colors = [];
    const low = new THREE.Color("#344e32");
    const high = new THREE.Color("#9a9b61");
    const terrainHeight = (x, z) => (
      Math.sin(x * 0.53 + Math.cos(z * 0.27)) * 0.62
      + Math.cos(z * 0.66 - x * 0.18) * 0.48
      + Math.sin((x + z) * 0.3) * 0.32
    );
    for (let i = 0; i < positions.count; i += 1) {
      const x = positions.getX(i);
      const z = positions.getZ(i);
      const y = terrainHeight(x, z);
      positions.setY(i, y);
      const shade = THREE.MathUtils.clamp((y + 1.35) / 3.2, 0, 0.85);
      const color = low.clone().lerp(high, shade);
      colors.push(color.r, color.g, color.b);
    }
    terrainGeometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    terrainGeometry.computeVertexNormals();
    const terrain = new THREE.Mesh(
      terrainGeometry,
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.98, flatShading: true })
    );
    terrain.position.y = -0.24;
    scene.add(terrain);

    const grid = new THREE.GridHelper(terrainSize, 20, "#889774", "#819271");
    grid.position.y = -0.55;
    const gridMaterial = Array.isArray(grid.material) ? grid.material : [grid.material];
    gridMaterial.forEach((material) => {
      material.transparent = true;
      material.opacity = 0.11;
    });
    scene.add(grid);

    const rng = (() => {
      let seed = 24681357;
      return () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
    })();

    const treeMaterial = new THREE.MeshStandardMaterial({ color: "#2e5838", roughness: 1, flatShading: true });
    const darkTreeMaterial = new THREE.MeshStandardMaterial({ color: "#1d3e2b", roughness: 1, flatShading: true });
    const trunkMaterial = new THREE.MeshStandardMaterial({ color: "#695139", roughness: 1, flatShading: true });
    const treeRoot = new THREE.Group();
    scene.add(treeRoot);

    for (let i = 0; i < 105; i += 1) {
      const x = (rng() - 0.5) * 24;
      const z = (rng() - 0.5) * 24;
      if (Math.abs(x) < 3 && Math.abs(z) < 4.2) continue;
      const scale = 0.55 + rng() * 0.9;
      const y = terrainHeight(x, z);
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.07 * scale, 0.13 * scale, 1.0 * scale, 5), trunkMaterial);
      trunk.position.y = 0.5 * scale;
      tree.add(trunk);
      const crown = new THREE.Mesh(
        new THREE.ConeGeometry(0.62 * scale, 1.9 * scale, 6, 1),
        rng() > 0.45 ? treeMaterial : darkTreeMaterial
      );
      crown.position.y = 1.65 * scale;
      crown.rotation.y = rng() * Math.PI;
      tree.add(crown);
      tree.position.set(x, y, z);
      tree.rotation.z = (rng() - 0.5) * 0.13;
      treeRoot.add(tree);
    }

    const trailPoints = [
      new THREE.Vector3(-1.5, terrainHeight(-1.5, 5.7) + 0.08, 5.7),
      new THREE.Vector3(-0.5, terrainHeight(-0.5, 4.5) + 0.08, 4.5),
      new THREE.Vector3(1.3, terrainHeight(1.3, 3.0) + 0.08, 3.0),
      new THREE.Vector3(0.8, terrainHeight(0.8, 1.1) + 0.08, 1.1),
      new THREE.Vector3(-1.6, terrainHeight(-1.6, -0.4) + 0.08, -0.4),
      new THREE.Vector3(-0.4, terrainHeight(-0.4, -2.3) + 0.08, -2.3),
      new THREE.Vector3(2.2, terrainHeight(2.2, -3.8) + 0.08, -3.8),
      new THREE.Vector3(3.0, terrainHeight(3.0, -5.5) + 0.08, -5.5)
    ];
    const trailCurve = new THREE.CatmullRomCurve3(trailPoints);
    const trail = new THREE.Mesh(
      new THREE.TubeGeometry(trailCurve, 160, 0.075, 6, false),
      new THREE.MeshStandardMaterial({ color: "#d5bd7a", emissive: "#675632", emissiveIntensity: 0.32 })
    );
    scene.add(trail);

    const pointMaterial = new THREE.MeshStandardMaterial({ color: "#dce6b2", emissive: "#637751", emissiveIntensity: 0.75 });
    const routePoint = (point, name) => {
      const marker = new THREE.Group();
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.65, 6), pointMaterial);
      stem.position.y = 0.37;
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), pointMaterial);
      bead.position.y = 0.76;
      marker.add(stem, bead);
      marker.position.set(point.x, point.y, point.z);
      marker.userData.name = name;
      scene.add(marker);
      return marker;
    };
    routePoint(trailPoints[0], "ĐIỂM TẬP KẾT · MINH HỌA");
    routePoint(trailPoints[3], "ĐIỂM NGHỈ · MINH HỌA");
    routePoint(trailPoints[trailPoints.length - 1], "ĐIỂM CUỐI · MINH HỌA");

    const avatar = new THREE.Group();
    scene.add(avatar);
    const bodyMaterial = new THREE.MeshStandardMaterial({ color: "#d27643", roughness: 0.8 });
    const skinMaterial = new THREE.MeshStandardMaterial({ color: "#c68d69", roughness: 1 });
    const darkMaterial = new THREE.MeshStandardMaterial({ color: "#25322a", roughness: 1 });
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.38, 3, 7), bodyMaterial);
    torso.position.y = 0.82;
    avatar.add(torso);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), skinMaterial);
    head.position.y = 1.39;
    avatar.add(head);
    const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.43, 0.22), new THREE.MeshStandardMaterial({ color: "#857a4c" }));
    backpack.position.set(0, 0.96, -0.24);
    avatar.add(backpack);
    const legs = [];
    for (const side of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.055, 0.54, 7), darkMaterial);
      leg.position.set(side * 0.12, 0.32, 0);
      avatar.add(leg);
      legs.push(leg);
    }
    const markerGlow = new THREE.Mesh(
      new THREE.RingGeometry(0.32, 0.47, 28),
      new THREE.MeshBasicMaterial({ color: "#e69862", side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    );
    markerGlow.rotation.x = -Math.PI / 2;
    markerGlow.position.y = 0.06;
    const gpsMarker = new THREE.Group();
    gpsMarker.add(markerGlow);
    const gpsStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 0.75, 8),
      new THREE.MeshStandardMaterial({ color: "#e58f59", emissive: "#70412b", emissiveIntensity: 0.5 })
    );
    gpsStem.position.y = 0.48;
    gpsMarker.add(gpsStem);
    gpsMarker.visible = false;
    scene.add(gpsMarker);

    const resize = () => {
      const rect = wrapper.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(rect.width, rect.height, false);
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
    };
    new ResizeObserver(resize).observe(wrapper);
    resize();
    loading.hidden = true;
    mapStatus.textContent = "CẢNH 3D MINH HỌA · DỮ LIỆU ĐỊA HÌNH KHÔNG THEO TỶ LỆ";

    let pointerId = null;
    let previousX = 0;
    let previousY = 0;
    canvas.addEventListener("pointerdown", (event) => {
      pointerId = event.pointerId;
      previousX = event.clientX;
      previousY = event.clientY;
      canvas.setPointerCapture(pointerId);
      canvas.classList.add("dragging");
    });
    canvas.addEventListener("pointermove", (event) => {
      if (pointerId !== event.pointerId) return;
      const dx = event.clientX - previousX;
      const dy = event.clientY - previousY;
      previousX = event.clientX;
      previousY = event.clientY;
      cameraYaw -= dx * 0.006;
      cameraRadius = THREE.MathUtils.clamp(cameraRadius + dy * 0.025, 18, 38);
      updateCamera();
    });
    const endDrag = () => {
      pointerId = null;
      canvas.classList.remove("dragging");
    };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);
    canvas.addEventListener("wheel", (event) => {
      event.preventDefault();
      cameraRadius = THREE.MathUtils.clamp(cameraRadius + event.deltaY * 0.018, 18, 38);
      updateCamera();
    }, { passive: false });

    resetButton?.addEventListener("click", () => {
      cameraYaw = Math.PI / 4;
      cameraRadius = 26;
      updateCamera();
    });

    let gpsWatchId = null;
    locateButton?.addEventListener("click", () => {
      if (!navigator.geolocation) {
        positionChip.textContent = "Thiết bị/trình duyệt này không hỗ trợ lấy GPS.";
        return;
      }
      if (!window.isSecureContext) {
        positionChip.textContent = "GPS bị chặn trên HTTP nội bộ. Cần HTTPS có chứng chỉ được tin cậy.";
        mapStatus.textContent = "KHÔNG THỂ LẤY GPS TRÊN KẾT NỐI HTTP NÀY";
        return;
      }
      if (gpsWatchId !== null) {
        navigator.geolocation.clearWatch(gpsWatchId);
        gpsWatchId = null;
        locateButton.disabled = false;
        locateButton.querySelector("span").textContent = "Vị trí của tôi";
        positionChip.textContent = "Đã dừng theo dõi GPS.";
        mapStatus.textContent = "MÔ HÌNH MINH HỌA · GPS ĐÃ DỪNG";
        return;
      }
      locateButton.disabled = true;
      positionChip.textContent = "Đang chờ quyền vị trí và tín hiệu GPS…";
      gpsWatchId = navigator.geolocation.watchPosition((position) => {
        const { latitude, longitude, accuracy } = position.coords;
        // Project relative to the park's approximate center for visualization only.
        const x = THREE.MathUtils.clamp(
          (longitude - 107.14) * 75,
          -7.5,
          7.5
        );
        const z = THREE.MathUtils.clamp(
          (12.02 - latitude) * 75,
          -7.5,
          7.5
        );
        const y = terrainHeight(x, z);
        gpsMarker.position.set(x, y, z);
        gpsMarker.visible = true;
        avatar.position.set(x, y + 0.06, z);
        positionChip.textContent = `${latitude.toFixed(5)}° N · ${longitude.toFixed(5)}° E · ±${Math.round(accuracy)} m`;
        mapStatus.textContent = "GPS ĐANG THEO DÕI · VỊ TRÍ CHIẾU TƯƠNG ĐỐI";
        locateButton.querySelector("span").textContent = "Dừng GPS";
        locateButton.disabled = false;
        target.set(x, y + 0.7, z);
        updateCamera();
        window.dispatchEvent(new CustomEvent("trekking-location", {
          detail: { latitude, longitude, accuracy }
        }));
      }, (error) => {
        const messages = {
          1: "Bạn chưa cấp quyền vị trí cho trình duyệt.",
          2: "Chưa nhận được vị trí. Thử lại ở nơi thoáng trời.",
          3: "Hết thời gian chờ GPS. Hãy thử lại."
        };
        positionChip.textContent = messages[error.code] || "Không lấy được vị trí GPS.";
        gpsWatchId = null;
        locateButton.disabled = false;
      }, { enableHighAccuracy: true, timeout: 20000, maximumAge: 5000 });
    });

    let animationFrame = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      animationFrame = requestAnimationFrame(animate);
      const elapsed = motionAllowed ? clock.getElapsedTime() : 0;
      const phase = (elapsed * 0.055) % 1;
      const point = trailCurve.getPointAt(phase);
      const tangent = trailCurve.getTangentAt(phase);
      if (gpsWatchId === null) {
        avatar.position.set(point.x, point.y + 0.06 + Math.abs(Math.sin(elapsed * 6)) * 0.035, point.z);
        avatar.rotation.y = Math.atan2(tangent.x, tangent.z);
        legs[0].rotation.x = motionAllowed ? Math.sin(elapsed * 6) * 0.48 : 0;
        legs[1].rotation.x = motionAllowed ? Math.sin(elapsed * 6 + Math.PI) * 0.48 : 0;
      } else if (motionAllowed) {
        legs[0].rotation.x = Math.sin(elapsed * 6) * 0.2;
        legs[1].rotation.x = Math.sin(elapsed * 6 + Math.PI) * 0.2;
      }
      gpsMarker.children[0].material.opacity = 0.58 + Math.sin(elapsed * 3) * 0.3;
      renderer.render(scene, camera);
    };
    animate();
    window.addEventListener("pagehide", () => cancelAnimationFrame(animationFrame), { once: true });
  }
}

const packInputs = [...document.querySelectorAll("[data-pack]")];
const challengeInputs = [...document.querySelectorAll("[data-challenge]")];
const loadChecks = (key, inputs, counter, label) => {
  let checked = {};
  try {
    checked = JSON.parse(localStorage.getItem(key) || "{}");
  } catch {
    checked = {};
  }
  inputs.forEach((input) => {
    input.checked = Boolean(checked[input.dataset[key === "bgm-packing" ? "pack" : "challenge"]]);
    input.addEventListener("change", () => {
      checked[input.dataset[key === "bgm-packing" ? "pack" : "challenge"]] = input.checked;
      try {
        localStorage.setItem(key, JSON.stringify(checked));
      } catch {
        // Keep the current session usable when storage is disabled.
      }
      update();
    });
  });
  const update = () => {
    const count = inputs.filter((input) => input.checked).length;
    if (counter) counter.textContent = `${count} / ${inputs.length}${label}`;
    if (key === "bgm-challenges") {
      const fill = document.querySelector("#challenge-meter-fill");
      if (fill) fill.style.width = `${inputs.length ? (count / inputs.length) * 100 : 0}%`;
    }
  };
  update();
};

loadChecks("bgm-packing", packInputs, document.querySelector("#packing-count"), " đã sẵn sàng");
loadChecks("bgm-challenges", challengeInputs, document.querySelector("#challenge-count"), "");

document.querySelector("#reset-packing")?.addEventListener("click", () => {
  packInputs.forEach((input) => {
    input.checked = false;
    input.dispatchEvent(new Event("change", { bubbles: true }));
  });
});

document.querySelectorAll("[data-jump-map]").forEach((button) => {
  button.addEventListener("click", () => document.querySelector("#map3d")?.scrollIntoView({ behavior: "smooth" }));
});
document.querySelectorAll("[data-jump-challenges]").forEach((button) => {
  button.addEventListener("click", () => document.querySelector("#challenges")?.scrollIntoView({ behavior: "smooth" }));
});

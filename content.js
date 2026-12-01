
(() => {

  if (!document.contentType?.startsWith("image/")) return;

  const img = document.querySelector("img");
  if (!img) return;

  console.log("[Image Viewer Controls] initialized");

  let scale = 1;
  let rotation = 0;
  let x = 0;
  let y = 0;

  let dragging = false;
  let startX = 0;
  let startY = 0;

  img.style.transformOrigin = "center center";
  img.style.transition = "none";

  function update() {
    img.style.transform =
      `translate(${x}px, ${y}px) rotate(${rotation}deg) scale(${scale})`;

    zoomLabel.textContent = `${Math.round(scale * 100)}%`;
  }

  function reset() {
    scale = 1;
    rotation = 0;
    x = 0;
    y = 0;
    update();
  }

  function zoom(delta) {
    scale = Math.min(10, Math.max(0.1, scale + delta));
    update();
  }

  function rotate(degrees) {
    rotation += degrees;
    update();
  }

  const panel = document.createElement("div");

  panel.id = "image-viewer-controls";
  panel.innerHTML = `
    <button data-action="left" title="左に90°回転">↶</button>
    <button data-action="right" title="右に90°回転">↷</button>
    <button data-action="minus" title="縮小">−</button>
    <span id="image-viewer-zoom">100%</span>
    <button data-action="plus" title="拡大">+</button>
    <button data-action="reset" title="リセット">Reset</button>
  `;

  const style = document.createElement("style");

  style.textContent = `
    #image-viewer-controls {
      position: fixed;
      top: 16px;
      left: 16px;
      z-index: 2147483647;

      display: flex;
      align-items: center;
      gap: 6px;

      padding: 8px;
      border-radius: 12px;

      background: rgba(30, 30, 30, 0.88);
      color: white;
      font-family: sans-serif;

      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }

    #image-viewer-controls button {
      border: none;
      border-radius: 8px;
      padding: 8px 12px;

      background: #444;
      color: white;
      font-size: 16px;

      cursor: pointer;
    }

    #image-viewer-controls button:hover {
      background: #666;
    }

    #image-viewer-zoom {
      min-width: 50px;
      text-align: center;
      font-size: 13px;
    }
  `;

  document.head.appendChild(style);
  document.body.appendChild(panel);

  const zoomLabel = document.getElementById("image-viewer-zoom");

  panel.addEventListener("click", (event) => {
    const action = event.target.dataset.action;
    if (!action) return;

    switch (action) {
      case "left":
        rotate(-90);
        break;
      case "right":
        rotate(90);
        break;
      case "minus":
        zoom(-0.1);
        break;
      case "plus":
        zoom(0.1);
        break;
      case "reset":
        reset();
        break;
    }
  });

  document.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      zoom(event.deltaY < 0 ? 0.1 : -0.1);
    },
    { passive: false }
  );

  img.style.cursor = "grab";

  img.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;

    dragging = true;
    startX = event.clientX - x;
    startY = event.clientY - y;

    img.style.cursor = "grabbing";
    img.setPointerCapture(event.pointerId);
  });

  img.addEventListener("pointermove", (event) => {
    if (!dragging) return;

    x = event.clientX - startX;
    y = event.clientY - startY;

    update();
  });

  img.addEventListener("pointerup", () => {
    dragging = false;
    img.style.cursor = "grab";
  });

  img.addEventListener("pointercancel", () => {
    dragging = false;
    img.style.cursor = "grab";
  });

 
  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.altKey || event.metaKey) return;

    switch (event.key) {
      case "r":
      case "R":
        rotate(event.shiftKey ? -90 : 90);
        break;

      case "+":
      case "=":
        zoom(0.1);
        break;

      case "-":
        zoom(-0.1);
        break;

      case "0":
        reset();
        break;
    }
  });

  update();
})();

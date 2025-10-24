// Presentation state
let currentSlide = 1
const totalSlides = 12

// Get elements
const slides = document.querySelectorAll(".slide")
const currentSlideEl = document.getElementById("current-slide")
const totalSlidesEl = document.getElementById("total-slides")
const fullscreenBtn = document.getElementById("fullscreen-btn")
const presentationContainer = document.getElementById("presentation-container")

// Initialize
totalSlidesEl.textContent = totalSlides

// Navigation function
function goToSlide(slideNumber) {
  if (slideNumber < 1 || slideNumber > totalSlides) return

  // Remove active class from all slides
  slides.forEach((slide) => {
    slide.classList.remove("active", "prev")
  })

  // Add active class to current slide
  const targetSlide = document.querySelector(`[data-slide="${slideNumber}"]`)
  targetSlide.classList.add("active")

  // Add prev class to previous slides
  slides.forEach((slide) => {
    const slideNum = Number.parseInt(slide.getAttribute("data-slide"))
    if (slideNum < slideNumber) {
      slide.classList.add("prev")
    }
  })

  currentSlide = slideNumber
  currentSlideEl.textContent = currentSlide

  // Initialize canvas demos if on those slides
  if (currentSlide === 6) {
    drawBresenhamLine()
  } else if (currentSlide === 7) {
    drawBresenhamCircle()
  }
}

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase()

  if (key === "d" || key === "arrowright") {
    // Next slide
    if (currentSlide < totalSlides) {
      goToSlide(currentSlide + 1)
    }
  } else if (key === "a" || key === "arrowleft") {
    // Previous slide
    if (currentSlide > 1) {
      goToSlide(currentSlide - 1)
    }
  } else if (key === "f") {
    // Toggle fullscreen
    toggleFullscreen()
  }
})

// Fullscreen functionality
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    presentationContainer.requestFullscreen().catch((err) => {
      console.log("Error attempting to enable fullscreen:", err)
    })
  } else {
    document.exitFullscreen()
  }
}

fullscreenBtn.addEventListener("click", toggleFullscreen)

// Update fullscreen button on fullscreen change
document.addEventListener("fullscreenchange", () => {
  if (document.fullscreenElement) {
    fullscreenBtn.textContent = "⛶"
  } else {
    fullscreenBtn.textContent = "⛶"
  }
})

// Bresenham Line Algorithm Demo
function drawBresenhamLine() {
  const canvas = document.getElementById("bresenham-canvas")
  if (!canvas) return

  const ctx = canvas.getContext("2d")
  const pixelSize = 8

  // Clear canvas
  ctx.fillStyle = "#000"
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // Draw grid
  ctx.strokeStyle = "rgba(0, 255, 0, 0.1)"
  ctx.lineWidth = 1
  for (let x = 0; x < canvas.width; x += pixelSize) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, canvas.height)
    ctx.stroke()
  }
  for (let y = 0; y < canvas.height; y += pixelSize) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(canvas.width, y)
    ctx.stroke()
  }

  // Bresenham's line algorithm
  function plotPixel(x, y) {
    ctx.fillStyle = "#00ff00"
    ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize - 1, pixelSize - 1)
  }

  function bresenhamLine(x0, y0, x1, y1) {
    const dx = Math.abs(x1 - x0)
    const dy = Math.abs(y1 - y0)
    const sx = x0 < x1 ? 1 : -1
    const sy = y0 < y1 ? 1 : -1
    let err = dx - dy

    while (true) {
      plotPixel(x0, y0)

      if (x0 === x1 && y0 === y1) break

      const e2 = 2 * err
      if (e2 > -dy) {
        err -= dy
        x0 += sx
      }
      if (e2 < dx) {
        err += dx
        y0 += sy
      }
    }
  }

  // Draw multiple lines
  bresenhamLine(5, 5, 45, 20)
  bresenhamLine(5, 10, 30, 5)
  bresenhamLine(10, 15, 40, 22)
}

// Bresenham Circle Algorithm Demo
function drawBresenhamCircle() {
  const canvas = document.getElementById("circle-canvas")
  if (!canvas) return

  const ctx = canvas.getContext("2d")
  const pixelSize = 4

  // Clear canvas
  ctx.fillStyle = "#000"
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // Draw grid
  ctx.strokeStyle = "rgba(0, 255, 0, 0.1)"
  ctx.lineWidth = 1
  for (let x = 0; x < canvas.width; x += pixelSize) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, canvas.height)
    ctx.stroke()
  }
  for (let y = 0; y < canvas.height; y += pixelSize) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(canvas.width, y)
    ctx.stroke()
  }

  // Bresenham's circle algorithm
  function plotPixel(x, y) {
    ctx.fillStyle = "#00ff00"
    ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize - 1, pixelSize - 1)
  }

  function plotCirclePoints(xc, yc, x, y) {
    plotPixel(xc + x, yc + y)
    plotPixel(xc - x, yc + y)
    plotPixel(xc + x, yc - y)
    plotPixel(xc - x, yc - y)
    plotPixel(xc + y, yc + x)
    plotPixel(xc - y, yc + x)
    plotPixel(xc + y, yc - x)
    plotPixel(xc - y, yc - x)
  }

  function bresenhamCircle(xc, yc, r) {
    let x = 0
    let y = r
    let d = 3 - 2 * r

    plotCirclePoints(xc, yc, x, y)

    while (y >= x) {
      x++

      if (d > 0) {
        y--
        d = d + 4 * (x - y) + 10
      } else {
        d = d + 4 * x + 6
      }

      plotCirclePoints(xc, yc, x, y)
    }
  }

  // Draw circles
  bresenhamCircle(50, 25, 15)
  bresenhamCircle(30, 25, 8)
  bresenhamCircle(70, 25, 10)
}

// Initialize first slide
goToSlide(1)

// Add pixel effect on mouse move
document.addEventListener("mousemove", (e) => {
  const x = e.clientX
  const y = e.clientY

  // Create pixel trail effect occasionally
  if (Math.random() > 0.95) {
    const pixel = document.createElement("div")
    pixel.style.position = "fixed"
    pixel.style.left = x + "px"
    pixel.style.top = y + "px"
    pixel.style.width = "4px"
    pixel.style.height = "4px"
    pixel.style.background = "#00ff00"
    pixel.style.pointerEvents = "none"
    pixel.style.zIndex = "9999"
    pixel.style.opacity = "0.5"
    document.body.appendChild(pixel)

    setTimeout(() => {
      pixel.remove()
    }, 500)
  }
})

console.log("[v0] Presentación de Informática Gráfica cargada")
console.log("[v0] Controles: D = siguiente, A = anterior, F = pantalla completa")

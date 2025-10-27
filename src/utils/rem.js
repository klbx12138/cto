const baseSize = 37.5

function setRem() {
  const scale = document.documentElement.clientWidth / 375
  const fontSize = baseSize * Math.min(scale, 2)
  document.documentElement.style.fontSize = fontSize + 'px'
}

setRem()

window.addEventListener('resize', () => {
  setRem()
})

window.addEventListener('pageshow', (e) => {
  if (e.persisted) {
    setRem()
  }
})

export default setRem

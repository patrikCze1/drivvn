export function playSnapSound() {
  const ctx = new AudioContext()
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.type = 'square'
  osc.frequency.setValueAtTime(880, ctx.currentTime)
  osc.frequency.setValueAtTime(1320, ctx.currentTime + 0.08)
  osc.frequency.setValueAtTime(1760, ctx.currentTime + 0.16)

  gain.gain.setValueAtTime(0.15, ctx.currentTime)
  gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.25)

  osc.start()
  osc.stop(ctx.currentTime + 0.25)
}

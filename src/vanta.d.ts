declare module 'vanta/dist/vanta.net.min' {
  type VantaEffect = { destroy: () => void }
  const NET: (options: {
    el: HTMLElement
    THREE: typeof import('three')
    [key: string]: unknown
  }) => VantaEffect
  export default NET
}

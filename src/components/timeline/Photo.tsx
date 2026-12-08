// The original: the denim-jacket photo, un-cropping and gaining colour as it scrolls in (driven by --r).
export default function Photo() {
  return (
    <>
      <img
        src="/assets/shikhar-jacket.webp"
        width={1100}
        height={1273}
        loading="lazy"
        alt="Shikhar in a patched denim jacket and sunglasses, holding a railing on a misty hillside"
        className="photo-img size-full object-cover"
      />
      <figcaption className="absolute inset-x-[18px] bottom-4 flex justify-between font-mono text-[10.5px] tracking-[.14em] text-white/75 uppercase [text-shadow:0_1px_10px_rgba(0,0,0,.5)]">
        <span>Nepal</span>
        <span>Shikhar Shrestha</span>
      </figcaption>
    </>
  )
}

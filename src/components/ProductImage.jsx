export default function ProductImage({ product, large = false }) {
  const path = import.meta.env.BASE_URL + 'images/responsive/' + product.id;
  return (
    <img
      className="photo"
      src={import.meta.env.BASE_URL + product.image}
      srcSet={large ? undefined : path + '-320.webp 320w, ' + path + '-640.webp 640w'}
      sizes={large ? undefined : '(max-width: 640px) 90vw, 380px'}
      width={product.imageWidth}
      height={product.imageHeight}
      alt={product.imageAlt}
      loading={large ? 'eager' : 'lazy'}
    />
  );
}

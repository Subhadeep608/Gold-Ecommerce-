import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Container from "../../component/common/Container";
import ProductCard from "../../component/product/ProductCard";
import ImageGallery from "../../component/product/details/ImageGallery";
import PurchasePanel from "../../component/product/details/PurchasePanel";
import PincodeChecker from "../../component/product/details/PincodeChecker";
import ProductInfo from "../../component/product/details/ProductInfo";
import useAsync from "../../hooks/useAsync";
import { getProductDetails } from "../../services/productService";
import { formatPrice, getDiscountPercent } from "../../utilis/priceUtils";
import { config } from "../../utilis/config";

function Message({ children }) {
  return <Container className="py-24 text-center">{children}</Container>;
}

export default function ProductDetails() {
  const { id } = useParams();
  const { data, loading, error } = useAsync(() => getProductDetails(id), [id]);
  // console.log({ id, loading, data, error });

  useEffect(() => {
    if (data) document.title = `${data.product.name} | ${config.appName}`;
    return () => {
      document.title = config.appName;
    };
  }, [data]);

  if (error)
    return <Message>Could not load this product. Please try again.</Message>;
  // Also treat the previous product's data as "still loading"
  if (loading || (data && data.product.id !== id))
    return <Message>Loading...</Message>;
  if (!data) {
    return (
      <Message>
        <p>Product not found.</p>
        <Link to="/products" className="text-gold-700 underline">
          Browse jewellery
        </Link>
      </Message>
    );
  }

  const { product, related } = data;
  const discount = getDiscountPercent(product.price, product.originalPrice);

  return (
    <Container key={product.id} className="py-8">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink/60">
        <Link to="/">Home</Link> /{" "}
        <Link
          to={`/products?category=${product.category}`}
          className="capitalize"
        >
          {product.category}
        </Link>{" "}
        / <span>{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <ImageGallery images={product.images} name={product.name} />

        <div>
          <h1 className="text-4xl font-semibold">{product.name}</h1>
          <div className="mt-3 flex flex-wrap items-baseline gap-3">
            <span className="text-2xl font-semibold text-gold-700">
              {formatPrice(product.price)}
            </span>
            {discount > 0 && (
              <>
                <span className="text-ink/50 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="font-medium text-green-700">
                  {discount}% off
                </span>
              </>
            )}
          </div>
          <p className="mt-4 text-ink/70">{product.description}</p>
          <p className="mt-2 text-sm">
            {product.purityLabel} · {product.weight} g
          </p>
          <PurchasePanel product={product} />
          <PincodeChecker />
        </div>
      </div>

      <ProductInfo product={product} />

      <section className="mt-14">
        <h2 className="mb-6 text-3xl font-semibold text-gold-700">
          You may also like
        </h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </Container>
  );
}

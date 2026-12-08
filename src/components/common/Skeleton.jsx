import React from 'react';

/** Shimmer block. Uses a translated pseudo-element, so it never repaints layout. */
export const Skeleton = ({ w = '100%', h = 14, r = 8, style }) => (
  <span className="skeleton" style={{ width: w, height: h, borderRadius: r, ...style }} aria-hidden="true" />
);

/** Same footprint as ProductCard, so there is no layout jump when data arrives. */
export const ProductCardSkeleton = () => (
  <div className="glass-card skeleton-card" aria-hidden="true">
    <Skeleton h={170} r={0} />
    <div style={{ padding: 16, display: 'grid', gap: 10 }}>
      <Skeleton w="35%" h={12} />
      <Skeleton w="85%" h={18} />
      <Skeleton h={12} />
      <Skeleton w="60%" h={12} />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
        <Skeleton w={70} h={26} />
        <Skeleton w={100} h={34} r={8} />
      </div>
    </div>
  </div>
);

export const ProductGridSkeleton = ({ count = 8 }) => (
  <div className="grid-products" role="status" aria-label="Loading">
    {Array.from({ length: count }, (_, i) => <ProductCardSkeleton key={i} />)}
  </div>
);

/** Generic page skeleton used as the route-level Suspense fallback. */
export const PageSkeleton = () => (
  <div className="container" style={{ padding: '40px 20px', display: 'grid', gap: 18 }} role="status" aria-label="Loading">
    <Skeleton w="40%" h={30} />
    <Skeleton w="65%" h={14} />
    <ProductGridSkeleton count={4} />
  </div>
);

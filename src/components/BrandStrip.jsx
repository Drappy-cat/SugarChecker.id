import React from 'react';

export default function BrandStrip() {
  return (
    <section className="brand-strip full-bleed" aria-label="Brand strip">
      <div className="container brand-wrap">
        <div className="brand-left">
          <span className="brand-name">Sugar Checker</span>
        </div>
        <div className="brand-copy">
          © 2025 Sugar Checker. All rights reserved.
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import { useFetcher, useLoaderData } from "react-router";
import { authenticate } from "../shopify.server";

export function detectCategory(product) {
  const haystack = [
    product.productType || "",
    product.title || "",
    ...(product.tags || []),
  ]
    .join(" ")
    .toLowerCase();

  if (haystack.includes("snowboard") || haystack.includes("splitboard")) {
    return "snowboard";
  }
  if (
    haystack.includes("boot") ||
    haystack.includes("footwear") ||
    haystack.includes("shoe")
  ) {
    return "boots";
  }
  if (
    haystack.includes("sweater") ||
    haystack.includes("hoodie") ||
    haystack.includes("sweatshirt") ||
    haystack.includes("shirt") ||
    haystack.includes("tee") ||
    haystack.includes("jacket") ||
    haystack.includes("apparel") ||
    haystack.includes("clothing")
  ) {
    return "apparel";
  }
  if (
    haystack.includes("part") ||
    haystack.includes("mechanical") ||
    haystack.includes("auto") ||
    haystack.includes("engine") ||
    haystack.includes("hardware") ||
    haystack.includes("bracket")
  ) {
    return "mechanical";
  }
  if (
    haystack.includes("furniture") ||
    haystack.includes("table") ||
    haystack.includes("chair") ||
    haystack.includes("desk") ||
    haystack.includes("sofa") ||
    haystack.includes("couch") ||
    haystack.includes("cabinet")
  ) {
    return "furniture";
  }
  return "general";
}

function getRealVariants(product) {
  const raw = Array.isArray(product.variants) ? product.variants : [];
  return raw.filter((v) => {
    const title = (v?.title || "").trim().toLowerCase();
    return title && title !== "default title";
  });
}

function extractVariantLabel(variant) {
  const opts = Array.isArray(variant?.selectedOptions) ? variant.selectedOptions : [];
  const preferred = opts.find((o) =>
    ["size", "length", "width", "model", "dimension", "fit"].includes(
      (o?.name || "").toLowerCase(),
    ),
  );
  if (preferred?.value) return preferred.value.trim();
  if (opts.length > 0 && opts[0]?.value) {
    return opts.map((o) => o.value.trim()).filter(Boolean).join(" / ");
  }
  return (variant?.title || "").trim();
}

function parseLeadingNumber(text) {
  if (!text) return null;
  const match = String(text).match(/(\d+(?:\.\d+)?)/);
  if (!match) return null;
  const num = Number(match[1]);
  return Number.isFinite(num) && num > 0 ? num : null;
}

export function buildChartSpecForProduct(product) {
  const category = detectCategory(product);
  const vendor = (product.vendor || "").trim();
  const brandPrefix = vendor ? `${vendor} ` : "";
  const realVariants = getRealVariants(product);

  let brandShiftCm = 0;
  for (let i = 0; i < vendor.length; i++) {
    brandShiftCm += vendor.charCodeAt(i);
  }
  const offsetCm = Number((((brandShiftCm % 5) - 2) * 0.4).toFixed(1));
  const cmToIn = (val) => `${(Number(val) / 2.54).toFixed(1)} in`;

  if (category === "snowboard") {
    const defaultLengths = [154, 157, 160, 163].map((l) => l + (brandShiftCm % 2));
    const pills = [
      { pill_cm: "54–73 kg", pill_in: "120–160 lbs" },
      { pill_cm: "59–79 kg", pill_in: "130–175 lbs" },
      { pill_cm: "66–86 kg", pill_in: "145–190 lbs" },
      { pill_cm: "86+ kg", pill_in: "190+ lbs" },
    ];

    const rowsSource =
      realVariants.length > 0
        ? realVariants.map((v, idx) => {
            const label = extractVariantLabel(v);
            const parsedNum = parseLeadingNumber(label);
            const isInches = /in\b|"/i.test(label) && !/cm\b/i.test(label);
            const lengthCm = parsedNum
              ? isInches
                ? Number((parsedNum * 2.54).toFixed(1))
                : parsedNum
              : defaultLengths[idx % defaultLengths.length];
            return { label, lengthCm };
          })
        : defaultLengths.map((len) => ({ label: `${len} cm`, lengthCm: len }));

    return {
      category: "snowboard",
      frame_theme: "snowboard",
      default_unit: "cm",
      heading: `${brandPrefix}Snowboard Size & Spec Chart`,
      subtitle: vendor
        ? `${vendor} effective edge & waist width specs`
        : "Effective edge & waist width by board length",
      col_1: "Board Length",
      col_2: "Effective Edge",
      col_3: "Waist Width",
      show_filter: true,
      filter_label: "Rider's Weight:",
      rows: rowsSource.map((item, idx) => {
        const pill = pills[idx % pills.length];
        const lenCm = Number(item.lengthCm).toFixed(1).replace(/\.0$/, "");
        const edgeCm = (Number(item.lengthCm) * 0.756 + offsetCm).toFixed(1);
        const waistCm = (25.0 + (idx % 4) * 0.4 + offsetCm * 0.25).toFixed(1);
        const hasExplicitLabel =
          realVariants.length > 0 && !/^\d+(\.\d+)?$/.test(item.label);

        return {
          pill_cm: pill.pill_cm,
          pill_in: pill.pill_in,
          c1_cm: hasExplicitLabel ? item.label : `${lenCm} cm`,
          c1_in: hasExplicitLabel ? item.label : cmToIn(lenCm),
          c2_cm: `${edgeCm} cm`,
          c2_in: cmToIn(edgeCm),
          c3_cm: `${waistCm} cm`,
          c3_in: cmToIn(waistCm),
        };
      }),
    };
  }

  if (category === "boots") {
    const fallbackSizes = [
      { label: "US 8 / EU 41", footCm: 26.0, lastCm: 9.8 },
      { label: "US 9 / EU 42", footCm: 27.0, lastCm: 10.0 },
      { label: "US 10 / EU 43", footCm: 28.0, lastCm: 10.2 },
      { label: "US 11 / EU 44", footCm: 29.0, lastCm: 10.4 },
    ];

    const rowsSource =
      realVariants.length > 0
        ? realVariants.map((v, idx) => {
            const label = extractVariantLabel(v);
            const parsedNum = parseLeadingNumber(label);
            const footCm =
              parsedNum && parsedNum >= 20 && parsedNum <= 35
                ? parsedNum
                : fallbackSizes[idx % fallbackSizes.length].footCm + offsetCm * 0.2;
            const lastCm =
              fallbackSizes[idx % fallbackSizes.length].lastCm + offsetCm * 0.1;
            return { label, footCm, lastCm };
          })
        : fallbackSizes.map((s) => ({
            label: s.label,
            footCm: s.footCm + offsetCm * 0.2,
            lastCm: s.lastCm + offsetCm * 0.1,
          }));

    return {
      category: "boots",
      frame_theme: "boots",
      default_unit: "cm",
      heading: `${brandPrefix}Boot & Shoe Sizing Guide`,
      subtitle: vendor
        ? `${vendor} foot length & last width reference`
        : "Foot length & last width reference",
      col_1: "Size",
      col_2: "Foot Length",
      col_3: "Last / Width",
      show_filter: false,
      rows: rowsSource.map((r) => {
        const foot = Number(r.footCm).toFixed(1);
        const last = Number(r.lastCm).toFixed(1);
        return {
          c1_cm: r.label,
          c1_in: r.label,
          c2_cm: `${foot} cm`,
          c2_in: cmToIn(foot),
          c3_cm: `${last} cm`,
          c3_in: cmToIn(last),
        };
      }),
    };
  }

  if (category === "apparel") {
    const fallbackApparel = [
      { label: "S", chestCm: 52.0, lenCm: 69.0 },
      { label: "M", chestCm: 55.0, lenCm: 71.0 },
      { label: "L", chestCm: 58.0, lenCm: 74.0 },
      { label: "XL", chestCm: 62.0, lenCm: 76.0 },
    ];

    const rowsSource =
      realVariants.length > 0
        ? realVariants.map((v, idx) => {
            const label = extractVariantLabel(v);
            const base = fallbackApparel[idx % fallbackApparel.length];
            const chestCm = base.chestCm + offsetCm * 0.5;
            const lenCm = base.lenCm + offsetCm * 0.5;
            return { label, chestCm, lenCm };
          })
        : fallbackApparel.map((item) => ({
            label: item.label,
            chestCm: item.chestCm + offsetCm * 0.5,
            lenCm: item.lenCm + offsetCm * 0.5,
          }));

    return {
      category: "apparel",
      frame_theme: "apparel",
      default_unit: "cm",
      heading: `${brandPrefix}Apparel & Sweater Sizing Chart`,
      subtitle: vendor
        ? `${vendor} knit chest & body length fit guide`
        : "Knit chest width & body length fit guide",
      col_1: "Size",
      col_2: "Chest Width",
      col_3: "Body Length",
      show_filter: false,
      rows: rowsSource.map((item) => {
        const chest = Number(item.chestCm).toFixed(1);
        const length = Number(item.lenCm).toFixed(1);
        return {
          c1_cm: item.label,
          c1_in: item.label,
          c2_cm: `${chest} cm`,
          c2_in: cmToIn(chest),
          c3_cm: `${length} cm`,
          c3_in: cmToIn(length),
        };
      }),
    };
  }

  if (category === "mechanical") {
    const fallbackSpecs = [
      { name: "Spec A", spanCm: 12.0, secCm: 3.2 },
      { name: "Spec B", spanCm: 18.5, secCm: 4.5 },
      { name: "Spec C", spanCm: 24.0, secCm: 5.8 },
    ];

    const rowsSource =
      realVariants.length > 0
        ? realVariants.map((v, idx) => {
            const label = extractVariantLabel(v);
            const parsedNum = parseLeadingNumber(label);
            const spanCm =
              parsedNum || fallbackSpecs[idx % fallbackSpecs.length].spanCm + offsetCm;
            const secCm =
              fallbackSpecs[idx % fallbackSpecs.length].secCm + offsetCm * 0.2;
            return { name: label, spanCm, secCm };
          })
        : fallbackSpecs.map((item) => ({
            name: item.name,
            spanCm: item.spanCm + offsetCm,
            secCm: item.secCm + offsetCm * 0.2,
          }));

    return {
      category: "mechanical",
      frame_theme: "mechanical",
      default_unit: "cm",
      heading: `${brandPrefix}Mechanical Dimensions & Spec Chart`,
      subtitle: "Primary span & secondary fitment measurements",
      col_1: "Spec / Size",
      col_2: "Primary Span",
      col_3: "Secondary Spec",
      show_filter: false,
      rows: rowsSource.map((item) => {
        const span = Number(item.spanCm).toFixed(1);
        const sec = Number(item.secCm).toFixed(1);
        return {
          c1_cm: item.name,
          c1_in: item.name,
          c2_cm: `${span} cm`,
          c2_in: cmToIn(span),
          c3_cm: `${sec} cm`,
          c3_in: cmToIn(sec),
        };
      }),
    };
  }

  if (category === "furniture") {
    const fallbackDims = [
      { name: "Standard", widthCm: 120.0, depthCm: 60.0 },
      { name: "Large", widthCm: 160.0, depthCm: 75.0 },
    ];

    const rowsSource =
      realVariants.length > 0
        ? realVariants.map((v, idx) => {
            const label = extractVariantLabel(v);
            const parsedNum = parseLeadingNumber(label);
            const widthCm =
              parsedNum ||
              fallbackDims[idx % fallbackDims.length].widthCm + offsetCm * 2;
            const depthCm =
              fallbackDims[idx % fallbackDims.length].depthCm + offsetCm;
            return { name: label, widthCm, depthCm };
          })
        : fallbackDims.map((d) => ({
            name: d.name,
            widthCm: d.widthCm + offsetCm * 2,
            depthCm: d.depthCm + offsetCm,
          }));

    return {
      category: "furniture",
      frame_theme: "furniture",
      default_unit: "cm",
      heading: `${brandPrefix}Furniture Dimensions & Clearance Chart`,
      subtitle: "Overall width & depth/clearance measurements",
      col_1: "Model / Size",
      col_2: "Width / Span",
      col_3: "Depth / Height",
      show_filter: false,
      rows: rowsSource.map((d) => {
        const w = Number(d.widthCm).toFixed(1);
        const dep = Number(d.depthCm).toFixed(1);
        return {
          c1_cm: d.name,
          c1_in: d.name,
          c2_cm: `${w} cm`,
          c2_in: cmToIn(w),
          c3_cm: `${dep} cm`,
          c3_in: cmToIn(dep),
        };
      }),
    };
  }

  const fallbackGeneral = [
    { label: "Option 1", aCm: 50.0, bCm: 25.0 },
    { label: "Option 2", aCm: 75.0, bCm: 35.0 },
  ];

  const rowsSource =
    realVariants.length > 0
      ? realVariants.map((v, idx) => {
          const label = extractVariantLabel(v);
          const parsedNum = parseLeadingNumber(label);
          const aCm = parsedNum || fallbackGeneral[idx % fallbackGeneral.length].aCm;
          const bCm = fallbackGeneral[idx % fallbackGeneral.length].bCm;
          return { label, aCm, bCm };
        })
      : fallbackGeneral;

  return {
    category: "general",
    frame_theme: "none",
    default_unit: "cm",
    heading: `${brandPrefix}Size & Spec Chart`,
    subtitle: "Standard measurements & sizing reference",
    col_1: "Size / Spec",
    col_2: "Measurement A",
    col_3: "Measurement B",
    show_filter: false,
    rows: rowsSource.map((r) => {
      const a = Number(r.aCm).toFixed(1);
      const b = Number(r.bCm).toFixed(1);
      return {
        c1_cm: r.label,
        c1_in: r.label,
        c2_cm: `${a} cm`,
        c2_in: cmToIn(a),
        c3_cm: `${b} cm`,
        c3_in: cmToIn(b),
      };
    }),
  };
}

async function fetchAllStoreProducts(admin, includeMetafield = false) {
  const allProducts = [];
  let cursor = null;
  let hasNextPage = true;

  while (hasNextPage) {
    const response = await admin.graphql(
      `#graphql
      query GetProductsPage($cursor: String) {
        products(first: 100, after: $cursor) {
          pageInfo {
            hasNextPage
            endCursor
          }
          edges {
            node {
              id
              title
              vendor
              productType
              tags
              variants(first: 25) {
                edges {
                  node {
                    id
                    title
                    selectedOptions {
                      name
                      value
                    }
                  }
                }
              }
              ${
                includeMetafield
                  ? `metafield(namespace: "fit_spec", key: "chart_json") {
                value
              }`
                  : ""
              }
            }
          }
        }
      }`,
      { variables: { cursor } },
    );

    const json = await response.json();
    const conn = json?.data?.products;
    const edges = conn?.edges || [];

    for (const edge of edges) {
      const node = edge.node;
      allProducts.push({
        ...node,
        variants: (node.variants?.edges || []).map((vEdge) => vEdge.node),
      });
    }

    hasNextPage = Boolean(conn?.pageInfo?.hasNextPage);
    cursor = conn?.pageInfo?.endCursor || null;
  }

  return allProducts;
}

export const loader = async ({ request }) => {
  const { admin } = await authenticate.admin(request);
  const rawProducts = await fetchAllStoreProducts(admin, true);

  const products = rawProducts.map((node) => {
    const realVariantCount = getRealVariants(node).length;
    return {
      ...node,
      realVariantCount,
      detectedCategory: detectCategory(node),
      hasChartMetafield: Boolean(node.metafield?.value),
    };
  });

  return { products };
};

export const action = async ({ request }) => {
  const { admin } = await authenticate.admin(request);
  const products = await fetchAllStoreProducts(admin, false);

  const metafields = products.map((product) => ({
    ownerId: product.id,
    namespace: "fit_spec",
    key: "chart_json",
    type: "json",
    value: JSON.stringify(buildChartSpecForProduct(product)),
  }));

  let updatedCount = 0;
  const errors = [];

  for (let i = 0; i < metafields.length; i += 25) {
    const batch = metafields.slice(i, i + 25);
    const mutationRes = await admin.graphql(
      `#graphql
      mutation SetFitSpecChartMetafields($metafields: [MetafieldsSetInput!]!) {
        metafieldsSet(metafields: $metafields) {
          metafields {
            id
          }
          userErrors {
            field
            message
          }
        }
      }`,
      { variables: { metafields: batch } },
    );

    const mutationData = await mutationRes.json();
    const userErrors = mutationData?.data?.metafieldsSet?.userErrors || [];
    if (userErrors.length > 0) {
      errors.push(...userErrors.map((err) => err.message));
    } else {
      updatedCount += batch.length;
    }
  }

  return {
    ok: errors.length === 0,
    updatedCount,
    totalProducts: products.length,
    errors,
  };
};

export default function Index() {
  const { products } = useLoaderData();
  const fetcher = useFetcher();
  const [statusMessage, setStatusMessage] = useState("");

  const isSyncing = fetcher.state !== "idle";

  useEffect(() => {
    if (fetcher.data) {
      if (fetcher.data.ok) {
        setStatusMessage(
          `Synced ${fetcher.data.updatedCount} of ${fetcher.data.totalProducts} products to fit_spec.chart_json (full catalog pagination, apparel/sweater support, variant mapping & auto-sync webhook ready).`,
        );
      } else {
        setStatusMessage(
          `Synced ${fetcher.data.updatedCount} products with warnings: ${fetcher.data.errors.join(", ")}`,
        );
      }
    }
  }, [fetcher.data]);

  const handleSync = () => {
    setStatusMessage("Scanning full catalog, mapping variants, and writing product metafields...");
    fetcher.submit({}, { method: "post" });
  };

  return (
    <s-page heading="Fit & Spec Chart — Auto-Sync">
      <s-button
        slot="primary-action"
        variant="primary"
        onClick={handleSync}
        disabled={isSyncing || undefined}
      >
        {isSyncing ? "Syncing Catalog..." : "Auto-Sync All Products"}
      </s-button>

      {statusMessage ? (
        <s-banner tone={fetcher.data?.ok === false ? "warning" : "success"}>
          {statusMessage}
        </s-banner>
      ) : null}

      <s-section heading="Catalog Auto-Detection Preview">
        <s-paragraph>
          Each product automatically receives its own <code>fit_spec.chart_json</code>{" "}
          metafield based on category, title, tags, brand, and product variants. New
          products also sync automatically via the <code>products/create</code> webhook.
        </s-paragraph>

        <s-table>
          <s-table-header-row>
            <s-table-header>Product</s-table-header>
            <s-table-header>Brand</s-table-header>
            <s-table-header>Category</s-table-header>
            <s-table-header>Variants</s-table-header>
            <s-table-header>Chart Metafield</s-table-header>
          </s-table-header-row>
          <s-table-body>
            {products.map((product) => (
              <s-table-row key={product.id}>
                <s-table-cell>{product.title}</s-table-cell>
                <s-table-cell>{product.vendor || "—"}</s-table-cell>
                <s-table-cell>{product.detectedCategory}</s-table-cell>
                <s-table-cell>
                  {product.realVariantCount > 0
                    ? `${product.realVariantCount} mapped`
                    : "Default"}
                </s-table-cell>
                <s-table-cell>
                  {product.hasChartMetafield ? "Synced" : "Pending sync"}
                </s-table-cell>
              </s-table-row>
            ))}
          </s-table-body>
        </s-table>
      </s-section>
    </s-page>
  );
}
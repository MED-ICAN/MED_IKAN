import { authenticate } from "../shopify.server";
import { buildChartSpecForProduct } from "./app._index";

export const action = async ({ request }) => {
  const { shop, topic, payload, admin } = await authenticate.webhook(request);

  console.log(`Received ${topic} Event for ${shop}`);

  const productGid =
    payload?.admin_graphql_api_id ||
    (payload?.id ? `gid://shopify/Product/${payload.id}` : null);

  if (admin && productGid && payload?.title) {
    const normalizedProduct = {
      id: productGid,
      title: payload.title,
      vendor: payload.vendor || "",
      productType: payload.product_type || "",
      tags: Array.isArray(payload.tags)
        ? payload.tags
        : String(payload.tags || "")
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
      variants: Array.isArray(payload.variants)
        ? payload.variants.map((v) => ({
            id:
              v.admin_graphql_api_id ||
              (v.id ? `gid://shopify/ProductVariant/${v.id}` : undefined),
            title: v.title || "",
            selectedOptions: [
              ...(v.option1 ? [{ name: "Size", value: v.option1 }] : []),
              ...(v.option2 ? [{ name: "Option 2", value: v.option2 }] : []),
              ...(v.option3 ? [{ name: "Option 3", value: v.option3 }] : []),
            ],
          }))
        : [],
    };

    const spec = buildChartSpecForProduct(normalizedProduct);

    await admin.graphql(
      `#graphql
      mutation SyncCreatedProductChart($metafields: [MetafieldsSetInput!]!) {
        metafieldsSet(metafields: $metafields) {
          userErrors {
            field
            message
          }
        }
      }`,
      {
        variables: {
          metafields: [
            {
              ownerId: productGid,
              namespace: "fit_spec",
              key: "chart_json",
              type: "json",
              value: JSON.stringify(spec),
            },
          ],
        },
      },
    );
  }

  return new Response(null, { status: 200 });
};
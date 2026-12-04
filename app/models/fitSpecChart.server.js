const METAOBJECT_TYPE = "fit_spec_chart";
const METAFIELD_NAMESPACE = "custom";
const METAFIELD_KEY = "fit_spec_chart";

/**
 * Ensures the `fit_spec_chart` Metaobject definition and
 * `custom.fit_spec_chart` Product Metafield definition exist on the store.
 */
export async function ensureChartDefinitions(admin) {
  const checkQuery = `#graphql
    query CheckDefinitions {
      metaobjectDefinitionByType(type: "${METAOBJECT_TYPE}") {
        id
        type
      }
      metafieldDefinitions(first: 1, ownerType: PRODUCT, namespace: "${METAFIELD_NAMESPACE}", key: "${METAFIELD_KEY}") {
        nodes {
          id
        }
      }
    }
  `;

  const checkRes = await admin.graphql(checkQuery);
  const { data } = await checkRes.json();

  let definitionId = data?.metaobjectDefinitionByType?.id;

  if (!definitionId) {
    const createDefMutation = `#graphql
      mutation CreateFitSpecChartDefinition($definition: MetaobjectDefinitionCreateInput!) {
        metaobjectDefinitionCreate(definition: $definition) {
          metaobjectDefinition {
            id
          }
          userErrors {
            field
            message
          }
        }
      }
    `;

    const defRes = await admin.graphql(createDefMutation, {
      variables: {
        definition: {
          name: "Fit & Spec Chart",
          type: METAOBJECT_TYPE,
          displayNameKey: "title",
          access: {
            storefront: "PUBLIC_READ",
          },
          fieldDefinitions: [
            { name: "Title", key: "title", type: "single_line_text_field", required: true },
            { name: "Base Unit", key: "base_unit", type: "single_line_text_field" },
            { name: "Chart JSON", key: "chart_json", type: "json" },
            { name: "Fit Notes", key: "fit_notes", type: "multi_line_text_field" },
          ],
        },
      },
    });

    const defJson = await defRes.json();
    definitionId = defJson?.data?.metaobjectDefinitionCreate?.metaobjectDefinition?.id;
  }

  const hasProductMetafield = (data?.metafieldDefinitions?.nodes?.length || 0) > 0;

  if (!hasProductMetafield && definitionId) {
    const createMfMutation = `#graphql
      mutation CreateProductChartMetafield($definition: MetafieldDefinitionInput!) {
        metafieldDefinitionCreate(definition: $definition) {
          createdDefinition {
            id
          }
          userErrors {
            field
            message
          }
        }
      }
    `;

    await admin.graphql(createMfMutation, {
      variables: {
        definition: {
          name: "Fit & Spec Chart",
          namespace: METAFIELD_NAMESPACE,
          key: METAFIELD_KEY,
          type: "metaobject_reference",
          ownerType: "PRODUCT",
          validations: [
            {
              name: "metaobject_definition_id",
              value: definitionId,
            },
          ],
        },
      },
    });
  }
}

/**
 * Fetches all saved Fit & Spec Charts and store products (with their assigned chart ID).
 */
export async function getChartsAndProducts(admin) {
  await ensureChartDefinitions(admin);

  const query = `#graphql
    query GetChartsAndProducts {
      metaobjects(type: "${METAOBJECT_TYPE}", first: 50, reverse: true) {
        nodes {
          id
          handle
          fields {
            key
            value
          }
        }
      }
      products(first: 50) {
        nodes {
          id
          title
          handle
          metafield(namespace: "${METAFIELD_NAMESPACE}", key: "${METAFIELD_KEY}") {
            id
            value
          }
        }
      }
    }
  `;

  const response = await admin.graphql(query);
  const { data } = await response.json();

  const charts = (data?.metaobjects?.nodes || []).map((node) => {
    const fieldMap = Object.fromEntries(node.fields.map((f) => [f.key, f.value]));
    let parsedChart = { columns: [], rows: [] };
    try {
      if (fieldMap.chart_json) {
        parsedChart = JSON.parse(fieldMap.chart_json);
      }
    } catch {
      // Fallback if malformed
    }

    return {
      id: node.id,
      handle: node.handle,
      title: fieldMap.title || "Untitled Chart",
      baseUnit: fieldMap.base_unit || "cm",
      fitNotes: fieldMap.fit_notes || "",
      columns: parsedChart.columns || [],
      rows: parsedChart.rows || [],
    };
  });

  const products = (data?.products?.nodes || []).map((p) => ({
    id: p.id,
    title: p.title,
    handle: p.handle,
    assignedChartId: p.metafield?.value || "",
  }));

  return { charts, products };
}

/**
 * Creates a new Fit & Spec Chart metaobject entry.
 */
export async function createFitSpecChart(admin, { title, baseUnit, fitNotes, columns, rows }) {
  const mutation = `#graphql
    mutation CreateFitSpecChart($metaobject: MetaobjectCreateInput!) {
      metaobjectCreate(metaobject: $metaobject) {
        metaobject {
          id
        }
        userErrors {
          field
          message
        }
      }
    }
  `;

  const response = await admin.graphql(mutation, {
    variables: {
      metaobject: {
        type: METAOBJECT_TYPE,
        fields: [
          { key: "title", value: title },
          { key: "base_unit", value: baseUnit },
          { key: "chart_json", value: JSON.stringify({ columns, rows }) },
          { key: "fit_notes", value: fitNotes || "" },
        ],
      },
    },
  });

  const result = await response.json();
  return result?.data?.metaobjectCreate;
}

/**
 * Assigns a Fit & Spec Chart metaobject to a Product via `custom.fit_spec_chart`.
 */
export async function assignChartToProduct(admin, productId, chartMetaobjectId) {
  if (!chartMetaobjectId) {
    const deleteMutation = `#graphql
      mutation DeleteProductChartMetafield($metafields: [MetafieldIdentifierInput!]!) {
        metafieldsDelete(metafields: $metafields) {
          deletedMetafields {
            key
          }
          userErrors {
            field
            message
          }
        }
      }
    `;

    const res = await admin.graphql(deleteMutation, {
      variables: {
        metafields: [
          {
            ownerId: productId,
            namespace: METAFIELD_NAMESPACE,
            key: METAFIELD_KEY,
          },
        ],
      },
    });
    return res.json();
  }

  const setMutation = `#graphql
    mutation AssignChartToProduct($metafields: [MetafieldsSetInput!]!) {
      metafieldsSet(metafields: $metafields) {
        metafields {
          id
          value
        }
        userErrors {
          field
          message
        }
      }
    }
  `;

  const response = await admin.graphql(setMutation, {
    variables: {
      metafields: [
        {
          ownerId: productId,
          namespace: METAFIELD_NAMESPACE,
          key: METAFIELD_KEY,
          type: "metaobject_reference",
          value: chartMetaobjectId,
        },
      ],
    },
  });

  return response.json();
}
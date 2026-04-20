module.exports = {
  sampleSearch: {
    items: [
      {
        fqn: "default.customer_orders",
        name: "customer_orders",
        displayName: "Customer Orders",
        owner: { displayName: "Data Team" },
        qualityScore: 92,
        description: "Customer orders table",
        link: "http://localhost:8585/table/customer_orders",
      },
    ],
  },
  sampleLineage: {
    nodes: [
      { id: "1", name: "source_table", type: "table", upstream: [] },
      {
        id: "2",
        name: "customer_orders",
        type: "table",
        upstream: [{ id: "1", name: "source_table", type: "table" }],
      },
    ],
    edges: [{ from: "source_table", to: "customer_orders" }],
  },
};

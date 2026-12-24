
import type { ToolDefinition, ToolSource } from "@tensorpass/aiconnect";

// Demonstration catalogue. Prices are illustrative, not live store prices.
const products = [
  {
    name: "Lenovo IdeaPad 3",
    category: "Laptops",
    price: 420000,
    description: "Affordable laptop for programming, studying and everyday work.",
  },
  {
    name: "HP 15s",
    category: "Laptops",
    price: 465000,
    description: "Everyday laptop suitable for students and office work.",
  },
  {
    name: "ASUS Vivobook Go 15",
    category: "Laptops",
    price: 490000,
    description: "Lightweight laptop for productivity and everyday computing.",
  },
  {
    name: "MacBook Air M3",
    category: "Laptops",
    price: 850000,
    description: "Premium laptop for development and productivity.",
  },
  {
    name: "Dell XPS 13",
    category: "Laptops",
    price: 920000,
    description: "Premium compact laptop for professional use.",
  },
  {
    name: "Sony WH-1000XM5",
    category: "Audio",
    price: 420000,
    description: "Premium noise-cancelling wireless headphones.",
  },
  {
    name: "JBL Tune 770NC",
    category: "Audio",
    price: 145000,
    description: "Wireless noise-cancelling headphones.",
  },
  {
    name: "Samsung Galaxy S24",
    category: "Phones",
    price: 690000,
    description: "Premium Android smartphone.",
  },
  {
    name: "Apple Watch Series 9",
    category: "Wearables",
    price: 380000,
    description: "Smartwatch for fitness and everyday notifications.",
  },
];

const definitions: ToolDefinition[] = [
  {
    name: "search_products",
    description:
      "Search the ShopMate catalogue by keyword, category and maximum price in Nigerian Naira.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Product name, category or keyword.",
        },
        category: {
          type: "string",
          description: "Category such as Laptops, Audio, Phones or Wearables.",
        },
        maxPrice: {
          type: "number",
          description: "Maximum product price in Nigerian Naira.",
        },
      },
    },
  },
  {
    name: "compare_products",
    description:
      "Compare two products in the ShopMate catalogue using their actual catalogue names and prices.",
    inputSchema: {
      type: "object",
      properties: {
        productA: {
          type: "string",
          description: "Name of the first product.",
        },
        productB: {
          type: "string",
          description: "Name of the second product.",
        },
      },
      required: ["productA", "productB"],
    },
  },
];

export const demoTools: ToolSource = {
  listTools: async () => definitions,

  async callTool(name, args) {
    if (name === "search_products") {
      const query =
        typeof args.query === "string"
          ? args.query.toLowerCase().trim()
          : "";

      const category =
        typeof args.category === "string"
          ? args.category.toLowerCase().trim()
          : "";

      const maxPrice =
        typeof args.maxPrice === "number"
          ? args.maxPrice
          : Infinity;

      const results = products.filter((product) => {
        const searchableText =
          `${product.name} ${product.category} ${product.description}`.toLowerCase();

        const matchesQuery =
          !query || searchableText.includes(query);

        const matchesCategory =
          !category ||
          product.category.toLowerCase() === category;

        return (
          matchesQuery &&
          matchesCategory &&
          product.price <= maxPrice
        );
      });

      return JSON.stringify({
        count: results.length,
        products: results,
      });
    }

    if (name === "compare_products") {
      const productAName =
        typeof args.productA === "string"
          ? args.productA.toLowerCase().trim()
          : "";

      const productBName =
        typeof args.productB === "string"
          ? args.productB.toLowerCase().trim()
          : "";

      const productA = products.find(
        (product) =>
          product.name.toLowerCase() === productAName
      );

      const productB = products.find(
        (product) =>
          product.name.toLowerCase() === productBName
      );

      if (!productA || !productB) {
        return JSON.stringify({
          success: false,
          message:
            "One or both products could not be found. Search the catalogue for their exact names first.",
          availableProducts: products.map((product) => product.name),
        });
      }

      if (productA.name === productB.name) {
        return JSON.stringify({
          success: false,
          message: "Please select two different products to compare.",
        });
      }

      const difference = Math.abs(
        productA.price - productB.price
      );

      const cheaper =
        productA.price < productB.price
          ? productA.name
          : productB.name;

      return JSON.stringify({
        success: true,
        comparison: {
          productA,
          productB,
          priceDifference: difference,
          cheaperProduct: cheaper,
          sameCategory: productA.category === productB.category,
        },
      });
    }

    throw new Error(`Unknown tool: ${name}`);
  },
};

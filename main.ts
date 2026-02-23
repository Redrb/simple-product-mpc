import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// * Creacion del servidor: maneja la comunicacion entre el MPC y el servidor

const server = new McpServer({
  name: "MCP Product stock",
  description: "A simple MCP that queries a product API",
  version: "1.0.0",
});

// * Definir herramients: permite realizar acciones via servidor, en este caso, consultar el stock de un producto

server.registerTool(
  "get_product_stock",
  {
    title: "List Inventory",
    description: "Get the stock of a product in my inventory",
    inputSchema: z.object({
      producto: z.string().describe("The name of the product to query"),
    }),
  },
  async ({ producto }) => {
    try {
      console.log("Producto received:", producto);

      const result = await fetch("https://dummyjson.com/products");
      const data = await result.json();

      console.log("Data received from API:", data);

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(data, null, 2),
          },
        ],
      };
    } catch (error) {
      console.log("error:", error);

      return {
        content: [
          {
            type: "text",
            text: `Hubo un error en la peticion a la API de productos: ${error}`,
          },
        ],
      };
    }
  },
);


// * Escuchar las conexciones de clientes 

const transport = new StdioServerTransport();
await server.connect(transport);

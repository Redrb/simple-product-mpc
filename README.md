
# simple-product-mpc

Un ejemplo sencillo de un servidor MCP (Model Context Protocol) que consulta una API pública de productos y devuelve información de inventario.

**Descripción**
- **Proyecto:** simple-product-mpc
- **Propósito:** Demostrar cómo exponer una herramienta (tool) a través de MCP que permite consultar el stock/productos desde una API de ejemplo.

**Requisitos**
- Node.js 18 o superior (necesario por `fetch` global y compatibilidad ESM).
- npm (v8+ recomendado).

**Dependencias principales**
- `@modelcontextprotocol/sdk` — servidor MCP y transporte.
- `zod` — validación del esquema de entrada.

Puedes ver las dependencias exactas en el archivo [package.json](package.json).

**Instalación**
1. Clona el repositorio y accede a la carpeta del proyecto.
2. Instala dependencias:

```bash
npm install
```

3. Para ejecutar directamente el archivo TypeScript sin compilar puedes usar `ts-node` (opcional):

```bash
# instalar ts-node globalmente (opcional)
npm install -g ts-node typescript

# ejecutar con npx (sin instalación global)
npx ts-node main.ts
```

Nota: si prefieres compilar con `tsc` y luego ejecutar con `node`, inicializa `tsconfig.json` y compila:

```bash
npx tsc --init
npx tsc
node ./dist/main.js
```

**Uso**

El servidor define una herramienta llamada `get_product_stock` con esquema de entrada:

- `producto`: string — nombre del producto a consultar.

Esta herramienta realiza una solicitud a `https://dummyjson.com/products` y devuelve el JSON completo (ejemplo de implementación en `main.ts`). El transporte por defecto en el ejemplo es `StdioServerTransport`, pensado para conectarse a un cliente MCP que use stdio.

Ejemplo de payload (conceptual) que el cliente MCP enviaría a la herramienta:

```json
{
	"producto": "nombre-del-producto"
}
```

**Estructura del proyecto**
- [main.ts](main.ts) — punto de entrada con la creación del `McpServer`, registro de la herramienta `get_product_stock` y conexión por `StdioServerTransport`.
- [package.json](package.json) — metadatos y dependencias.

**Scripts**
Actualmente el `package.json` solo incluye el script `test` por defecto. Para ejecutar localmente (sin agregar scripts) puedes usar `npx ts-node main.ts` después de instalar dependencias.

Si quieres agregar scripts útiles al `package.json`, ejemplo recomendado:

```json
"scripts": {
	"start": "npx ts-node main.ts",
	"build": "tsc",
	"test": "echo \"Error: no test specified\" && exit 1"
}
```

**Notas y recomendaciones**
- El ejemplo devuelve todo el JSON de `https://dummyjson.com/products`. Para un uso real, filtra y formatea la respuesta para devolver solo la información necesaria (stock, id, nombre, precio).
- Considera agregar manejo de configuración (variables de entorno) y pruebas automáticas.

**Autor**
- Oscar Bardales (según `package.json`).

**Licencia**
- Revisar el campo `license` en [package.json](package.json) (actualmente `ISC`).

Si quieres, puedo:
- Actualizar el `package.json` agregando scripts útiles (`start`, `build`).
- Añadir un `tsconfig.json` y/o `devDependencies` para facilitar ejecución local.

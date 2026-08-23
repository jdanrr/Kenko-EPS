## Consejos para el desarrollo de Astro potenciado por IA

- **Usa siempre el MCP oficial de Astro Docs**: Este proyecto ya tiene configurado el **MCP oficial de la documentación de Astro** para los agentes de IA (por ejemplo, Codex u OpenCode). El agente **debe utilizar `astro-docs` para consultar la documentación oficial y actualizada de Astro** antes de implementar o recomendar APIs, características o patrones de Astro que puedan haber cambiado. No debe basarse únicamente en su conocimiento interno ni en documentación externa o desactualizada.

- **Verifica especialmente las APIs que han evolucionado**: Consulta `astro-docs` antes de trabajar con funcionalidades como **Sessions, Actions, Content Collections/Content Layer, Middleware, routing, adapters, integraciones y rendering**, así como cualquier API nueva o que pueda haber cambiado entre versiones.

- **Usa `astro add` para integraciones oficiales**: Para integraciones oficiales de Astro, utiliza `astro add <integración>` (por ejemplo, `astro add tailwind` o `astro add react`) en lugar de editar `package.json` manualmente. Para otros paquetes, utiliza el gestor de paquetes configurado en el proyecto.

- **Respeta el proyecto existente**: Antes de realizar cambios, revisa la versión de Astro, `package.json`, el lockfile, `astro.config.*`, las integraciones instaladas y la estructura relevante del proyecto. Mantén las convenciones existentes y evita migraciones o refactors no solicitados.

- **Prefiere las capacidades nativas de Astro**: Utiliza las capacidades propias de Astro antes de introducir JavaScript, frameworks de UI o dependencias adicionales. No utilices React, Vue, Svelte u otro framework para componentes que Astro pueda resolver directamente.

- **Evita APIs y patrones obsoletos**: No copies código de tutoriales, respuestas o proyectos antiguos sin comprobarlo primero mediante `astro-docs`. Si el conocimiento interno del agente contradice la documentación actual de `astro-docs`, **la documentación actual tiene prioridad**.

- **Valida los cambios**: Después de modificar el proyecto, ejecuta las comprobaciones disponibles, como `astro check`, lint, tests y build, según corresponda. No desactives TypeScript, lint o tests para ocultar errores.

- **Haz cambios pequeños y seguros**: Modifica únicamente lo necesario para resolver la tarea. No actualices dependencias, cambies de arquitectura ni reformatees archivos no relacionados sin una razón concreta.

- **Usa las reglas del proyecto**: Este archivo define las prácticas esperadas para trabajar con Astro mediante agentes de IA. Las reglas deben aplicarse independientemente de si el agente utilizado es Codex, OpenCode u otra herramienta compatible.

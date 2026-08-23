# Kenko Salud

Frontend de Kenko Salud organizado como un monorepo. Actualmente el proyecto
contiene la base técnica para dos aplicaciones web, todavía en una etapa
inicial:

- `@repo/portal`: portal web construido con Next.js y React.
- `@repo/public-web`: sitio web público construido con Astro.

Ambas aplicaciones tienen preparada la reutilización de estilos y componentes
mediante `@repo/ui`, además de la configuración de desarrollo compartida de
`@repo/config`.

## Requisitos

- Node.js `>=24.19.0`.
- pnpm `>=11.22.0`.

La versión de pnpm recomendada es la definida en el proyecto: `11.22.0`. Se
recomienda utilizar un gestor de versiones de Node.js para respetar los
requisitos del repositorio.

## Instalación

Ejecuta los comandos desde la raíz del repositorio:

```bash
pnpm install
```

El proyecto utiliza un workspace de pnpm y Turborepo. No es necesario instalar
dependencias por separado dentro de cada aplicación.

## Estructura

```text
apps/
|-- portal/       # Aplicación Next.js
`-- public-web/   # Sitio público Astro
packages/
|-- ui/           # Estilos y componentes compartidos
`-- config/       # Configuración compartida
```

## Desarrollo

### Ejecutar las dos aplicaciones

Desde la raíz:

```bash
pnpm dev
```

Este comando inicia los servidores de desarrollo de las dos aplicaciones en
paralelo. Por defecto, Next.js utiliza `http://localhost:3000` y Astro utiliza
`http://localhost:4321`.

### Ejecutar una aplicación

Portal con Next.js:

```bash
pnpm --filter @repo/portal dev
```

Sitio público con Astro:

```bash
pnpm --filter @repo/public-web dev
```

También puedes entrar en la carpeta de una aplicación y ejecutar `pnpm dev`,
pero los filtros son la forma recomendada cuando trabajas desde la raíz.

## Build y previsualización

Para construir todas las aplicaciones y sus dependencias:

```bash
pnpm build
```

Para construir una aplicación individual:

```bash
pnpm --filter @repo/portal build
pnpm --filter @repo/public-web build
```

Después de construir, puedes iniciar una versión de producción del portal con:

```bash
pnpm --filter @repo/portal start
```

Para previsualizar el sitio público generado por Astro:

```bash
pnpm --filter @repo/public-web preview
```

## TypeScript

Ejecutar la comprobación de tipos en todo el workspace:

```bash
pnpm typecheck
```

Ejecutarla para una aplicación concreta:

```bash
pnpm --filter @repo/portal typecheck
pnpm --filter @repo/public-web typecheck
```

El portal utiliza `tsc --noEmit` y el sitio público utiliza `astro check`.

## Testing

Los tests se ejecutan con Vitest:

```bash
pnpm test
```

Para ejecutar los tests de una aplicación:

```bash
pnpm --filter @repo/portal test
pnpm --filter @repo/public-web test
```

Los tests deben ubicarse dentro de `src/` y utilizar una de estas extensiones:
`.test.*` o `.spec.*`. Por ahora no hay tests implementados; la configuración
permite que Vitest finalice correctamente cuando no encuentra ninguno.

## Linter

Ejecutar ESLint en todo el workspace:

```bash
pnpm lint
```

Ejecutarlo para una aplicación concreta:

```bash
pnpm --filter @repo/portal lint
pnpm --filter @repo/public-web lint
```

El lint está configurado para fallar si encuentra advertencias (`--max-warnings
0`). Actualmente el lint del portal puede quedar bloqueado por una
incompatibilidad conocida entre TypeScript `7.0.2` y
`typescript-eslint@8.67.0`. No se debe desactivar el lint para ocultar este
problema; hay que resolver la compatibilidad de dependencias cuando se aborde.

## Formato

Comprobar el formato de todos los paquetes y aplicaciones:

```bash
pnpm format:check
```

Aplicar el formato automáticamente:

```bash
pnpm format
```

Para formatear una aplicación individual:

```bash
pnpm --filter @repo/portal format
pnpm --filter @repo/public-web format
```

La configuración compartida de Prettier utiliza ancho de línea de 100
caracteres, punto y coma, comillas dobles, comas finales y el plugin de
Tailwind.

## Comandos disponibles

| Comando             | Descripción                                     |
| ------------------- | ----------------------------------------------- |
| `pnpm dev`          | Inicia las dos aplicaciones en modo desarrollo. |
| `pnpm build`        | Construye las aplicaciones.                     |
| `pnpm typecheck`    | Comprueba los tipos.                            |
| `pnpm test`         | Ejecuta Vitest.                                 |
| `pnpm lint`         | Ejecuta ESLint.                                 |
| `pnpm format`       | Formatea los archivos.                          |
| `pnpm format:check` | Comprueba el formato sin modificar archivos.    |

Todos estos comandos también pueden ejecutarse sobre una aplicación usando
`pnpm --filter @repo/portal <comando>` o
`pnpm --filter @repo/public-web <comando>`.

## Consideraciones de desarrollo

- El proyecto utiliza pnpm `11.22.0` y Turborepo para coordinar las tareas del
  monorepo.
- Las dependencias internas se referencian como paquetes del workspace, por
  ejemplo `@repo/ui` y `@repo/config`.
- Los estilos globales compartidos viven en `packages/ui/src/styles/globals.css`
  y están disponibles para ambas aplicaciones.
- Tailwind CSS 4 está integrado mediante Vite en `public-web`; no existe un
  archivo de configuración legacy de Tailwind.
- No hay variables de entorno requeridas actualmente.
- No hay integración con backend, autenticación ni funcionalidades de negocio
  implementadas todavía. La página pública actual es una base mínima y el
  portal está preparado para crecer sobre Next.js.
- Antes de añadir integraciones o APIs de Astro, consulta la documentación
  oficial y conserva las capacidades nativas de Astro cuando sean suficientes.
- No modifiques los directorios generados como `.next/`, `.astro/`, `dist/`,
  `build/` o `out/`.

## Estado actual

El repositorio funciona como una base inicial de frontend. La implementación de
las pantallas, componentes, navegación y funcionalidades propias de Kenko Salud
se realizará sobre esta estructura.

# ArqHexagonal_Practica — Conversión a Arquitectura Hexagonal

Proyecto de ejemplo convertido a una estructura hexagonal/ports-and-adapters.

Estructura principal:

- `entidades/` — Entidades del dominio (modelo).
- `puertos/` — Puertos (interfaces) que definen contratos para adaptadores.
- `casos-de-uso/` — Caso de uso / lógica de aplicación (orquestación de dominio).
- `infraestructura/` — Adaptadores salientes (implementaciones de puertos), p.ej. `RepoMemoria`.
- `interfaz/` — Adaptadores entrantes (HTTP). Contiene `ensamblador.js` para el wiring.

Notas de ejecución:

1. Instalar dependencias:

```powershell
npm install
```

2. Ejecutar en modo producción:

```powershell
npm start
```

3. Ejecutar en desarrollo con `nodemon`:

```powershell
npm run dev
```

Arquitectura:

- Los casos de uso (`casos-de-uso/*`) no dependen de implementaciones concretas; aceptan un repositorio por constructor.
- `puertos/RepositorioTareas.js` describe la interfaz esperada del repositorio.
- `infraestructura/RepoMemoria.js` es un adaptador que implementa ese puerto (en memoria).
- `interfaz/ensamblador.js` es el ensamblador que crea adaptadores y casos de uso y los inyecta.

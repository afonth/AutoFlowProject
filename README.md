Estrategia de baranching

Ramas Principales:

Main → Código estable y listo para producción .... Solo se actualiza mendiante Pull Request aprobados

Develop → Rama base para el desarrollo activo ... Se mergean aqui las nuevas features antes de llegar a producción

Ramas de Soporte (temporales)

feature/... → para nuevas funcionalidades
fix/... → para correcciones
hotfix/... → para emergencias en producción
chore/... → para tareas de mantenimiento o configuración

Estrategia de commit

Estructura: <tipo>(<área>): <descripción breve> <close issue>

Tipos
feat → Nueva funcionalidad
fix → Corrección de bug
docs → Cambios solo en documentación
style → Cambios visuales (CSS, layout, sin lógica)
refactor → Reestructurar código sin cambiar funcionalidad
perf → Mejoras de rendimiento
test → Agregar o modificar pruebas
chore → Tareas menores o mantenimiento (build, dependencias)

Ejemplos de commit:

feat(card): agregar componente CardGame con navegación
fix(api): corregir error al obtener países desde restcountries
style(ui): mejorar márgenes en galería de juegos
docs(readme): actualizar instrucciones de instalación
refactor(router): optimizar rutas con react-router-dom v6

Ejemplo de commit con cierre de issue:

fix(card): corregir bug al cargar imágenes de tarjetas - closes #12

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x';
import reactDom from 'eslint-plugin-react-dom';

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

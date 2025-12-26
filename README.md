# React Twitter Follow Cards

Este proyecto es una aplicación React que simula tarjetas de seguimiento de Twitter (ahora X). Muestra una lista de usuarios con sus avatares, nombres y un botón para seguir o dejar de seguir.

## Características

- **Componentes React**: Usa componentes funcionales con hooks como `useState`.
- **Estilos CSS**: Diseño responsivo con clases CSS personalizadas.
- **Interactividad**: Botones que cambian el estado de seguimiento al hacer clic.
- **Avatares**: Imágenes de perfil obtenidas de Unavatar.io.
- **Lista dinámica**: Los usuarios se renderizan desde un array de datos.

## Tecnologías utilizadas

- **React 19**: Framework para construir la interfaz de usuario.
- **Vite**: Herramienta de desarrollo rápida para bundling y HMR (Hot Module Replacement).
- **JSX**: Sintaxis para escribir componentes React.
- **CSS**: Estilos personalizados para las tarjetas.
- **ESLint**: Linting para mantener la calidad del código.

## Instalación y ejecución

1. Clona el repositorio:

   ```bash
   git clone https://github.com/pepegoterass/react-curso.git
   cd react-curso
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Ejecuta el servidor de desarrollo:

   ```bash
   npm run dev
   ```

4. Abre tu navegador en `http://localhost:5173` para ver la aplicación.

## Estructura del proyecto

- `src/App.jsx`: Componente principal que renderiza la lista de tarjetas.
- `src/TwitterFollowCard.jsx`: Componente para cada tarjeta de usuario.
- `src/App.css`: Estilos para las tarjetas.
- `src/index.css`: Estilos globales.
- `src/main.jsx`: Punto de entrada de la aplicación.

## Funcionalidad

- Cada tarjeta muestra el nombre del usuario, su @username y avatar.
- El botón "Seguir" cambia a "Siguiendo" al hacer clic, y viceversa.
- Los estilos cambian según el estado de seguimiento.

## Contribuir

Si quieres contribuir, haz un fork del repositorio, crea una rama para tus cambios y envía un pull request.

## Licencia

Este proyecto es de código abierto y se distribuye bajo la licencia MIT.

Repositorio: [https://github.com/pepegoterass/react-curso](https://github.com/pepegoterass/react-curso)

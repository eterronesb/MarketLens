# MarketLens

MarketLens es una aplicación web desarrollada con Next.js y TypeScript que permite consultar y gestionar un catálogo de productos utilizando la API pública de DummyJSON.

La aplicación está dirigida tanto a usuarios que quieran consultar los productos disponibles como a usuarios identificados que necesiten modificar o eliminar productos del catálogo.

## Tecnologías utilizadas

- Next.js (App Router)
- React
- TypeScript
- CSS Modules
- DummyJSON
- ESLint

## Funcionalidades

- Visualización del catálogo de productos.
- Búsqueda de productos por nombre.
- Filtrado por categoría y rango de precios.
- Consulta de la información detallada de cada producto.
- Inicio y cierre de sesión.
- Edición de productos para usuarios identificados.
- Eliminación de productos desde el catálogo y desde la página de detalle.
- Gestión de estados de carga y errores.
- Diseño adaptable a diferentes tamaños de pantalla.

## Instalación y ejecución

### Requisitos previos

Para ejecutar el proyecto es necesario tener instalado Node.js 20.9.0 o superior, npm y Git.

Las versiones utilizadas durante el desarrollo son las siguientes:

- Node.js 25.9.0
- npm 11.12.1
- Next.js 16.5.1

### Clonar el repositorio

```bash
git clone https://github.com/eterronesb/MarketLens.git
```

Acceder a la carpeta del proyecto:

```bash
cd MarketLens
```

### Instalar las dependencias

```bash
npm install
```

### Configurar las variables de entorno

En la raíz del proyecto se encuentra el archivo `.env.example`.

Se debe crear una copia de este archivo con el nombre `.env.local` y comprobar que contiene la siguiente variable:

```env
NEXT_PUBLIC_API_URL=https://dummyjson.com
```

### Ejecutar la aplicación

```bash
npm run dev
```

Una vez iniciado el servidor, acceder desde el navegador a:

http://localhost:3000

## Credenciales de prueba

Para iniciar sesión se pueden utilizar las credenciales de prueba proporcionadas por DummyJSON.

| Campo | Valor |
| ------ | ------ |
| Usuario | emilys |
| Contraseña | emilyspass |

Una vez iniciada la sesión se habilitan las opciones de edición y eliminación de productos.

Al cerrar sesión se eliminan los datos de autenticación y se redirige al usuario a la página de inicio de sesión.

## Estructura del proyecto

El proyecto se ha organizado en diferentes carpetas para separar las responsabilidades y facilitar el mantenimiento del código.

| Carpeta | Contenido |
| -------- | --------- |
| app | Páginas, rutas y estructura general de la aplicación. |
| components | Componentes reutilizables y sus estilos. |
| context | Gestión global de la autenticación y de los cambios en los productos. |
| hooks | Hooks personalizados. |
| services | Peticiones a la API de DummyJSON. |
| types | Interfaces y tipos de TypeScript. |
| utils | Funciones auxiliares para el filtrado de productos. |

## Funcionamiento de la aplicación

### Catálogo de productos

La página principal utiliza un Server Component para obtener los primeros 30 productos y las categorías disponibles mediante peticiones a la API.

Se ha configurado ISR (Incremental Static Regeneration) con un tiempo de revalidación de 60 segundos.

Los productos obtenidos se pasan mediante props al componente encargado de mostrar y gestionar el listado.

Para las búsquedas se ha añadido una espera de 400 milisegundos antes de realizar la petición, evitando realizar una consulta por cada carácter introducido por el usuario.

### Autenticación

La autenticación se realiza mediante una petición POST al endpoint `/auth/login`.

Para gestionar la sesión se ha utilizado un contexto de autenticación junto con un reducer que dispone de dos acciones:

- LOGIN_SUCCESS, que almacena los datos del usuario y los tokens recibidos.
- LOGOUT, que restablece el estado inicial de la sesión.

El contexto permite consultar el estado de autenticación desde los diferentes componentes de la aplicación.

### Detalle de productos

Cada producto dispone de una página de detalle accesible mediante la ruta dinámica `/products/[id]`.

Esta página obtiene la información del producto desde el servidor utilizando su identificador.

Los usuarios identificados pueden modificar el nombre, la descripción, el precio y las unidades disponibles del producto. También pueden eliminarlo después de confirmar la operación.

### Gestión de los cambios

DummyJSON simula las operaciones de edición y eliminación, por lo que los cambios realizados no se almacenan permanentemente en la API.

Para solucionar esta limitación se ha creado un contexto de productos que permite conservar las modificaciones y eliminaciones mientras se navega por la aplicación.

Al recargar completamente la página se recuperan los datos originales de la API y se pierde la sesión iniciada.

## Hooks utilizados

- **useState:** gestión de formularios, productos, filtros, estados de carga y mensajes de error.
- **useEffect:** realización de nuevas consultas a la API cuando cambian los filtros o la búsqueda.
- **useMemo:** cálculo del listado de productos filtrados teniendo en cuenta las modificaciones y eliminaciones realizadas.
- **useContext:** acceso a los contextos de autenticación y productos.
- **useReducer:** gestión del estado de autenticación mediante las acciones de inicio y cierre de sesión.

## API utilizada

Se ha utilizado la API pública de DummyJSON sin desarrollar un backend propio.

Documentación: https://dummyjson.com/docs

| Método | Endpoint | Funcionalidad |
| ------ | -------- | ------------- |
| GET | /products | Obtener productos |
| GET | /products/search | Buscar productos |
| GET | /products/category-list | Obtener categorías |
| GET | /products/:id | Obtener un producto |
| POST | /auth/login | Iniciar sesión |
| PUT | /products/:id | Editar un producto |
| DELETE | /products/:id | Eliminar un producto |

## Comprobaciones

Durante el desarrollo se han realizado comprobaciones de funcionamiento de los filtros, el inicio y cierre de sesión, la navegación entre páginas y las operaciones de edición y eliminación.

Para comprobar el código con ESLint:

```bash
npm run lint
```

Para comprobar los tipos de TypeScript:

```bash
npx tsc --noEmit
```

Para generar la compilación de producción:

```bash
npm run build
```

Para ejecutar la versión de producción una vez compilada:

```bash
npm start
```

## Vídeo de demostración



## Uso de IA

Durante el desarrollo de esta práctica he utilizado ChatGPT como herramienta de apoyo para organizar la estructura del proyecto, generar propuestas de código y resolver errores que han ido apareciendo durante la implementación.

También lo he utilizado para trabajar los estilos, entender el funcionamiento de algunos hooks de React, configurar la revalidación de los productos mediante ISR y preparar la documentación del proyecto.

He ido revisando y adaptando el código generado a medida que avanzaba en la práctica, comprobando el funcionamiento de cada apartado antes de continuar con el siguiente.

Entre las correcciones realizadas se encuentran problemas con las importaciones, la definición de interfaces de TypeScript, la gestión de estados con useState y la sincronización de los productos modificados entre el catálogo y la página de detalle.

Finalmente, he realizado comprobaciones mediante ESLint, TypeScript y la compilación de producción.

## Autor

Enric Terrones
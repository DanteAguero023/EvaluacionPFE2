# Aysén Vivo 🏔️

Plataforma web de **experiencias turísticas sostenibles** de la Región de Aysén (Patagonia chilena), desarrollada como Evaluación UA2 — *Interacción con documentos HTML usando JavaScript* (E2-JS-DOM-2026).

Construida con **HTML5, CSS3 y JavaScript puro**, sin frameworks.

## Contenido del repositorio

```
tu-repositorio/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Funcionalidades

- **Catálogo dinámico**: las tarjetas de experiencias se generan en tiempo de ejecución a partir de un arreglo de objetos `experiencias` (no están escritas a mano en el HTML).
- **Filtros por categoría**: botones (Navegación, Trekking, Pesca, Cultura, Todos) que usan `addEventListener` y `classList` para marcar el filtro activo y volver a renderizar el catálogo.
- **Ver más / Ver menos**: cada tarjeta permite mostrar u ocultar su descripción mediante `classList.toggle`.
- **Formulario de reserva validado en JavaScript**:
  - Campos: nombre completo, email, experiencia (select poblado desde el arreglo), número de personas y fecha.
  - Validaciones: campos obligatorios, formato de email, y que el número de personas no supere los `cuposDisponibles` de la experiencia elegida.
  - Los errores se muestran en el DOM junto a cada campo (no con `alert`).
  - Al validar correctamente, se descuentan los cupos y se muestra un mensaje de éxito.
- **Seguridad**: los datos de las experiencias se insertan con `textContent`, evitando inyección de HTML.

## Estructura del código (script.js)

| Función | Responsabilidad |
|---|---|
| `renderExperiencias(lista)` | Genera y muestra las tarjetas en el DOM |
| `crearTarjeta(experiencia)` | Crea el elemento DOM de una tarjeta |
| `filtrarPorCategoria(categoria)` | Devuelve el subconjunto de experiencias de una categoría |
| `configurarFiltros()` | Agrega los listeners de los botones de filtro |
| `alternarDescripcion(boton, descripcion)` | Muestra/oculta la descripción de una tarjeta |
| `poblarSelectExperiencias()` | Llena el `<select>` del formulario desde el arreglo |
| `validarFormulario(datos)` | Valida todos los campos del formulario de reserva |
| `mostrarError(campo, mensaje)` / `limpiarErrores()` | Muestran/limpian errores en el DOM |
| `descontarCupo(id, personas)` | Actualiza los cupos disponibles y vuelve a renderizar |

## Cómo ejecutar

1. Clona el repositorio.
2. Abre `index.html` en tu navegador (no requiere servidor ni instalación).

## Paleta de colores

- **Burdeo** `#7a1f3d` — acentos, precios, errores.
- **Verde Hunter** `#355e3b` — navegación, botón de envío.
- **Azul Marino** `#0a1f44` — encabezado, títulos, footer.

## Criterios UA2 cubiertos

| Criterio | Evidencia |
|---|---|
| 2.1.1 Modificar el DOM con JavaScript | `renderExperiencias`, filtros, `classList.toggle` |
| 2.1.2 Validar formularios con buenas prácticas de seguridad | `validarFormulario`, `mostrarError`, uso de `textContent` |
| 2.1.3 Usar arreglos y objetos para organizar datos | Arreglo `experiencias` |
| 2.1.4 Organizar el código en funciones reutilizables | Funciones con nombres claros y responsabilidad única |

---
¡Mucho éxito! Patagonia Aysén — Reserva de Naturaleza.

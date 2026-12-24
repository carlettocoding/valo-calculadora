# ⚡ Valo — Conversor de Divisas Standalone

<p align="center">
  <strong>Una herramienta web progresiva (PWA) de consulta y conversión rápida de divisas en tiempo real diseñada específicamente para el mercado de Venezuela.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Versión-v1.10.2-blue?style=for-the-badge&logo=semver" alt="Version">
  <img src="https://img.shields.io/badge/PWA-Soportado-brightgreen?style=for-the-badge&logo=progressive-web-apps" alt="PWA">
  <img src="https://img.shields.io/badge/Offline-100%25_Autónomo-success?style=for-the-badge" alt="Offline Ready">
</p>

---

## ✨ Características Principales

*   **👤 Beneficiario en Pago Móvil, Tasa Personalizada Transversal y Fechas Exactas BCV (v1.10.2)**: Campo opcional de *Beneficiario / Titular* en cuentas de Pago Móvil para identificar quién recibe tanto al compartir como al pegar datos en apps bancarias; selector completo de tasas (*Dólar BCV, Euro BCV, Promedio, USDT y ✍️ Tasa Propia*) integrado en *Lista de Compras*, *Vuelto Mixto* y *Comparador de Precios*; y formato con día de la semana y fecha real de vigencia (ej. *Miércoles 30/12*, *Lunes 28/12*) en avisos y alertas BCV respaldado por calendario de feriados bancarios SUDEBAN.
*   **🌐 Detección de Samsung Internet y Lanzador Directo a Chrome (v1.10.1)**: Banner de recomendación y botón de 1 toque (`intent://`) para abrir e instalar Valo directamente en Google Chrome cuando se accede desde Internet de Samsung, además de solicitud síncrona de permisos en Android.
*   **🔔 Alertas Instantáneas del BCV vía Web Push (v1.10.0)**: Suscripción a notificaciones push en tiempo real (iOS 16.4+ PWA instalada y Android) con variación porcentual del BCV y botón de prueba integrado desde Ajustes.
*   **🌐 Soporte Multilenguaje 100% Offline — ES / EN / PT (v1.10.0)**: Selector de idioma en Ajustes (Español, Inglés y Portugués) con detección automática del navegador y persistencia local sin depender de conexión.
*   **⚖️ Tarjeta de Tasa Promedio en Panel Hero y Cabecera Compacta PWA (v1.9.1)**: Incorporación de la cuarta tarjeta dedicada `⚖️ Promedio` en el módulo principal de Tasas Oficiales y de Mercado (cuadrícula simétrica 2×2 en móvil y 4 en fila en escritorio, alineada con Valo iOS), además de la reducción calibrada del espaciado superior ("frente") del encabezado cuando Valo corre instalada desde el ícono de inicio (`standalone`).
*   **🧭 Navegación Modular de 3 Vistas (v1.9.0)**: Dock flotante inferior en smartphones y pestañas superiores en escritorio (*Calculadora*, *Herramientas* e *Historial*), acompañado de una barra compacta de tasas en vivo de una sola línea en las vistas secundarias.
*   **⚖️ Tasa Promedio Directa (v1.9.0)**: Nueva opción `⚖️ Promedio` en la calculadora que computa automáticamente la media exacta entre el **Dólar BCV** y **USDT P2P**, adaptando la botonera de 5 tasas para máxima comodidad táctil en móviles.
*   **📲 Gestor y Compartidor de Pago Móvil (v1.9.0)**: Registro local multi-cuenta con catálogo completo de los **27 bancos venezolanos afiliados** (código oficial `01XX` + nombre, diferenciando `0102` BDV y `0175` BDT), selector entre *Solo mis datos* (en líneas claramente separadas para banco, cédula/RIF y teléfono) y *Datos + Monto*, copiado plano para apps bancarias y envío directo por WhatsApp/Web Share.
*   **🛠️ Centro de 5 Herramientas Financieras (v1.9.0)**: Hub en cuadrícula con vistas dedicadas para *Datos de Pago Móvil*, *Comparador de Precios (Divisas vs Dólar/Euro BCV)*, *Calculadora de Vuelto Mixto ($ + Bs)*, *Lista de Compras y Presupuesto* y *Proyección Cambiaria e Inflación*.
*   **📊 Pestaña de Historial Unificada (v1.9.0)**: Integra en un solo lugar las sub-pestañas *Tasas Históricas* (curva SVG y filtro Mes a Mes) y *Mis Cálculos* (con botón `↩️ Cargar` que regresa automáticamente a la Calculadora).
*   **📅 Filtro Mes a Mes en Tendencia Histórica (v1.8.1)**: Botón amplio y desplegable interactivo con selector de año y mes específico para analizar la evolución cambiaria con métricas de inicio, cierre y variación porcentual neta.
*   **🔮 Base de Análisis Configurable en Proyección (v1.8.1)**: Selector de base histórica (30d, 60d, 90d, 180d, 1a) activo de forma dinámica e inteligente al seleccionar el Ritmo Real BCV.
*   **☀️ Modo Claro en Historial de Cálculos (v1.8.1)**: Rediseño con fondos blancos puros, bordes claros (`#cbd5e1`), tipografía de alto contraste (`#1e293b`) y botones de acción perfectamente visibles.
*   **👆 Prevención de Doble-Toque y Zoom Accidental (v1.8.1)**: Bloqueo de ampliaciones táctiles no deseadas mediante `touch-action: pan-x pan-y;` y `touch-action: manipulation;`.
*   **💶 Corrección en Búsqueda Histórica de Euros (v1.8.1)**: Búsqueda fidedigna con formato `YYYY/MM/DD`, fallback automático a días hábiles previos y reactividad instantánea al seleccionar fecha en el calendario.
*   **⚡ Detección Robusta de Tasa Nueva del BCV (v1.8.1)**: Soporte multi-entorno con proxy local y contingencia ante bloqueos CORS en DolarVzla API para alternar fluidamente entre Tasa Hoy y Tasa Nueva.
*   **🏛️ Panel Hero de Tasas Desacoplado**: Extracción del módulo de cotizaciones fuera del contenedor de interacción de la calculadora a un bloque superior independiente, manteniendo la distribución clásica optimizada con tasas oficiales (Dólar BCV y Euro BCV) lado a lado y la tasa USDT P2P centrada debajo.
*   **📈 Módulo de Proyección Cambiaria e Inflación con Gráfica Integrada**: Simulador analítico interactivo con estimación mensual de devaluación del BCV, horizontes de tiempo (7d, 15d, 30d, 60d, 90d), escenarios ajustables y gráfica interactiva de tendencia histórica real más proyección estimada continua (línea punteada dorada, punto Hoy en verde esmeralda y tooltip táctil).
*   **🕒 Carga Fidedigna del Historial de Cálculos**: Al recuperar una conversión previa del historial, se utiliza exactamente la cotización del día en que se realizó (`tasaNum`), bloqueando la conversión con absoluta fidelidad histórica e incorporando un banner interactivo que permite comparar y alternar con un toque a la tasa en vivo de hoy.
*   **📅 Fidelidad Calendario y Fechas Exactas en Histórico**: Filtro temporal calibrado por días exactos de calendario (1 Año = misma fecha de hoy pero del año pasado, 6m, 3m, 1m, 10d) y visualización completa de fechas `DD/MM/AAAA`.
*   **🪙 Binance P2P Directo Sin Fallbacks Inexactos**: Consulta exclusiva y fidedigna a la API oficial de Binance P2P vía CriptoYa, eliminando proveedores alternativos de cotización inexacta (Yadio) y recurriendo a la última cotización real en caché local en caso de interrupción de red.
*   **🕒 Historial de Cálculos Integrado**: Sección desplegable que registra cronológicamente cada conversión efectuada (`localStorage`), detallando fecha/hora, divisa, tipo de tasa aplicada, monto de entrada y total resultante, con botones de un toque para copiar montos formateados a 2 decimales para bancos o recargar los valores en los campos de la calculadora.
*   **🏦 Copiado Bancario Estricto a 2 Decimales**: El botón "Copiar número" normaliza estrictamente a dos cifras decimales con coma decimal y sin separadores de miles (ej. `162938,16`), evitando que se trasladen 3 o más decimales que multipliquen por 10 el importe en apps bancarias móviles (Pago Móvil / Transferencias).
*   **✍️ Solución a Copiado en Tasa Personalizada y Montos Redondos**: Eliminación de bloqueos silenciosos al copiar cifras con `0,00` y reconocimiento pleno de etiquetas y símbolos para tasas personalizadas.
*   **📶 Blindaje 100% Offline y Estilos Autónomos**: Hoja de estilos autónoma local (`styles.css`) precacheada en la PWA, tipografía de sistema de alta fidelidad y contrastes oscuros reforzados para erradicar la pérdida de diseño y textos ilegibles ante fallos de CDN o sesiones offline prolongadas.
*   **⚡ Modo de Prueba Offline por URL (`?test_offline=true`)**: Parámetro especial para auditar y verificar el comportamiento y renderizado completamente offline de la app directamente desde el smartphone sin apagar el Wi-Fi.
*   **🔢 Calculadora Aritmética Integrada (+, −, ×, ÷)**: Posibilidad de escribir y resolver operaciones matemáticas directamente en los campos de entrada de Divisa y Bolívares con barra táctil de operadores rápidos especialmente diseñada para su uso en smartphones.
*   **🏛️ Sincronización en Vivo de Tasa Emitida (Próximo Día / Lunes)**: Aviso informativo y selector unificados entre el cuadro principal y los selectores; al seleccionar `[ ✨ Nueva ]`, el cuadro principal de tasas (Hero Rates) y los diferenciales se actualizan de forma instantánea.
*   **🔄 Conversión Bidireccional en Vivo**: Conversiones instantáneas de *Divisa ⇄ Bolívares* mostrando resultados en formato estándar (`USD`, `EUR`, `USDT`) con cuatro opciones segmentadas:
    *   **🏛️ Dólar Oficial (BCV)** (con spread comparativo vs USDT P2P).
    *   **🇪🇺 Euro Oficial (BCV)** (con spread comparativo vs USDT P2P).
    *   **🪙 USDT (Binance P2P)** (con cálculo automático de la brecha/spread cambiario respecto al BCV).
    *   **✍️ Tasa Personalizada** (guardada persistentemente en `localStorage`).
*   **📊 Diferenciales Cambiarios Duales en el Panel de Tasas**: Indicadores de spread en tiempo real para **USD BCV vs USDT P2P** y el nuevo **EUR BCV vs USDT P2P**, permitiendo comparar ambas tasas oficiales contra el mercado P2P al mismo tiempo.
*   **📐 Selector de Tamaño de Interfaz**: Permite cambiar la escala de la aplicación entre 3 tamaños (*Compacto*, *Normal* y *Amplio*) adaptándose perfectamente a cualquier preferencia de pantalla.
*   **📱 Botón de Refrescar Flotante en Móvil**: Botón de acción flotante (FAB) posicionado de forma fija en la esquina inferior derecha en dispositivos móviles para un acceso rápido y sin esfuerzo al desplazarse por la página.
*   **📊 Gráficas de Tendencia Interactivas**: Widget colapsable con curvas SVG interactivas y táctiles que muestran el historial de tasas para rangos de `10d`, `1m`, `3m`, `6m` y `1a` (incluyendo la variación porcentual diaria en el tooltip táctil).
*   **🔍 Buscador Histórico**: Consulta tasas de cambio de fechas anteriores para Dólar BCV, Euro BCV y Dólar Paralelo (Referencial USDT) con un selector inteligente que limpia el estado al alternar entre divisas.
*   **🎨 Personalización Premium y Modo Claro Ajustado**: Cambia el color de acento, el tema (Claro / Oscuro con legibilidad completa en módulos de tasas) y el fondo (*Sólido Pizarra*, *Aurora Cósmica*, *Rejilla Cibernética*) adaptándose y sincronizándose con la barra de navegación del móvil.
*   **📶 Soporte Offline-First**: Funciona 100% sin conexión una vez instalada en tu ordenador o dispositivo móvil gracias a su Service Worker integrado.

---

## 🛠️ Stack Tecnológico

*   **Frontend**: HTML5, CSS3 (Vanilla + Tailwind CSS v3 vía CDN).
*   **Lógica**: JavaScript (ES6 Modules) sin frameworks pesados para un rendimiento óptimo.
*   **APIs Externas**:
    *   [DolarVzla](https://rates.dolarvzla.com/) para cotizaciones oficiales actuales y emitidas del BCV.
    *   [DolarAPI](https://dolarapi.com/) para históricos y como fallback.
    *   [CriptoYa](https://criptoya.com/) para cotización de mercado directa de Binance P2P.
*   **Servidor**: Express JS (servidor local mínimo de contingencia para Single Page Apps).

---

## 💻 Instalación y Ejecución Local

Para ejecutar Valo en tu máquina de desarrollo de forma local:

1. Asegúrate de tener instalado [Node.js](https://nodejs.org/).
2. Clona el repositorio e ingresa a la carpeta del proyecto:
   ```bash
   git clone https://github.com/tu-usuario/valo.git
   cd valo
   ```
3. Instala las dependencias necesarias:
   ```bash
   npm install
   ```
4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   # o alternativamente:
   node server.js
   ```
5. Abre tu navegador en la URL indicada por la consola (ej. [http://localhost:3001](http://localhost:3001) o la ruta de archivo `index.html` con parámetros).

---

## 📱 Soporte PWA

Para instalar la aplicación en tu pantalla de inicio en Android, iOS o tu Escritorio:
1. Abre el enlace del sitio desplegado en tu navegador preferido.
2. Haz clic en el botón de **Instalar aplicación** en la barra del navegador o selecciona **Agregar a la pantalla de inicio** en el menú de compartir de Safari (iOS).

/**
 * Valo — Motor Declarativo y Diccionario de Internacionalización (i18n)
 * Idiomas soportados: Español (es), English (en), Português (pt)
 * Compatible 100% Offline (PWA) — Sin parpadeos (recarga limpia al cambiar idioma)
 */

(function () {
  const SUPPORTED_LANGS = ['es', 'en', 'pt'];
  const LANG_STORAGE_KEY = 'valoLang';

  function resolveInitialLang() {
    try {
      const urlLang = new URLSearchParams(window.location.search).get('lang');
      if (urlLang && SUPPORTED_LANGS.includes(urlLang.toLowerCase())) {
        const normalized = urlLang.toLowerCase();
        localStorage.setItem(LANG_STORAGE_KEY, normalized);
        return normalized;
      }
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.includes(saved)) {
        return saved;
      }
    } catch (e) {}
    return 'es';
  }

  const VALO_I18N = {
    es: {
      meta: {
        title: 'Valo v1.10.1 - Conversor y Herramientas Cambiarias'
      },
      common: {
        close: 'Cerrar',
        cancel: 'Cancelar',
        clear: 'Borrar',
        clearAll: 'Borrar todo',
        clean: 'Limpiar',
        copy: 'Copiar',
        copied: '¡Copiado!',
        loading: 'Cargando...',
        noConnection: 'Sin conexión',
        search: 'Buscar',
        understand: 'Entendido',
        today: 'Hoy',
        daily: 'diario',
        months: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
      },
      header: {
        settingsTitle: 'Personalizar diseño',
        refreshTitle: 'Actualizar tasas ahora',
        shareTitle: 'Compartir aplicación',
        themeTitle: 'Cambiar tema claro/oscuro'
      },
      nav: {
        calc: 'Calculadora',
        tools: 'Herramientas',
        hist: 'Historial'
      },
      settings: {
        title: 'Personalizar Interfaz',
        languageTitle: 'Idioma / Language',
        uiSizeTitle: 'Tamaño de la Interfaz',
        sizeCompact: 'Compacto',
        sizeNormal: 'Normal',
        sizeLarge: 'Amplio',
        accentTitle: 'Color de Acento (Tema)',
        accentBlue: 'Azul',
        accentGreen: 'Verde',
        accentGold: 'Oro',
        accentPurple: 'Púrpura',
        accentRose: 'Coral',
        bgTitle: 'Estilo de Fondo Premium',
        bgSimple: 'Simple',
        bgAurora: 'Aurora',
        bgGrid: 'Rejilla',
        pushTitle: 'Alertas Instantáneas BCV',
        pushEnable: '🔔 Activar alertas BCV',
        pushDisable: '🔕 Desactivar alertas',
        pushInstallBtn: '📲 Instalar en iPhone',
        pushBlockedBtn: '🔒 Permiso denegado',
        pushTest: '🧪 Probar alerta',
        pushSending: '⏳ Enviando...',
        pushSent: '✅ ¡Enviada!',
        pushBadgeChecking: 'Verificando...',
        pushBadgeActive: 'Activas',
        pushBadgeInactive: 'Desactivadas',
        pushBadgeInstall: 'Instalar app primero',
        pushBadgeUnsupported: 'No soportado',
        pushBadgeBlocked: 'Bloqueado',
        pushHintDefault: 'Recibe la tasa nueva apenas el BCV la publique (iOS 16.4+ y Android).',
        pushHintActive: 'Recibirás la alerta apenas el BCV publique la nueva tasa del día siguiente.',
        pushHintIosInstall: 'En iPhone, toca Compartir → "Agregar a pantalla de inicio" y abre Valo desde el ícono para activar alertas.',
        pushHintBlocked: 'Habilita las notificaciones de Valo en los ajustes de tu navegador o sistema.',
        pushHintUnsupported: 'Este navegador no soporta notificaciones Web Push.'
      },
      sync: {
        autoTitle: 'Sincronización Automática',
        updating: 'Actualizando tasas...',
        synced: 'Sincronizado {time}',
        offlineTitle: 'Modo Sin Conexión',
        offlineTestTitle: '⚡ Modo Offline (Prueba)',
        offlineSaved: 'Última tasa: {time}',
        offlineLocal: 'Guardado local',
        netRestored: '¡Conexión restablecida! Actualizando tasas...',
        netOffline: 'Modo sin conexión. Usando datos guardados.'
      },
      pwa: {
        installTitle: 'Instala Valo como una APP',
        installSubtitle: 'Acceso instantáneo sin conexión y a pantalla completa.',
        installBtn: 'Instalar App 🚀',
        howToInstall: 'Cómo instalar',
        modalTitle: '📲 Instalar como APP',
        modalSubtitle: 'Disfruta de la mejor experiencia de usuario en tu dispositivo.',
        updateTitle: '¡Nueva versión disponible!',
        updateSubtitle: 'Hay una actualización lista para instalar.',
        updateBtn: 'Actualizar',
        updatingBtn: 'Actualizando...',
        iosTitle: 'En iPhone / iPad (Safari)',
        iosStep1: 'Abre esta página en el navegador <strong>Safari</strong>.',
        iosStep2: 'Toca el botón de <strong>Compartir</strong> (cuadrado con flecha hacia arriba).',
        iosStep3: 'Desliza hacia abajo y elige <strong>"Agregar a inicio"</strong>.',
        androidTitle: 'En Android (Chrome)',
        androidStep1: 'Abre esta página en <strong>Chrome</strong>.',
        androidStep2: 'Toca los <strong>tres puntos</strong> en la esquina superior derecha.',
        androidStep3: 'Selecciona <strong>"Instalar aplicación"</strong> o <strong>"Agregar a la pantalla principal"</strong>.'
      },
      hero: {
        title: 'Tasas Oficiales y de Mercado',
        live: 'En tiempo real',
        newRateBadge: '✨ Tasa Nueva',
        dolarBcv: 'Dólar BCV',
        euroBcv: 'Euro BCV',
        promedio: 'Promedio',
        promedioTitle: 'Promedio exacto entre Dólar BCV y USDT P2P',
        usdtP2p: 'USDT P2P',
        spreadUsd: 'USD BCV vs USDT:',
        spreadEur: 'EUR BCV vs USDT:',
        higher: '+ Mayor',
        lower: '− Menor',
        tasaHoy: '📅 Tasa Hoy',
        tasaNueva: '✨ Tasa Nueva',
        newRateTitle: '¡Nueva Tasa BCV Emitida!',
        valuePrefix: 'Valor',
        available: 'Disponible',
        compactProm: 'Prom:',
        compactNew: '✨ Nueva'
      },
      calc: {
        tabDolar: 'Dólar',
        tabEuro: 'Euro',
        tabUsdt: 'USDT',
        tabPromedio: 'Promedio',
        tabPropia: 'Propia',
        customRateLabel: 'Ingresa tu Tasa Personalizada (Bs)',
        customRatePlaceholder: 'Ej. 45,50',
        customRateUnset: 'Tasa no definida',
        histBtnDolar: '¿Quieres usar el Dólar BCV de otro día? Buscar histórica',
        histBtnEuro: '¿Quieres usar el Euro BCV de otro día? Buscar histórica',
        histBtnUsdt: '¿Quieres consultar la tasa histórica del Dólar Paralelo? (Referencial USDT)',
        histLabelDolar: 'Fecha de la tasa Dólar BCV',
        histLabelEuro: 'Fecha de la tasa Euro BCV',
        histLabelUsdt: 'Fecha de la tasa Dólar Paralelo (Referencial para USDT)',
        usdtHistNote: 'ℹ️ <strong>Nota sobre USDT:</strong> Binance P2P no posee registro histórico diario en la API. Se consulta la tasa del Dólar Paralelo como referencia histórica de mercado.',
        labelUsd: 'Dólares (USD)',
        labelEur: 'Euros (EUR)',
        labelUsdt: 'USDT (Binance)',
        labelProm: 'Dólares (Tasa Promedio)',
        labelPropia: 'Divisas (USD/EUR)',
        labelBs: 'Bolívares (Bs)',
        appliedRate: 'Tasa aplicada:',
        equalsTo: 'Equivale a',
        copyNum: 'Copiar número',
        copyNumTitle: 'Copiar solo el número del resultado',
        copyDetail: 'Copiar detalle',
        copyDetailTitle: 'Copiar resumen detallado de la conversión',
        quickPmBtn: 'Datos de Pago Móvil / Cobrar',
        opAdd: 'Sumar',
        opSub: 'Restar',
        opMul: 'Multiplicar',
        opDiv: 'Dividir',
        opOpen: 'Abrir paréntesis',
        opClose: 'Cerrar paréntesis',
        opEq: 'Calcular total',
        opClear: 'Borrar entrada',
        historicalTag: 'Histórica {date}'
      },
      tools: {
        hubTitle: 'Herramientas Financieras',
        hubSubtitle: 'Utilidades prácticas para cobros, compras, vuelto mixto y análisis cambiario.',
        backToHub: 'Volver a Herramientas',
        cardPmTitle: 'Datos de Pago Móvil',
        cardPmDesc: 'Guarda tus bancos afiliados y comparte o copia tus datos con o sin monto en formato bancario.',
        cardPmBadge: '{n} cuentas',
        cardPmBadgeOne: '1 cuenta',
        cardCompTitle: 'Comparador de Precios',
        cardCompBadge: 'Divisas vs BCV',
        cardCompDesc: 'Descubre si te conviene más pagar en divisas/USDT o en Bolívares a tasa Dólar/Euro BCV.',
        cardVueltoTitle: 'Vuelto Mixto',
        cardVueltoBadge: 'Efectivo + Bs',
        cardVueltoDesc: 'Calcula el cambio exacto combinando billetes en dólares y el resto en Bs para Pago Móvil.',
        cardShopTitle: 'Lista de Compras y Presupuesto',
        cardShopBadge: '{n} artículos',
        cardShopBadgeOne: '1 artículo',
        cardShopDesc: 'Suma productos con cantidades y controla tu límite de presupuesto en Divisa y Bs en vivo.',
        cardProyTitle: 'Proyección Cambiaria e Inflación',
        cardProyBadge: 'Simulador SVG',
        cardProyDesc: 'Proyecta la evolución del tipo de cambio a 7, 15, 30, 60 o 90 días según el ritmo real del BCV o escenarios personalizados.',
        toolTitlePm: '📲 Datos de Pago Móvil',
        toolTitleComp: '⚖️ Comparador de Precios (Divisas vs BCV / Euro)',
        toolTitleVuelto: '💵 Calculadora de Vuelto Mixto ($ + Bs)',
        toolTitleShop: '🛒 Lista de Compras y Presupuesto',
        toolTitleProy: '🔮 Proyección Cambiaria e Inflación'
      },
      pm: {
        myAccounts: 'Mis Cuentas de Pago Móvil',
        tapAccountHint: 'Toca una cuenta para seleccionarla y compartir o copiar.',
        addBtn: '+ Agregar',
        newAccountTitle: 'Nueva cuenta de Pago Móvil',
        editAccountTitle: 'Editar cuenta de Pago Móvil',
        bankLabel: 'Banco afiliado (Código + Nombre)',
        docLabel: 'Cédula / RIF',
        phoneLabel: 'Teléfono afiliado',
        aliasLabel: 'Alias opcional (para identificarla rápido)',
        aliasPlaceholder: 'Ej. Personal, Tienda, Principal...',
        saveAccountBtn: '💾 Guardar Cuenta',
        sendOrCopyTitle: 'Enviar o Copiar Pago Móvil',
        noAccountBadge: 'Sin cuenta',
        whatToShare: '¿Qué deseas compartir o copiar?',
        onlyData: 'Solo mis datos',
        dataWithAmount: 'Datos + Monto',
        amountBsLabel: 'Monto a cobrar en Bolívares (Bs)',
        pullFromCalc: 'Traer de Calculadora',
        previewLabel: 'Vista previa del mensaje (línea por línea)',
        previewEmpty: 'Agrega y selecciona una cuenta para previsualizar tus datos.',
        copyBankBtn: 'Copiar para App Bancaria',
        shareAppsBtn: 'Compartir por WhatsApp / Apps',
        shareShortBtn: '📤 Compartir datos / cobro',
        bankHint: '<strong>Copiar para App Bancaria</strong> copia las líneas limpias (código 01XX, cédula, teléfono y monto con coma) listas para pegar en BDV, Banesco, Mercantil, Bancamiga, BDT, BNC y demás bancos.',
        quickModalSub: 'Elige tu banco y envía o copia con o sin monto.',
        manageAccountsBtn: '⚙️ Gestionar o agregar cuentas de Pago Móvil',
        emptyList: 'Aún no tienes cuentas guardadas. Toca «+ Agregar» para guardar tu primer Pago Móvil.'
      },
      comp: {
        title: 'Comparar Oferta en Divisas vs Tasa Oficial',
        subtitle: 'Ingresa ambos precios para saber con cuál pagas menos realmente.',
        offerATitle: '💵 Oferta A — Pago en Divisas / USDT',
        offerASub: 'Efectivo / Zelle / P2P',
        offerAPlaceholder: 'Ej. 100',
        offerBTitle: '🏛️ Oferta B — Pago en Bolívares (BCV)',
        modeUsd: '💵 Dólar BCV',
        modeEur: '💶 Euro BCV',
        modeBs: '🇻🇪 Monto Bs',
        offerBPlaceholder: 'Ej. 120',
        equivBs: 'Equivalente en Bs:',
        realCostB: 'Costo real Oferta B (en USDT)',
        netSavings: 'Ahorro neto estimado',
        breakeven: '🎯 Punto de equilibrio (Breakeven BCV):',
        copySummary: '📋 Copiar comparativa',
        waitingBadge: 'Esperando montos',
        waitingTitle: 'Ingresa ambas ofertas para comparar',
        waitingSub: 'Calcularemos el costo real al valor de reposición USDT P2P.',
        tieBadge: '⚖️ Empate Técnico',
        tieTitle: 'Ambas ofertas cuestan prácticamente lo mismo',
        tieSub: 'Elige la opción que te resulte más cómoda de pagar.',
        winBBadge: '🏛️ Conviene Oferta B (Pagar en Bs)',
        winBTitle: 'Ahorras ${diff} pagando en Bolívares',
        winBSub: 'Equivale a ahorrar {bs} ({pct}% menos que pagar ${valA} en divisas).',
        winABadge: '💵 Conviene Oferta A (Pagar en Divisas)',
        winATitle: 'Ahorras ${diff} pagando en Divisas / USDT',
        winASub: 'Pagar la Oferta B equivale realmente a ${realB} ({bs} más caro).',
        maxPrefix: 'Máx.'
      },
      vuelto: {
        title: 'Calculadora de Vuelto Mixto ($ + Bs)',
        subtitle: 'Ideal cuando pagan con un billete grande en dólares y devuelves parte en efectivo y parte en Pago Móvil.',
        rateLabel: 'Tasa aplicada a la cuenta',
        totalUsdLabel: 'Total cuenta ($)',
        totalBsLabel: 'Total cuenta (Bs)',
        clientPaysTitle: '🙌 Lo que entrega el cliente',
        billsUsdLabel: 'Billetes en USD ($)',
        extraBsLabel: 'Pago adicional en Bs',
        changeTotalLabel: 'Vuelto total a entregar',
        missingLabel: '⚠️ Falta por cobrar al cliente',
        equivTo: 'Equivalente a {bs}',
        missingBs: 'Faltan {bs}',
        incompletePay: '(Pago incompleto)',
        giveUsdLabel: '💵 Billetes en $ que darás de vuelto',
        allInBsBtn: 'Todo en Bs ($0)',
        pmRestLabel: '📱 Resto exacto por Pago Móvil:',
        remainingSub: '(${usd} en Bs a {rate})',
        remainingZero: '($0,00 restantes)',
        exceedsSub: '⚠️ Excedes el vuelto por ${usd}',
        copyBsBtn: '🔢 Copiar monto Bs',
        clearBtn: '🗑️ Limpiar'
      },
      shop: {
        title: 'Lista de Compras y Presupuesto',
        subtitle: 'Se guarda automáticamente en tu teléfono mientras compras.',
        rateLabel: 'Tasa de cálculo de la lista',
        budgetLabel: '🎯 Presupuesto máximo opcional (Divisa)',
        noLimit: 'Sin límite',
        budgetPlaceholder: 'Ej. 50,00 (dejar vacío si no aplica)',
        exceededBy: '⚠️ Excedido por {sym}{amt}',
        availableAmt: 'Disponible: {sym}{amt}',
        addItemTitle: '+ Añadir producto',
        itemNamePlaceholder: 'Nombre opcional (ej. Café, Harina...)',
        unitPriceLabel: 'Precio unitario',
        currencyLabel: 'Moneda',
        currDivisa: 'Divisa ($/€)',
        currBs: 'Bolívares (Bs)',
        qtyLabel: 'Cant.',
        addBtn: 'Agregar a la lista',
        totalAccumLabel: 'Total Acumulado',
        inCurrencyLabel: 'En Divisa',
        emptyTitle: 'Tu lista de compras está vacía',
        emptySub: 'Agrega productos en dólares o bolívares para calcular tu cuenta en vivo.',
        itemFallback: 'Artículo #{n}',
        copyBsBtn: '🔢 Copiar Bs',
        copyListBtn: '📋 Copiar lista',
        clearAllBtn: '🗑️ Vaciar'
      },
      proy: {
        title: 'Proyección Cambiaria e Inflación',
        subtitle: 'Simula la depreciación cambiaria y requerimiento en Bs',
        horizonLabel: 'Plazo de Proyección',
        paceLabel: 'Escenario de Variación Mensual Estimada',
        paceTrend: '📈 Ritmo BCV Real',
        paceTrendSub: 'Basado en histórico BCV',
        paceCons: '🛡️ Conservador',
        paceConsSub: 'Depreciación moderada',
        paceAccel: '⚡ Acelerado',
        paceAccelSub: 'Mayor presión cambiaria',
        paceCustom: '✍️ Personalizado',
        paceCustomBadge: '% libre',
        paceCustomSub: 'Define tu porcentaje',
        customMonthlyLabel: 'Tasa mensual estimada:',
        baselineLabel: 'Base de Cálculo Histórico:',
        baselineDays: '{d} Días',
        baselineYear: '1 Año',
        baselineDetail30: 'Inercia reciente (30 días): Refleja la tendencia de depreciación mensual de las últimas semanas.',
        baselineDetail60: 'Corto plazo (60 días): Promedio suavizado de los últimos 2 meses.',
        baselineDetail90: 'Trimestral (90 días): Tendencia trimestral consolidada del BCV.',
        baselineDetail180: 'Semestral (180 días): Promedio estructural de medio año.',
        baselineDetail365: 'Anual (1 año): Ritmo histórico compuesto de los últimos 12 meses.',
        estRateTitle: 'Tasa estimada al vencimiento',
        currentRatePrefix: 'Tasa actual:',
        powerLossLabel: 'Pérdida de Poder Adquisitivo',
        reqTitle: '💵 Requerimiento para tu cálculo:',
        costToday: 'Costo actual:',
        costProjected: 'Costo proyectado:',
        extraBudget: 'Presupuesto adicional necesario:',
        chartTitle: 'Tendencia Real + Estimada',
        legendHist: 'Histórico BCV',
        legendProj: 'Proyección estimada',
        legendToday: 'Hoy',
        simulateBtn: '✨ Simular esta tasa proyectada en la calculadora'
      },
      hist: {
        tabRates: 'Tasas Históricas',
        tabCalcs: 'Mis Cálculos',
        ratesTitle: 'Evolución de Tasas de Cambio',
        ratesSub: 'Consulta rangos rápidos o filtra mes a mes',
        srcUsd: '💵 Dólar Oficial',
        srcEur: '💶 Euro Oficial',
        srcPar: '🪙 Paralelo',
        filterMonthBtn: 'Filtrar Mes Específico (Mes a Mes)',
        selectMonthLabel: 'Selecciona el mes a consultar:',
        yearLabel: 'Año',
        monthLabel: 'Mes',
        statInit: 'Tasa Inicial',
        statFinal: 'Tasa Final',
        statVar: 'Variación',
        loadingRates: 'Consultando cotizaciones históricas...',
        calcsTitle: '🕒 Historial de Cálculos',
        calcsSub: 'Toca «↩️ Cargar» para llevar cualquier conversión a la Calculadora',
        calcsEmpty: 'Aún no has guardado cálculos. Copia un resultado o usa la calculadora para registrar tu historial.',
        loadBtn: '↩️ Cargar'
      },
      about: {
        subtitle: 'Acerca de la Aplicación',
        author: 'Hecho por Carlitos :p',
        howToInstall: '📲 ¿Cómo instalar la APP?',
        disclaimer: '<strong>Cálculo referencial.</strong> Verifica siempre las tasas oficiales en los portales autorizados antes de realizar cualquier operación bancaria o de intercambio.',
        changelogTitle: 'Historial de Cambios y Versiones'
      },
      toasts: {
        linkCopied: 'Enlace copiado al portapapeles.',
        langChanged: 'Idioma actualizado.'
      }
    },

    en: {
      meta: {
        title: 'Valo v1.10.1 - Currency Converter & Financial Tools'
      },
      common: {
        close: 'Close',
        cancel: 'Cancel',
        clear: 'Clear',
        clearAll: 'Clear all',
        clean: 'Clear',
        copy: 'Copy',
        copied: 'Copied!',
        loading: 'Loading...',
        noConnection: 'Offline',
        search: 'Search',
        understand: 'Got it',
        today: 'Today',
        daily: 'daily',
        months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
      },
      header: {
        settingsTitle: 'Customize interface',
        refreshTitle: 'Refresh rates now',
        shareTitle: 'Share app',
        themeTitle: 'Toggle light/dark theme'
      },
      nav: {
        calc: 'Calculator',
        tools: 'Tools',
        hist: 'History'
      },
      settings: {
        title: 'Customize Interface',
        languageTitle: 'Language / Idioma',
        uiSizeTitle: 'Interface Size',
        sizeCompact: 'Compact',
        sizeNormal: 'Normal',
        sizeLarge: 'Large',
        accentTitle: 'Accent Color (Theme)',
        accentBlue: 'Blue',
        accentGreen: 'Green',
        accentGold: 'Gold',
        accentPurple: 'Purple',
        accentRose: 'Coral',
        bgTitle: 'Background Style',
        bgSimple: 'Flat',
        bgAurora: 'Aurora',
        bgGrid: 'Grid',
        pushTitle: 'Instant BCV Alerts',
        pushEnable: '🔔 Enable BCV alerts',
        pushDisable: '🔕 Disable alerts',
        pushInstallBtn: '📲 Install on iPhone',
        pushBlockedBtn: '🔒 Permission denied',
        pushTest: '🧪 Test alert',
        pushSending: '⏳ Sending...',
        pushSent: '✅ Sent!',
        pushBadgeChecking: 'Checking...',
        pushBadgeActive: 'Active',
        pushBadgeInactive: 'Disabled',
        pushBadgeInstall: 'Install app first',
        pushBadgeUnsupported: 'Not supported',
        pushBadgeBlocked: 'Blocked',
        pushHintDefault: 'Get notified right when BCV publishes the next day rate (iOS 16.4+ & Android).',
        pushHintActive: 'You will receive an alert as soon as BCV publishes the next banking day rate.',
        pushHintIosInstall: 'On iPhone, tap Share → "Add to Home Screen" and open Valo from the icon to enable alerts.',
        pushHintBlocked: 'Enable notifications for Valo in your browser or system settings.',
        pushHintUnsupported: 'This browser does not support Web Push notifications.'
      },
      sync: {
        autoTitle: 'Auto Sync',
        updating: 'Updating rates...',
        synced: 'Synced {time}',
        offlineTitle: 'Offline Mode',
        offlineTestTitle: '⚡ Offline Mode (Test)',
        offlineSaved: 'Last rate: {time}',
        offlineLocal: 'Saved locally',
        netRestored: 'Connection restored! Updating rates...',
        netOffline: 'Offline mode. Using saved data.'
      },
      pwa: {
        installTitle: 'Install Valo as an APP',
        installSubtitle: 'Instant offline access and full-screen experience.',
        installBtn: 'Install App 🚀',
        howToInstall: 'How to install',
        modalTitle: '📲 Install as APP',
        modalSubtitle: 'Enjoy the best native-like experience on your device.',
        updateTitle: 'New version available!',
        updateSubtitle: 'An update is ready to install.',
        updateBtn: 'Update',
        updatingBtn: 'Updating...',
        iosTitle: 'On iPhone / iPad (Safari)',
        iosStep1: 'Open this page in <strong>Safari</strong>.',
        iosStep2: 'Tap the <strong>Share</strong> button (square with upward arrow).',
        iosStep3: 'Scroll down and select <strong>"Add to Home Screen"</strong>.',
        androidTitle: 'On Android (Chrome)',
        androidStep1: 'Open this page in <strong>Chrome</strong>.',
        androidStep2: 'Tap the <strong>three dots</strong> in the top-right corner.',
        androidStep3: 'Select <strong>"Install app"</strong> or <strong>"Add to Home screen"</strong>.'
      },
      hero: {
        title: 'Official & Market Rates',
        live: 'Live',
        newRateBadge: '✨ New Rate',
        dolarBcv: 'BCV Dollar',
        euroBcv: 'BCV Euro',
        promedio: 'Average',
        promedioTitle: 'Exact average between BCV Dollar and USDT P2P',
        usdtP2p: 'USDT P2P',
        spreadUsd: 'BCV USD vs USDT:',
        spreadEur: 'BCV EUR vs USDT:',
        higher: '+ Higher',
        lower: '− Lower',
        tasaHoy: '📅 Today Rate',
        tasaNueva: '✨ New Rate',
        newRateTitle: 'New BCV Rate Published!',
        valuePrefix: 'Rate',
        available: 'Available',
        compactProm: 'Avg:',
        compactNew: '✨ New'
      },
      calc: {
        tabDolar: 'Dollar',
        tabEuro: 'Euro',
        tabUsdt: 'USDT',
        tabPromedio: 'Average',
        tabPropia: 'Custom',
        customRateLabel: 'Enter your Custom Rate (Bs)',
        customRatePlaceholder: 'e.g. 45,50',
        customRateUnset: 'Rate not set',
        histBtnDolar: 'Want another day\'s BCV Dollar? Search history',
        histBtnEuro: 'Want another day\'s BCV Euro? Search history',
        histBtnUsdt: 'Want historical Parallel Dollar rate? (USDT reference)',
        histLabelDolar: 'BCV Dollar rate date',
        histLabelEuro: 'BCV Euro rate date',
        histLabelUsdt: 'Parallel Dollar rate date (USDT reference)',
        usdtHistNote: 'ℹ️ <strong>Note on USDT:</strong> Binance P2P does not provide daily historical API records. The Parallel Dollar rate is used as historical market reference.',
        labelUsd: 'Dollars (USD)',
        labelEur: 'Euros (EUR)',
        labelUsdt: 'USDT (Binance)',
        labelProm: 'Dollars (Average Rate)',
        labelPropia: 'Currency (USD/EUR)',
        labelBs: 'Bolívares (Bs)',
        appliedRate: 'Applied rate:',
        equalsTo: 'Equals',
        copyNum: 'Copy number',
        copyNumTitle: 'Copy only the numeric result',
        copyDetail: 'Copy summary',
        copyDetailTitle: 'Copy detailed conversion summary',
        quickPmBtn: 'Pago Móvil Details / Request',
        opAdd: 'Add',
        opSub: 'Subtract',
        opMul: 'Multiply',
        opDiv: 'Divide',
        opOpen: 'Open parenthesis',
        opClose: 'Close parenthesis',
        opEq: 'Calculate total',
        opClear: 'Clear input',
        historicalTag: 'Historical {date}'
      },
      tools: {
        hubTitle: 'Financial Tools',
        hubSubtitle: 'Practical utilities for payments, shopping, mixed change and exchange analysis.',
        backToHub: 'Back to Tools',
        cardPmTitle: 'Pago Móvil Details',
        cardPmDesc: 'Save your Venezuelan bank accounts and share or copy details with or without amount in bank format.',
        cardPmBadge: '{n} accounts',
        cardPmBadgeOne: '1 account',
        cardCompTitle: 'Price Comparator',
        cardCompBadge: 'FX vs BCV',
        cardCompDesc: 'Find out whether it is cheaper to pay in USD/USDT or in Bolívares at the BCV Dollar/Euro rate.',
        cardVueltoTitle: 'Mixed Change',
        cardVueltoBadge: 'Cash + Bs',
        cardVueltoDesc: 'Calculate exact change combining USD bills and the remaining balance in Bs for Pago Móvil.',
        cardShopTitle: 'Shopping List & Budget',
        cardShopBadge: '{n} items',
        cardShopBadgeOne: '1 item',
        cardShopDesc: 'Add items with quantities and track your live budget limit in FX and Bolívares.',
        cardProyTitle: 'FX Projection & Inflation',
        cardProyBadge: 'SVG Simulator',
        cardProyDesc: 'Project exchange rate evolution at 7, 15, 30, 60 or 90 days using real BCV pace or custom scenarios.',
        toolTitlePm: '📲 Pago Móvil Details',
        toolTitleComp: '⚖️ Price Comparator (FX vs BCV / Euro)',
        toolTitleVuelto: '💵 Mixed Change Calculator ($ + Bs)',
        toolTitleShop: '🛒 Shopping List & Budget',
        toolTitleProy: '🔮 FX Projection & Inflation'
      },
      pm: {
        myAccounts: 'My Pago Móvil Accounts',
        tapAccountHint: 'Tap an account to select it and share or copy.',
        addBtn: '+ Add',
        newAccountTitle: 'New Pago Móvil account',
        editAccountTitle: 'Edit Pago Móvil account',
        bankLabel: 'Affiliated bank (Code + Name)',
        docLabel: 'ID / RIF',
        phoneLabel: 'Registered phone',
        aliasLabel: 'Optional alias (for quick identification)',
        aliasPlaceholder: 'e.g. Personal, Store, Main...',
        saveAccountBtn: '💾 Save Account',
        sendOrCopyTitle: 'Send or Copy Pago Móvil',
        noAccountBadge: 'No account',
        whatToShare: 'What do you want to share or copy?',
        onlyData: 'My details only',
        dataWithAmount: 'Details + Amount',
        amountBsLabel: 'Amount to charge in Bolívares (Bs)',
        pullFromCalc: 'Pull from Calculator',
        previewLabel: 'Message preview (line by line)',
        previewEmpty: 'Add and select an account to preview your details.',
        copyBankBtn: 'Copy for Bank App',
        shareAppsBtn: 'Share via WhatsApp / Apps',
        shareShortBtn: '📤 Share details / charge',
        bankHint: '<strong>Copy for Bank App</strong> copies clean lines (01XX code, ID, phone, and comma amount) ready to paste into Venezuelan bank apps (BDV, Banesco, Mercantil, Bancamiga, BDT, BNC, etc.).',
        quickModalSub: 'Choose your bank and send or copy with or without amount.',
        manageAccountsBtn: '⚙️ Manage or add Pago Móvil accounts',
        emptyList: 'No saved accounts yet. Tap "+ Add" to save your first Pago Móvil account.'
      },
      comp: {
        title: 'Compare FX Offer vs Official Rate',
        subtitle: 'Enter both prices to see which option really costs you less.',
        offerATitle: '💵 Offer A — Pay in FX / USDT',
        offerASub: 'Cash / Zelle / P2P',
        offerAPlaceholder: 'e.g. 100',
        offerBTitle: '🏛️ Offer B — Pay in Bolívares (BCV)',
        modeUsd: '💵 BCV Dollar',
        modeEur: '💶 BCV Euro',
        modeBs: '🇻🇪 Bs Amount',
        offerBPlaceholder: 'e.g. 120',
        equivBs: 'Equivalent in Bs:',
        realCostB: 'Real cost of Offer B (in USDT)',
        netSavings: 'Estimated net savings',
        breakeven: '🎯 Breakeven point (BCV):',
        copySummary: '📋 Copy comparison',
        waitingBadge: 'Waiting for amounts',
        waitingTitle: 'Enter both offers to compare',
        waitingSub: 'We will compute the real cost at USDT P2P replacement value.',
        tieBadge: '⚖️ Technical Tie',
        tieTitle: 'Both offers cost practically the same',
        tieSub: 'Choose whichever payment method is most convenient for you.',
        winBBadge: '🏛️ Offer B Wins (Pay in Bs)',
        winBTitle: 'You save ${diff} paying in Bolívares',
        winBSub: 'Equivalent to saving {bs} ({pct}% less than paying ${valA} in FX).',
        winABadge: '💵 Offer A Wins (Pay in FX)',
        winATitle: 'You save ${diff} paying in FX / USDT',
        winASub: 'Paying Offer B really equals ${realB} ({bs} more expensive).',
        maxPrefix: 'Max.'
      },
      vuelto: {
        title: 'Mixed Change Calculator ($ + Bs)',
        subtitle: 'Ideal when paying with a large USD bill and returning part in cash and part via Pago Móvil.',
        rateLabel: 'Rate applied to the bill',
        totalUsdLabel: 'Bill total ($)',
        totalBsLabel: 'Bill total (Bs)',
        clientPaysTitle: '🙌 Paid by customer',
        billsUsdLabel: 'USD bills ($)',
        extraBsLabel: 'Additional payment in Bs',
        changeTotalLabel: 'Total change to return',
        missingLabel: '⚠️ Remaining amount due',
        equivTo: 'Equivalent to {bs}',
        missingBs: 'Missing {bs}',
        incompletePay: '(Incomplete payment)',
        giveUsdLabel: '💵 USD bills you give as change',
        allInBsBtn: 'All in Bs ($0)',
        pmRestLabel: '📱 Exact remainder via Pago Móvil:',
        remainingSub: '(${usd} in Bs at {rate})',
        remainingZero: '($0,00 remaining)',
        exceedsSub: '⚠️ Exceeds change by ${usd}',
        copyBsBtn: '🔢 Copy Bs amount',
        clearBtn: '🗑️ Clear'
      },
      shop: {
        title: 'Shopping List & Budget',
        subtitle: 'Automatically saved on your phone while you shop.',
        rateLabel: 'List calculation rate',
        budgetLabel: '🎯 Optional max budget (FX)',
        noLimit: 'No limit',
        budgetPlaceholder: 'e.g. 50,00 (leave empty if none)',
        exceededBy: '⚠️ Exceeded by {sym}{amt}',
        availableAmt: 'Available: {sym}{amt}',
        addItemTitle: '+ Add product',
        itemNamePlaceholder: 'Optional name (e.g. Coffee, Flour...)',
        unitPriceLabel: 'Unit price',
        currencyLabel: 'Currency',
        currDivisa: 'FX ($/€)',
        currBs: 'Bolívares (Bs)',
        qtyLabel: 'Qty.',
        addBtn: 'Add to list',
        totalAccumLabel: 'Running Total',
        inCurrencyLabel: 'In FX',
        emptyTitle: 'Your shopping list is empty',
        emptySub: 'Add items in dollars or bolívares to calculate your bill live.',
        itemFallback: 'Item #{n}',
        copyBsBtn: '🔢 Copy Bs',
        copyListBtn: '📋 Copy list',
        clearAllBtn: '🗑️ Clear'
      },
      proy: {
        title: 'FX Projection & Inflation',
        subtitle: 'Simulate exchange depreciation and Bolívares requirement',
        horizonLabel: 'Projection Horizon',
        paceLabel: 'Estimated Monthly Variation Scenario',
        paceTrend: '📈 Real BCV Pace',
        paceTrendSub: 'Based on BCV history',
        paceCons: '🛡️ Conservative',
        paceConsSub: 'Moderate depreciation',
        paceAccel: '⚡ Accelerated',
        paceAccelSub: 'Higher FX pressure',
        paceCustom: '✍️ Custom',
        paceCustomBadge: 'custom %',
        paceCustomSub: 'Set your percentage',
        customMonthlyLabel: 'Estimated monthly rate:',
        baselineLabel: 'Historical Analysis Window:',
        baselineDays: '{d} Days',
        baselineYear: '1 Year',
        baselineDetail30: 'Recent inertia (30 days): Reflects monthly depreciation trend over recent weeks.',
        baselineDetail60: 'Short term (60 days): Smoothed average of the last 2 months.',
        baselineDetail90: 'Quarterly (90 days): Consolidated quarterly BCV trend.',
        baselineDetail180: 'Half-year (180 days): Structural 6-month average.',
        baselineDetail365: 'Annual (1 year): Compound historical pace over the last 12 months.',
        estRateTitle: 'Estimated rate at maturity',
        currentRatePrefix: 'Current rate:',
        powerLossLabel: 'Purchasing Power Loss',
        reqTitle: '💵 Requirement for your calculation:',
        costToday: 'Current cost:',
        costProjected: 'Projected cost:',
        extraBudget: 'Additional budget needed:',
        chartTitle: 'Real + Estimated Trend',
        legendHist: 'BCV History',
        legendProj: 'Estimated projection',
        legendToday: 'Today',
        simulateBtn: '✨ Simulate this projected rate in calculator'
      },
      hist: {
        tabRates: 'Historical Rates',
        tabCalcs: 'My Calculations',
        ratesTitle: 'Exchange Rate Evolution',
        ratesSub: 'Check quick ranges or filter month by month',
        srcUsd: '💵 Official Dollar',
        srcEur: '💶 Official Euro',
        srcPar: '🪙 Parallel',
        filterMonthBtn: 'Filter Specific Month (Month by Month)',
        selectMonthLabel: 'Select month to inspect:',
        yearLabel: 'Year',
        monthLabel: 'Month',
        statInit: 'Opening Rate',
        statFinal: 'Closing Rate',
        statVar: 'Variation',
        loadingRates: 'Loading historical rates...',
        calcsTitle: '🕒 Calculation History',
        calcsSub: 'Tap «↩️ Load» to send any conversion back to the Calculator',
        calcsEmpty: 'No saved calculations yet. Copy a result or use the calculator to build your history.',
        loadBtn: '↩️ Load'
      },
      about: {
        subtitle: 'About the App',
        author: 'Made by Carlitos :p',
        howToInstall: '📲 How to install the APP?',
        disclaimer: '<strong>Reference calculation.</strong> Always verify official rates on authorized portals before making any banking or exchange transaction.',
        changelogTitle: 'Version History & Changelog'
      },
      toasts: {
        linkCopied: 'Link copied to clipboard.',
        langChanged: 'Language updated.'
      }
    },

    pt: {
      meta: {
        title: 'Valo v1.10.1 - Conversor e Ferramentas Cambiais'
      },
      common: {
        close: 'Fechar',
        cancel: 'Cancelar',
        clear: 'Apagar',
        clearAll: 'Apagar tudo',
        clean: 'Limpar',
        copy: 'Copiar',
        copied: 'Copiado!',
        loading: 'Carregando...',
        noConnection: 'Sem conexão',
        search: 'Buscar',
        understand: 'Entendi',
        today: 'Hoje',
        daily: 'diário',
        months: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
      },
      header: {
        settingsTitle: 'Personalizar interface',
        refreshTitle: 'Atualizar taxas agora',
        shareTitle: 'Compartilhar aplicativo',
        themeTitle: 'Alternar tema claro/escuro'
      },
      nav: {
        calc: 'Calculadora',
        tools: 'Ferramentas',
        hist: 'Histórico'
      },
      settings: {
        title: 'Personalizar Interface',
        languageTitle: 'Idioma / Language',
        uiSizeTitle: 'Tamanho da Interface',
        sizeCompact: 'Compacto',
        sizeNormal: 'Normal',
        sizeLarge: 'Amplo',
        accentTitle: 'Cor de Destaque (Tema)',
        accentBlue: 'Azul',
        accentGreen: 'Verde',
        accentGold: 'Ouro',
        accentPurple: 'Roxo',
        accentRose: 'Coral',
        bgTitle: 'Estilo de Fundo Premium',
        bgSimple: 'Simples',
        bgAurora: 'Aurora',
        bgGrid: 'Grade',
        pushTitle: 'Alertas Instantâneos BCV',
        pushEnable: '🔔 Ativar alertas BCV',
        pushDisable: '🔕 Desativar alertas',
        pushInstallBtn: '📲 Instalar no iPhone',
        pushBlockedBtn: '🔒 Permissão negada',
        pushTest: '🧪 Testar alerta',
        pushSending: '⏳ Enviando...',
        pushSent: '✅ Enviado!',
        pushBadgeChecking: 'Verificando...',
        pushBadgeActive: 'Ativos',
        pushBadgeInactive: 'Desativados',
        pushBadgeInstall: 'Instale o app primeiro',
        pushBadgeUnsupported: 'Não suportado',
        pushBadgeBlocked: 'Bloqueado',
        pushHintDefault: 'Receba a nova taxa assim que o BCV publicar (iOS 16.4+ e Android).',
        pushHintActive: 'Você receberá o alerta assim que o BCV publicar a nova taxa do próximo dia útil.',
        pushHintIosInstall: 'No iPhone, toque em Compartilhar → "Adicionar à Tela de Início" e abra o Valo pelo ícone para ativar alertas.',
        pushHintBlocked: 'Ative as notificações do Valo nas configurações do seu navegador ou sistema.',
        pushHintUnsupported: 'Este navegador não suporta notificações Web Push.'
      },
      sync: {
        autoTitle: 'Sincronização Automática',
        updating: 'Atualizando taxas...',
        synced: 'Sincronizado {time}',
        offlineTitle: 'Modo Offline',
        offlineTestTitle: '⚡ Modo Offline (Teste)',
        offlineSaved: 'Última taxa: {time}',
        offlineLocal: 'Salvo localmente',
        netRestored: 'Conexão restabelecida! Atualizando taxas...',
        netOffline: 'Modo offline. Usando dados salvos.'
      },
      pwa: {
        installTitle: 'Instale o Valo como um APP',
        installSubtitle: 'Acesso instantâneo sem internet e em tela cheia.',
        installBtn: 'Instalar App 🚀',
        howToInstall: 'Como instalar',
        modalTitle: '📲 Instalar como APP',
        modalSubtitle: 'Aproveite a melhor experiência no seu dispositivo.',
        updateTitle: 'Nova versão disponível!',
        updateSubtitle: 'Há uma atualização pronta para instalar.',
        updateBtn: 'Atualizar',
        updatingBtn: 'Atualizando...',
        iosTitle: 'No iPhone / iPad (Safari)',
        iosStep1: 'Abra esta página no navegador <strong>Safari</strong>.',
        iosStep2: 'Toque no botão <strong>Compartilhar</strong> (quadrado com seta para cima).',
        iosStep3: 'Role para baixo e toque em <strong>"Adicionar à Tela de Início"</strong>.',
        androidTitle: 'No Android (Chrome)',
        androidStep1: 'Abra esta página no <strong>Chrome</strong>.',
        androidStep2: 'Toque nos <strong>três pontos</strong> no canto superior direito.',
        androidStep3: 'Selecione <strong>"Instalar aplicativo"</strong> ou <strong>"Adicionar à tela inicial"</strong>.'
      },
      hero: {
        title: 'Taxas Oficiais e de Mercado',
        live: 'Em tempo real',
        newRateBadge: '✨ Nova Taxa',
        dolarBcv: 'Dólar BCV',
        euroBcv: 'Euro BCV',
        promedio: 'Média',
        promedioTitle: 'Média exata entre Dólar BCV e USDT P2P',
        usdtP2p: 'USDT P2P',
        spreadUsd: 'USD BCV vs USDT:',
        spreadEur: 'EUR BCV vs USDT:',
        higher: '+ Maior',
        lower: '− Menor',
        tasaHoy: '📅 Taxa Hoje',
        tasaNueva: '✨ Nova Taxa',
        newRateTitle: 'Nova Taxa BCV Emitida!',
        valuePrefix: 'Valor',
        available: 'Disponível',
        compactProm: 'Méd:',
        compactNew: '✨ Nova'
      },
      calc: {
        tabDolar: 'Dólar',
        tabEuro: 'Euro',
        tabUsdt: 'USDT',
        tabPromedio: 'Média',
        tabPropia: 'Própria',
        customRateLabel: 'Digite sua Taxa Personalizada (Bs)',
        customRatePlaceholder: 'Ex. 45,50',
        customRateUnset: 'Taxa não definida',
        histBtnDolar: 'Quer usar o Dólar BCV de outro dia? Buscar histórico',
        histBtnEuro: 'Quer usar o Euro BCV de outro dia? Buscar histórico',
        histBtnUsdt: 'Quer consultar a taxa histórica do Dólar Paralelo? (Ref. USDT)',
        histLabelDolar: 'Data da taxa Dólar BCV',
        histLabelEuro: 'Data da taxa Euro BCV',
        histLabelUsdt: 'Data da taxa Dólar Paralelo (Referência USDT)',
        usdtHistNote: 'ℹ️ <strong>Nota sobre USDT:</strong> A Binance P2P não possui histórico diário na API. A taxa do Dólar Paralelo é usada como referência histórica de mercado.',
        labelUsd: 'Dólares (USD)',
        labelEur: 'Euros (EUR)',
        labelUsdt: 'USDT (Binance)',
        labelProm: 'Dólares (Taxa Média)',
        labelPropia: 'Moedas (USD/EUR)',
        labelBs: 'Bolívares (Bs)',
        appliedRate: 'Taxa aplicada:',
        equalsTo: 'Equivale a',
        copyNum: 'Copiar número',
        copyNumTitle: 'Copiar apenas o número do resultado',
        copyDetail: 'Copiar detalhe',
        copyDetailTitle: 'Copiar resumo detalhado da conversão',
        quickPmBtn: 'Dados de Pago Móvil / Cobrar',
        opAdd: 'Somar',
        opSub: 'Subtrair',
        opMul: 'Multiplicar',
        opDiv: 'Dividir',
        opOpen: 'Abrir parênteses',
        opClose: 'Fechar parênteses',
        opEq: 'Calcular total',
        opClear: 'Limpar entrada',
        historicalTag: 'Histórica {date}'
      },
      tools: {
        hubTitle: 'Ferramentas Financeiras',
        hubSubtitle: 'Utilidades práticas para cobranças, compras, troco misto e análise cambial.',
        backToHub: 'Voltar às Ferramentas',
        cardPmTitle: 'Dados de Pago Móvil',
        cardPmDesc: 'Salve seus bancos venezuelanos e compartilhe ou copie seus dados com ou sem valor em formato bancário.',
        cardPmBadge: '{n} contas',
        cardPmBadgeOne: '1 conta',
        cardCompTitle: 'Comparador de Preços',
        cardCompBadge: 'Moeda vs BCV',
        cardCompDesc: 'Descubra se compensa mais pagar em dólares/USDT ou em Bolívares pela taxa Dólar/Euro BCV.',
        cardVueltoTitle: 'Troco Misto',
        cardVueltoBadge: 'Espécie + Bs',
        cardVueltoDesc: 'Calcule o troco exato combinando notas em dólares e o restante em Bs via Pago Móvil.',
        cardShopTitle: 'Lista de Compras e Orçamento',
        cardShopBadge: '{n} itens',
        cardShopBadgeOne: '1 item',
        cardShopDesc: 'Some produtos com quantidades e controle seu limite de orçamento em Moeda e Bs ao vivo.',
        cardProyTitle: 'Projeção Cambial e Inflação',
        cardProyBadge: 'Simulador SVG',
        cardProyDesc: 'Projete a evolução do câmbio para 7, 15, 30, 60 ou 90 dias pelo ritmo real do BCV ou cenários personalizados.',
        toolTitlePm: '📲 Dados de Pago Móvil',
        toolTitleComp: '⚖️ Comparador de Preços (Moeda vs BCV / Euro)',
        toolTitleVuelto: '💵 Calculadora de Troco Misto ($ + Bs)',
        toolTitleShop: '🛒 Lista de Compras e Orçamento',
        toolTitleProy: '🔮 Projeção Cambial e Inflação'
      },
      pm: {
        myAccounts: 'Minhas Contas de Pago Móvil',
        tapAccountHint: 'Toque em uma conta para selecionar e compartilhar ou copiar.',
        addBtn: '+ Adicionar',
        newAccountTitle: 'Nova conta de Pago Móvil',
        editAccountTitle: 'Editar conta de Pago Móvil',
        bankLabel: 'Banco afiliado (Código + Nome)',
        docLabel: 'Cédula / RIF',
        phoneLabel: 'Telefone cadastrado',
        aliasLabel: 'Apelido opcional (identificação rápida)',
        aliasPlaceholder: 'Ex. Pessoal, Loja, Principal...',
        saveAccountBtn: '💾 Salvar Conta',
        sendOrCopyTitle: 'Enviar ou Copiar Pago Móvil',
        noAccountBadge: 'Sem conta',
        whatToShare: 'O que você deseja compartilhar ou copiar?',
        onlyData: 'Apenas meus dados',
        dataWithAmount: 'Dados + Valor',
        amountBsLabel: 'Valor a cobrar em Bolívares (Bs)',
        pullFromCalc: 'Trazer da Calculadora',
        previewLabel: 'Prévia da mensagem (linha por linha)',
        previewEmpty: 'Adicione e selecione uma conta para visualizar seus dados.',
        copyBankBtn: 'Copiar para App Bancário',
        shareAppsBtn: 'Compartilhar no WhatsApp / Apps',
        shareShortBtn: '📤 Compartilhar dados / cobrança',
        bankHint: '<strong>Copiar para App Bancário</strong> copia as linhas limpas (código 01XX, documento, telefone e valor com vírgula) prontas para colar nos bancos venezuelanos.',
        quickModalSub: 'Escolha seu banco e envie ou copie com ou sem valor.',
        manageAccountsBtn: '⚙️ Gerenciar ou adicionar contas de Pago Móvil',
        emptyList: 'Nenhuma conta salva ainda. Toque em "+ Adicionar" para cadastrar seu primeiro Pago Móvil.'
      },
      comp: {
        title: 'Comparar Oferta em Moeda vs Taxa Oficial',
        subtitle: 'Informe os dois preços para saber em qual opção você paga menos de verdade.',
        offerATitle: '💵 Oferta A — Pagamento em Dólares / USDT',
        offerASub: 'Espécie / Zelle / P2P',
        offerAPlaceholder: 'Ex. 100',
        offerBTitle: '🏛️ Oferta B — Pagamento em Bolívares (BCV)',
        modeUsd: '💵 Dólar BCV',
        modeEur: '💶 Euro BCV',
        modeBs: '🇻🇪 Valor Bs',
        offerBPlaceholder: 'Ex. 120',
        equivBs: 'Equivalente em Bs:',
        realCostB: 'Custo real da Oferta B (em USDT)',
        netSavings: 'Economia líquida estimada',
        breakeven: '🎯 Ponto de equilíbrio (Breakeven BCV):',
        copySummary: '📋 Copiar comparativo',
        waitingBadge: 'Aguardando valores',
        waitingTitle: 'Informe ambas as ofertas para comparar',
        waitingSub: 'Calcularemos o custo real pelo valor de reposição USDT P2P.',
        tieBadge: '⚖️ Empate Técnico',
        tieTitle: 'Ambas as ofertas custam praticamente o mesmo',
        tieSub: 'Escolha a forma de pagamento mais conveniente para você.',
        winBBadge: '🏛️ Melhor Oferta B (Pagar em Bs)',
        winBTitle: 'Você economiza ${diff} pagando em Bolívares',
        winBSub: 'Equivale a economizar {bs} ({pct}% a menos que pagar ${valA} em dólares).',
        winABadge: '💵 Melhor Oferta A (Pagar em Dólares)',
        winATitle: 'Você economiza ${diff} pagando em Dólares / USDT',
        winASub: 'Pagar a Oferta B equivale realmente a ${realB} ({bs} mais caro).',
        maxPrefix: 'Máx.'
      },
      vuelto: {
        title: 'Calculadora de Troco Misto ($ + Bs)',
        subtitle: 'Ideal quando pagam com nota alta em dólares e você devolve parte em espécie e parte no Pago Móvil.',
        rateLabel: 'Taxa aplicada à conta',
        totalUsdLabel: 'Total da conta ($)',
        totalBsLabel: 'Total da conta (Bs)',
        clientPaysTitle: '🙌 Valor entregue pelo cliente',
        billsUsdLabel: 'Notas em USD ($)',
        extraBsLabel: 'Pagamento adicional em Bs',
        changeTotalLabel: 'Troco total a devolver',
        missingLabel: '⚠️ Falta receber do cliente',
        equivTo: 'Equivalente a {bs}',
        missingBs: 'Faltam {bs}',
        incompletePay: '(Pagamento incompleto)',
        giveUsdLabel: '💵 Notas em $ que dará de troco',
        allInBsBtn: 'Tudo em Bs ($0)',
        pmRestLabel: '📱 Restante exato via Pago Móvil:',
        remainingSub: '(${usd} em Bs a {rate})',
        remainingZero: '($0,00 restantes)',
        exceedsSub: '⚠️ Excede o troco em ${usd}',
        copyBsBtn: '🔢 Copiar valor Bs',
        clearBtn: '🗑️ Limpar'
      },
      shop: {
        title: 'Lista de Compras e Orçamento',
        subtitle: 'Salva automaticamente no seu celular enquanto você faz compras.',
        rateLabel: 'Taxa de cálculo da lista',
        budgetLabel: '🎯 Orçamento máximo opcional (Moeda)',
        noLimit: 'Sem limite',
        budgetPlaceholder: 'Ex. 50,00 (deixe vazio se não aplicar)',
        exceededBy: '⚠️ Excedido em {sym}{amt}',
        availableAmt: 'Disponível: {sym}{amt}',
        addItemTitle: '+ Adicionar produto',
        itemNamePlaceholder: 'Nome opcional (ex. Café, Farinha...)',
        unitPriceLabel: 'Preço unitário',
        currencyLabel: 'Moeda',
        currDivisa: 'Moeda ($/€)',
        currBs: 'Bolívares (Bs)',
        qtyLabel: 'Qtd.',
        addBtn: 'Adicionar à lista',
        totalAccumLabel: 'Total Acumulado',
        inCurrencyLabel: 'Em Moeda',
        emptyTitle: 'Sua lista de compras está vazia',
        emptySub: 'Adicione itens em dólares ou bolívares para calcular sua conta ao vivo.',
        itemFallback: 'Item #{n}',
        copyBsBtn: '🔢 Copiar Bs',
        copyListBtn: '📋 Copiar lista',
        clearAllBtn: '🗑️ Esvaziar'
      },
      proy: {
        title: 'Projeção Cambial e Inflação',
        subtitle: 'Simule a desvalorização cambial e a necessidade em Bs',
        horizonLabel: 'Prazo da Projeção',
        paceLabel: 'Cenário de Variação Mensal Estimada',
        paceTrend: '📈 Ritmo BCV Real',
        paceTrendSub: 'Baseado no histórico BCV',
        paceCons: '🛡️ Conservador',
        paceConsSub: 'Desvalorização moderada',
        paceAccel: '⚡ Acelerado',
        paceAccelSub: 'Maior pressão cambial',
        paceCustom: '✍️ Personalizado',
        paceCustomBadge: '% livre',
        paceCustomSub: 'Defina sua taxa',
        customMonthlyLabel: 'Taxa mensal estimada:',
        baselineLabel: 'Base de Cálculo Histórico:',
        baselineDays: '{d} Dias',
        baselineYear: '1 Ano',
        baselineDetail30: 'Inércia recente (30 dias): Reflete a tendência de desvalorização mensal das últimas semanas.',
        baselineDetail60: 'Curto prazo (60 dias): Média suavizada dos últimos 2 meses.',
        baselineDetail90: 'Trimestral (90 dias): Tendência trimestral consolidada do BCV.',
        baselineDetail180: 'Semestral (180 dias): Média estrutural de 6 meses.',
        baselineDetail365: 'Anual (1 ano): Ritmo histórico composto dos últimos 12 meses.',
        estRateTitle: 'Taxa estimada no vencimento',
        currentRatePrefix: 'Taxa atual:',
        powerLossLabel: 'Perda de Poder de Compra',
        reqTitle: '💵 Necessidade para seu cálculo:',
        costToday: 'Custo atual:',
        costProjected: 'Custo projetado:',
        extraBudget: 'Orçamento adicional necessário:',
        chartTitle: 'Tendência Real + Estimada',
        legendHist: 'Histórico BCV',
        legendProj: 'Projeção estimada',
        legendToday: 'Hoje',
        simulateBtn: '✨ Simular esta taxa projetada na calculadora'
      },
      hist: {
        tabRates: 'Taxas Históricas',
        tabCalcs: 'Meus Cálculos',
        ratesTitle: 'Evolução das Taxas de Câmbio',
        ratesSub: 'Consulte períodos rápidos ou filtre mês a mês',
        srcUsd: '💵 Dólar Oficial',
        srcEur: '💶 Euro Oficial',
        srcPar: '🪙 Paralelo',
        filterMonthBtn: 'Filtrar Mês Específico (Mês a Mês)',
        selectMonthLabel: 'Selecione o mês para consultar:',
        yearLabel: 'Ano',
        monthLabel: 'Mês',
        statInit: 'Taxa Inicial',
        statFinal: 'Taxa Final',
        statVar: 'Variação',
        loadingRates: 'Consultando cotações históricas...',
        calcsTitle: '🕒 Histórico de Cálculos',
        calcsSub: 'Toque em «↩️ Carregar» para levar qualquer conversão à Calculadora',
        calcsEmpty: 'Você ainda não tem cálculos salvos. Copie um resultado ou use a calculadora para registrar seu histórico.',
        loadBtn: '↩️ Carregar'
      },
      about: {
        subtitle: 'Sobre o Aplicativo',
        author: 'Feito por Carlitos :p',
        howToInstall: '📲 Como instalar o APP?',
        disclaimer: '<strong>Cálculo referencial.</strong> Verifique sempre as taxas oficiais nos portais autorizados antes de realizar qualquer operação bancária ou cambial.',
        changelogTitle: 'Histórico de Alterações e Versões'
      },
      toasts: {
        linkCopied: 'Link copiado para a área de transferência.',
        langChanged: 'Idioma atualizado.'
      }
    }
  };

  const currentLang = resolveInitialLang();
  document.documentElement.lang = currentLang;

  function resolveKey(obj, path) {
    if (!obj || !path) return undefined;
    const parts = path.split('.');
    let cur = obj;
    for (let i = 0; i < parts.length; i++) {
      if (cur == null || typeof cur !== 'object') return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function t(key, params) {
    let val = resolveKey(VALO_I18N[currentLang], key);
    if (val === undefined) {
      val = resolveKey(VALO_I18N.es, key);
    }
    if (typeof val !== 'string') return val !== undefined ? val : key;
    if (params && typeof params === 'object') {
      return val.replace(/\{(\w+)\}/g, (_, k) => (params[k] !== undefined ? String(params[k]) : `{${k}}`));
    }
    return val;
  }

  function applyStaticI18n() {
    document.title = t('meta.title');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      const translated = t(k);
      if (typeof translated === 'string') el.textContent = translated;
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.getAttribute('data-i18n-html');
      const translated = t(k);
      if (typeof translated === 'string') el.innerHTML = translated;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      const translated = t(k);
      if (typeof translated === 'string') el.setAttribute('placeholder', translated);
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const k = el.getAttribute('data-i18n-title');
      const translated = t(k);
      if (typeof translated === 'string') el.setAttribute('title', translated);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const k = el.getAttribute('data-i18n-aria');
      const translated = t(k);
      if (typeof translated === 'string') el.setAttribute('aria-label', translated);
    });

    document.querySelectorAll('.lang-select-btn').forEach((btn) => {
      const isSelected = btn.dataset.lang === currentLang;
      btn.classList.toggle('bg-blue-500/20', isSelected);
      btn.classList.toggle('text-blue-400', isSelected);
      btn.classList.toggle('border-blue-400/40', isSelected);
      btn.classList.toggle('font-extrabold', isSelected);
      btn.classList.toggle('bg-white/5', !isSelected);
      btn.classList.toggle('text-slate-300', !isSelected);
      btn.classList.toggle('border-white/5', !isSelected);
    });
  }

  function setValoLang(lang) {
    if (!SUPPORTED_LANGS.includes(lang) || lang === currentLang) return;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (e) {}
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.delete('lang');
      window.location.replace(url.toString());
    } else {
      window.location.reload();
    }
  }

  window.VALO_I18N = VALO_I18N;
  window.VALO_LANG = currentLang;
  window.t = t;
  window.applyStaticI18n = applyStaticI18n;
  window.setValoLang = setValoLang;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyStaticI18n);
  } else {
    applyStaticI18n();
  }
})();

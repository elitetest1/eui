document.addEventListener('DOMContentLoaded', () => {

    // =============================================
    //  TRANSLATIONS
    // =============================================
    const translations = {
        en: {
            features_link: "Features",
            screenshots_link: "Screenshots",
            devices_link: "Devices",
            main_title: "One UI,<br><span>made personal.</span>",
            hero_kicker: "Elite UI / Galaxy S21 series",
            hero_badge: "The next release is in development",
            hero_intro: "A community-built One UI ROM for the Galaxy S21 family. Follow along for release news and device availability.",
            hero_follow_button: "Follow release news",
            hero_footnote: "For Exynos Galaxy S21 · Android 16 · One UI 8.5 base",
            preview_title: "Everyday controls, considered.",
            preview_caption: "A closer look at the Elite UI quick panel.",
            stat_vip: "VIP Members",
            stat_devices: "Device builds",
            stat_features: "Android base",
            stat_base: "One UI base",
            vip_promo_title: "Support the project. Get <span class='gold'>VIP access</span>.",
            vip_promo_desc: "VIP helps fund development and includes early builds, priority support, and access to a private Telegram group.",
            vip_pill_1: "Early builds",
            vip_pill_2: "Release updates",
            vip_pill_3: "Priority support",
            vip_pill_4: "Feature voting",
            vip_pill_5: "Private Telegram group",
            vip_plans_btn: "View VIP membership",
            join_community_btn: "Visit the community",
            download_button: "Browse device builds",
            telegram_button: "Telegram",
            donations_button: "Donations",
            about_kicker: "The project",
            about_title: "Built around the Galaxy S21.",
            what_is_custom_rom: "Elite UI is a community-built One UI ROM for Samsung’s Exynos Galaxy S21 family. It brings newer Galaxy software to familiar hardware, with changes guided by the people who use it.",
            what_is_elite_ui: "From Glaze UX and Galaxy AI ports to camera controls and kernel tuning, each release balances daily usability with the freedom to make the phone your own. Feature availability varies by device and build.",
            features_kicker: "A guided tour",
            features_title: "See what changes day to day.",
            features_intro: "Take a guided look at four parts of the Elite UI experience.",
            features_tablist_label: "Explore Elite UI by category",
            feature_tab_interface: "Interface",
            feature_tab_camera: "Camera",
            feature_tab_performance: "Performance",
            feature_tab_control: "Control",
            feature_interface_title: "One UI, with its own point of view.",
            feature_interface_desc: "Glaze UX refines blur, icons and motion, while selected Galaxy AI tools add new ways to get things done. Availability varies by device and build.",
            feature_camera_title: "More room to make the shot yours.",
            feature_camera_desc: "Expanded Camera2 and RAW access, Pro controls for the telephoto lens, and Pro Video up to 4K at 120 fps. Options vary by device and camera.",
            feature_performance_title: "Tuning built around Exynos 2100.",
            feature_performance_desc: "Floppy Kernel and Elite UI Settings bring performance modes, temperatures, memory and battery stats together. The tools show system behavior; results depend on use.",
            feature_control_title: "More of the phone is yours to shape.",
            feature_control_desc: "KernelSU, system privacy tools and Elite App Manager add options for advanced users. Third-party app compatibility depends on each app and your setup.",
            feature_gallery_link: "See real screens",
            feature_visual_interface: "The quick panel, reworked",
            feature_visual_camera: "Pro Video",
            feature_visual_performance: "System benchmark",
            feature_visual_control: "Elite UI Settings",
            screenshots_kicker: "On the phone",
            screenshots_title: "A closer look.",
            screenshots_intro: "Real screens from the current build, captured on supported Galaxy devices.",
            devices_kicker: "Find your build",
            devices_title: "Device builds",
            devices_intro: "Check the device code and release status before downloading. Builds are not interchangeable.",
            credits: "Credits to Tizziano Provenzano 'elite', SAMSUNG, ExtremeROM, Ronoa Enzo🇦🇷, Ravindu🇱🇰, Orangecat🇹🇭, oevrik🇷🇺, ExtremeXT🇷🇴, Luminance🇻🇳, FPSensor🇦🇷, Flopster🇦🇷, Pritam🇮🇳, Matteo🇮🇹, Pablo🇦🇷, Nico Lopez🇦🇷, LZTEAMPROJECT🇧🇷",
            install_kicker: "Before you flash",
            install_steps_title: "Install guide",
            install_intro: "Before starting, check the release status, prerequisites and known issues for your model.",
            install_device_title: "Use the guide for your device",
            install_device_copy: "Each build has its own recovery, firmware and data wipe requirements. Follow the guide published with your exact device’s release.",
            install_device_link: "Open the release channel",
            disclaimer_title: "Before you begin",
            disclaimer_1: "Installing unofficial firmware can permanently trip Samsung’s Knox Warranty Bit, disable some Knox services, and affect your warranty.",
            disclaimer_2: "A wrong file or missed step can erase data or prevent the phone from booting.",
            disclaimer_3: "Back up your data and confirm the device model, firmware, and release notes before you start.",
            disclaimer_4: "You are responsible for the changes you make to your device.",
            changelog_kicker: "What changed",
            changelog_title: "Changelog",
            view_changelog_button: "<i class='fas fa-clock-rotate-left'></i> View Full Changelog →",
            join_vip_button: "⭐ Join VIP",
            vip_link: "VIP",
            vip_exclusive: "p3s — VIP Exclusive",
            get_vip_access: "Get VIP Access",
            btn_old_version: "Old Version",
            btn_download_files: "Download Files",
            btn_get_latest_vip: "Get Latest — VIP",
            device_version_free: "Current free version: <strong>8.6.1</strong>",
            device_version_vip: "VIP version available: <strong>8.6.2</strong>",
            // --- VIP PAGE TRANSLATIONS ---
            vip_hero_badge: "Active Members Worldwide",
            vip_hero_title: "Join <span class='gold'>VIP</span> Access",
            vip_hero_desc: "Support Elite UI development and get exclusive access to the latest builds, priority support, and a voice in the project's future.",
            vip_hero_btn: "⭐ See Plans from $10",
            vip_benefits_title: "What You Get",
            vip_benefit1_title: "Exclusive Beta Builds",
            vip_benefit1_desc: "Access beta builds and cutting-edge features before the public release.",
            vip_benefit2_title: "Instant Updates",
            vip_benefit2_desc: "Get the latest ROM versions the moment they drop, with no waiting.",
            vip_benefit3_title: "Priority Support",
            vip_benefit3_desc: "Direct attention from the developer. Your issues are addressed first.",
            vip_benefit4_title: "Feature Voting",
            vip_benefit4_desc: "A voice and vote in the future direction of Elite UI features.",
            vip_benefit5_title: "VIP Telegram Rank",
            vip_benefit5_desc: "Exclusive VIP rank displayed in the Elite UI Telegram group.",
            vip_benefit6_title: "Support Development",
            vip_benefit6_desc: "This is a voluntary contribution that keeps Elite UI alive and growing.",
            vip_disc1: "This is a voluntary contribution to support development. Refunds are not applicable.",
            vip_disc2: "Access is managed via a private Telegram group. You must provide your username.",
            vip_disc3: "We reserve the right to revoke access for inappropriate behavior or leaking files.",
            vip_plans_section_title: "Choose Your Plan",
            vip_plans_section_desc: "Select your preferred membership tier and elevate your Elite UI experience.",
            vip_plan1_name: "1 Month",
            vip_plan1_desc: "Perfect for trying out VIP exclusive benefits.",
            vip_plan2_badge: "🔥 Best Value",
            vip_plan2_name: "1 Year",
            vip_plan2_desc: "The ultimate Elite UI experience at the best price.",
            vip_plan3_name: "3 Months",
            vip_plan3_desc: "Great value for medium-term priority access.",
            vip_plan4_name: "Lifetime",
            vip_plan4_desc: "Pay once, never worry again. Your VIP status never expires.",
            vip_payment_title: "Choose your payment method:",
            vip_inst_badge: "💳 NEW",
            vip_inst_title: "Pay in Installments",
            vip_inst_desc: "Can't pay the full amount at once? Choose the <strong>1 Year</strong> or <strong>Lifetime (VIP++)</strong> plan and pay it in small parts — weekly or monthly, at a pace that works for you.",
            vip_inst_step1: "Message <a href='https://t.me/elitegalaxy' target='_blank'>@elitegalaxy</a> and pick your plan.",
            vip_inst_step2: "We agree on an amount and frequency (weekly, monthly...) that fits you.",
            vip_inst_step3: "Pay each installment and send the proof. Once the full amount is paid, your plan is activated.",
            vip_inst_ex_year: "e.g. $45 = 9 weekly payments of $5",
            vip_inst_ex_life: "e.g. $119 = 6 monthly payments of ~$20",
            vip_inst_cta: "Ask for an installment plan",
            vip_payment_note: "<strong>IMPORTANT:</strong> After payment, send proof of payment + your selected plan to <a href='https://t.me/elitegalaxy' target='_blank'>@elitegalaxy</a> on Telegram to be added to the private VIP group.",
            vip_members_title: "Active VIP Members",
            vip_members_desc: "Real-time subscription status for our amazing supporters.",
            vip_filter_all: "All Members",
            vip_filter_plus: "⭐ VIP+ / VIP++",
            vip_filter_active: "Active Only",
            vip_filter_expired: "Expired Only",
            vip_paypal_static_notice: "⚠️ <strong>PayPal</strong> is accepted as a universal payment method, but it's not recommended — due to transaction fees, prices via PayPal are 16% higher.",
            vip_paypal_modal_title: "Paying with PayPal",
            vip_paypal_modal_desc: "PayPal is a universal payment method, but it's not the recommended one: due to transaction fees, all prices below already include a 16% surcharge.",
            vip_paypal_accept_btn: "Accept and continue transaction",
            vip_paypal_cancel_btn: "Cancel",
            menu_section_shortcuts: "Shortcuts",
            menu_section_explore: "Explore",
            menu_section_community: "Community",
            menu_builds: "Browse device builds",
            menu_releases: "Release notes",
            menu_features: "ROM overview",
            menu_install_guide: "Install Guide",
            menu_community_copy: "Release updates and help from the community.",
            menu_release_status: "Android 16 · One UI 8.5",
            menu_language: "Language",
            menu_nav_label: "Mobile navigation",
            menu_primary_label: "Primary navigation",
            menu_quicklinks_label: "Quick links",
            menu_open: "Menu",
            menu_close: "Close menu"
        },
        es: {
            features_link: "Características",
            screenshots_link: "Capturas",
            devices_link: "Dispositivos",
            main_title: "One UI,<br><span>a tu manera.</span>",
            hero_kicker: "Elite UI / Serie Galaxy S21",
            hero_badge: "El próximo lanzamiento está en desarrollo",
            hero_intro: "Una ROM One UI creada por la comunidad para la familia Galaxy S21. Sigue las novedades del lanzamiento y la compatibilidad de cada dispositivo.",
            hero_follow_button: "Seguir novedades",
            hero_footnote: "Para Galaxy S21 Exynos · Android 16 · Base One UI 8.5",
            preview_title: "Controles diarios, bien pensados.",
            preview_caption: "Un vistazo al panel rápido de Elite UI.",
            stat_vip: "Miembros VIP",
            stat_devices: "Versiones por dispositivo",
            stat_features: "Base de Android",
            stat_base: "Base One UI",
            vip_promo_title: "Apoya el proyecto. Accede a <span class='gold'>VIP</span>.",
            vip_promo_desc: "VIP ayuda a financiar el desarrollo e incluye builds anticipadas, soporte prioritario y acceso a un grupo privado de Telegram.",
            vip_pill_1: "Builds anticipadas",
            vip_pill_2: "Novedades de versiones",
            vip_pill_3: "Soporte prioritario",
            vip_pill_4: "Votación de funciones",
            vip_pill_5: "Grupo privado de Telegram",
            vip_plans_btn: "Ver membresía VIP",
            join_community_btn: "Visitar la comunidad",
            download_button: "Ver versiones por dispositivo",
            telegram_button: "Telegram",
            donations_button: "Donaciones",
            about_kicker: "El proyecto",
            about_title: "Pensada para Galaxy S21.",
            what_is_custom_rom: "Elite UI es una ROM One UI creada por la comunidad para la familia Galaxy S21 Exynos de Samsung. Lleva software Galaxy más reciente a un dispositivo conocido, con cambios guiados por quienes lo usan.",
            what_is_elite_ui: "Desde Glaze UX y funciones de Galaxy AI hasta controles de cámara y ajustes del kernel, cada versión busca equilibrar el uso diario con la libertad de personalizar el teléfono. Las funciones varían según el dispositivo y la versión.",
            features_kicker: "Un recorrido guiado",
            features_title: "Se nota en el uso de todos los días.",
            features_intro: "Recorre cuatro áreas de Elite UI y descubre qué cambia en el Galaxy S21.",
            features_tablist_label: "Explorar Elite UI por categoría",
            feature_tab_interface: "Interfaz",
            feature_tab_camera: "Cámara",
            feature_tab_performance: "Rendimiento",
            feature_tab_control: "Control",
            feature_interface_title: "One UI, con una identidad propia.",
            feature_interface_desc: "Glaze UX ajusta desenfoques, iconos y animaciones; además, algunas funciones de Galaxy AI suman nuevas herramientas. La disponibilidad varía según el dispositivo y la versión.",
            feature_camera_title: "Más libertad para hacer la toma a tu manera.",
            feature_camera_desc: "Acceso ampliado a Camera2 y RAW, controles Pro para la telefoto y Pro Video hasta 4K a 120 fps. Las opciones dependen del dispositivo y la cámara.",
            feature_performance_title: "Ajustes pensados para Exynos 2100.",
            feature_performance_desc: "Floppy Kernel y Elite UI Settings reúnen modos de rendimiento, temperaturas, memoria y batería. Las métricas muestran el estado del sistema; el resultado depende del uso.",
            feature_control_title: "Más opciones para adaptar tu teléfono.",
            feature_control_desc: "KernelSU, herramientas de privacidad y Elite App Manager suman opciones para usuarios avanzados. La compatibilidad con apps de terceros depende de cada app y configuración.",
            feature_gallery_link: "Ver capturas reales",
            feature_visual_interface: "Panel rápido renovado",
            feature_visual_camera: "Pro Video",
            feature_visual_performance: "Prueba del sistema",
            feature_visual_control: "Elite UI Settings",
            screenshots_kicker: "En el teléfono",
            screenshots_title: "De cerca.",
            screenshots_intro: "Pantallas reales de la versión actual, capturadas en dispositivos Galaxy compatibles.",
            devices_kicker: "Encuentra tu versión",
            devices_title: "Versiones por dispositivo",
            devices_intro: "Comprueba el código del dispositivo y el estado de la versión antes de descargar. Las builds no son intercambiables.",
            credits: "Créditos a Tizziano Provenzano 'Elite', SAMSUNG, ExtremeROM, Ronoa Enzo🇦🇷, Ravindu🇱🇰, Orangecat🇹🇭, oevrik🇷🇺, ExtremeXT🇷🇴, Luminance🇻🇳, FPSensor🇦🇷, Flopster🇦🇷, Pritam🇮🇳, Matteo🇮🇹, Pablo🇦🇷, Nico Lopez🇦🇷, LZTEAMPROJECT🇧🇷",
            install_kicker: "Antes de flashear",
            install_steps_title: "Guía de instalación",
            install_intro: "Antes de empezar, comprueba el estado de la versión, los requisitos y los problemas conocidos de tu modelo.",
            install_device_title: "Usa la guía de tu dispositivo",
            install_device_copy: "Cada versión tiene requisitos propios de recovery, firmware y borrado de datos. Sigue la guía publicada para la versión exacta de tu dispositivo.",
            install_device_link: "Abrir el canal de novedades",
            disclaimer_title: "Antes de empezar",
            disclaimer_1: "Instalar software no oficial puede activar permanentemente Knox Warranty Bit, impedir el uso de algunas funciones Knox y afectar la garantía.",
            disclaimer_2: "Un archivo incorrecto o un paso omitido puede borrar datos o impedir que el teléfono arranque.",
            disclaimer_3: "Haz una copia de seguridad y confirma el modelo, el firmware y las notas de la versión antes de empezar.",
            disclaimer_4: "Eres responsable de los cambios que hagas en tu dispositivo.",
            changelog_kicker: "Novedades",
            changelog_title: "Lista de Cambios",
            view_changelog_button: "<i class='fas fa-clock-rotate-left'></i> Ver Lista de Cambios Completa →",
            join_vip_button: "⭐ Unirse al VIP",
            vip_link: "VIP",
            vip_exclusive: "p3s — Exclusivo VIP",
            get_vip_access: "Obtener Acceso VIP",
            btn_old_version: "Versión antigua",
            btn_download_files: "Descargar archivos",
            btn_get_latest_vip: "Obtener la última — VIP",
            device_version_free: "Versión gratuita actual: <strong>8.6.1</strong>",
            device_version_vip: "Versión VIP disponible: <strong>8.6.2</strong>",
            // --- VIP PAGE TRANSLATIONS ---
            vip_hero_badge: "Miembros Activos en el Mundo",
            vip_hero_title: "Únete al Acceso <span class='gold'>VIP</span>",
            vip_hero_desc: "Apoya el desarrollo de Elite UI y obtén acceso exclusivo a las últimas builds, soporte prioritario y voz en el futuro del proyecto.",
            vip_hero_btn: "⭐ Ver Planes desde $10",
            vip_benefits_title: "Lo que Obtienes",
            vip_benefit1_title: "Builds Beta Exclusivas",
            vip_benefit1_desc: "Accede a builds beta y funciones de vanguardia antes del lanzamiento público.",
            vip_benefit2_title: "Actualizaciones Instantáneas",
            vip_benefit2_desc: "Obtén las últimas versiones de la ROM en el momento en que salen, sin esperas.",
            vip_benefit3_title: "Soporte Prioritario",
            vip_benefit3_desc: "Atención directa del desarrollador. Tus problemas se atienden primero.",
            vip_benefit4_title: "Votación de Funciones",
            vip_benefit4_desc: "Voz y voto en la dirección futura de las funciones de Elite UI.",
            vip_benefit5_title: "Rango VIP en Telegram",
            vip_benefit5_desc: "Rango VIP exclusivo mostrado en el grupo de Telegram de Elite UI.",
            vip_benefit6_title: "Apoyo al Desarrollo",
            vip_benefit6_desc: "Esta es una contribución voluntaria que mantiene a Elite UI vivo y creciendo.",
            vip_disc1: "Esta es una contribución voluntaria para apoyar el desarrollo. No se aplican reembolsos.",
            vip_disc2: "El acceso se gestiona mediante un grupo privado de Telegram. Debes proporcionar tu usuario.",
            vip_disc3: "Nos reservamos el derecho de revocar el acceso por comportamiento inapropiado o filtración de archivos.",
            vip_plans_section_title: "Elige tu Plan",
            vip_plans_section_desc: "Selecciona tu nivel de membresía preferido y eleva tu experiencia Elite UI.",
            vip_plan1_name: "1 Mes",
            vip_plan1_desc: "Perfecto para probar los beneficios exclusivos VIP.",
            vip_plan2_badge: "🔥 Mejor Valor",
            vip_plan2_name: "1 Año",
            vip_plan2_desc: "La experiencia definitiva de Elite UI al mejor precio.",
            vip_plan3_name: "3 Meses",
            vip_plan3_desc: "Gran valor para acceso prioritario a medio plazo.",
            vip_plan4_name: "De por Vida",
            vip_plan4_desc: "Pagás una vez y listo. Tu estado VIP nunca vence.",
            vip_payment_title: "Elige tu método de pago:",
            vip_inst_badge: "💳 NUEVO",
            vip_inst_title: "Pagá en cuotas",
            vip_inst_desc: "¿No podés pagar todo de una vez? Elegí el plan de <strong>1 Año</strong> o <strong>De por Vida (VIP++)</strong> y pagalo en partes pequeñas — por semana o por mes, al ritmo que te quede cómodo.",
            vip_inst_step1: "Escribile a <a href='https://t.me/elitegalaxy' target='_blank'>@elitegalaxy</a> y elegí tu plan.",
            vip_inst_step2: "Acordamos un monto y una frecuencia (semanal, mensual...) que se ajuste a vos.",
            vip_inst_step3: "Pagá cada cuota y enviá el comprobante. Cuando se completa el pago total, tu plan se activa.",
            vip_inst_ex_year: "ej. $45 = 9 pagos semanales de $5",
            vip_inst_ex_life: "ej. $119 = 6 pagos mensuales de ~$20",
            vip_inst_cta: "Pedir un plan en cuotas",
            vip_payment_note: "<strong>IMPORTANTE:</strong> Después del pago, envía el comprobante + tu plan seleccionado a <a href='https://t.me/elitegalaxy' target='_blank'>@elitegalaxy</a> en Telegram para ser añadido al grupo VIP privado.",
            vip_members_title: "Miembros VIP Activos",
            vip_members_desc: "Estado de suscripción en tiempo real de nuestros increíbles seguidores.",
            vip_filter_all: "Todos los Miembros",
            vip_filter_plus: "⭐ VIP+ / VIP++",
            vip_filter_active: "Solo Activos",
            vip_filter_expired: "Solo Expirados",
            vip_paypal_static_notice: "⚠️ <strong>PayPal</strong> se acepta como método de pago universal, pero no es el recomendado — por las comisiones, los precios vía PayPal son un 16% más altos.",
            vip_paypal_modal_title: "Pagar con PayPal",
            vip_paypal_modal_desc: "PayPal es un método de pago universal, pero no es el recomendado: por las comisiones, todos los precios de abajo ya incluyen un recargo del 16%.",
            vip_paypal_accept_btn: "Aceptar y continuar la transacción",
            vip_paypal_cancel_btn: "Cancelar",
            menu_section_shortcuts: "Accesos directos",
            menu_section_explore: "Explorar",
            menu_section_community: "Comunidad",
            menu_builds: "Ver builds por dispositivo",
            menu_releases: "Notas de lanzamiento",
            menu_features: "Recorrido por la ROM",
            menu_install_guide: "Guía de Instalación",
            menu_community_copy: "Novedades y ayuda de la comunidad.",
            menu_release_status: "Android 16 · One UI 8.5",
            menu_language: "Idioma",
            menu_nav_label: "Navegación móvil",
            menu_primary_label: "Navegación principal",
            menu_quicklinks_label: "Accesos rápidos",
            menu_open: "Menú",
            menu_close: "Cerrar menú"
        },
        hi: {
            features_link: "विशेषताएँ",
            screenshots_link: "स्क्रीनशॉट",
            devices_link: "डिवाइस",
            main_title: "One UI,<br><span>अपने अंदाज़ में।</span>",
            hero_kicker: "Elite UI / Galaxy S21 सीरीज़",
            hero_badge: "अगला रिलीज़ विकास में है",
            hero_intro: "Galaxy S21 परिवार के लिए समुदाय द्वारा बनाई गई One UI ROM। नए रिलीज़ और डिवाइस उपलब्धता की खबरें पाते रहें।",
            hero_follow_button: "रिलीज़ की खबरें देखें",
            hero_footnote: "Exynos Galaxy S21 के लिए · Android 16 · One UI 8.5 बेस",
            preview_title: "रोज़मर्रा के कंट्रोल, सोच-समझकर।",
            preview_caption: "Elite UI के क्विक पैनल की एक झलक।",
            stat_vip: "वीआईपी सदस्य",
            stat_devices: "डिवाइस बिल्ड",
            stat_features: "Android बेस",
            stat_base: "One UI बेस",
            vip_promo_title: "प्रोजेक्ट का साथ दें। <span class='gold'>VIP</span> एक्सेस पाएं।",
            vip_promo_desc: "VIP सदस्यता विकास में मदद करती है और शुरुआती बिल्ड, प्राथमिकता सहायता तथा निजी Telegram समूह का एक्सेस देती है।",
            vip_pill_1: "शुरुआती बिल्ड",
            vip_pill_2: "रिलीज़ अपडेट",
            vip_pill_3: "प्राथमिकता सहायता",
            vip_pill_4: "फीचर वोटिंग",
            vip_pill_5: "निजी Telegram समूह",
            vip_plans_btn: "VIP सदस्यता देखें",
            join_community_btn: "समुदाय देखें",
            download_button: "डिवाइस बिल्ड देखें",
            telegram_button: "टेलीग्राम",
            donations_button: "दान",
            about_kicker: "प्रोजेक्ट",
            about_title: "Galaxy S21 को ध्यान में रखकर।",
            what_is_custom_rom: "Elite UI, Samsung के Exynos Galaxy S21 परिवार के लिए समुदाय द्वारा बनाई गई One UI ROM है। यह परिचित हार्डवेयर पर नया Galaxy सॉफ़्टवेयर लाती है और बदलाव उन लोगों के सुझावों से होते हैं जो इसे इस्तेमाल करते हैं।",
            what_is_elite_ui: "Glaze UX और Galaxy AI पोर्ट से लेकर कैमरा कंट्रोल और kernel tuning तक, हर रिलीज़ रोज़मर्रा के उपयोग और फोन को अपने तरीके से बदलने की आज़ादी में संतुलन रखती है। सुविधाएँ डिवाइस और बिल्ड के अनुसार बदलती हैं।",
            features_kicker: "एक निर्देशित परिचय",
            features_title: "रोज़मर्रा के इस्तेमाल में फर्क देखें।",
            features_intro: "Elite UI के चार पहलुओं को देखें और जानें कि Galaxy S21 में क्या बदलता है।",
            features_tablist_label: "श्रेणी के अनुसार Elite UI देखें",
            feature_tab_interface: "इंटरफ़ेस",
            feature_tab_camera: "कैमरा",
            feature_tab_performance: "परफ़ॉर्मेंस",
            feature_tab_control: "कंट्रोल",
            feature_interface_title: "अपनी अलग पहचान वाली One UI।",
            feature_interface_desc: "Glaze UX blur, icons और animations को बेहतर बनाता है; Galaxy AI के कुछ टूल काम करने के नए तरीके जोड़ते हैं। उपलब्धता डिवाइस और बिल्ड पर निर्भर करती है।",
            feature_camera_title: "तस्वीर पर अपना अंदाज़ रखने की आज़ादी।",
            feature_camera_desc: "Camera2 और RAW का विस्तृत ऐक्सेस, telephoto lens के लिए Pro controls और 4K 120 fps तक Pro Video। विकल्प डिवाइस और कैमरे पर निर्भर करते हैं।",
            feature_performance_title: "Exynos 2100 के लिए तैयार tuning।",
            feature_performance_desc: "Floppy Kernel और Elite UI Settings में performance modes, तापमान, memory और battery stats मिलते हैं। परिणाम आपके इस्तेमाल पर निर्भर करते हैं।",
            feature_control_title: "अपने फ़ोन को और तरीकों से ढालें।",
            feature_control_desc: "KernelSU, privacy tools और Elite App Manager उन्नत उपयोगकर्ताओं को अधिक विकल्प देते हैं। दूसरे ऐप की अनुकूलता उसकी नीतियों और आपकी सेटिंग पर निर्भर करती है।",
            feature_gallery_link: "असली स्क्रीन देखें",
            feature_visual_interface: "नया क्विक पैनल",
            feature_visual_camera: "Pro Video",
            feature_visual_performance: "सिस्टम बेंचमार्क",
            feature_visual_control: "Elite UI Settings",
            screenshots_kicker: "फोन पर",
            screenshots_title: "एक नज़दीकी नज़र।",
            screenshots_intro: "मौजूदा बिल्ड के असली स्क्रीनशॉट, समर्थित Galaxy डिवाइस पर लिए गए।",
            devices_kicker: "अपना बिल्ड चुनें",
            devices_title: "डिवाइस बिल्ड",
            devices_intro: "डाउनलोड से पहले डिवाइस कोड और रिलीज़ की स्थिति देखें। अलग डिवाइस के बिल्ड आपस में इस्तेमाल नहीं किए जा सकते।",
            credits: "श्रेय: Tizziano Provenzano 'elite', SAMSUNG, ExtremeROM, Ronoa Enzo🇦🇷, Ravindu🇱🇰, Orangecat🇹🇭, oevrik🇷🇺, ExtremeXT🇷🇴, Luminance🇻🇳, FPSensor🇦🇷, Flopster🇦🇷, Pritam🇮🇳, Matteo🇮🇹, Pablo🇦🇷, Nico Lopez🇦🇷, LZTEAMPROJECT🇧🇷",
            install_kicker: "फ्लैश करने से पहले",
            install_steps_title: "इंस्टॉलेशन गाइड",
            install_intro: "शुरू करने से पहले अपने मॉडल के लिए रिलीज़ स्थिति, ज़रूरी शर्तें और ज्ञात समस्याएँ देखें।",
            install_device_title: "अपने डिवाइस की गाइड देखें",
            install_device_copy: "हर बिल्ड के recovery, firmware और data wipe के अलग निर्देश हैं। अपने डिवाइस की सटीक रिलीज़ के साथ प्रकाशित गाइड का पालन करें।",
            install_device_link: "रिलीज़ चैनल खोलें",
            disclaimer_title: "शुरू करने से पहले",
            disclaimer_1: "अनौपचारिक फ़र्मवेयर इंस्टॉल करने से Knox Warranty Bit हमेशा के लिए सक्रिय हो सकता है, कुछ Knox सेवाएँ बंद हो सकती हैं और वारंटी प्रभावित हो सकती है।",
            disclaimer_2: "गलत फ़ाइल या छूटा हुआ चरण डेटा मिटा सकता है या फ़ोन को बूट होने से रोक सकता है।",
            disclaimer_3: "शुरू करने से पहले डेटा का बैकअप लें और मॉडल, फ़र्मवेयर तथा रिलीज़ नोट्स की पुष्टि करें।",
            disclaimer_4: "अपने डिवाइस में किए गए बदलावों की ज़िम्मेदारी आपकी है।",
            changelog_kicker: "क्या बदला",
            changelog_title: "चेंजलॉग (Changelog)",
            view_changelog_button: "<i class='fas fa-clock-rotate-left'></i> पूरा चेंजलॉग देखें →",
            join_vip_button: "⭐ वीआईपी से जुड़ें",
            vip_link: "वीआईपी",
            vip_exclusive: "p3s — वीआईपी एक्सक्लूसिव",
            get_vip_access: "वीआईपी एक्सेस प्राप्त करें",
            btn_old_version: "पुराना वर्शन",
            btn_download_files: "फ़ाइलें डाउनलोड करें",
            btn_get_latest_vip: "नवीनतम पाएं — VIP",
            device_version_free: "मौजूदा फ्री वर्शन: <strong>8.6.1</strong>",
            device_version_vip: "वीआईपी वर्शन उपलब्ध: <strong>8.6.2</strong>",
            // --- VIP PAGE TRANSLATIONS ---
            vip_hero_badge: "दुनिया भर में सक्रिय सदस्य",
            vip_hero_title: "<span class='gold'>वीआईपी</span> एक्सेस से जुड़ें",
            vip_hero_desc: "एलीट यूआई विकास का समर्थन करें और नवीनतम बिल्ड, प्राथमिकता समर्थन और प्रोजेक्ट के भविष्य में एक आवाज तक विशेष पहुंच प्राप्त करें।",
            vip_hero_btn: "⭐ $10 से शुरू होने वाले प्लान देखें",
            vip_benefits_title: "आपको क्या मिलता है",
            vip_benefit1_title: "विशेष बीटा बिल्ड",
            vip_benefit1_desc: "सार्वजनिक रिलीज से पहले बीटा बिल्ड और अत्याधुनिक सुविधाओं तक पहुंचें।",
            vip_benefit2_title: "त्वरित अपडेट",
            vip_benefit2_desc: "बिना किसी प्रतीक्षा के, रिलीज़ होते ही नवीनतम रोम संस्करण प्राप्त करें।",
            vip_benefit3_title: "प्राथमिकता समर्थन",
            vip_benefit3_desc: "डेवलपर से सीधा ध्यान। आपकी समस्याओं का पहले समाधान किया जाता है।",
            vip_benefit4_title: "सुविधाओं पर मतदान",
            vip_benefit4_desc: "एलीट यूआई सुविधाओं की भविष्य की दिशा में एक आवाज और वोट।",
            vip_benefit5_title: "वीआईपी टेलीग्राम रैंक",
            vip_benefit5_desc: "एलीट यूआई टेलीग्राम समूह में विशेष वीआईपी रैंक प्रदर्शित।",
            vip_benefit6_title: "विकास का समर्थन करें",
            vip_benefit6_desc: "यह एक स्वैच्छिक योगदान है जो एलीट यूआई को जीवित और विकसित रखता है।",
            vip_disc1: "यह विकास का समर्थन करने के लिए एक स्वैच्छिक योगदान है। रिफंड लागू नहीं हैं।",
            vip_disc2: "एक्सेस एक निजी टेलीग्राम समूह के माध्यम से प्रबंधित किया जाता है। आपको अपना उपयोगकर्ता नाम प्रदान करना होगा।",
            vip_disc3: "हम अनुचित व्यवहार या फाइलों को लीक करने के लिए एक्सेस रद्द करने का अधिकार सुरक्षित रखते हैं।",
            vip_plans_section_title: "अपना प्लान चुनें",
            vip_plans_section_desc: "अपना पसंदीदा सदस्यता स्तर चुनें और अपने एलीट यूआई अनुभव को बढ़ाएं।",
            vip_plan1_name: "1 महीना",
            vip_plan1_desc: "वीआईपी विशेष लाभों को आजमाने के लिए बिल्कुल सही।",
            vip_plan2_badge: "🔥 सर्वोत्तम मूल्य",
            vip_plan2_name: "1 वर्ष",
            vip_plan2_desc: "सबसे अच्छी कीमत पर बेहतरीन एलीट यूआई अनुभव।",
            vip_plan3_name: "3 महीने",
            vip_plan3_desc: "मध्यम अवधि की प्राथमिकता पहुंच के लिए बढ़िया मूल्य।",
            vip_plan4_name: "आजीवन",
            vip_plan4_desc: "एक बार भुगतान करें, फिर कोई चिंता नहीं। आपकी VIP सदस्यता कभी समाप्त नहीं होती।",
            vip_payment_title: "अपनी भुगतान विधि चुनें:",
            vip_inst_badge: "💳 नया",
            vip_inst_title: "किस्तों में भुगतान करें",
            vip_inst_desc: "एक बार में पूरा भुगतान नहीं कर सकते? <strong>1 वर्ष</strong> या <strong>लाइफटाइम (VIP++)</strong> प्लान चुनें और इसे छोटे हिस्सों में चुकाएं — साप्ताहिक या मासिक, अपनी सुविधा के अनुसार।",
            vip_inst_step1: "<a href='https://t.me/elitegalaxy' target='_blank'>@elitegalaxy</a> को संदेश भेजें और अपना प्लान चुनें।",
            vip_inst_step2: "हम आपके अनुकूल राशि और अवधि (साप्ताहिक, मासिक...) तय करते हैं।",
            vip_inst_step3: "हर किस्त चुकाएं और प्रमाण भेजें। पूरा भुगतान होते ही आपका प्लान सक्रिय हो जाता है।",
            vip_inst_ex_year: "उदा. $45 = $5 की 9 साप्ताहिक किस्तें",
            vip_inst_ex_life: "उदा. $119 = ~$20 की 6 मासिक किस्तें",
            vip_inst_cta: "किस्तों में प्लान के लिए पूछें",
            vip_payment_note: "<strong>महत्वपूर्ण:</strong> भुगतान के बाद, निजी वीआईपी समूह में जोड़े जाने के लिए टेलीग्राम पर <a href='https://t.me/elitegalaxy' target='_blank'>@elitegalaxy</a> को भुगतान का प्रमाण + अपना चयनित प्लान भेजें।",
            vip_members_title: "सक्रिय वीआईपी सदस्य",
            vip_members_desc: "हमारे अद्भुत समर्थकों के लिए वास्तविक समय सदस्यता स्थिति।",
            vip_filter_all: "सभी सदस्य",
            vip_filter_plus: "⭐ VIP+ / VIP++",
            vip_filter_active: "केवल सक्रिय",
            vip_filter_expired: "केवल समाप्त",
            vip_paypal_static_notice: "⚠️ <strong>PayPal</strong> एक सार्वभौमिक भुगतान विधि के रूप में स्वीकार किया जाता है, लेकिन इसकी अनुशंसा नहीं की जाती — लेनदेन शुल्क के कारण, PayPal के माध्यम से कीमतें 16% अधिक हैं।",
            vip_paypal_modal_title: "PayPal से भुगतान",
            vip_paypal_modal_desc: "PayPal एक सार्वभौमिक भुगतान विधि है, लेकिन अनुशंसित नहीं है: लेनदेन शुल्क के कारण, नीचे दी गई सभी कीमतों में पहले से ही 16% अधिभार शामिल है।",
            vip_paypal_accept_btn: "स्वीकार करें और लेनदेन जारी रखें",
            vip_paypal_cancel_btn: "रद्द करें",
            menu_section_shortcuts: "सीधे लिंक",
            menu_section_explore: "और देखें",
            menu_section_community: "समुदाय",
            menu_builds: "डिवाइस बिल्ड देखें",
            menu_releases: "रिलीज़ नोट्स",
            menu_features: "ROM का परिचय",
            menu_install_guide: "इंस्टॉल गाइड",
            menu_community_copy: "समुदाय से रिलीज़ अपडेट और मदद।",
            menu_release_status: "Android 16 · One UI 8.5",
            menu_language: "भाषा",
            menu_nav_label: "मोबाइल नेविगेशन",
            menu_primary_label: "मुख्य नेविगेशन",
            menu_quicklinks_label: "त्वरित लिंक",
            menu_open: "मेन्यू",
            menu_close: "मेन्यू बंद करें"
        },
        pt: {
            features_link: "Recursos",
            screenshots_link: "Capturas",
            devices_link: "Dispositivos",
            main_title: "One UI,<br><span>do seu jeito.</span>",
            hero_kicker: "Elite UI / série Galaxy S21",
            hero_badge: "A próxima versão está em desenvolvimento",
            hero_intro: "Uma ROM One UI feita pela comunidade para a família Galaxy S21. Acompanhe as novidades do lançamento e a disponibilidade por dispositivo.",
            hero_follow_button: "Acompanhar novidades",
            hero_footnote: "Para Galaxy S21 Exynos · Android 16 · Base One UI 8.5",
            preview_title: "Controles do dia a dia, bem pensados.",
            preview_caption: "Uma visão do painel rápido da Elite UI.",
            stat_vip: "Membros VIP",
            stat_devices: "Versões por aparelho",
            stat_features: "Base Android",
            stat_base: "Base One UI",
            vip_promo_title: "Apoie o projeto. Tenha acesso <span class='gold'>VIP</span>.",
            vip_promo_desc: "A assinatura VIP ajuda a financiar o desenvolvimento e inclui builds antecipadas, suporte prioritário e acesso a um grupo privado no Telegram.",
            vip_pill_1: "Builds antecipadas",
            vip_pill_2: "Novidades das versões",
            vip_pill_3: "Suporte prioritário",
            vip_pill_4: "Votação de recursos",
            vip_pill_5: "Grupo privado no Telegram",
            vip_plans_btn: "Ver assinatura VIP",
            join_community_btn: "Visitar a comunidade",
            download_button: "Ver versões por aparelho",
            telegram_button: "Telegram",
            donations_button: "Doações",
            about_kicker: "O projeto",
            about_title: "Feita para o Galaxy S21.",
            what_is_custom_rom: "A Elite UI é uma ROM One UI feita pela comunidade para a família Galaxy S21 Exynos da Samsung. Ela traz software Galaxy mais recente para um hardware conhecido, com mudanças guiadas por quem usa o sistema.",
            what_is_elite_ui: "Do Glaze UX e recursos de Galaxy AI aos controles da câmera e ajustes de kernel, cada versão busca equilibrar o uso diário com a liberdade de personalizar o aparelho. Os recursos variam conforme o dispositivo e a versão.",
            features_kicker: "Um tour guiado",
            features_title: "Veja o que muda no dia a dia.",
            features_intro: "Conheça quatro partes da experiência Elite UI no Galaxy S21.",
            features_tablist_label: "Explore o Elite UI por categoria",
            feature_tab_interface: "Interface",
            feature_tab_camera: "Câmera",
            feature_tab_performance: "Desempenho",
            feature_tab_control: "Controle",
            feature_interface_title: "One UI com identidade própria.",
            feature_interface_desc: "Glaze UX refina desfoques, ícones e animações; ferramentas selecionadas de Galaxy AI oferecem novas maneiras de fazer as coisas. A disponibilidade varia por dispositivo e versão.",
            feature_camera_title: "Mais liberdade para criar a sua foto.",
            feature_camera_desc: "Acesso ampliado a Camera2 e RAW, controles Pro para a teleobjetiva e Pro Video até 4K a 120 fps. As opções variam por aparelho e câmera.",
            feature_performance_title: "Ajustes feitos para o Exynos 2100.",
            feature_performance_desc: "Floppy Kernel e Elite UI Settings reúnem modos de desempenho, temperaturas, memória e bateria. Os dados mostram o comportamento do sistema; os resultados variam com o uso.",
            feature_control_title: "Mais opções para deixar o celular com a sua cara.",
            feature_control_desc: "KernelSU, ferramentas de privacidade e Elite App Manager oferecem opções para usuários avançados. A compatibilidade com apps de terceiros depende de cada app e configuração.",
            feature_gallery_link: "Veja telas reais",
            feature_visual_interface: "Painel rápido renovado",
            feature_visual_camera: "Pro Video",
            feature_visual_performance: "Benchmark do sistema",
            feature_visual_control: "Elite UI Settings",
            screenshots_kicker: "No aparelho",
            screenshots_title: "De perto.",
            screenshots_intro: "Telas reais da versão atual, capturadas em dispositivos Galaxy compatíveis.",
            devices_kicker: "Encontre sua versão",
            devices_title: "Versões por aparelho",
            devices_intro: "Confira o código do aparelho e o status da versão antes de baixar. Os builds não são intercambiáveis.",
            credits: "Créditos a Tizziano Provenzano 'elite', SAMSUNG, ExtremeROM, Ronoa Enzo🇦🇷, Ravindu🇱🇰, Orangecat🇹🇭, oevrik🇷🇺, ExtremeXT🇷🇴, Luminance🇻🇳, FPSensor🇦🇷, Flopster🇦🇷, Pritam🇮🇳, Matteo🇮🇹, Pablo🇦🇷, Nico Lopez🇦🇷, LZTEAMPROJECT🇧🇷",
            install_kicker: "Antes de instalar",
            install_steps_title: "Guia de instalação",
            install_intro: "Antes de começar, confira o status da versão, os pré-requisitos e os problemas conhecidos do seu modelo.",
            install_device_title: "Use o guia do seu aparelho",
            install_device_copy: "Cada versão tem requisitos próprios de recovery, firmware e limpeza de dados. Siga o guia publicado para a versão exata do seu aparelho.",
            install_device_link: "Abrir o canal de lançamentos",
            disclaimer_title: "Antes de começar",
            disclaimer_1: "Instalar firmware não oficial pode acionar permanentemente o Knox Warranty Bit, desativar alguns serviços Knox e afetar a garantia.",
            disclaimer_2: "Um arquivo incorreto ou uma etapa esquecida pode apagar dados ou impedir o aparelho de iniciar.",
            disclaimer_3: "Faça backup dos dados e confirme o modelo, o firmware e as notas da versão antes de começar.",
            disclaimer_4: "Você é responsável pelas alterações que fizer no seu aparelho.",
            changelog_kicker: "O que mudou",
            changelog_title: "Registro de Alterações",
            view_changelog_button: "<i class='fas fa-clock-rotate-left'></i> Ver Registro Completo →",
            join_vip_button: "⭐ Entrar no VIP",
            vip_link: "VIP",
            vip_exclusive: "p3s — Exclusivo VIP",
            get_vip_access: "Obter Acesso VIP",
            btn_old_version: "Versão antiga",
            btn_download_files: "Baixar arquivos",
            btn_get_latest_vip: "Obter a mais recente — VIP",
            device_version_free: "Versão gratuita atual: <strong>8.6.1</strong>",
            device_version_vip: "Versão VIP disponível: <strong>8.6.2</strong>",
            // --- VIP PAGE TRANSLATIONS ---
            vip_hero_badge: "Membros Ativos no Mundo",
            vip_hero_title: "Junte-se ao Acesso <span class='gold'>VIP</span>",
            vip_hero_desc: "Apoie o desenvolvimento da Elite UI e obtenha acesso exclusivo às builds mais recentes, suporte prioritário e voz no futuro do projeto.",
            vip_hero_btn: "⭐ Ver Planos a partir de $10",
            vip_benefits_title: "O que Você Ganha",
            vip_benefit1_title: "Builds Beta Exclusivas",
            vip_benefit1_desc: "Acesse builds beta e recursos de ponta antes do lançamento público.",
            vip_benefit2_title: "Atualizações Rápidas",
            vip_benefit2_desc: "Obtenha as versões mais recentes da ROM no momento em que são lançadas.",
            vip_benefit3_title: "Suporte Prioritário",
            vip_benefit3_desc: "Atenção direta do desenvolvedor. Seus problemas são resolvidos primeiro.",
            vip_benefit4_title: "Votação de Recursos",
            vip_benefit4_desc: "Voz e voto na direção futura dos recursos da Elite UI.",
            vip_benefit5_title: "Rank VIP no Telegram",
            vip_benefit5_desc: "Rank VIP exclusivo exibido no grupo do Telegram da Elite UI.",
            vip_benefit6_title: "Apoio ao Desenvolvimento",
            vip_benefit6_desc: "Esta é uma contribuição voluntária que mantém a Elite UI viva e crescendo.",
            vip_disc1: "Esta é uma contribuição voluntária para apoiar o desenvolvimento. Não há reembolsos.",
            vip_disc2: "O acesso é gerenciado via um grupo privado no Telegram. Você deve fornecer seu nome de usuário.",
            vip_disc3: "Reservamo-nos o direito de revogar o acesso por comportamento inadequado ou vazamento de arquivos.",
            vip_plans_section_title: "Escolha seu Plano",
            vip_plans_section_desc: "Selecione o seu nível de assinatura preferido e eleve sua experiência com a Elite UI.",
            vip_plan1_name: "1 Mês",
            vip_plan1_desc: "Perfeito para experimentar os benefícios exclusivos VIP.",
            vip_plan2_badge: "🔥 Melhor Valor",
            vip_plan2_name: "1 Ano",
            vip_plan2_desc: "A experiência definitiva da Elite UI com o melhor preço.",
            vip_plan3_name: "3 Meses",
            vip_plan3_desc: "Ótimo custo-benefício para acesso prioritário a médio prazo.",
            vip_plan4_name: "Vitalício",
            vip_plan4_desc: "Pague uma vez e esqueça. Seu status VIP nunca expira.",
            vip_payment_title: "Escolha sua forma de pagamento:",
            vip_inst_badge: "💳 NOVO",
            vip_inst_title: "Pague em parcelas",
            vip_inst_desc: "Não consegue pagar tudo de uma vez? Escolha o plano de <strong>1 Ano</strong> ou <strong>Vitalício (VIP++)</strong> e pague em partes pequenas — semanal ou mensalmente, no ritmo que ficar bom para você.",
            vip_inst_step1: "Envie uma mensagem para <a href='https://t.me/elitegalaxy' target='_blank'>@elitegalaxy</a> e escolha seu plano.",
            vip_inst_step2: "Combinamos um valor e uma frequência (semanal, mensal...) que caibam para você.",
            vip_inst_step3: "Pague cada parcela e envie o comprovante. Quando o valor total for pago, seu plano é ativado.",
            vip_inst_ex_year: "ex. $45 = 9 pagamentos semanais de $5",
            vip_inst_ex_life: "ex. $119 = 6 pagamentos mensais de ~$20",
            vip_inst_cta: "Pedir um plano parcelado",
            vip_payment_note: "<strong>IMPORTANTE:</strong> Após o pagamento, envie o comprovante + seu plano selecionado para <a href='https://t.me/elitegalaxy' target='_blank'>@elitegalaxy</a> no Telegram para ser adicionado ao grupo VIP privado.",
            vip_members_title: "Membros VIP Ativos",
            vip_members_desc: "Status de assinatura em tempo real de nossos incríveis apoiadores.",
            vip_filter_all: "Todos os Membros",
            vip_filter_plus: "⭐ VIP+ / VIP++",
            vip_filter_active: "Apenas Ativos",
            vip_filter_expired: "Apenas Expirados",
            vip_paypal_static_notice: "⚠️ <strong>PayPal</strong> é aceito como método de pagamento universal, mas não é o recomendado — devido às taxas, os preços via PayPal são 16% mais altos.",
            vip_paypal_modal_title: "Pagando com PayPal",
            vip_paypal_modal_desc: "PayPal é um método de pagamento universal, mas não é o recomendado: devido às taxas, todos os preços abaixo já incluem um acréscimo de 16%.",
            vip_paypal_accept_btn: "Aceitar e continuar a transação",
            vip_paypal_cancel_btn: "Cancelar",
            menu_section_shortcuts: "Atalhos",
            menu_section_explore: "Explorar",
            menu_section_community: "Comunidade",
            menu_builds: "Ver builds por aparelho",
            menu_releases: "Notas de lançamento",
            menu_features: "Visão geral da ROM",
            menu_install_guide: "Guia de Instalação",
            menu_community_copy: "Novidades da versão e ajuda da comunidade.",
            menu_release_status: "Android 16 · One UI 8.5",
            menu_language: "Idioma",
            menu_nav_label: "Navegação para celular",
            menu_primary_label: "Navegação principal",
            menu_quicklinks_label: "Atalhos rápidos",
            menu_open: "Menu",
            menu_close: "Fechar menu"
        }
    };

    let currentLanguage = 'en';

    const setLanguage = (lang) => {
        document.documentElement.lang = lang;
        document.querySelectorAll('[data-translate]').forEach(el => {
            const key = el.getAttribute('data-translate');
            if (translations[lang]?.[key]) {
                el.innerHTML = translations[lang][key];
            }
        });
        document.querySelectorAll('[data-translate-aria]').forEach(el => {
            const key = el.getAttribute('data-translate-aria');
            if (translations[lang]?.[key]) el.setAttribute('aria-label', translations[lang][key]);
        });
        document.querySelectorAll('.lang-option').forEach(option => {
            const isActive = option.getAttribute('data-value') === lang;
            option.classList.toggle('active', isActive);
            option.setAttribute('aria-pressed', String(isActive));
        });

        const menuIsOpen = document.getElementById('hamburger-btn')?.getAttribute('aria-expanded') === 'true';
        const menuLabel = translations[lang]?.[menuIsOpen ? 'menu_close' : 'menu_open'];
        const menuButton = document.getElementById('hamburger-btn');
        const menuButtonText = document.getElementById('hamburger-label');
        const menuCloseButton = document.getElementById('mobile-menu-close');
        if (menuLabel && menuButton) menuButton.setAttribute('aria-label', menuLabel);
        if (menuLabel && menuButtonText) menuButtonText.textContent = menuLabel;
        if (menuCloseButton && translations[lang]?.menu_close) {
            menuCloseButton.setAttribute('aria-label', translations[lang].menu_close);
        }
    };

    // =============================================
    //  CUSTOM LANGUAGE DROPDOWN LOGIC
    // =============================================
    const langMenuBtn = document.getElementById('lang-menu-btn');
    const langDropdown = document.getElementById('lang-dropdown');
    const langOptions = document.querySelectorAll('.lang-option');
    const currentLangText = document.querySelector('.current-lang');

    if (langMenuBtn && langDropdown) {
        // Toggle Dropdown
        langMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = langDropdown.classList.toggle('show');
            langMenuBtn.classList.toggle('active', isOpen);
            langMenuBtn.setAttribute('aria-expanded', String(isOpen));
        });

        // Close when clicking outside
        document.addEventListener('click', (e) => {
            if (!langDropdown.contains(e.target) && e.target !== langMenuBtn) {
                langDropdown.classList.remove('show');
                langMenuBtn.classList.remove('active');
                langMenuBtn.setAttribute('aria-expanded', 'false');
            }
        });

        // Handle language selection
        langOptions.forEach(option => {
            option.addEventListener('click', () => {
                const lang = option.getAttribute('data-value');
                
                // Update active states across every duplicate (top dropdown + drawer)
                langOptions.forEach(opt => {
                    const isActive = opt.getAttribute('data-value') === lang;
                    opt.classList.toggle('active', isActive);
                    opt.setAttribute('aria-pressed', String(isActive));
                });
                
                // Update Button Text
                if(currentLangText) currentLangText.textContent = lang.toUpperCase();
                
                // Close Menu
                langDropdown.classList.remove('show');
                langMenuBtn.classList.remove('active');
                langMenuBtn.setAttribute('aria-expanded', 'false');
                
                // Fire translation
                currentLanguage = lang;
                setLanguage(currentLanguage);
            });
        });
    }

    setLanguage(currentLanguage);

    // =============================================
    //  HAMBURGER MENU LOGIC
    // =============================================
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const mobileMenuCloseBtn = document.getElementById('mobile-menu-close');

    const setMobileMenuOpen = (isOpen, restoreFocus = false) => {
        if (!hamburgerBtn || !mobileMenu) return;
        hamburgerBtn.classList.toggle('open', isOpen);
        hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
        mobileMenu.classList.toggle('active', isOpen);
        mobileMenu.setAttribute('aria-hidden', String(!isOpen));
        mobileMenu.inert = !isOpen;
        mobileOverlay?.classList.toggle('active', isOpen);
        mobileOverlay?.setAttribute('aria-hidden', String(!isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';

        const menuLabel = translations[currentLanguage]?.[isOpen ? 'menu_close' : 'menu_open'];
        const menuButtonText = document.getElementById('hamburger-label');
        if (menuLabel) {
            hamburgerBtn.setAttribute('aria-label', menuLabel);
            if (menuButtonText) menuButtonText.textContent = menuLabel;
            if (mobileMenuCloseBtn) mobileMenuCloseBtn.setAttribute('aria-label', translations[currentLanguage].menu_close);
        }

        if (isOpen) {
            requestAnimationFrame(() => mobileMenuCloseBtn?.focus());
        } else if (restoreFocus) {
            hamburgerBtn.focus();
        }
    };

    if (hamburgerBtn && mobileMenu) {
        hamburgerBtn.addEventListener('click', () => {
            const isOpen = hamburgerBtn.getAttribute('aria-expanded') === 'true';
            setMobileMenuOpen(!isOpen);
            if (langDropdown && langDropdown.classList.contains('show')) {
                langDropdown.classList.remove('show');
                langMenuBtn.classList.remove('active');
                langMenuBtn.setAttribute('aria-expanded', 'false');
            }
        });

        mobileMenuCloseBtn?.addEventListener('click', () => setMobileMenuOpen(false, true));
        mobileOverlay?.addEventListener('click', () => setMobileMenuOpen(false, true));

        document.querySelectorAll('#mobile-menu a').forEach(item => {
            item.addEventListener('click', () => {
                if (window.innerWidth <= 768) setMobileMenuOpen(false, true);
            });
        });

        document.addEventListener('keydown', event => {
            if (hamburgerBtn.getAttribute('aria-expanded') !== 'true') return;
            if (event.key === 'Escape') {
                event.preventDefault();
                setMobileMenuOpen(false, true);
                return;
            }

            if (event.key !== 'Tab') return;
            const focusableItems = [...mobileMenu.querySelectorAll('a[href], button:not([disabled])')];
            if (!focusableItems.length) return;
            const first = focusableItems[0];
            const last = focusableItems[focusableItems.length - 1];
            if (event.shiftKey && (document.activeElement === first || !mobileMenu.contains(document.activeElement))) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && (document.activeElement === last || !mobileMenu.contains(document.activeElement))) {
                event.preventDefault();
                first.focus();
            }
        });

        window.matchMedia('(min-width: 769px)').addEventListener('change', event => {
            if (event.matches) setMobileMenuOpen(false);
        });
    }

    // =============================================
    //  BACK TO TOP
    // =============================================
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            backToTopBtn.classList.toggle('visible', window.scrollY > 400);
        }, { passive: true });
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // =============================================
    //  SMART STICKY HEADER (SCROLL-UP REVEAL)
    // =============================================
    const navbar = document.getElementById('navbar');
    let lastScrollTop = 0;

    if (navbar) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Add aesthetic background styling when scrolled
            navbar.classList.toggle('scrolled', scrollTop > 50);

            // Hide/Show logic based on scroll direction
            if (scrollTop > lastScrollTop && scrollTop > navbar.offsetHeight + 20) {
                // User is scrolling down & past the header -> Hide header
                navbar.classList.add('nav-hidden');
                
                // Auto-close mobile menus if they are open while scrolling down
                if (window.innerWidth <= 768 && mobileMenu && mobileMenu.classList.contains('active')) {
                    setMobileMenuOpen(false);
                }
                if (langDropdown && langDropdown.classList.contains('show')) {
                    langDropdown.classList.remove('show');
                    langMenuBtn.classList.remove('active');
                    langMenuBtn.setAttribute('aria-expanded', 'false');
                }
            } else if (scrollTop < lastScrollTop) {
                // User is scrolling up -> Show header
                navbar.classList.remove('nav-hidden');
            }
            
            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // Prevent negative values on mobile bounce
        }, { passive: true });
    }

    // =============================================
    //  FEATURE EXPLORER
    // =============================================
    const featureExplorer = document.querySelector('[data-feature-explorer]');
    if (featureExplorer) {
        const featureTabs = [...featureExplorer.querySelectorAll('[data-feature-tab]')];
        const featurePanels = [...featureExplorer.querySelectorAll('[data-feature-panel]')];

        const activateFeature = (name, moveFocus = false) => {
            featureTabs.forEach(tab => {
                const isActive = tab.dataset.featureTab === name;
                tab.classList.toggle('active', isActive);
                tab.setAttribute('aria-selected', String(isActive));
                tab.tabIndex = isActive ? 0 : -1;
                if (isActive && moveFocus) tab.focus();
            });

            featurePanels.forEach(panel => {
                const isActive = panel.dataset.featurePanel === name;
                panel.hidden = !isActive;
                panel.classList.toggle('active', isActive);
            });
        };

        featureTabs.forEach((tab, index) => {
            tab.addEventListener('click', () => activateFeature(tab.dataset.featureTab));
            tab.addEventListener('keydown', event => {
                let nextIndex = index;
                if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % featureTabs.length;
                else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + featureTabs.length) % featureTabs.length;
                else if (event.key === 'Home') nextIndex = 0;
                else if (event.key === 'End') nextIndex = featureTabs.length - 1;
                else return;

                event.preventDefault();
                activateFeature(featureTabs[nextIndex].dataset.featureTab, true);
            });
        });
    }

    // =============================================
    //  SCROLL PROGRESS
    // =============================================
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
        let isTicking = false;
        
        const updateProgress = () => {
            const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const pct = scrollHeight > 0 ? (scrollTop / scrollHeight) : 0;
            
            progressBar.style.transform = `scaleX(${pct})`;
            isTicking = false;
        };

        window.addEventListener('scroll', () => {
            if (!isTicking) {
                window.requestAnimationFrame(updateProgress);
                isTicking = true;
            }
        }, { passive: true });
    }

    // VIP member count is fetched and updated by vip.js via updateIndexCounter().

    // =============================================
    //  STATS COUNTER
    // =============================================
    const counters = document.querySelectorAll('.stat-number');
    
    if (counters.length > 0) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const duration = 2100;
                    if (el.hasAttribute('data-versions')) {
                        const versions = el.getAttribute('data-versions').split(',');
                        let startTime = null;

                        const updateVersions = (timestamp) => {
                            if (!startTime) startTime = timestamp;
                            const progress = timestamp - startTime;
                            const percentage = Math.min(progress / duration, 1);
           
                            const index = Math.floor(percentage * (versions.length - 1));
                            el.textContent = versions[index];

                            if (progress < duration) {
                                requestAnimationFrame(updateVersions);
                            } else {
                                el.textContent = versions[versions.length - 1];
                            }
                        };
                        requestAnimationFrame(updateVersions);
                        counterObserver.unobserve(el);
                    }
                    else if (el.hasAttribute('data-count')) {
                        // --- Cancellable, dynamically-targeted counter animation ---
                        // If vip.js updates data-count mid-animation, the animation
                        // naturally ends at the live value rather than the stale 36.
                        const suffix = el.getAttribute('data-suffix') || '';
                        el._statSuffix = suffix;
                        el._statObserved = true; // signal to vip.js that we started

                        // Cancel any pre-existing animation (e.g. triggered by vip.js early)
                        if (el._statRaf) { cancelAnimationFrame(el._statRaf); el._statRaf = null; }

                        const startTime = performance.now();

                        const tick = (now) => {
                            const progress = Math.min((now - startTime) / duration, 1);
                            const ease = 1 - Math.pow(1 - progress, 3); // cubic ease-out
                            // Re-read data-count on every frame — picks up live value if changed
                            const liveTarget = parseInt(el.getAttribute('data-count'), 10) || 0;
                            el.textContent = Math.round(liveTarget * ease) + suffix;
                            if (progress < 1) {
                                el._statRaf = requestAnimationFrame(tick);
                            } else {
                                el.textContent = liveTarget + suffix;
                                el._statRaf = null;
                            }
                        };
                        el._statRaf = requestAnimationFrame(tick);
                        counterObserver.unobserve(el);
                    }
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(c => counterObserver.observe(c));
    }

    // =============================================
    //  CAROUSEL LOGIC
    // =============================================
    function setupCarousel(carouselContainer) {
        const grid = carouselContainer.querySelector('.screenshots-grid, .screenshots-grid-desktop');
        const prevBtn = carouselContainer.querySelector('.prev, .desktop-prev');
        const nextBtn = carouselContainer.querySelector('.next, .desktop-next');
        const items = grid ? grid.querySelectorAll('.screenshot-item') : [];

        if (!grid || !prevBtn || !nextBtn || items.length === 0) return;

        let currentIndex = 0;
        let itemsInView = 1;

        function updateItemsInView() {
            if (window.innerWidth > 768) {
                itemsInView = carouselContainer.matches('.carousel-container-desktop') ? 3 : 1;
            } else {
                itemsInView = 1;
            }
        }

        function updateCarousel() {
            const totalItems = items.length;
            if (currentIndex > (totalItems - itemsInView)) currentIndex = 0;
            if (currentIndex < 0) currentIndex = totalItems - itemsInView;

            grid.style.transform = `translateX(${-currentIndex * (100 / itemsInView)}%)`;
        }

        nextBtn.addEventListener('click', () => { currentIndex++; updateCarousel(); });
        prevBtn.addEventListener('click', () => { currentIndex--; updateCarousel(); });
        window.addEventListener('resize', () => { updateItemsInView(); updateCarousel(); });

        updateItemsInView();
        updateCarousel();
    }

    document.querySelectorAll('.carousel-container-desktop, .carousel-container').forEach(c => {
        if (c) setupCarousel(c);
    });

    // =============================================
    //  TOUCH SWIPE FOR CAROUSELS
    // =============================================
    document.querySelectorAll('.carousel-container-desktop, .carousel-container').forEach(container => {
        let touchStartX = 0;
        let touchEndX = 0;
        const MIN_SWIPE = 40;

        container.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].clientX;
        }, { passive: true });

        container.addEventListener('touchend', e => {
            touchEndX = e.changedTouches[0].clientX;
            const delta = touchStartX - touchEndX;
            if (Math.abs(delta) < MIN_SWIPE) return;
            const nextBtn = container.querySelector('.next, .desktop-next');
            const prevBtn = container.querySelector('.prev, .desktop-prev');
            if (delta > 0) nextBtn && nextBtn.click();
            else prevBtn && prevBtn.click();
        }, { passive: true });
    });

    // =============================================
    //  VIP FILTERS
    // =============================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.getAttribute('data-filter');
                const cards = document.querySelectorAll('.vip-card');

                cards.forEach(card => {
                    const isVipPlus = card.classList.contains('vip-plus');
                    const isExpired = card.classList.contains('is-expired');

                    let show = false;
                    if (filter === 'all') show = true;
                    else if (filter === 'vip-plus') show = isVipPlus;
                    else if (filter === 'active') show = !isExpired;
                    else if (filter === 'expired') show = isExpired;

                    card.style.display = show ? 'flex' : 'none';
                });
            });
        });
    }

});
// =============================================
//  HASH SCROLL FIX
//  The browser scrolls to the anchor before images load,
//  so the position ends up wrong once the page fully renders.
//  Re-scroll after window.load to land in the right spot.
// =============================================
window.addEventListener('load', () => {
    if (!window.location.hash) return;
    const target = document.querySelector(window.location.hash);
    if (!target) return;
    setTimeout(() => {
        const navbar = document.getElementById('navbar');
        const offset = navbar ? navbar.offsetHeight : 80;
        const y = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: y, behavior: 'instant' });
    }, 50);
});

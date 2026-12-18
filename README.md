<!--
  PLANTILLA README — ABP UT3 · Aplicaciones Híbridas y Multiplataforma (PGL · 2º DAM)
  Instrucciones:
   1. Copia este archivo en la RAÍZ de tu repositorio con el nombre README.md.
   2. Sustituye todo lo que va entre [corchetes] y borra lo que no aplique.
   3. Los comentarios como este no se ven en GitHub/GitLab: puedes dejarlos o borrarlos.
   4. NUNCA pegues claves de API, credenciales ni el google-services.json con datos privados.
-->

# [Nombre de la app]

> ABP UT3 — Fase 10 · Programación Multimedia y Dispositivos Móviles (PGL) · 2º DAM · CIFP Villa de Agüimes

| | |
|---|---|
| **Equipo** | [Nombre Apellido] · [Nombre Apellido] *(máx. 2)* |
| **Proyecto base** | [Proyecto propio de la UT1/UT2] / [DAMFlix] |
| **Framework elegido** | [React Native (Expo) / Flutter / Compose Multiplatform / Ionic + Capacitor] |
| **Plataformas probadas** | Android (AVD) + [Web / Escritorio Windows / Escritorio JVM / móvil físico con Expo Go] |
| **Fuente de datos** | [API REST (p. ej. TVMaze) / Firebase Firestore (Fase 8) / persistencia local] |
| **Vídeo (4–5 min)** | [Enlace al vídeo] |
| **Mockups UT1** | [Enlace a Figma / Penpot / Lunacy / Uizard] |

## 1. Descripción

[2–4 líneas: qué hace la app, para quién y qué parte del dominio de la UT2 se ha trasladado.]

### Requisitos mínimos cubiertos

- [ ] Estructura limpia: pantallas/vistas separadas de la lógica de datos y servicios
- [ ] 2–3 pantallas navegables con paso de parámetros, fieles a los mockups de la UT1
- [ ] Datos dinámicos reales (API REST, Firestore o persistencia local estructurada)
- [ ] Ejecución verificada en el AVD y en una segunda plataforma
- [ ] Multimedia o adaptación visual (imágenes remotas, cámara/galería o responsive móvil/tableta)
- [ ] Git con commits progresivos y `.gitignore` correcto

## 2. Cómo arrancar el proyecto

### Requisitos previos

| Herramienta | Versión usada |
|---|---|
| [Node.js / Flutter SDK / JDK / Android Studio] | [x.y.z] |
| [Expo SDK / Dart / Kotlin / Compose Multiplatform / Ionic / Capacitor] | [x.y.z] |
| Emulador AVD | [Dispositivo · API nivel] |

### Instalación y ejecución

```bash
git clone [url-del-repositorio]
cd [carpeta]
[comando para instalar dependencias]        # npm install · flutter pub get · (Gradle sincroniza solo)
[comando para ejecutar en Android]
[comando para ejecutar en la 2ª plataforma]
```

<!-- Ejemplos de comandos:
  Expo:     npm install · npx expo start (a = Android, w = Web, QR = Expo Go)
  Flutter:  flutter pub get · flutter run -d <emulador> · flutter run -d chrome | windows
  CMP:      abrir en Android Studio/IntelliJ · ejecutar "composeApp" (Android) y la configuración desktop
  Ionic:    npm install · ionic serve · ionic build && npx cap sync && npx cap run android
-->

### Dependencias principales

| Librería | Versión | Para qué se usa |
|---|---|---|
| [p. ej. expo-router / go_router / navigation-compose / @angular/router] | [x.y.z] | Navegación |
| [p. ej. ktor-client / dio / fetch] | [x.y.z] | Acceso a datos |
| [...] | [...] | [...] |

### Configuración (si usa Firebase u otra clave)

[Explica qué archivo hay que crear y dónde, SIN incluir valores reales. P. ej.: "Copia `.env.example` como `.env` y rellena `API_KEY`".]

## 3. Arquitectura y gestión de estado

```text
[Pega aquí el árbol de carpetas principal, p. ej.:]
src/
├── screens/       # Pantallas (solo UI)
├── components/    # Componentes reutilizables
├── services/      # Llamadas a API / Firestore / almacenamiento
├── models/        # Tipos y modelos de datos
└── state/         # Estado global (store, providers, ViewModels…)
```

- **Patrón seguido:** [p. ej. pantallas → ViewModel/provider/hook → servicio → API]
- **Gestión de estado:** [qué se usa y por qué]
- **Navegación y paso de parámetros:** [cómo se pasa, p. ej., el `id` del listado al detalle]
- **Multimedia / responsive:** [qué se ha implementado y cómo]

## 4. Capturas: mockups UT1 vs. app

| Pantalla | Mockup UT1 | Android (AVD) | [2ª plataforma] |
|---|---|---|---|
| Listado | ![](docs/img/mockup_listado.png) | ![](docs/img/android_listado.png) | ![](docs/img/web_listado.png) |
| Detalle | ![](docs/img/mockup_detalle.png) | ![](docs/img/android_detalle.png) | ![](docs/img/web_detalle.png) |
| Formulario | ![](docs/img/mockup_form.png) | ![](docs/img/android_form.png) | ![](docs/img/web_form.png) |

**Diferencias respecto al mockup y su motivo:** [...]

## 5. Comparativa: Nativo (Kotlin/Compose) vs. [framework]

| Aspecto | Nativo (UT2) | [Framework] | Valoración |
|---|---|---|---|
| Estructura de archivos | [...] | [...] | [...] |
| Gestión de estado | [ViewModel + StateFlow…] | [...] | [...] |
| Navegación | [Navigation Compose…] | [...] | [...] |
| Adaptar los mockups de la UT1 | [...] | [...] | [...] |
| Rendimiento en pruebas | [...] | [...] | [...] |
| Recarga en caliente / ciclo de desarrollo | [...] | [...] | [...] |

### Evidencias de rendimiento

<!-- Aporta DATOS medidos, no impresiones: así se llega al 4 en el criterio 4 de la rúbrica. -->

| Medida | Nativo | [Framework] | Cómo se midió |
|---|---|---|---|
| Tiempo de primer arranque en AVD | [s] | [s] | [cronómetro / logcat] |
| Tamaño del APK (debug o release) | [MB] | [MB] | [ruta del APK] |
| Tiempo de compilación inicial | [s] | [s] | [...] |
| Fluidez del listado con imágenes | [...] | [...] | [...] |

### Conclusión del equipo

[¿Cuándo elegiríais este framework frente al desarrollo nativo y cuándo no?]

## 6. Uso de IA

| | |
|---|---|
| **Herramientas utilizadas** | [ChatGPT / Gemini / Copilot / Claude / …] |

### Consultas o partes en las que se pidió ayuda

| Parte del proyecto | Qué se preguntó (resumen) | ¿Se usó la respuesta? |
|---|---|---|
| [Componentes / navegación / errores de compilación / …] | [...] | [Sí / parcialmente / no] |

### Correcciones manuales

| Qué generó la IA | Problema | Cómo se corrigió y se adaptó al proyecto |
|---|---|---|
| [p. ej. librería en versión obsoleta] | [...] | [Versión oficial consultada en …] |

> Este apartado no incluye claves de API ni credenciales privadas.

## 7. Planificación y reparto

| Hito | Fecha | Estado | Commit / evidencia |
|---|---|---|---|
| Sesión 3: proyecto creado, Git y navegación base | [dd/mm] | [✅ / ⏳] | [enlace o hash] |
| Sesión 6: datos reales y adaptación a mockups | [dd/mm] | [✅ / ⏳] | [enlace o hash] |
| Sesión 9: entrega, vídeo y defensa | [dd/mm] | [✅ / ⏳] | [enlace o hash] |

| Integrante | Tareas principales |
|---|---|
| [Nombre] | [...] |
| [Nombre] | [...] |

### Problemas encontrados y cómo se resolvieron

- [Problema] → [Solución]

---

<!-- Lista de comprobación antes de entregar (bórrala si quieres):
  [ ] El proyecto compila y arranca sin cierres (si no, nota máxima 3)
  [ ] .gitignore excluye node_modules / build / .dart_tool / .gradle / local.properties
  [ ] No hay claves ni credenciales en el repositorio (revisa también el historial)
  [ ] Las capturas se ven en GitHub/GitLab (rutas correctas en docs/img/)
  [ ] Enlace al vídeo accesible para el profesorado
  [ ] Cada integrante sabe explicar cualquier parte del código (defensa oral individual)
-->

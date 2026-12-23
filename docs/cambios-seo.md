# Bitácora de cambios con efecto en SEO

Registro de cambios publicados que pueden mover resultados en Search Console. Sirve para leer
las comparaciones antes/después: una comparación no prueba que un cambio concreto causó el
resultado, pero sin fechas no se puede ni intentar. Horas en hora de León (America/Mexico_City).

| Fecha y hora en vivo | Commit | Página | Cambio | Qué vigilar |
|---|---|---|---|---|
| 2 dic 2026, ~10:05 (hora del commit) | 77cdf92 | `/` | Title, description, H1 "Urólogo en León, Guanajuato", H2 y primer párrafo orientados a "urólogo en León". Respaldo de Search Console tomado por el Dr. antes del cambio. | "urólogo en León" sube; "urólogo oncólogo León" estable. Comparar ~4 semanas después. |
| 23 dic 2026, 10:29:47 (verificado en producción) | 0b65543 | `/` | Encabezado más corto: párrafo de dos frases, credenciales en la línea inferior, sin lema y con márgenes menores (botón de cita de 730 a ~555 px). Acceso rápido "Cirugía robótica" cambiado por "Segunda opinión oncológica". **Title, H1 y H2 sin cambios.** | CTR y conversiones de la home (`click_whatsapp`); clics desde la home hacia /segunda-opinion-oncologica. |

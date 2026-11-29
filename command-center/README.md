# Command Center

Un solo lugar para manejar los canales de Shorts: cada canal con sus cuentas de YouTube, TikTok, Instagram y Facebook, sus métricas, el texto de cada video para cada plataforma y una cola de lo que está listo para subir.

- **Widget compartido:** https://claude.ai/artifact/QhJhyCGFtB4njnavkVcbZq
- **Prueba técnica (hazla primero):** https://claude.ai/artifact/KKt3je2EMyEkTQLaxo84ag
- Diseño: [`docs/superpowers/specs/2026-11-29-command-center-design.md`](../docs/superpowers/specs/2026-11-29-command-center-design.md)
- Plan 1: [`docs/superpowers/plans/2026-11-29-command-center-base.md`](../docs/superpowers/plans/2026-11-29-command-center-base.md)

## Cómo está armado

| Parte | Dónde | Qué hace |
|---|---|---|
| Widget | `widget/` (publicado como artifact de Claude) | Pantalla y datos compartidos: canales, videos, textos, cola y métricas. |
| Motor | `motor/` (Python, en la PC del dueño) | Busca los MP4, los "publica" y, en los siguientes planes, trae las métricas. El widget lo arranca desde la app de escritorio de Claude. |

Los accesos a las redes (y en el plan 2, sus tokens) se quedan en la PC del dueño. La db compartida solo guarda nombres, textos y estados.

## 1. Prueba técnica (5 minutos)

1. Abre la **prueba técnica** en la app de escritorio de Claude y presiona "Instalar como app".
2. En la app instalada, presiona "Probar Python". Debe salir `Python 3.x`.
3. Comparte la prueba con SeveralStuds como **Editor** (menú Compartir). Como Contribuidor no sirve: alguien de fuera de tu organización con ese nivel solo puede ver. Él presiona "Escribir en la db" y debe aparecer su escritura en la lista.
4. Cierra y vuelve a abrir la app. "Probar Python" debe seguir funcionando y el permiso debe seguir en `granted`.

Si falla el paso 2, 3 o 4, avísale a Claude antes de seguir: cambia cómo se comparte el panel.

## 2. Instalar en tu PC

1. Instala Python 3.11 o más nuevo desde python.org, marcando "Add python.exe to PATH". `ffprobe` ya lo tienes por el pipeline.
2. Clona este repo:

   ```bash
   git clone https://github.com/rsainzn19-cloud/ytpro
   ```

3. Abre el **widget** en la app de escritorio de Claude, instálalo como app y presiona "Activar en esta PC".
4. En **Ajustes de esta PC**:
   - **Python:** `python` (si no funciona, `py`).
   - **Ruta de motor.py:** `C:\...\ytpro\command-center\motor\motor.py`.
   - **Carpeta de canal-historias-bloques:** donde tienes ese repo (de ahí lee `salida/` y los guiones).
   - **Carpetas de entrada:** por ejemplo, una carpeta de Google Drive sincronizada (`G:\Mi unidad\Command Center\entrada`).

   Presiona "Probar". Debe decir `Motor 0.1.0 con Python …`.
5. Presiona **Sincronizar videos**. Aparecen los videos de `salida/` (con el título del guion) y los de tu carpeta de entrada.

## 3. Compartir con SeveralStuds

Menú Compartir del widget → invítalo como **Contribuidor**, no como Editor: si alguien de fuera de tu organización publica una versión del widget, tu PC pierde el permiso para correr el motor.

SeveralStuds puede ver todo, agregar y editar canales, escribir los textos de cada plataforma y "Marcar listo para subir". Solo tú puedes sincronizar, agregar videos y publicar.

## 4. Cómo llegan los videos

- **Por Drive:** que los deje en la carpeta de entrada compartida. Te aparecen al sincronizar.
- **Por WhatsApp:** que te los mande **como documento**, no como video (como video, WhatsApp los comprime). Tú usas "Agregar video" y el widget los copia a la carpeta de entrada. Si un video llega por debajo de 1080×1920, el widget te avisa.
- Un video sin guion queda en "Sin canal". Ábrelo con "Subir video" y elige su canal.

## 5. Probar todo de punta a punta

1. **Sincronizar:** tus videos aparecen en su canal.
2. **Subir video:** revisa el título de cada plataforma, apaga las que no quieras y presiona "Marcar listo para subir".
3. **Publicar (en seco):** recorre cada plataforma activa y marca el video como publicado, **sin subir nada a internet**.

## Lo que falta

- **Plan 2, YouTube:** conectar la cuenta, subir de verdad y traer las métricas de YouTube Analytics.
- **Plan 3, Meta:** Instagram Reels y la página de Facebook.
- **Plan 4, TikTok.**
- **v2:** programar las publicaciones por fecha y hora.

Mientras no conectes una cuenta, los números de ese canal son de ejemplo y lo dice la franja "DEMO".

## Desarrollo

```bash
cd command-center/motor && python -I -m pytest -q
```

```bash
cd command-center/widget && node --test tests/*.test.mjs
```

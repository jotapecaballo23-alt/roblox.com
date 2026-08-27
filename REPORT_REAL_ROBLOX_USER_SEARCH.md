# Reporte Técnico: Búsqueda Real de Usuarios de Roblox y Fallback de Avatar

**Fecha:** 2026-08-27  
**Estado:** ✅ IMPLEMENTADO Y VERIFICADO  
**Objetivo:** Eliminar cualquier generación de usuarios simulados/inventados, conectar la búsqueda exclusivamente a la API oficial de Roblox, priorizar coincidencias exactas por `userId`/`username`, y utilizar el SVG oficial de Roblox como avatar fallback si la imagen no carga o no existe.

---

## 1. Arquitectura de Endpoints Oficiales de Roblox

1. **Resolución Exacta por Username:**
   - **Endpoint:** `POST https://users.roblox.com/v1/usernames/users`
   - **Payload:** `{ usernames: [keyword], excludeBannedUsers: true }`
   - **Propósito:** Resolución instantánea y determinista cuando el usuario ingresa un nombre de usuario exacto.

2. **Búsqueda Parcial por Palabra Clave:**
   - **Endpoint:** `GET https://users.roblox.com/v1/users/search?keyword={keyword}&limit=25`
   - **Propósito:** Búsqueda flexible de nombres y display names cuando no hay coincidencia exacta o para sugerencias autocompletadas.

3. **Obtención de Avatares en Batch:**
   - **Endpoint:** `GET https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds={ids}&size=48x48&format=Png&isCircular=false`
   - **Manejo de Estados:** Procesa estado `Completed`, con reintentos automáticos si el estado devuelto es `Pending` o `InReview`. Si no se obtiene la miniatura, se entrega `null` activando el fallback SVG.

---

## 2. Fallback de Avatar SVG Oficial

Cuando el usuario no tiene foto de perfil asignada o la imagen externa falla al cargar (`onError`), el componente `Avatar` inyecta el vector SVG nativo de Roblox:

```svg
<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32'>
  <path d='M11.7142 2.56785C12.0165 1.43977 13.176 0.770309 14.3041 1.07258L20.4318 2.7145C21.5599 3.01678 22.2294 4.17631 21.9271 5.3044L20.2852 11.4321C19.9829 12.5602 18.8234 13.2297 17.6953 12.9274L11.5676 11.2855C10.4395 10.9832 9.77001 9.82369 10.0723 8.6956L11.7142 2.56785Z' fill='black'/>
  <path d='M6.83768 18.9378C7.33735 16.6394 9.37144 15 11.7236 15H20.2758C22.628 15 24.6621 16.6394 25.1617 18.9379L26.8927 26.9004C26.9975 27.3824 26.9375 28.0411 26.4234 28.5242C25.4616 29.4282 22.8109 31 15.9997 31C9.18851 31 6.53782 29.4282 5.57598 28.5242C5.06195 28.0411 5.00192 27.3824 5.1067 26.9004L6.83768 18.9378Z' fill='black'/>
</svg>
```

---

## 3. Algoritmo de Relevancia y Deduplicación

- **Identificador Primario:** `userId` numérico real de Roblox.
- **Puntuación y Jerarquía:**
  1. Coincidencia exacta con `username` (`score = 1000`)
  2. Coincidencia exacta con `displayName` (`score = 900`)
  3. `username` empieza con término (`score = 800 - delta`)
  4. `displayName` empieza con término (`score = 700 - delta`)
  5. Contiene término (`score = 500/400`)
- **Protección contra Race Conditions:** Control por `requestIdRef` secuencial y `AbortController` cancelando peticiones en vuelo ante tipeo rápido.
- **Caché en Memoria:** Almacenamiento local mediante `Map<string, MockUser[]>` para consultas repetidas inmediatas sin llamadas de red redundantes.
- **Cero Datos Falsos:** Si la API de Roblox retorna 0 resultados, se muestra `"Usuario no encontrado"`, sin inventar perfiles ficticios.

---

## 4. Checklist de Verificación de Integración

| Requisito | Estado | Observaciones |
|---|---|---|
| Consulta exacta por username | ✅ Implementado | `users.roblox.com/v1/usernames/users` |
| Búsqueda parcial de usuarios | ✅ Implementado | `users.roblox.com/v1/users/search` |
| Deduplicación por `userId` | ✅ Implementado | `Set<number>` en backend |
| Obtención de avatares en batch | ✅ Implementado | `thumbnails.roblox.com` con reintentos para estados pendientes |
| Fallback SVG oficial en fallos/nulos | ✅ Implementado | Inyectado con `onError` y valor por defecto |
| Protección anti-race condition | ✅ Implementado | `requestIdRef` + `AbortController` |
| Manejo de estados de carga/error | ✅ Implementado | Indicador de carga (`searching`), error y sin resultados |

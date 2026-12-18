<p align="center"><img src="assets/demo.gif" alt="ARA 1437 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1437 logo" width="120"></p>

# ARA 1437 — Galaxy Atlas

**Una pared de galaxias espirales, elípticas e irregulares — tipos, distancias y tamaños.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1437/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1437 es un atlas de tipos de galaxias y galaxias famosas: clasificación de la secuencia de Hubble, conteo por familia, más cercana/lejana/grande y filtro por distancia/diámetro sobre un catálogo fijo o tu propia lista.

- spiral galaxy wall — dark premium glass dashboard, accent `#c084fc`
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo
- TypeScript standard library only, zero dependencies

## Interfaz

![ARA 1437](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (Node 22+ type stripping, standard library only)

```bash
./bin/ara1437 demo
./bin/ara1437 atlas exemplo/galaxias.json
./bin/ara1437 grafico assets/grafico.svg
./bin/ara1437 serve   # http://127.0.0.1:14370
make check
```

## Demo determinística

```text
ARA 1437 — Galaxy Atlas (demo, 2026-12-18)
- Milky Way                SBbc        barred spiral                0 Mly  105700 ly
- Large Magellanic Cloud   Irr         irregular                0.163 Mly  14000 ly
- Andromeda                SA(s)b      spiral                    2.54 Mly  152000 ly
- Triangulum               SA(s)cd     spiral                    2.73 Mly  61000 ly
- Centaurus A              S0 pec      lenticular                  12 Mly  60000 ly
- Pinwheel                 SAB(s)cd    weakly barred spiral        21 Mly  170000 ly
- Whirlpool                SA(s)bc     spiral                      23 Mly  76000 ly
- Sombrero                 SA(s)a      spiral                      29 Mly  49000 ly
- Messier 87               E0-1        elliptical                53.5 Mly  132000 ly
- Tadpole                  SB(s)c pec  barred spiral              420 Mly  280000 ly
10 galaxies · 6 families · nearest Milky Way · farthest Tadpole
```

## Entrada de ejemplo

See [`exemplo/`](exemplo/) — Datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1437","porta":14370}` |
| GET | `/api/demo` | demo determinística |
| POST | `/api/atlas` | cálculo principal |

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Se ejecuta solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Las distancias/diámetros del catálogo son valores educativos redondeados; no sustituye bases de datos como NASA/IPAC.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).

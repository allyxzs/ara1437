<p align="center"><img src="assets/demo.gif" alt="ARA 1437 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1437 logo" width="120"></p>

# ARA 1437 — Galaxy Atlas

**Uma parede de galáxias espirais, elípticas e irregulares — tipos, distâncias e tamanhos.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1437/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1437 é um atlas de tipos de galáxias e galáxias famosas: classificação da sequência de Hubble, contagem por família, mais próxima/distante/maior e filtro por distância/diâmetro sobre catálogo fixo ou sua própria lista.

- spiral galaxy wall — dark premium glass dashboard, accent `#c084fc`
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo
- TypeScript standard library only, zero dependencies

## Interface

![ARA 1437](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (Node 22+ type stripping, standard library only)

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

## Entrada de exemplo

See [`exemplo/`](exemplo/) — Dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1437","porta":14370}` |
| GET | `/api/demo` | demo determinística |
| POST | `/api/atlas` | cálculo principal |

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com preferência salva em `localStorage`.

## Limites honestos

Distâncias/diâmetros do catálogo são valores educacionais arredondados; não substitui bases de levantamento como NASA/IPAC.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).

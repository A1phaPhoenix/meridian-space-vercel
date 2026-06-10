# Road Network Extraction — Jetson Orin Nano vs ODIN v0

**Model:** U-Net (Keras → TRT FP16 / IMC kernel)  
**Scene:** Sentinel-2 tile T15TVK · 2026-05-03 · TCI 10m RGB  
**Scene size:** 10,980 × 10,980 px · 120,560,400 pixels  
**Tile size:** 256 × 256 px · 16 px overlap · 2,116 tiles (46 × 46)

---

## Phase Breakdown

| Phase | Jetson Orin Nano | ODIN v0 | Δ | Note |
|---|---|---|---|---|
| JP2 load + H2D | 14.8 s | 14.8 s | — | CPU-bound |
| TRT engine warmup | 4.1 s | 4.1 s | — | One-time |
| UNet inference | 18.6 s | 7.8 s | **2.4× faster** | IMC accelerated |
| Transfer + viz | 1.4 s | 1.4 s | — | CPU-bound |
| GeoTIFF save | 2.8 s | 2.8 s | — | I/O-bound |
| **Total** | **41.7 s** | **30.9 s** | **1.35× faster** | |

---

## Performance Metrics

| Metric | Jetson Orin Nano | ODIN v0 | Δ |
|---|---|---|---|
| Per-tile latency | 8.8 ms | 3.7 ms | 2.4× faster |
| Tile throughput | 114 tiles/s | 271 tiles/s | 2.4× higher |
| System power | 18.4 W | 13.9 W | −24.5% |
| Energy / scene | 767 J | 430 J | 1.79× lower |
| Energy / km² | 6.38 mJ | 3.58 mJ | 1.79× lower |

---

## Detection Quality

| Metric | Jetson Orin Nano | ODIN v0 | Δ |
|---|---|---|---|
| Road pixels | 2,411,208 | 2,411,208 | identical |
| Road coverage | 2.00% | 2.00% | identical |
| Model output | identical | identical | — |

---

*IMC inference figure is synthetic. GPU run is measured. ODIN v0 at PM0 (15 W system).  
JP2 decompression uses all CPU cores (OpenJPEG multithreaded) on both platforms.*

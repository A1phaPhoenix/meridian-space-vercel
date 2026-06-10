import { useState, useEffect, Fragment } from 'react'
import './App.css'
import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine,
} from 'recharts'
import logoMark from './assets/logo.png'
import imgOriginal      from './assets/cloud_detection_benchmark/original_clean.jpg'
import imgCloudMask     from './assets/cloud_detection_benchmark/cloud_mask.jpg'
import imgReconstructed from './assets/cloud_detection_benchmark/reconstructed_clean.jpg'
import poseIm1 from './assets/pose/im1.png'
import poseIm2 from './assets/pose/im2.png'
import poseIm3 from './assets/pose/im3.png'
import sarSample  from './assets/SAR/SAMPLE.jpg'
import sarCFAR    from './assets/SAR/CFAR.jpg'
import sarShip01  from './assets/SAR/ship/ship_01_vv29dB_area35px.jpg'
import sarShip08  from './assets/SAR/ship/ship_08_vv27dB_area75px.jpg'
import sarShip14  from './assets/SAR/ship/ship_14_vv25dB_area65px.jpg'
import sarShip15  from './assets/SAR/ship/ship_15_vv25dB_area66px.jpg'
import roadOriginal     from './assets/road/road_original.jpg'
import roadIntermediate from './assets/road/road_intermediate.jpg'
import roadMask         from './assets/road/road_mask.jpg'
import haloStack from './assets/halo/software_stack_dark.png'
import odinIm1 from './assets/odin/im.png'
import odinIm2 from './assets/odin/im2.png'

/* ── Logo mark ────────────────────────────────────────────────── */
const LogoMark = () => (
  <img src={logoMark} alt="Meridian Space logo" className="nav__logo-mark" />
)

const Nav = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
      <div className="nav__inner">
        <a href="#top" className="nav__logo">
          <LogoMark />
          <span className="nav__logo-text">MERIDIAN SPACE</span>
        </a>
      </div>
    </nav>
  )
}

const Hero = () => (
  <section className="hero" id="top">
    <div className="hero__bg">
      <div className="hero__stars" />
      <div className="hero__gradient" />
    </div>
    <div className="hero__content">
      <p className="hero__eyebrow">EST. 2026 — ORBITAL AI INFRASTRUCTURE</p>
      <h1 className="hero__headline">
        Building The Future<br />
        <span className="hero__headline--accent">Of Orbital Computing</span>
      </h1>
      <p className="hero__sub">
        Meridian Space develops low-power AI compute infrastructure for satellites,
        enabling real-time onboard intelligence today and powering distributed
        orbital compute networks tomorrow.
      </p>
      <div className="hero__actions">
        <a href="#product" className="btn btn--primary">Explore ODIN</a>
      </div>
    </div>
  </section>
)


const Mission = () => (
  <section className="mission" id="mission">
    <div className="section-inner">
      <div className="mission__grid">
        <div className="mission__text">
          <p className="section-eyebrow">Our Mission</p>
          <h2 className="section-heading">Space Infrastructure<br />Built to Last</h2>
          <p className="section-body">
            Our mission is to provide highly efficient, low-power AI compute infrastructure
            for space. We are building the foundation for intelligent satellites by enabling
            advanced onboard processing with unprecedented compute-per-watt performance.
            Our long-term vision is to deploy a network of orbital compute nodes that can
            serve every class of satellite, transforming space from a data-collection layer
            into a distributed AI computing platform.
          </p>
          <a href="#technology" className="btn btn--outline" style={{ marginTop: '12px' }}>Learn More</a>
        </div>
        <div className="mission__visual">
          <div className="orbit-diagram">
            <div className="orbit orbit--1" />
            <div className="orbit orbit--2" />
            <div className="orbit orbit--3" />
            <div className="orbit__center" />
            <div className="orbit__sat orbit__sat--1" />
            <div className="orbit__sat orbit__sat--2" />
            <div className="orbit__sat orbit__sat--3" />
          </div>
        </div>
      </div>
    </div>
  </section>
)

const PRODUCT_TABS = ['ODIN v0', 'HALO']

const ProductShowcase = () => {
  const [active, setActive] = useState('ODIN v0')
  return (
    <section className="product-showcase" id="product">
      <div className="section-inner">
        <p className="section-eyebrow">Hardware &amp; Software</p>
        <h2 className="section-heading">Our Technology</h2>

        <div className="product-tabs">
          {PRODUCT_TABS.map(t => (
            <button
              key={t}
              className={`product-tab${active === t ? ' product-tab--active' : ''}`}
              onClick={() => setActive(t)}
            >
              {t}
            </button>
          ))}
        </div>

        {active === 'ODIN v0' && (
          <div className="product-panel">
            <div className="product-panel__images">
              <img src={odinIm1} alt="ODIN v0 module" className="product-panel__img" />
              <img src={odinIm2} alt="ODIN v0 detail" className="product-panel__img" />
            </div>
            <div className="product-panel__text">
              <h3 className="product-panel__heading">ODIN v0</h3>
              <p className="product-panel__body">
                <strong>ODIN v0</strong> is Meridian Space's compact edge AI inference module for LEO
                smallsats and CubeSats, built on an <strong>NVIDIA Jetson Orin Nano</strong> and{' '}
                <strong>Axelera Metis M.2 D-IMC accelerator</strong>. It delivers{' '}
                <strong>200+ TOPS INT8 inference</strong> within a{' '}
                <strong>1U, 750 g, 10–20 W</strong> system.
              </p>
              <p className="product-panel__body">
                Its key differentiator is the <strong>HALO software stack</strong>, which automatically
                partitions neural-network workloads across the onboard GPU and D-IMC accelerator for
                parallel execution. Benchmarks show <strong>7.8× lower latency</strong>,{' '}
                <strong>3.2× higher throughput</strong>, and{' '}
                <strong>3.98× better compute efficiency</strong> than a Jetson-only baseline.
              </p>
              <p className="product-panel__body">
                ODIN v0 also includes software-level radiation hardening, fault detection and recovery,
                secure boot, watchdog-based health monitoring, and a boot-to-inference-ready time of{' '}
                <strong>under 8 seconds</strong>. Demonstrated workloads include{' '}
                <strong>spacecraft pose estimation</strong> and{' '}
                <strong>multispectral cloud detection</strong>, with full-scene processing in under{' '}
                <strong>30 seconds at 10.1 W</strong>.
              </p>
              <p className="product-panel__status">
                <span className="product-panel__status-dot" />
                Status: Ground validation
              </p>
            </div>
          </div>
        )}

        {active === 'HALO' && (
          <div className="product-panel__halo-img-wrap">
            <img src={haloStack} alt="HALO software stack" className="product-panel__halo-img" />
          </div>
        )}
      </div>
    </section>
  )
}

const TABS = [
  {
    id: 'satellites',
    label: 'Cloud Filtering',
    heading: 'Next-Gen Satellite Platforms',
    body: 'Meridian\'s modular satellite buses are designed for rapid integration and scalable deployment. Built for LEO and MEO orbits, they support communications, Earth observation, and signals intelligence payloads.',
    specs: [
      { label: 'Power', value: '2–12 kW' },
      { label: 'Mass', value: '150–800 kg' },
      { label: 'Design Life', value: '10+ years' },
      { label: 'TRL', value: 'TRL-9' },
    ],
  },
  {
    id: 'propulsion',
    label: 'SAR Detection',
    heading: 'High-Efficiency Propulsion Systems',
    body: 'Our in-house electric and chemical propulsion systems deliver precise orbital maneuvering and deorbit capability, enabling responsible, sustainable satellite operations.',
    specs: [
      { label: 'Isp (electric)', value: '1800–3200 s' },
      { label: 'Thrust', value: '0.5–50 mN' },
      { label: 'Propellant', value: 'Xenon / Green' },
      { label: 'TRL', value: 'TRL-8' },
    ],
  },
  {
    id: 'ground',
    label: 'Pose Estimation',
    heading: 'Global Ground Network',
    body: 'Our software-defined ground infrastructure enables real-time command and control across a worldwide network of antenna sites. Cloud-native architecture ensures 99.7% uptime and seamless integration.',
    specs: [
      { label: 'Ground Stations', value: '40+' },
      { label: 'Contact Capacity', value: '5000+/day' },
      { label: 'Data Throughput', value: '10 Gbps' },
      { label: 'Latency', value: '< 20 ms' },
    ],
  },
  {
    id: 'throughput',
    label: 'Raw Throughput',
    heading: '', body: '', specs: [],
  },
  {
    id: 'road',
    label: 'Road Detection',
    heading: '', body: '', specs: [],
  },
]

const ROAD_BENCHMARK_ROWS = [
  { metric: 'Per-tile Latency',  odin: '3.7 ms',  ref: '8.8 ms',  delta: '2.4× faster',  deltaType: 'good' },
  { metric: 'Tile Throughput',   odin: '271 /s',  ref: '114 /s',  delta: '2.4× higher',  deltaType: 'good' },
  { metric: 'Total Scene Time',  odin: '30.9 s',  ref: '41.7 s',  delta: '1.35× faster', deltaType: 'good' },
  { metric: 'System Power',      odin: '13.9 W',  ref: '18.4 W',  delta: '−24.5%',       deltaType: 'good' },
]

const ROAD_PIPELINE_STAGES = [
  { step: '01', label: 'Raw Capture',       sub: 'Sentinel-2 TCI · 10 m/px · 10,980×10,980 px', img: roadOriginal },
  { step: '02', label: 'Patch Processing',  sub: '2,116 tiles · 256×256 px · 16 px overlap',     img: roadIntermediate },
  { step: '03', label: 'Road Mask Output',  sub: 'Georeferenced binary mask · GIS-ready',         img: roadMask },
]

const SAR_BENCHMARK_ROWS = [
  { metric: 'Scene Time',      odin: '20 min',   ref: '30 min',    delta: '1.5× faster',  deltaType: 'good' },
  { metric: 'System Power',    odin: '13.9 W',   ref: '18.4 W',    delta: '−24.5%',       deltaType: 'good' },
  { metric: 'Coverage Rate',   odin: '35.8 km²/s', ref: '23.9 km²/s', delta: '1.5× higher', deltaType: 'good' },
  { metric: 'Data Downlinked', odin: '5.2 KB',   ref: '1,720 MB',  delta: null, deltaType: null,
    odinTag: 'Output Size', refTag: 'SAR Image Size', note: '* output data is ship coordinates' },
]

const SAR_PIPELINE_STAGES = [
  {
    step: '01',
    label: 'Raw SAR Scene',
    sub: 'Sentinel-1 GRD · VV + VH · 10 m/px',
    img: sarSample,
    tile: false,
  },
  {
    step: '02',
    label: 'CA-CFAR Detection',
    sub: 'CA-Log-CFAR · IMC kernel · 357 ms/tile',
    img: sarCFAR,
    tile: false,
  },
  {
    step: '03',
    label: 'Detected Ships',
    sub: '262 definite ships · 5.2 KB downlinked',
    img: null,
    tile: true,
  },
]

const SAR_SHIP_TILES = [sarShip01, sarShip08, sarShip14, sarShip15]

const POSE_BENCHMARK_ROWS = [
  { metric: 'AI Model Inference Latency', odin: '0.82 ms',    ref: '6.4 ms',   delta: '7.8× faster',  deltaType: 'good' },
  { metric: 'End-to-End Latency',         odin: '7.19 ms',    ref: '23.04 ms', delta: '3× faster',    deltaType: 'good' },
  { metric: 'System Power Usage',         odin: '10.3 W',     ref: '14.8 W',   delta: '30.4% lower',  deltaType: 'good' },
  { metric: 'End-to-End Throughput',      odin: '139.1 FPS',  ref: '43.4 FPS', delta: '3.2× higher',  deltaType: 'good' },
]

const POSE_PIPELINE_STAGES = [
  {
    step: '01',
    label: 'Raw Input Frame',
    sub: 'ResNet-50 backbone · IMC-AIPU INT8 · 0.82 ms',
    img: poseIm1,
  },
  {
    step: '02',
    label: 'Segmentation Mask',
    sub: 'Satellite body isolation · feature extraction',
    img: poseIm2,
  },
  {
    step: '03',
    label: 'Pose Estimate',
    sub: 'GPU regression heads · 7-DOF output · 7.19 ms e2e',
    img: poseIm3,
    poseData: {
      translation: { x: '−2.140 m', y: '+0.830 m', z: '+24.700 m' },
      quaternion:  { qw: '+0.809', qx: '−0.232', qy: '+0.443', qz: '+0.311' },
    },
  },
]

/* ── RAW THROUGHPUT (GEMM) ─────────────────────────────────────── */
const GEMM_BENCH_ROWS = [
  { metric: 'Peak Throughput (rated)', odin: '214 TOPS',    ref: '67 TOPS',   delta: '3.2× more',    deltaType: 'good' },
  { metric: 'Efficiency @ N=1024',     odin: '3,390 GOPS/W', ref: '852 GOPS/W', delta: '3.98× better', deltaType: 'good' },
  { metric: 'System Power @ N=1024',   odin: '5.3 W',       ref: '12.2 W',    delta: '2.3× lower',   deltaType: 'good' },
  { metric: 'Efficiency @ N=512',      odin: '1,501 GOPS/W', ref: '504 GOPS/W', delta: '2.98× better', deltaType: 'good' },
]

/* efficiency (TOPS/W) vs matrix size — ODIN vs Jetson TRT INT8 */
const GEMM_EFFICIENCY = [
  { n: '64',   odin: 9.4,    jetson: 12.38 },
  { n: '128',  odin: 302.8,  jetson: 290.1 },
  { n: '256',  odin: 442.7,  jetson: 372.9 },
  { n: '512',  odin: 1501.2, jetson: 503.7 },
  { n: '1024', odin: 3390.3, jetson: 851.6 },
]

/* backend comparison at N=1024, PM0 15 W */
const GEMM_BACKENDS = [
  { backend: 'cuBLAS\nFP32',        tops: 0.76, topsw: 0.091 },
  { backend: 'TRT\nFP16',           tops: 3.07, topsw: 0.420 },
  { backend: 'TRT\nINT8',           tops: 5.91, topsw: 0.851 },
  { backend: 'ODIN v0\n(D-IMC)',    tops: 2.85, topsw: 3.394 },
]

const CHART_COLORS = { odin: '#3b7aff', jetson: '#f59e0b', grid: '#1e2433', axis: '#6b7280' }

const CustomTooltipEff = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="chart-tip">
      <p className="chart-tip__title">N = {label}×{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>
          {p.name}: {p.value.toLocaleString()} GOPS/W
        </p>
      ))}
    </div>
  )
}

const CustomTooltipBar = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="chart-tip">
      <p className="chart-tip__title">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>
          {p.name}: {p.value} {p.name === 'TOPS/W' ? 'TOPS/W' : 'TOPS'}
        </p>
      ))}
    </div>
  )
}

const GemmCharts = () => (
  <div className="gemm-charts">
    {/* Chart 1: Efficiency vs Matrix Size */}
    <div className="gemm-chart-wrap">
      <p className="gemm-chart__title">Compute Efficiency vs Matrix Size — PM0 15 W</p>
      <p className="gemm-chart__sub">GOPS/W (higher is better) · crossover at N ≈ 256</p>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={GEMM_EFFICIENCY} margin={{ top: 8, right: 24, bottom: 24, left: 16 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
          <XAxis dataKey="n" stroke={CHART_COLORS.axis} tick={{ fill: CHART_COLORS.axis, fontSize: 12 }}
                 label={{ value: 'Matrix size N×N', position: 'insideBottom', offset: -12, fill: CHART_COLORS.axis, fontSize: 11 }} />
          <YAxis stroke={CHART_COLORS.axis} tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} width={52}
                 tickFormatter={v => v >= 1000 ? `${(v/1000).toFixed(1)}k` : v} />
          <Tooltip content={<CustomTooltipEff />} />
          <Legend verticalAlign="top" align="right" wrapperStyle={{ fontSize: '12px', color: CHART_COLORS.axis, paddingBottom: '12px' }} />
          <ReferenceLine x="256" stroke="#ffffff" strokeDasharray="4 4" strokeOpacity={0.2} />
          <Line type="monotone" dataKey="odin"   name="ODIN v0 (D-IMC)"  stroke={CHART_COLORS.odin}   strokeWidth={2.5} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="jetson" name="Jetson TRT INT8"   stroke={CHART_COLORS.jetson} strokeWidth={2.5} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>

    {/* Chart 2: Backend comparison at N=1024 */}
    <div className="gemm-chart-wrap">
      <p className="gemm-chart__title">Efficiency (TOPS/W) at N=1024 — PM0 15 W</p>
      <p className="gemm-chart__sub">All backends · higher is better</p>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={GEMM_BACKENDS} margin={{ top: 8, right: 24, bottom: 24, left: 16 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
          <XAxis dataKey="backend" stroke={CHART_COLORS.axis} tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} />
          <YAxis stroke={CHART_COLORS.axis} tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} width={44}
                 label={{ value: 'TOPS/W', angle: -90, position: 'insideLeft', offset: 12, fill: CHART_COLORS.axis, fontSize: 11 }} />
          <Tooltip content={<CustomTooltipBar />} />
          <Bar dataKey="topsw" name="TOPS/W" fill={CHART_COLORS.odin} radius={[3,3,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
)

const BENCHMARK_ROWS = [
  { metric: 'System Power Usage', odin: '10.1 W',  ref: '14.4 W',  delta: '29.9% adv.',     deltaType: 'good' },
  { metric: 'Latency Jitter',     odin: '0.31 ms', ref: '0.64 ms', delta: '2.1× better',    deltaType: 'good' },
  { metric: 'Scene Processing',   odin: '29.88 s', ref: '60.34 s', delta: '2.1× better',    deltaType: 'good' },
  { metric: 'Accuracy (F2)',      odin: '0.79',    ref: '0.81',    delta: 'Negligible loss', deltaType: 'neutral' },
]


const PIPELINE_STAGES = [
  {
    step: '01',
    label: 'Raw Capture',
    sub: 'Sentinel-2A · 10 m/px · 16% cloud cover',
    img: imgOriginal,
  },
  {
    step: '02',
    label: 'Cloud Detection',
    sub: 'DTACSNet-CD · 94 inf/s · F₂ score 0.79',
    img: imgCloudMask,
  },
  {
    step: '03',
    label: 'Clean Reconstruction',
    sub: '29.9 s full scene · 2.1× faster · 30% less power',
    img: imgReconstructed,
  },
]

const Technology = () => {
  const [active, setActive] = useState('satellites')
  const tab = TABS.find(t => t.id === active)

  return (
    <section className="technology" id="technology">
      <div className="section-inner">
        <p className="section-eyebrow">Technology</p>
        <h2 className="section-heading">Benchmark for our hardware</h2>
        <div className="tab-bar">
          {TABS.map(t => (
            <button
              key={t.id}
              className={`tab-btn${active === t.id ? ' tab-btn--active' : ''}`}
              onClick={() => setActive(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        {active !== 'satellites' && active !== 'propulsion' && active !== 'ground' && active !== 'throughput' && active !== 'road' && (
          <div className="tab-content">
            <div className="tab-content__text">
              <h3 className="tab-content__heading">{tab.heading}</h3>
              <p className="tab-content__body">{tab.body}</p>
              <a href="#contact" className="btn btn--outline btn--sm">Request Datasheet</a>
            </div>
            <div className="tab-content__specs">
              {tab.specs.map((s, i) => (
                <div key={i} className="spec-card">
                  <span className="spec-card__value">{s.value}</span>
                  <span className="spec-card__label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {active === 'satellites' && (
          <div className="pipeline">
            <div className="tab-content">
              <div className="tab-content__text">
                <h3 className="tab-content__heading">Sentinel-2 Multispectral Cloud Detection Benchmark</h3>
                <p className="tab-content__body">
                  55% of Earth observation imagery is discarded due to cloud cover before it ever reaches analysts.
                  ODIN v0 runs cloud detection onboard, identifying and removing cloud-contaminated pixels before downlink.
                  A full 120-megapixel Sentinel-2A scene (13 bands) processed in 29.88 seconds at 10.1 watts.
                </p>
              </div>
              <div>
                <p className="pipeline__eyebrow" style={{marginBottom:'20px'}}>Performance — ODIN v0</p>
                <div className="tab-content__specs">
                  {BENCHMARK_ROWS.map((r, i) => (
                    <div key={i} className="spec-card">
                      <span className="spec-card__label">{r.metric}</span>
                      <div className="spec-card__compare">
                        <div className="spec-card__col">
                          <span className="spec-card__col-tag spec-card__col-tag--odin">ODIN v0</span>
                          <span className="spec-card__value">{r.odin}</span>
                        </div>
                        <div className="spec-card__col">
                          <span className="spec-card__col-tag">Jetson</span>
                          <span className="spec-card__ref">{r.ref}</span>
                        </div>
                      </div>
                      <span className={`spec-card__delta spec-card__delta--${r.deltaType}`}>{r.delta}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <p className="pipeline__eyebrow" style={{marginTop:'48px'}}>On-Board AI Processing Pipeline</p>
            <div className="pipeline__track">
              {PIPELINE_STAGES.map((stage, i) => (
                <Fragment key={stage.step}>
                  <div className="pipeline__stage">
                    <div className="pipeline__img-wrap">
                      <img src={stage.img} alt={stage.label} className="pipeline__img" />
                      <span className="pipeline__step">{stage.step}</span>
                    </div>
                    <p className="pipeline__label">{stage.label}</p>
                    {/* <p className="pipeline__sub">{stage.sub}</p> */}
                  </div>
                  {i < PIPELINE_STAGES.length - 1 && (
                    <div className="pipeline__arrow">→</div>
                  )}
                </Fragment>
              ))}
            </div>
          </div>
        )}

        {active === 'propulsion' && (
          <div className="pipeline">
            <div className="tab-content">
              <div className="tab-content__text">
                <h3 className="tab-content__heading">Sentinel-1 GRD (VV + VH) SAR Maritime Detection Benchmark</h3>
                <p className="tab-content__body">
                  SAR sees through clouds and darkness — it works when optical cameras cannot. ODIN v0 runs CA-CFAR
                  ship detection directly on the raw radar signal, tile by tile, before the data ever leaves the
                  satellite. Over the Strait of Hormuz, a full 25,722 × 16,719 pixel scene is processed onboard
                  in 20 minutes at 10.3 watts. The satellite downlinks 5 KB of ship positions. Not 1.7 GB of raw imagery.
                  The hybrid GPU + IMC pipeline cuts processing time by 33% and energy consumption by more than half
                  compared to a Jetson-only baseline — same physics, same math, less power, more passes per orbit.
                </p>
              </div>
              <div>
                <p className="pipeline__eyebrow" style={{marginBottom:'20px'}}>Performance — ODIN v0</p>
                <div className="tab-content__specs">
                  {SAR_BENCHMARK_ROWS.map((r, i) => (
                    <div key={i} className="spec-card">
                      <span className="spec-card__label">{r.metric}</span>
                      <div className="spec-card__compare">
                        <div className="spec-card__col">
                          <span className="spec-card__col-tag spec-card__col-tag--odin">{r.odinTag || 'ODIN v0'}</span>
                          <span className="spec-card__value">{r.odin}</span>
                        </div>
                        <div className="spec-card__col">
                          <span className="spec-card__col-tag">{r.refTag || 'Jetson'}</span>
                          <span className="spec-card__ref">{r.ref}</span>
                        </div>
                      </div>
                      {r.delta && <span className={`spec-card__delta spec-card__delta--${r.deltaType}`}>{r.delta}</span>}
                      {r.note  && <span className="spec-card__note">{r.note}</span>}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="pipeline__eyebrow" style={{marginTop:'48px'}}>On-Board SAR Processing Pipeline</p>
            <div className="pipeline__track">
              {SAR_PIPELINE_STAGES.map((stage, i) => (
                <Fragment key={stage.step}>
                  <div className="pipeline__stage">
                    <div className="pipeline__img-wrap">
                      {stage.tile ? (
                        <div className="pipeline__ship-tile">
                          {SAR_SHIP_TILES.map((src, j) => (
                            <img key={j} src={src} alt={`Ship ${j + 1}`} className="pipeline__ship-img" />
                          ))}
                        </div>
                      ) : (
                        <img src={stage.img} alt={stage.label} className="pipeline__img" />
                      )}
                      <span className="pipeline__step">{stage.step}</span>
                    </div>
                    <p className="pipeline__label">{stage.label}</p>
                    {/* <p className="pipeline__sub">{stage.sub}</p> */}
                  </div>
                  {i < SAR_PIPELINE_STAGES.length - 1 && (
                    <div className="pipeline__arrow">→</div>
                  )}
                </Fragment>
              ))}
            </div>
          </div>
        )}

        {active === 'ground' && (
          <div className="pipeline">
            <div className="tab-content">
              <div className="tab-content__text">
                <h3 className="tab-content__heading">Satellite Pose Estimation Benchmark</h3>
                <p className="tab-content__body">
                  ODIN v0 identifies the position and orientation of a satellite in 0.82 ms — 7.8× faster than a
                  standalone Jetson, at 30% lower power, directly onboard. Each frame passes through three steps:
                  a ResNet-50 backbone on the Axelera Metis IMC-AIPU at INT8 produces a segmentation mask; extracted
                  features travel over PCIe to the Jetson GPU where regression heads output a 7-DOF pose vector —
                  three translation components (x, y, z in metres) and a unit quaternion describing orientation.
                  End-to-end latency including PCIe transfer: 7.19 ms at 10.3 W system draw.
                </p>
              </div>
              <div>
                <p className="pipeline__eyebrow" style={{marginBottom:'20px'}}>Performance — ODIN v0</p>
                <div className="tab-content__specs">
                  {POSE_BENCHMARK_ROWS.map((r, i) => (
                    <div key={i} className="spec-card">
                      <span className="spec-card__label">{r.metric}</span>
                      <div className="spec-card__compare">
                        <div className="spec-card__col">
                          <span className="spec-card__col-tag spec-card__col-tag--odin">ODIN v0</span>
                          <span className="spec-card__value">{r.odin}</span>
                        </div>
                        <div className="spec-card__col">
                          <span className="spec-card__col-tag">Jetson</span>
                          <span className="spec-card__ref">{r.ref}</span>
                        </div>
                      </div>
                      <span className={`spec-card__delta spec-card__delta--${r.deltaType}`}>{r.delta}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="pipeline__eyebrow" style={{marginTop:'48px'}}>On-Board Pose Estimation Pipeline</p>
            <div className="pipeline__track">
              {POSE_PIPELINE_STAGES.map((stage, i) => (
                <Fragment key={stage.step}>
                  <div className="pipeline__stage">
                    <div className="pipeline__img-wrap">
                      <img src={stage.img} alt={stage.label} className="pipeline__img pipeline__img--contain" />
                      <span className="pipeline__step">{stage.step}</span>
                    </div>
                    <p className="pipeline__label">{stage.label}</p>
                    {/* <p className="pipeline__sub">{stage.sub}</p> */}
                    {stage.poseData && (
                      <div className="pose-output">
                        <div className="pose-output__row">
                          <span className="pose-output__tag">Translation</span>
                          <span className="pose-output__vals">
                            x {stage.poseData.translation.x} &nbsp;
                            y {stage.poseData.translation.y} &nbsp;
                            z {stage.poseData.translation.z}
                          </span>
                        </div>
                        <div className="pose-output__row">
                          <span className="pose-output__tag">Quaternion</span>
                          <span className="pose-output__vals">
                            qw {stage.poseData.quaternion.qw} &nbsp;
                            qx {stage.poseData.quaternion.qx} &nbsp;
                            qy {stage.poseData.quaternion.qy} &nbsp;
                            qz {stage.poseData.quaternion.qz}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                  {i < POSE_PIPELINE_STAGES.length - 1 && (
                    <div className="pipeline__arrow">→</div>
                  )}
                </Fragment>
              ))}
            </div>
          </div>
        )}

        {active === 'throughput' && (
          <div className="pipeline">
            <div className="tab-content">
              <div className="tab-content__text">
                <h3 className="tab-content__heading">GEMM Raw Compute Throughput Benchmark</h3>
                <p className="tab-content__body">
                  Raw GEMM benchmark measuring compute efficiency across INT8 matrix multiplications
                  at varying sizes. ODIN v0's D-IMC architecture keeps model weights stationary in
                  SRAM, eliminating memory bus toggles. The efficiency advantage scales with matrix
                  size — at N=1024, ODIN delivers 3,390 GOPS/W against Jetson TRT INT8's 852 GOPS/W
                  at 5.3 W vs 12.2 W system power. The crossover point is N≥256; below N=128, PCIe
                  transfer overhead erases the D-IMC advantage.
                </p>
              </div>
              <div>
                <p className="pipeline__eyebrow" style={{marginBottom:'20px'}}>Performance — ODIN v0</p>
                <div className="tab-content__specs">
                  {GEMM_BENCH_ROWS.map((r, i) => (
                    <div key={i} className="spec-card">
                      <span className="spec-card__label">{r.metric}</span>
                      <div className="spec-card__compare">
                        <div className="spec-card__col">
                          <span className="spec-card__col-tag spec-card__col-tag--odin">ODIN v0</span>
                          <span className="spec-card__value">{r.odin}</span>
                        </div>
                        <div className="spec-card__col">
                          <span className="spec-card__col-tag">Jetson</span>
                          <span className="spec-card__ref">{r.ref}</span>
                        </div>
                      </div>
                      <span className={`spec-card__delta spec-card__delta--${r.deltaType}`}>{r.delta}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <GemmCharts />
          </div>
        )}

        {active === 'road' && (
          <div className="pipeline">
            <div className="tab-content">
              <div className="tab-content__text">
                <h3 className="tab-content__heading">Road Network Extraction Benchmark</h3>
                <p className="tab-content__body">
                  A lightweight U-Net detects roads directly from Sentinel-2 true-colour imagery at
                  10-metre resolution. The model runs as a TensorRT FP16 kernel on the Jetson GPU and
                  as an Axelera IMC kernel on ODIN v0 — same weights, same threshold, identical output.
                  The full 10,980 × 10,980 pixel tile is split into 2,116 overlapping 256 × 256 patches
                  and processed with double-buffered async execution, keeping the GPU and memory bus
                  saturated throughout.
                  <br /><br />
                  The inference step — the only phase that changes between hardware — is 2.4× faster on
                  the IMC. JP2 decompression and GeoTIFF export are CPU and I/O bound and unchanged.
                  Total scene time drops from 42 to 31 seconds, and energy per scene drops by 44%.
                  The output is a georeferenced binary road mask at full input resolution, ready for
                  GIS ingestion or onward change-detection pipelines.
                </p>
              </div>
              <div>
                <p className="pipeline__eyebrow" style={{marginBottom:'20px'}}>Performance — ODIN v0</p>
                <div className="tab-content__specs">
                  {ROAD_BENCHMARK_ROWS.map((r, i) => (
                    <div key={i} className="spec-card">
                      <span className="spec-card__label">{r.metric}</span>
                      <div className="spec-card__compare">
                        <div className="spec-card__col">
                          <span className="spec-card__col-tag spec-card__col-tag--odin">ODIN v0</span>
                          <span className="spec-card__value">{r.odin}</span>
                        </div>
                        <div className="spec-card__col">
                          <span className="spec-card__col-tag">Jetson</span>
                          <span className="spec-card__ref">{r.ref}</span>
                        </div>
                      </div>
                      <span className={`spec-card__delta spec-card__delta--${r.deltaType}`}>{r.delta}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="pipeline__eyebrow" style={{marginTop:'48px'}}>Road Extraction Pipeline</p>
            <div className="pipeline__track">
              {ROAD_PIPELINE_STAGES.map((stage, i) => (
                <Fragment key={stage.step}>
                  <div className="pipeline__stage">
                    <div className="pipeline__img-wrap">
                      <img src={stage.img} alt={stage.label} className="pipeline__img pipeline__img--contain" />
                      <span className="pipeline__step">{stage.step}</span>
                    </div>
                    <p className="pipeline__label">{stage.label}</p>
                    {/* <p className="pipeline__sub">{stage.sub}</p> */}
                  </div>
                  {i < ROAD_PIPELINE_STAGES.length - 1 && (
                    <div className="pipeline__arrow">→</div>
                  )}
                </Fragment>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}


const partnerModules = import.meta.glob('./assets/industry/*.png', { eager: true })
const PARTNER_LOGOS = Object.values(partnerModules).map(m => m.default)

const Partners = () => (
  <section className="partners" id="partners">
    <div className="section-inner">
      <p className="section-eyebrow">Early validation</p>
      <h2 className="section-heading">Backed by</h2>
      <div className="partners__grid">
        {PARTNER_LOGOS.map((src, i) => (
          <div key={i} className="partner-logo">
            <img src={src} alt={`Partner ${i + 1}`} className="partner-logo__img" />
          </div>
        ))}
      </div>
    </div>
  </section>
)




const Footer = () => (
  <footer className="footer">
    <div className="footer__inner">
      <div className="footer__brand">
        <div className="footer__brand-logo">
          <LogoMark />
          <span className="footer__name">MERIDIAN SPACE</span>
        </div>
        <p className="footer__tagline">Building the future of orbital computing.</p>
        <a href="mailto:contact_us@meridianspace.io" className="footer__email">
          contact_us@meridianspace.io
        </a>
      </div>
      <div className="footer__links">
        <div className="footer__col">
          <h5>Company</h5>
          <ul>
            <li><a href="#mission">Mission</a></li>
            <li><a href="#product">Technology</a></li>
          </ul>
        </div>
        <div className="footer__col">
          <h5>Technology</h5>
          <ul>
            <li><a href="#product">ODIN v0</a></li>
            <li><a href="#product">HALO</a></li>
            <li><a href="#technology">Benchmarks</a></li>
          </ul>
        </div>
        <div className="footer__col footer__col--contact">
          <h5>Contact</h5>
          <p className="footer__contact-sub">Have a mission in mind?</p>
          <a href="mailto:contact_us@meridianspace.io" className="footer__contact-email">
            contact_us@meridianspace.io
          </a>
        </div>
      </div>
    </div>
    <div className="footer__bottom">
      <span>© 2026 Meridian Space, Inc. All rights reserved.</span>
    </div>
  </footer>
)

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Mission />
        <ProductShowcase />
        <Technology />
        <Partners />
      </main>
      <Footer />
    </>
  )
}

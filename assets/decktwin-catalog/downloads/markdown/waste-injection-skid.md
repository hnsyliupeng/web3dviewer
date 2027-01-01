# Waste injection skid (cuttings re-injection)

Cuttings re-injection package that turns ground drill cuttings and slops into a slurry and pumps it into a disposal formation. Agitated slurry tanks on skirts carry a roof walkway with a caged ladder and a classification shaker; grinding pumps shear the coarse tank over the shaker, and a charge pump feeds an API 674 triplex plunger pump (the reciprocating-pump component). The HP manifold has pressure transmitters, a gauge, a PSV to the drain header, an actuated ESD valve and a check valve to the wellhead flange. `tanks` (1 or 2) and `tankVolume` set the tank size and skid length, `injectionKw` sizes the triplex, and `dischargeNps` / `dischargeRating` set the HP line.

- **Standards:** API 674, ASME B31.3, ASME B16.5, IEC 60072, ISO 14122
- **Model size:** 12.72 × 4.51 × 4.65 m (length × width × height) at the starting settings
- **Connections:** 4 ports, NPS 3 to 6, Class 150 to 1500
- **P&ID tag:** X, A, CRI, PT, PI, PSV, XV, LT
- **Page:** https://decktwin.com/components/waste-injection-skid

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "waste-injection-skid",
  "position": [
    0,
    0,
    0
  ]
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `tanks` | `number` | `2` | 1 to 2 |
| `tankVolume` | `number (m3)` | `8` | 4 to 20 |
| `injectionKw` | `number (kW)` | `450` | 150 to 1000 |
| `inletNps` | `number (NPS, in)` | `6` |  |
| `dischargeNps` | `number (NPS, in)` | `3` |  |
| `dischargeRating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `1500` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `"X-4800"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Cuttings slurry inlet | -6.264, 2.497, -0.870 | -1, 0, 0 | 6" | 150 |
| `water` | Wash / seawater | -6.334, 0.718, 0.372 | -1, 0, 0 | 3" | 150 |
| `discharge` | HP injection discharge | 6.334, 1.396, 1.692 | 1, 0, 0 | 3" | 1500 |
| `drain` | Drain | -6.334, 0.398, 0.623 | -1, 0, 0 | 3" | 150 |

## P&ID

Dash-dot package boundary with one or two open agitated tanks (agitator motor on top, shaft and impeller drawn into the tank), a classification shaker between or over them, grinding centrifugal pumps recirculating each tank, a charge pump, and a reciprocating (triplex) pump symbol discharging into a high-pressure line with an ESD valve (XV), PSV and pressure transmitters to the injection well.

tag X · tag A · tag CRI · ISA PT · ISA PI · ISA PSV · ISA XV · ISA LT · ISO 10628-2 / PIP PIC001 (package boundary with contents; ISO 10628 reciprocating pump)

Often drawn as a single vendor package box with only the cuttings inlet, wash water, drain and HP injection connections. The HP line downstream of the skid goes to the CRI wellhead or a dedicated annulus; injection pressure and volume are logged per batch.

Cuttings re-injection package datasheet (API 674 injection pump) fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of slurry tanks | `tanks` |
| Tank working volume | `tankVolume` |
| Injection pump driver power | `injectionKw` |
| Slurry inlet size | `inletNps` |
| HP discharge size | `dischargeNps` |
| HP discharge rating | `dischargeRating` |
| Tag number | `tag` |

## Questions

### What is a waste injection skid?

A waste injection skid, or cuttings re-injection (CRI) package, grinds drilled cuttings and other drilling waste into a fine slurry and pumps it down a dedicated well into a disposal formation. That avoids shipping cuttings to shore or discharging them at sea, and supports zero-discharge drilling offshore and on land.

### What is on a CRI package?

Slurry conditioning tanks with agitators, grinding pumps that shear the cuttings, a classification shaker that returns oversize particles for more grinding, a charge pump, and a high-pressure plunger pump that injects the slurry. The discharge has a pressure transmitter, a relief valve and an ESD valve before the injection wellhead. This model reuses the [API 674 plunger pump](https://decktwin.com/components/reciprocating-pump) and [centrifugal pump](https://decktwin.com/components/centrifugal-pump) components.

### How is it sized?

By the cuttings rate from the drilling programme and by the injection pressure needed to fracture and hold the disposal formation, which sets the triplex power and the discharge class. Set `tanks`, `tankVolume`, `injectionKw`, `dischargeNps` and `dischargeRating` (often class 1500 or 2500) to match a design.

### Who supplies cuttings re-injection systems?

Service companies supply most CRI packages along with the injection engineering, among them Halliburton (Baroid), SLB (M-I SWACO) and NOV. The model is a generic arrangement, not any company's design.

## Typical suppliers

Halliburton (Baroid) · SLB (M-I SWACO) · NOV. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact

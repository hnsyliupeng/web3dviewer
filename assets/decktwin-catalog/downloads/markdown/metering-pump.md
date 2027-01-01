# Diaphragm metering pump

Hydraulically actuated diaphragm metering pump for chemical injection, with an IEC motor on a C-face adapter, a worm-gear housing with oil window and breather, and a micrometer stroke adjuster. The plunger housing and bolted diaphragm head have a refill valve and rupture gauge, and double-ball check valves carry the suction flange facing down and the discharge flange facing up. It is mounted on an anchored pedestal with the liquid end overhanging for the suction pipe. The `stroke` setting moves the barrel of the adjuster.

- **Standards:** API 675, IEC 60034 / 60072, ASME B16.5
- **Model size:** 1.15 × 0.52 × 0.81 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 1/2 to 1, Class 300 to 1500
- **P&ID tag:** P
- **Page:** https://decktwin.com/components/metering-pump

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "metering-pump",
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
| `suctionNps` | `number (NPS, in)` | `1` |  |
| `dischargeNps` | `number (NPS, in)` | `0.5` |  |
| `suctionRating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `1500` |  |
| `kw` | `number (kW)` | `1.5` | 0.37 to 15 |
| `stroke` | `number (%)` | `60` | 0 to 100 |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `null` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `suction` | Suction | 0.465, 0.133, 0.000 | 0, -1, 0 | 1" | 300 |
| `discharge` | Discharge | 0.465, 0.803, 0.000 | 0, 1, 0 | 1/2" | 1500 |

## P&ID

Small pump circle with a curved diaphragm line inside and a diagonal arrow through it (adjustable capacity), on a chemical injection (CI) line, usually inside a chemical injection package boundary.

tag P · ISO 10628-2 / PIP PIC001

The diagonal arrow (variable stroke) and the small CI / MI line size distinguish it from a centrifugal pump. Several identical heads in a row inside a dashed box = a chemical-injection-skid.

API 675 controlled-volume pump datasheet fields and the props they set:

| Field | Prop |
| --- | --- |
| Suction connection size | `suctionNps` |
| Discharge connection size | `dischargeNps` |
| Suction flange rating | `suctionRating` |
| Discharge flange rating | `rating` |
| Driver rated power | `kw` |
| Stroke length setting | `stroke` |
| Tag number | `tag` |

## Questions

### What is this diaphragm metering pump?

It is a hydraulically actuated diaphragm pump for chemical injection, of the kind specified to [API 675](https://decktwin.com/standards/api-675). Flow is set by the stroke length, and several of them sit together on a chemical injection skid.

## Typical suppliers

Milton Roy. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact

# Piston lift check valve

Globe-pattern lift check valve with a bulb body, seat-bridge bulge, oval bolted cover with a domed piston guide and centre plug, lifting eye on larger sizes, cast flow arrow, drain plug and nameplate. Used on small-bore and high-pressure lines where a swing check would chatter. Globe face-to-face follows ASME B16.10.

- **Standards:** BS 1868, API 602, ASME B16.34, ASME B16.10, ASME B16.5
- **Model size:** 0.29 × 0.17 × 0.24 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 2, Class 600
- **P&ID tag:** CHV, NRV
- **Page:** https://decktwin.com/components/check-valve-piston

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "check-valve-piston",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `2` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Inlet | -0.146, 0.000, 0.000 | -1, 0, 0 | 2" | 600 |
| `B` | Outlet | 0.146, 0.000, 0.000 | 1, 0, 0 | 2" | 600 |

## P&ID

Check-valve bow-tie (downstream half filled, flow arrow) with the globe-pattern dot at the centre on some legends; on most P&IDs it is drawn exactly like any check valve.

tag CHV · tag NRV · ISO 10628-2 / ISO 14617-8 / PIP PIC001

Identify it from the valve code (lift / piston check, usually small-bore or high-pressure, NPS 2 and below) rather than the symbol. Swing and dual-plate checks use the same base symbol.

Check valve datasheet (BS 1868 / API 602 / ASME B16.34) fields and the props they set:

| Field | Prop |
| --- | --- |
| Size | `nps` |
| Pressure class | `rating` |
| Tag number | `tag` |

## Questions

### What is a piston lift check valve?

A piston lift check valve is a non-return valve with a globe-pattern body. A piston-shaped disc sits on a seat and slides in a guide in the cover. Forward flow lifts the piston off the seat. When flow stops or reverses, the piston drops back by its own weight or a spring and closes the valve.

### How should it be installed?

A gravity-closing lift check is installed in a horizontal line with the cover upwards, so the piston can fall onto its seat. Follow the cast flow arrow. Spring-loaded versions can be fitted in other positions; check the maker's instructions.

### Piston check, swing check or dual-plate check?

The guided piston closes with little slam and does not chatter, so it suits small-bore, high-pressure and steam lines, and pulsating flow. A [swing check valve](https://decktwin.com/components/swing-check-valve) has a lower pressure drop and is common in larger sizes. A [dual-plate check valve](https://decktwin.com/components/dual-plate-check-valve) is short and light for large lines. API 602 covers small forged lift and piston check valves. Set `nps` and `rating` to the line.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact

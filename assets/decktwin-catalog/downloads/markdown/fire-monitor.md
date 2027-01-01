# Fire monitor

Fixed firewater monitor on a red riser, with a slewing turret, elevating gooseneck and fog nozzle. The riser has a flanged side inlet, a long-radius elbow on a dummy-leg foot plate, a low-point drain and a locked-open OS&Y isolation valve. An optional inline water-powered oscillator is flanged at both ends, with a drive housing, speed and arc controls and a manual override. The slewing turret has lock handwheels, the gooseneck elevates from 80° up to 15° down, and the fog nozzle has a bumper and tiller.

- **Standards:** EN 15767, NFPA 15, ASME B16.5, ASME B16.9
- **Model size:** 0.97 × 1.17 × 2.57 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 4, Class 150
- **P&ID tag:** FM, MON
- **Page:** https://decktwin.com/components/fire-monitor

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "fire-monitor",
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
| `nps` | `number (NPS, in)` | `4` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `height` | `number (m)` | `1.5` | 1.2 to 3 |
| `slew` | `number (°)` | `0` | -180 to 180 |
| `elevation` | `number (°)` | `20` | -15 to 80 |
| `oscillating` | `boolean` | `true` |  |
| `tag` | `string` | `"FM-7101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Firewater inlet | -0.402, 0.350, 0.000 | -1, 0, 0 | 4" | 150 |

## P&ID

On fire-protection layouts: a riser with a swivel (small circle) and a tapered nozzle barrel, sometimes with an arc showing the throw or the oscillation sector; on the firewater P&ID it is a branch off the ring main with an LO isolation valve and FM / MON tag.

tag FM · tag MON · F&G layout convention (NFPA 170 / ISO 7240-style plan symbols; legends vary by company); NFPA 170-style fire protection symbol

A hose reel shows a drum with coiled hose; a hydrant is a riser with outlets and no barrel. Foam monitors are the same symbol with a foam (AFFF) supply.

Fire monitor datasheet (EN 15767 / NFPA 15) fields and the props they set:

| Field | Prop |
| --- | --- |
| Inlet size | `nps` |
| Pressure class | `rating` |
| Riser height | `height` |
| Oscillating | `oscillating` |
| Tag number | `tag` |

## Questions

### What is a fixed fire monitor?

A fixed fire monitor, often called a deck monitor, is a large nozzle on a turret that is fixed to a firewater riser. It throws a jet or a fog of water or foam a long way, and it can be turned and raised to aim it. In this model `slew` turns the turret, `elevation` raises the gooseneck from 15° down to 80° up, and lock handwheels hold the aim.

### Where are fixed deck monitors used?

In process areas, tank farms, jetties and on offshore decks, where one monitor can cool or cover a large area from a safe distance. On a [helideck](https://decktwin.com/components/helideck), CAP 437 describes a fixed monitor system (FMS) of usually 2, 3 or 4 foam monitors around the deck. It notes that a deck-integrated fire-fighting system (DIFFS) is now the preferred option offshore.

### What does the oscillator do?

A water-powered oscillator sweeps the monitor to and fro across a set arc, so it keeps cooling without anyone standing at it. `oscillating` adds the inline unit with its speed and arc controls and a manual override.

### How does a monitor differ from a deluge system?

A deluge system wets set equipment through fixed [nozzles](https://decktwin.com/components/deluge-nozzle) when its [deluge valve](https://decktwin.com/components/deluge-valve-skid) opens. A monitor is aimed at the fire and covers a wider area, so the two are often used together. `nps` sets the riser size and `height` the monitor flange height.

## Typical suppliers

Akron Brass · Elkhart Brass · Chemguard · Delta Fire. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact

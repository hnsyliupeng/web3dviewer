# Submersible caisson pump

Electric submersible seawater lift pump hung in a caisson. The top plate bolts to the caisson flange and carries a long-radius discharge bend, air release valve, gauge, hypochlorite injection point and power-cable junction box. Below it is a flanged riser stack in 6 m sections with centralisers and the clamped power cable, then the pump-motor unit with the pump below the motor, water rising through the shell around the motor, and a suction strainer at the bottom. The geometry goes below y = 0.

- **Standards:** API 610 (VS family, submersible), ASME B16.5, ASME B16.9
- **Model size:** 1.70 × 1.52 × 8.09 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 12, Class 150
- **P&ID tag:** P
- **Page:** https://decktwin.com/components/submersible-pump

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "submersible-pump",
  "position": [
    0,
    0,
    0
  ],
  "props": {
    "depth": 7,
    "cutaway": true
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `kw` | `number (kW)` | `300` | 30 to 3800 |
| `dischargeNps` | `number (NPS, in)` | `12` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `depth` | `number (m)` | `25` | 5 to 60 |
| `caissonDiameter` | `number (m)` | `0.9` | 0.5 to 1.6 |
| `cutaway` | `boolean` | `false` |  |
| `color` | `string` | `"#5f7487"` |  |
| `tag` | `string` | `null` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `discharge` | Discharge | 0.922, 0.621, 0.000 | 1, 0, 0 | 12" | 150 |

## P&ID

A pump hanging in a caisson below sea level with the motor (circle with M) BELOW the pump bowls at the bottom of the string, the discharge riser going up to the top plate and a power cable alongside.

tag P · ISO 10628-2 / PIP PIC001 (caisson / submersible pump convention)

Motor at the bottom = submersible; motor on top of the deck = vertical-turbine-pump (line shaft). Some legends draw only a pump circle in the caisson with "ESP" or "submersible" written.

Submersible pump datasheet (API 610 VS family) fields and the props they set:

| Field | Prop |
| --- | --- |
| Motor rated power | `kw` |
| Discharge size | `dischargeNps` |
| Flange rating | `rating` |
| Setting depth | `depth` |
| Caisson diameter | `caissonDiameter` |
| Tag number | `tag` |

## Typical suppliers

Framo. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact

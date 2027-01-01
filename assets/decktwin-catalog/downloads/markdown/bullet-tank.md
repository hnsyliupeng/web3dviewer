# LPG / propane bullet tank

Horizontal pressurised LPG / propane storage tank (bullet) on a fixed and a sliding saddle, with hemispherical or 2:1 heads. Nozzles are a top liquid inlet and vapour balance, and a bottom liquid outlet and drain. It has two davit manways, twin API 526 PSVs into a relief header, a magnetic-flap level bridle with transmitter, pressure and temperature gauges, a top walkway with an access ladder, deluge spray headers with riser, earth bosses and nameplate.

- **Standards:** ASME BPVC VIII-1, API 2510, API 526, NFPA 58, ISO 14122
- **Model size:** 19.77 × 3.88 × 5.69 m (length × width × height) at the starting settings
- **Connections:** 5 ports, NPS 2 to 6, Class 150 to 300
- **P&ID tag:** V, T, TK
- **Page:** https://decktwin.com/components/bullet-tank

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "bullet-tank",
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
| `heads` | `"hemispherical" \| "2:1"` | `"hemispherical"` |  |
| `diameter` | `number (m)` | `3` | 1.2 to 4.5 |
| `length` | `number (m)` | `16` | 5 to 40 |
| `pressure` | `number (barg)` | `17.5` | 5 to 30 |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `inletNps` | `number (NPS, in)` | `4` |  |
| `outletNps` | `number (NPS, in)` | `4` |  |
| `vapourNps` | `number (NPS, in)` | `3` |  |
| `deluge` | `boolean` | `true` |  |
| `tag` | `string` | `"V-600"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Liquid inlet | -4.800, 4.636, 0.000 | 0, 1, 0 | 4" | 300 |
| `outlet` | Liquid outlet | -2.880, 1.214, 0.000 | 0, -1, 0 | 4" | 300 |
| `vapour` | Vapour balance | 4.800, 4.629, 0.000 | 0, 1, 0 | 3" | 300 |
| `psv` | Relief header | 1.350, 4.766, -0.450 | 1, 0, 0 | 6" | 150 |
| `drain` | Drain | 2.880, 1.230, 0.000 | 0, -1, 0 | 2" | 300 |

## P&ID

Horizontal capsule with hemispherical or 2:1 heads standing on two saddles, liquid inlet and vapour balance on top and liquid outlet at the bottom; a deluge ring or water-spray line is often drawn around it.

tag V · tag T · tag TK · ISO 10628-2 / PIP PIC001

A horizontal capsule with no internals or boot in LPG / NGL storage service is a bullet; separators show a weir, boot or mesh pad. Spheres are circles on legs.

Pressure storage datasheet (ASME VIII-1 / API 2510 / NFPA 58) fields and the props they set:

| Field | Prop |
| --- | --- |
| Head type | `heads` |
| Diameter | `diameter` |
| Length T/T | `length` |
| Design pressure | `pressure` |
| Flange rating | `rating` |
| Inlet nozzle size | `inletNps` |
| Outlet nozzle size | `outletNps` |
| Vapour nozzle size | `vapourNps` |
| Deluge ring | `deluge` |
| Tag number | `tag` |

## Questions

### What is a bullet tank?

A bullet tank, or LPG bullet, is a horizontal cylindrical pressure vessel with rounded heads that stores propane, butane or LPG as a liquid under its own vapour pressure at ambient temperature. It is built to [ASME VIII Division 1](https://decktwin.com/standards/asme-bpvc-viii-1) and sits on two saddles, one fixed and one sliding so the shell can expand.

### What pressure is a propane bullet designed for?

The design pressure follows the vapour pressure of the product at the highest expected temperature. Propane tanks are commonly designed for about 17 barg (250 psig), and butane tanks for much less. `pressure` sets the design pressure and `rating` the nozzle flange class.

### Bullet or sphere?

Bullets are built in a shop and delivered whole, so they suit small and medium volumes and are often installed in rows. An [LPG sphere](https://decktwin.com/components/spherical-tank) is built on site and stores large volumes with less steel. Some sites cover bullets with earth (mounded storage) to protect them from fire.

### What safety features does an LPG bullet have?

Twin relief valves, so one can be removed for testing, a level gauge with transmitter, earthing bosses, and water spray to cool the shell in a fire (`deluge`). API 2510 covers LPG storage installations and NFPA 58 is the LP-gas code. `diameter`, `length` and `heads` size the vessel.

## Typical suppliers

DNOW · Jianshen. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact

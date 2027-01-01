# LPG sphere

Pressurised LPG / butane storage sphere on tangent equator legs, with a UG-27(d) shell and orange-peel plate seams. Concrete-fireproofed legs stand on pedestals and carry offset diagonal tie rods with turnbuckles. It has top and bottom polar manways, bottom inlet and outlet, a radar gauge, twin API 526 PSVs into a relief header and a top platform. Access is by a straight stair tangent to the shell continuing as a curved stair over the top, and a deluge riser feeds a spray ring.

- **Standards:** ASME BPVC VIII-1, API 2510, API 526, NFPA 15, ISO 14122
- **Model size:** 18.00 × 29.24 × 17.25 m (length × width × height) at the starting settings
- **Connections:** 3 ports, NPS 6, Class 150 to 300
- **P&ID tag:** T, TK, V
- **Page:** https://decktwin.com/components/spherical-tank

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "spherical-tank",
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
| `diameter` | `number (m)` | `14` | 6 to 25 |
| `pressure` | `number (barg)` | `17` | 3 to 30 |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `legs` | `number` | `0` | 0 to 16 |
| `inletNps` | `number (NPS, in)` | `6` |  |
| `outletNps` | `number (NPS, in)` | `6` |  |
| `fireproofing` | `boolean` | `true` |  |
| `deluge` | `boolean` | `true` |  |
| `tag` | `string` | `"TK-500"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Inlet | 1.212, 1.842, -0.700 | 0, -1, 0 | 6" | 300 |
| `outlet` | Outlet | -1.212, 1.842, 0.700 | 0, -1, 0 | 6" | 300 |
| `psv` | Relief header | 1.500, 16.270, 0.420 | 1, 0, 0 | 6" | 150 |

## P&ID

A circle standing on legs that touch it at the equator, with top and bottom nozzles; often with a water-spray (deluge) ring drawn around it.

tag T · tag TK · tag V · ISO 10628-2 / PIP PIC001

Circle on legs = sphere. A circle on its own in a line could be a pump or an instrument bubble: check for legs and size.

Pressure storage datasheet (ASME VIII-1 / API 2510) fields and the props they set:

| Field | Prop |
| --- | --- |
| Diameter | `diameter` |
| Design pressure | `pressure` |
| Flange rating | `rating` |
| Number of legs | `legs` |
| Inlet nozzle size | `inletNps` |
| Outlet nozzle size | `outletNps` |
| Leg fireproofing | `fireproofing` |
| Deluge ring | `deluge` |
| Tag number | `tag` |

## Questions

### What is an LPG spherical tank?

An LPG spherical tank, or LPG sphere, is a large pressure vessel that stores liquefied petroleum gas such as propane or butane as a liquid under its own vapour pressure. A sphere holds a large volume with the thinnest wall for its pressure, so it suits big storage at refineries, gas plants and terminals.

### Sphere or bullet tank?

A sphere is used for large volumes. A horizontal [bullet tank](https://decktwin.com/components/bullet-tank) is cheaper to build and move for smaller volumes, and can be shop-built and shipped whole. Spheres are built on site from curved plates, and stand on legs welded to the shell at the equator.

### What safety features does an LPG sphere have?

API 2510 covers the design of LPG installations. Typical features are relief valves to a relief header, fireproofed legs, a water deluge or spray system, emergency shut-off valves on the bottom connections and level instruments. In the model, `fireproofing` adds concrete leg fireproofing and `deluge` adds the spray ring.

### How do I size the model?

Set `diameter` and `pressure`; the shell thickness follows ASME VIII UG-27(d). `legs` sets the number of legs (0 picks it from the diameter), and `inletNps`, `outletNps` and `rating` set the nozzles.

## Typical suppliers

CB&I (McDermott) Hortonsphere · Fabtank. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact

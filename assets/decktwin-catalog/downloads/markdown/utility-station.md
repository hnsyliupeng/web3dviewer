# Utility station

Deck utility (hose) station on an anchored SHS post with a galvanised backing panel. Plant air, utility water and nitrogen drops are fed from overhead flanges, each with an isolation ball valve, a check valve and a different downward-pointing hose coupling (claw, cam-and-groove, dedicated threaded nitrogen) so hoses cannot be cross-connected. Includes ISO 14726 bands, service signs, an asphyxiant warning, hose racks with coiled hoses and optional impact bollards.

- **Standards:** ISO 14726, ISO 3864, ASME B31.3, NORSOK L-002
- **Model size:** 0.87 × 0.49 × 2.40 m (length × width × height) at the starting settings
- **Connections:** 3 ports, NPS 1, Class 150
- **P&ID tag:** US, UST
- **Page:** https://decktwin.com/components/utility-station

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "utility-station",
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
| `air` | `boolean` | `true` |  |
| `water` | `boolean` | `true` |  |
| `nitrogen` | `boolean` | `true` |  |
| `supply` | `number (m)` | `2.4` | 2.1 to 4 |
| `tag` | `string` | `"US-01"` |  |
| `bollards` | `boolean` | `false` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `air` | PLANT AIR supply | -0.170, 2.400, 0.130 | 0, 1, 0 | 1" | 150 |
| `water` | UTILITY WATER supply | -0.050, 2.400, 0.130 | 0, 1, 0 | 1" | 150 |
| `nitrogen` | NITROGEN supply | 0.070, 2.400, 0.130 | 0, 1, 0 | 1" | 150 |

## P&ID

A group of utility drops (plant air UA, utility water UW, nitrogen N) each with an isolation valve, a check valve and a hose connection (small triangle or coupling) at the end, boxed or noted "US-xx" on the utility P&ID.

tag US · tag UST · ISO 10628-2 / PIP PIC001 (utility station / hose connections)

Usually shown once in detail on a typical sheet and then as a small labelled circle or box at each location on layouts.

Utility station schedule (NORSOK L-002, ISO 14726 colour codes) fields and the props they set:

| Field | Prop |
| --- | --- |
| Plant air | `air` |
| Utility water | `water` |
| Nitrogen | `nitrogen` |
| Tag number | `tag` |

## Typical suppliers

TESS · Strahman Valves · Spirax Sarco. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact

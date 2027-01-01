# Fire extinguishers

EN 3 fire extinguishers with red bodies and agent colour zones: dry powder blue, CO2 black with a discharge horn, and foam cream. Each has a front instruction label and a valve head with squeeze lever, safety pin, gauge and hose. `unit: portable-bracket` hangs one extinguisher on a neck cradle and strap on a post or wall, `unit: cabinet` stands them in a red GRP cabinet with a glazed or solid door, and `unit: wheeled` puts a 25 to 150 kg unit on a trolley. `capacity` (kg) sets the cylinder size, and an ISO 7010 F001 sign is included.

- **Standards:** EN 3-7, EN 1866-1, ISO 7010, NFPA 10
- **Model size:** 0.70 × 0.34 × 1.05 m (length × width × height) at the starting settings
- **P&ID tag:** EXT
- **Page:** https://decktwin.com/components/fire-extinguisher

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "fire-extinguisher",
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
| `unit` | `"portable-bracket" \| "cabinet" \| "wheeled"` | `"cabinet"` |  |
| `agent` | `"dry-powder" \| "co2" \| "foam"` | `"dry-powder"` |  |
| `capacity` | `number (kg)` | `9` | 1 to 150 |
| `count` | `number` | `2` | 1 to 3 |
| `door` | `"glazed" \| "solid"` | `"glazed"` |  |
| `mount` | `"pole" \| "wall"` | `"pole"` |  |
| `sign` | `boolean` | `true` |  |
| `tag` | `string` | `"EXT-12"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

On fire-protection layouts: a small extinguisher outline or a triangle / square with the agent letters (DP, CO2, FOAM) and size (e.g. 9 kg); wheeled units are marked W or with wheels.

tag EXT · F&G layout convention (NFPA 170 / ISO 7240-style plan symbols; legends vary by company); ISO 7010 safety sign

Legends vary widely; read the letters for the agent and capacity. Not shown on P&IDs.

Portable extinguisher schedule (EN 3-7 / NFPA 10) fields and the props they set:

| Field | Prop |
| --- | --- |
| Unit | `unit` |
| Agent | `agent` |
| Capacity | `capacity` |
| Quantity | `count` |
| Cabinet door | `door` |
| Mounting | `mount` |
| ISO 7010 sign | `sign` |
| Tag number | `tag` |

## Typical suppliers

Penta · CGS · NAFFCO · Gloria · Kidde. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact

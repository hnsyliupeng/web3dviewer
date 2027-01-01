# Fire & gas alarm panel / ESD mimic panel

Fire & gas alarm control panel or ESD mimic panel, as a wall cabinet or a floor-standing desk. The alarm panel has a red header, a backlit LCD showing sample status, FIRE / GAS / FAULT / DISABLED / TEST / POWER LEDs, a zone LED column per `zones`, SILENCE / MUTE / RESET / EVACUATE buttons, an access keyswitch, cable glands and a sounder-beacon above. The ESD mimic panel has a process mimic with status LEDs per area, APS / ESD1 / ESD2 / PSD red mushroom buttons under hinged clear flaps, override keyswitches and a lamp test. The wall cabinet has its wall plane at z = 0, and the floor-standing desk has a 30° raked button shelf. Fascia text is sample content.

- **Standards:** EN 54-2 (control and indicating equipment), IEC 61511 (SIS), ISO 13850 (emergency stop)
- **Model size:** 0.60 × 0.20 × 1.15 m (length × width × height) at the starting settings
- **P&ID tag:** FACP, FGP
- **Page:** https://decktwin.com/components/fire-alarm-panel

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "fire-alarm-panel",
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
| `panel` | `"fire-alarm" \| "esd-mimic"` | `"fire-alarm"` |  |
| `mount` | `"wall" \| "floor"` | `"wall"` |  |
| `zones` | `number` | `16` | 4 to 32 |
| `elevation` | `number (m)` | `1.5` | 0.8 to 2.2 |
| `tag` | `string` | `"FACP-01"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

On F&G block diagrams and room layouts: a rectangle labelled FACP, F&G or ESD with the zones it serves; detectors and call points are wired to it in loops.

tag FACP · tag FGP · F&G / safety layout convention (NFPA 170 / ISO 7240-style plan symbols; legends vary by company); EN 54-2

An F&G or ESD mimic panel in the CCR; the logic itself is in the system cabinets (system-cabinet).

Fire alarm control panel datasheet (EN 54-2 / IEC 61511) fields and the props they set:

| Field | Prop |
| --- | --- |
| Panel type | `panel` |
| Mounting | `mount` |
| Zones | `zones` |
| Mounting height | `elevation` |
| Tag number | `tag` |

## Questions

### What is a fire and gas panel?

A fire and gas (F&G) panel collects signals from flame, heat, smoke and gas detectors and from manual call points. It shows alarms and faults by zone and starts the agreed actions, such as alarms, deluge release or a shutdown. `panel: fire-alarm` gives the FIRE / GAS / FAULT / DISABLED / TEST / POWER LEDs, an LCD, a zone LED column set by `zones`, and SILENCE / RESET / EVACUATE buttons. Control and indicating equipment is covered by EN 54-2.

### What is a mimic panel?

A mimic panel is a simplified drawing of the plant with status lamps placed on each area, so an operator can see at a glance where an alarm or shutdown is. `panel: esd-mimic` gives a process mimic with LEDs per area, APS / ESD1 / ESD2 / PSD push buttons under hinged clear flaps, override keyswitches and a lamp test.

### What is a toxic gas panel?

Toxic gas detection, for example H2S, is usually part of the F&G system. Each [toxic gas detector](https://decktwin.com/components/toxic-gas-detector) reports its reading, and an alarm shows on the panel as a GAS alarm in its zone. Some sites use a separate gas detection controller that shows ppm readings per channel. That is the [toxic gas panel](https://decktwin.com/components/toxic-gas-panel).

### Wall or floor mounted?

`mount: wall` hangs the panel as a wall cabinet, and `mount: floor` makes it a floor-standing desk with a 30° raked button shelf. `elevation` sets the centre height. The fascia text is sample content.

## Typical suppliers

Autronica. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact

# Packaged fire-tube steam boiler

Three-pass wetback shell (fire-tube) steam boiler on a skid and housekeeping pad. The ribbed clad shell sits on saddles, with bolted front and rear smoke-box doors with davits, a flue outlet and a stack. It has a duoblock burner with windbox, an FD fan with motor and inlet silencer, and a gas train with isolation, filter, regulator and double block shut-offs. The boiler also has a main steam stop valve, twin safety valves with escape pipes, a manway, a water column with two gauge glasses and level controls, feedwater and bottom-blowdown connections, a control panel and an optional top platform with caged ladder. Shell size scales with `steam` (t/h).

- **Standards:** EN 12953, ASME Section I, EN 676, ASME B16.5, ISO 14122
- **Model size:** 9.41 × 4.27 × 7.79 m (length × width × height) at the starting settings
- **Connections:** 4 ports, NPS 2 to 6, Class 150 to 300
- **P&ID tag:** BLR, H
- **Page:** https://decktwin.com/components/packaged-boiler

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "packaged-boiler",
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
| `steam` | `number (t/h)` | `8` | 1 to 25 |
| `pressure` | `number (barg)` | `12` | 6 to 30 |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `fuel` | `"gas" \| "dual"` | `"gas"` |  |
| `platform` | `boolean` | `true` |  |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `steam` | Main steam | 0.697, 3.748, 0.000 | 0, 1, 0 | 6" | 300 |
| `feedwater` | Feedwater | 0.697, 2.243, 1.404 | 0, 0, 1 | 2" | 300 |
| `blowdown` | Bottom blowdown | 2.207, 0.380, 1.560 | 0, 0, 1 | 2" | 300 |
| `fuel` | Fuel gas | -1.904, 0.950, 1.960 | 0, 0, 1 | 2" | 150 |

## P&ID

A horizontal shell (capsule) with fire tubes drawn as parallel lines inside, a burner box with the fuel line on the front end, a flue stack on top, steam outlet from the top and feedwater inlet; often inside a package boundary with the feedwater pumps.

tag BLR · tag H · ISO 10628-2 / PIP PIC001 (boiler / fired steam generator)

Shell with tubes plus burner and stack = fire-tube boiler. A fired heater is a vertical firebox with a process coil; a TEG reboiler is a smaller fire-tube capsule inside a regeneration package.

Steam boiler datasheet (EN 12953 / ASME Section I) fields and the props they set:

| Field | Prop |
| --- | --- |
| Steam output | `steam` |
| Design pressure | `pressure` |
| Flange rating | `rating` |
| Fuel | `fuel` |
| Access platform | `platform` |
| Tag number | `tag` |

## Questions

### What is a packaged boiler?

A packaged boiler is a complete boiler built and tested in the factory, then shipped as one unit with its burner, fan, fuel train, controls and fittings already mounted. On site it only needs a foundation, a stack and connections for fuel, water, steam and power, so it is quicker to install than a field-erected boiler.

### How does a fire-tube boiler work?

In a fire-tube or shell boiler the hot combustion gas flows through tubes inside a large shell of water. This model is a three-pass wetback design: the flame burns in the furnace tube, then the gas turns in a water-cooled rear chamber and makes two more passes through tube banks before leaving by the stack. Fire-tube boilers suit low and medium pressure steam. Water-tube boilers, with the water inside the tubes, are used for higher pressures and larger outputs.

### Which standards apply?

EN 12953 covers shell boilers in Europe and ASME Section I covers power boilers in the US. Gas burners follow EN 676. The boiler carries safety valves, a water column with gauge glasses and level controls that trip the burner on low water.

### How do I size the model?

Set `steam` for the output in t/h, which scales the shell, and `pressure` for the design pressure. `fuel` picks gas or dual fuel, and `platform` adds a top platform with a caged ladder. Condensate in the steam lines is drained through [steam traps](https://decktwin.com/components/steam-trap).

## Typical suppliers

Cleaver-Brooks. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact

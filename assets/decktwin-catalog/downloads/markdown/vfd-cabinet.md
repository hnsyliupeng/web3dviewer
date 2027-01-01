# Variable frequency drive

Air-cooled variable frequency drive (VFD) line-up with control, input, power and output sections. It comprises a control section with keypad, lamps, E-stop and start / stop, an input (isolation) section, power sections set by `kw`, and an output / bypass section. Louvred door intakes, guarded roof extract fans that spin when `running`, top cable boxes with glands for the supply and motor cables, hinges, quarter-turn locks, a warning label, an earth boss and a tag plate are included. LV and MV (`kv` > 1) cabinet sizes differ.

- **Standards:** IEC 61800-4, IEC 61800-5-1, IEC 61439-1
- **Model size:** 6.09 × 1.44 × 3.16 m (length × width × height) at the starting settings
- **P&ID tag:** VFD, VSD, U, SC, SIC, SY
- **Page:** https://decktwin.com/components/vfd-cabinet

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "vfd-cabinet",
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
| `kw` | `number (kW)` | `2600` | 50 to 10000 |
| `kv` | `0.69 \| 3.3 \| 6.6 \| 11` | `6.6` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `"VSD-2200"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

IEC converter square with a diagonal and ~ on both sides (frequency converter), in the feeder to a motor (circle with M). On P&IDs the motor may carry an SC or VSD note, and the speed signal is an SC / SIC loop.

tag VFD · tag VSD · tag U · ISA SC · ISA SIC · ISA SY · IEC 60617 (single-line diagram)

~ / ~ = frequency converter (VFD); ~ / = = rectifier; = / ~ = inverter. Soft starters are drawn as a box with a different note.

Variable speed drive datasheet (IEC 61800-4 / IEC 61800-5-1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Rated motor power | `kw` |
| Rated voltage | `kv` |
| Tag number | `tag` |

## Questions

### What is a variable frequency drive?

A variable frequency drive (VFD, also called a variable speed drive or VSD) changes the frequency and voltage it feeds to an AC motor, so the motor runs at the speed the process needs. It rectifies the supply to DC and then inverts it back to AC at the new frequency. VFDs drive pumps, compressors and fans. `kw` sets the rating and `kv` the motor voltage, from LV up to 11 kV.

### What is the VFD symbol on a P&ID?

On a single-line diagram, IEC 60617 draws a VFD as a square split by a diagonal, with ~ in both halves (an AC to AC converter), feeding the motor. Some legends draw two boxes instead, a rectifier then an inverter. On a P&ID it is usually shown more simply, as a box or tag marked VFD or VSD at the motor, with the speed signal from the control system drawn as a signal line. The exact symbol depends on the company legend. See the [VFD symbol](https://decktwin.com/symbols/el-vfd).

### How does the P&ID differ from the single-line diagram?

The P&ID shows the process side: which pump or fan has variable speed and which loop sets its speed. The single-line diagram shows the power side: the switchboard feeder, any drive transformer, the VFD and the motor, with their ratings. The same drive appears on both.

### Where is the VFD installed?

Usually indoors in a safe area, in a switchroom or [e-house](https://decktwin.com/components/e-house) next to the [switchgear](https://decktwin.com/components/switchgear). This air-cooled line-up draws air in through the door louvres and out through roof fans, which spin when `running`.

## Typical suppliers

ABB · Siemens · Schneider Electric · Eaton. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact

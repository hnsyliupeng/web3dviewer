# Analyzer shelter / analyser house (GRP)

Walk-in GRP analyser house on a steel skid with a checker-plate floor. It has outward-opening doors at both ends (when wide enough), manual call points by the doors, an external shutdown panel, a pressurising ventilation intake stack with rain hood and fan, and a smoke detector inside. Stainless sample conditioning panels (filters, regulators with gauges, rotameters, ball valves, bulkhead tubing) sit under a front roof canopy. A chained gas-cylinder rack with regulators and pigtails, an Ex wall-mounted AC unit, ventilation louvres, MCT cable entry, gas detector, beacons, door light and signage are included. `doorOpen` opens the door to show the analyser cabinets inside.

- **Standards:** IEC 61285, EEMUA 138, IEC 60079-2 / -13, ISO 10297
- **Model size:** 4.75 × 4.48 × 5.14 m (length × width × height) at the starting settings
- **P&ID tag:** B, AT, AE, AIT
- **Page:** https://decktwin.com/components/analyser-shelter

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "analyser-shelter",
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
| `length` | `number (m)` | `3.6` | 2.4 to 8 |
| `width` | `number (m)` | `2.5` | 1.8 to 4 |
| `height` | `number (m)` | `3` | 2.7 to 4 |
| `panels` | `number` | `2` | 0 to 4 |
| `bottles` | `number` | `4` | 0 to 8 |
| `doorOpen` | `boolean` | `false` |  |
| `tag` | `string` | `"AH-3001"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Building rectangle with doors at each end on the layout. On the P&ID the analysers inside (AT / AE bubbles) are often drawn within a dashed boundary marked "analyser house" with sample and return lines to the process.

tag B · ISA AT · ISA AE · ISA AIT · Layout plan convention (plot plan / equipment layout) + ISA 5.1 analyser bubbles

Look for sample lines (small-bore, often with a sample cooler) running to a boundary that contains several AT bubbles. A building with no analysers is an E-house or LER.

Analyser house datasheet (IEC 61285 / EEMUA 138) fields and the props they set:

| Field | Prop |
| --- | --- |
| Length | `length` |
| Width | `width` |
| Height | `height` |
| Analyser panels | `panels` |
| Calibration gas bottles | `bottles` |
| Tag number | `tag` |

## Questions

### What is an analyzer shelter?

An analyzer shelter, or analyser house, is a walk-in building that holds online process analysers such as gas chromatographs, with their sample systems and utilities. Technicians work on the analysers from inside, out of the weather. Its safety is covered by IEC 61285, Safety of analyser houses. This model is a GRP house on a steel skid, sized by `length`, `width` and `height`.

### What is the difference between an analyzer shelter, house and cabinet?

An analyser cabinet is a small housing for one or a few analysers, serviced from outside. An analyser shelter has one or more sides open to the air, and is serviced from inside. An analyser house is fully enclosed with natural or forced ventilation. The words are often mixed up. This model is called a shelter but is a fully enclosed house.

### How is an analyser house kept safe?

Analysers bring process gas inside, so the house is ventilated or pressurised with air drawn from a safe place, to IEC 60079-2 and IEC 60079-13. This one has an intake stack with fan, a gas detector, a smoke detector, manual call points by the doors and an external shutdown panel. Gas cylinders stand outside against one end wall in a chained rack, set by `bottles`.

### What is outside under the canopy?

Sample conditioning panels with filters, regulators, rotameters and valves that prepare the process sample before it reaches the analysers. `panels` sets how many, and `doorOpen` opens the door to show the analyser cabinets inside.

## Typical suppliers

Intertec · Yokogawa. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact

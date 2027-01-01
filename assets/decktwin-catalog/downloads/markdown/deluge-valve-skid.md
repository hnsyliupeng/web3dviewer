# Deluge valve skid

Deluge valve set in firewater red, with a clapper/diaphragm-type deluge valve and bolted cover between locked-open OS&Y isolation valves. The trim comprises a priming line with ball valve, strainer, restriction orifice and check valve; water-supply and priming-chamber gauges; solenoid release and manual release to a tundish; an alarm line with pressure switch, alarm test valve and automatic drain; a main drain; and a system drain/test valve. The end connections are flanged, and the set sits on a UPN skid with U-bolted supports.

- **Standards:** NFPA 15, EN 12259-9, ASME B16.5, ASME B16.10
- **Model size:** 2.55 × 0.90 × 1.79 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 6, Class 150
- **P&ID tag:** DV, XV, XY, PSL
- **Page:** https://decktwin.com/components/deluge-valve-skid

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "deluge-valve-skid",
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
| `nps` | `number (NPS, in)` | `6` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `isolation` | `boolean` | `true` |  |
| `frame` | `boolean` | `true` |  |
| `tag` | `string` | `"DV-1101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Firewater inlet | -1.175, 0.918, 0.000 | -1, 0, 0 | 6" | 150 |
| `outlet` | Deluge outlet | 1.175, 0.918, 0.000 | 1, 0, 0 | 6" | 150 |

## P&ID

On the firewater P&ID: a deluge valve (valve body with a solenoid release box, tagged DV / XV) between two locked-open (LO) isolation valves, feeding a dry deluge pipe network drawn to the nozzles; often inside a dashed skid boundary.

tag DV · ISA XV · ISA XY · ISA PSL · ISO 10628-2 valves + NFPA 15 / NFPA 170 deluge convention

Look for the firewater (FW) line, the LO marks and the dry pipe downstream. A plain ESDV on a process line is esd-valve. Some legends draw the deluge valve as a check-valve body with a clapper. ISA codes here: XY = solenoid; PSL = trip.

Deluge valve datasheet (NFPA 15 / EN 12259-9) fields and the props they set:

| Field | Prop |
| --- | --- |
| Size | `nps` |
| Pressure class | `rating` |
| Isolation valves | `isolation` |
| Skid frame | `frame` |
| Tag number | `tag` |

## Questions

### What is a deluge valve?

A deluge valve is a normally closed valve that holds firewater back from a dry network of open nozzles. When the fire and gas system confirms a fire, or someone pulls the manual release, it opens and every nozzle in the zone discharges at once. Water spray deluge systems are designed to NFPA 15, and deluge valve assemblies are tested to EN 12259-9.

### How does the valve open?

Water in the priming chamber, fed through the priming line, holds the clapper or diaphragm shut. The solenoid release or the manual release vents that chamber, and supply pressure then opens the valve. Water entering the alarm line operates the pressure switch, which tells the control system the zone has flowed.

### How is a deluge valve shown on a P&ID?

Usually as a valve drawn filled (normally closed) on the firewater line, with a trip actuator such as a solenoid box on top and DV or the zone number beside it. The pipework after it is dry and leads to the nozzles. See the [deluge valve P&ID symbol](https://decktwin.com/symbols/fg-deluge-valve).

### What sizes does the model cover?

`nps` sets the valve size from 3 to 12 inches and `rating` sets ASME Class 150 or 300 flanges. `isolation` adds the locked-open OS&Y isolation valves and `frame` the skid. Downstream, the water reaches [deluge nozzles](https://decktwin.com/components/deluge-nozzle).

## Typical suppliers

Johnson Controls (Tyco) · Viking · HD Fire. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact

# Supervisor desk / meeting table

Shift supervisor desk or pedestal meeting table. The desk has a compact-laminate top, side and modesty panels, a drawer pedestal, up to three monitors on stands, a keyboard, phone and document tray, and a chair on the +Z side. The meeting table has chairs round it. Monitors show procedural sample pages (ESD status, alarm list, KPIs); pass `screens` for live content.

- **Standards:** EN 527-1
- **Model size:** 1.80 × 1.57 × 1.39 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/desk

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "desk",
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
| `layout` | `"supervisor" \| "meeting"` | `"supervisor"` |  |
| `width` | `number (m)` | `1.8` | 1 to 6 |
| `depth` | `number (m)` | `0.9` | 0.6 to 2 |
| `monitors` | `number` | `2` | 0 to 3 |
| `seats` | `number` | `6` | 2 to 16 |
| `chairs` | `boolean` | `true` |  |
| `tag` | `string` | `"SUPERVISOR"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Plan view: a rectangle (desk or table) with monitors drawn as thick lines along the back edge and chairs as circles or seat shapes around it.

Layout plan convention (architectural / control room layout, ISO 11064) (furniture)

A curved or angled run of desks with many monitors is a control-console.

Furniture schedule (EN 527-1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Layout | `layout` |
| Width | `width` |
| Depth | `depth` |
| Monitors | `monitors` |
| Seats | `seats` |
| Tag number | `tag` |

## Questions

### What is a control room supervisor desk?

It is the desk for the shift supervisor in a control room. It usually sits behind or beside the operator [control consoles](https://decktwin.com/components/control-console), where the supervisor can see the operators and the [video wall](https://decktwin.com/components/video-wall) without getting in their way. `layout: supervisor` gives the desk with a drawer pedestal, monitors, keyboard, phone and document tray.

### How many screens does it have?

`monitors` sets zero to three monitors on stands. They show sample pages such as ESD status, an alarm list and KPIs, and you can pass `screens` to show live content instead.

### Can it be a meeting table?

Yes. `layout: meeting` gives a pedestal meeting table with chairs round it, for shift handovers and permit meetings. `seats` sets the number of chairs and `chairs` turns them on or off. `width` and `depth` size the top. For a full control room seat, see the [operator chair](https://decktwin.com/components/operator-chair).

### Which standards apply?

The table follows EN 527-1 office table dimensions. The wider control room layout, including where the supervisor sits, is usually designed to the ISO 11064 series on ergonomic design of control centres.

## Typical suppliers

Winsted · Vertiv Knürr. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact

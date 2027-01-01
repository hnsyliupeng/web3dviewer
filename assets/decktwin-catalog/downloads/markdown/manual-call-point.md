# Manual call point

Ex d manual alarm call point with a break-glass window, hinged lift flap, key-operated test facility, captive cover screws and status LED. It has one gland and two stopping plugs. `kind: fire` gives the red fire-alarm point with an ISO 7010 sign, and `kind: esd` gives the yellow emergency-shutdown station with a hazard-bordered sign. It mounts on a stanchion or wall at 1.4 m.

- **Standards:** EN 54-11, ISO 7010, IEC 60079-1
- **Model size:** 0.37 × 0.27 × 1.69 m (length × width × height) at the starting settings
- **P&ID tag:** MAC, MCP, ESD PB, HS, HAS
- **Page:** https://decktwin.com/components/manual-call-point

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "manual-call-point",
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
| `kind` | `"fire" \| "esd"` | `"fire"` |  |
| `mount` | `"pole" \| "wall"` | `"pole"` |  |
| `height` | `number (m)` | `1.4` | 0.8 to 2 |
| `sign` | `boolean` | `true` |  |
| `tag` | `string` | `"MAC-201"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

A square with a filled circle (or a small square) in the middle, at the call point position on escape routes and exits, labelled MAC / MCP; ESD push-buttons use the same box marked ESD or with a different fill.

tag MAC · tag MCP · tag ESD PB · ISA HS · ISA HAS · F&G layout convention (NFPA 170 / ISO 7240-style plan symbols; legends vary by company); EN 54-11, ISO 7010 sign

NFPA-style US legends draw the pull station as a square with F or a hand. On P&IDs and C&E charts a manual call point is an HS bubble feeding the F&G logic.

Manual call point datasheet (EN 54-11) fields and the props they set:

| Field | Prop |
| --- | --- |
| Type | `kind` |
| Mounting | `mount` |
| Mounting height | `height` |
| ISO 7010 sign | `sign` |
| Tag number | `tag` |

## Questions

### What is a manual call point?

A manual call point (MCP or MAC) lets a person who finds a fire raise the alarm by hand. Call points are tested to EN 54-11 or its ISO counterpart, ISO 7240-11. Both define Type A (direct, single action) and Type B (indirect, a second action is needed). This model has a break-glass window under a hinged lift flap, a test key and a status LED.

### What is an ATEX or Zone 2 manual call point?

It is a call point certified for use where flammable gas may be present. Zone 0 has gas present continuously or for long periods, Zone 1 is likely to have it in normal operation, and Zone 2 is not likely to, and only for a short time if it does. Zone 1 needs ATEX category 2G (EPL Gb) equipment or better, and Zone 2 accepts category 3G or better, so a Zone 1 call point can also be used in Zone 2. Hazardous-area call points are usually flameproof (Ex d) or intrinsically safe (Ex i). This model is an Ex d housing.

### How do you read the Ex marking?

Take `II 2G Ex db IIC T6 Gb` as an example. II is surface industry, 2G is the ATEX category for gas in Zone 1, Ex db is flameproof, IIC is the gas group that includes hydrogen and acetylene, T6 limits the surface temperature to 85 °C, and Gb is the equipment protection level. The certificate also gives the allowed ambient temperature range and any special conditions.

### What is the difference between a fire call point and an ESD push button?

`kind: fire` gives the red fire-alarm call point with its ISO 7010 sign, which signals the [fire and gas panel](https://decktwin.com/components/fire-alarm-panel). `kind: esd` gives the yellow emergency shutdown station, which trips the shutdown system instead of raising a fire alarm. `height` sets the mounting height, 1.4 m by default.

## Typical suppliers

Eaton MEDC · E2S · Kidde-Fenwal · Johnson Controls (Tyco) · Salwico. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact

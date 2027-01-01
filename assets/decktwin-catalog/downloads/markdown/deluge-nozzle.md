# Deluge nozzle / sprinkler head

Water-spray discharge head, a few centimetres across, screwed by its ½" NPT thread into a reducing coupling on a short threaded drop nipple. Port A is the top face of the forged coupling where the branch pipe screws in. kind mv is an open medium-velocity nozzle: a brass body with a wrench hex and an open orifice, a two-arm frame, a splitter cone and a toothed deflector. hv is a high-velocity conical nozzle with a swirl vane; sprinkler is a pendent glass-bulb sprinkler whose bulb colour follows temperature; water-mist is a stainless head with nine micro-nozzles. cap adds a blow-off dust cap on a lanyard, and spray draws the discharge cone at angle. connection flanged puts the head on a weld-neck flanged drop instead. Use kind, not type (reserved by Object3D).

- **Standards:** NFPA 15, NFPA 13, EN 12259-1, ISO 6182-1, ASME B16.11, ASME B16.5
- **Model size:** 0.05 × 0.05 × 0.19 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 1, Class 150
- **P&ID tag:** NZ
- **Page:** https://decktwin.com/components/deluge-nozzle

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "deluge-nozzle",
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
| `kind` | `"mv" \| "hv" \| "sprinkler" \| "water-mist"` | `"mv"` |  |
| `connection` | `"threaded" \| "flanged"` | `"threaded"` |  |
| `nps` | `number (NPS, in)` | `1` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `drop` | `number (m)` | `0.14` | 0.1 to 1 |
| `angle` | `number (°)` | `110` | 30 to 180 |
| `temperature` | `number (°C)` | `68` | 57 to 182 |
| `cap` | `boolean` | `false` |  |
| `spray` | `boolean` | `false` |  |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Inlet | 0.000, 0.140, 0.000 | 0, 1, 0 | 1" | 150 |

## P&ID

On deluge layouts and isometrics: a short drop from the deluge pipe ending in a nozzle (small open cone or triangle) with its spray pattern; closed sprinkler heads are a circle with a dot. The nozzle type and K-factor are tabulated.

tag NZ · Fire-protection layout / isometric convention (NFPA 15 / NFPA 13)

Open nozzle (no bulb) = deluge; a sprinkler head (bulb) is drawn as a filled circle or circle with a dot. On P&IDs a deluge network is one line after the deluge valve with "nozzles" noted.

Water-spray nozzle schedule (NFPA 15 / NFPA 13) fields and the props they set:

| Field | Prop |
| --- | --- |
| Head type | `kind` |
| Connection size | `nps` |
| Pressure class | `rating` |
| Drop length | `drop` |
| Spray angle | `angle` |
| Bulb temperature rating | `temperature` |
| Tag number | `tag` |

## Questions

### What is a deluge nozzle?

A deluge nozzle is an open water-spray nozzle with no plug or heat-sensitive element. The pipework to it is dry until the [deluge valve](https://decktwin.com/components/deluge-valve-skid) opens, and then every nozzle in the zone sprays at once. These water spray fixed systems are designed to [NFPA 15](https://decktwin.com/standards/nfpa-15). `kind: mv` and `kind: hv` draw the two common open nozzles.

### How is a deluge nozzle different from a sprinkler head?

A sprinkler head is closed by a glass bulb or fusible link, and each head opens on its own when it gets hot enough. Sprinkler systems are designed to NFPA 13. NFPA 15 nozzles are usually open, although some are fitted with a bulb or link. `kind: sprinkler` draws a closed pendent glass-bulb sprinkler, and `temperature` sets its bulb rating.

### What is the K-factor?

The K-factor links flow to pressure: q = K√p, with q in US gpm and p in psi. In metric units K is in L/min/bar½, so K 5.6 is about K 80. Spray nozzles usually have smaller K-factors than sprinklers, which range from 1.4 to 33.6 with 5.6 the most common. The nozzle, its K-factor and its spray angle are chosen by hydraulic calculation to give the required water density. `angle` sets the spray cone in the model.

### What is the difference between medium- and high-velocity nozzles?

A medium-velocity (`mv`) nozzle has a deflector on a frame and wets surfaces with a wide spray, mainly to cool exposed equipment and stop fire spread. A high-velocity (`hv`) nozzle has a swirl vane behind an open orifice and throws a tight, fast cone to control or put out the fire.

## Typical suppliers

Tyco · Reliable · Marioff (HI-FOG). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact

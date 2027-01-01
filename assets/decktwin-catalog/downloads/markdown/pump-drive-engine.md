# Diesel engine V12 to V20 (pump drive / GenDrive)

High-speed 90° V diesel engine supplied without a generator, for driving a pump or an alternator. It is finished in gloss red paint with chrome rocker covers. The charge-air cooler sits across the flywheel end with its gridded casing, bolted side headers and V-shaped inlet duct. Two water-cooled turbochargers sit above the vee. Each bank has one rocker cover per cylinder, a high-pressure fuel line with a jumper to every head, the injector leads, a ribbed charge-air manifold and an air shut-off flap, which the maker lists as an option. The free end carries the coolant header and pumps, oil filter, gauges, two oil centrifuges and the vibration damper. The engine stands on resilient mounts over plate-girder rails. `cylinders` sets 12, 16 or 20 cylinders and the length that goes with them, `exhaust` turns the outlets level or up, and turning `flywheelCover` off shows the flywheel in its SAE 00 housing.

- **Standards:** ISO 3046, ASME B16.5
- **Model size:** 3.14 × 1.62 × 2.21 m (length × width × height) at the starting settings
- **Connections:** 10 ports, NPS 1 to 8, Class 150
- **P&ID tag:** D, DE, EN
- **Page:** https://decktwin.com/components/pump-drive-engine

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "pump-drive-engine",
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
| `cylinders` | `12 \| 16 \| 20` | `16` |  |
| `exhaust` | `"horizontal" \| "vertical"` | `"horizontal"` |  |
| `covers` | `"chrome" \| "painted"` | `"chrome"` |  |
| `flywheelCover` | `boolean` | `true` |  |
| `rails` | `boolean` | `true` |  |
| `color` | `string` | `"#b40b07"` |  |
| `running` | `boolean` | `false` |  |
| `tag` | `string` | `"D-101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `exhaust-a` | Exhaust outlet A | 0.627, 1.925, 0.285 | 1, 0, 0 | 8" | 150 |
| `air-a` | Air inlet A | -0.172, 2.190, 0.285 | 0, 1, 0 | 8" | 150 |
| `exhaust-b` | Exhaust outlet B | 0.627, 1.925, -0.285 | 1, 0, 0 | 8" | 150 |
| `air-b` | Air inlet B | -0.172, 2.190, -0.285 | 0, 1, 0 | 8" | 150 |
| `ht-in` | HT coolant inlet | -1.500, 0.925, -0.420 | -1, 0, 0 | 6" | 150 |
| `ht-out` | HT coolant outlet | -1.500, 1.695, -0.420 | -1, 0, 0 | 6" | 150 |
| `lt-in` | LT coolant inlet | -1.500, 0.925, 0.380 | -1, 0, 0 | 4" | 150 |
| `lt-out` | LT coolant outlet | -1.500, 1.695, -0.120 | -1, 0, 0 | 4" | 150 |
| `fuel` | Fuel supply | -0.415, 0.625, 0.740 | 0, 0, 1 | 1" | 150 |
| `fuel-return` | Fuel return | -0.255, 0.625, 0.740 | 0, 0, 1 | 1" | 150 |

## P&ID

Rectangle marked D or DE with a shaft line leaving one end. Fuel, coolant, combustion air and exhaust lines join it where the drawing shows the engine auxiliaries.

tag D · tag DE · tag EN · Layout and P&ID convention

Use this when the engine is its own item. DE coupled to G is a diesel-generator, and DE coupled to a firewater pump is a diesel-firewater-pump.

Engine datasheet (ISO 3046 ratings) fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of cylinders | `cylinders` |
| Exhaust outlet direction | `exhaust` |
| Tag number | `tag` |

## Questions

### What is a pump drive or GenDrive engine?

Pump drive and GenDrive engines are diesel engines supplied on their own, to be coupled to another machine. A GenDrive engine goes into a generator set, usually one built by another company. A pump drive engine powers a pump, directly or through an electric or hydraulic drive. This model is a 90° V engine of the size used for both jobs on oil and gas sites.

### Which engine is the model based on?

The mtu Series 4000 GenDrive engine for the oil and gas industry, made by Rolls-Royce. The overall layout was drawn from the maker's data sheet (3232511) and a photograph of the engine on an exhibition stand. Connection sizes, small fittings and the rails are typical. The model is not the maker's CAD, carries no logos, and is not endorsed by Rolls-Royce. Use the maker's installation drawing for design work.

### How big is it and what does it weigh?

The data sheet gives these approximate sizes (length x width x height) and dry masses. 12V: 2530 x 1590 x 2065 mm, 7300 kg. 16V: 3000 x 1590 x 2065 mm, 8800 kg. 20V: 3470 x 1590 x 2065 mm, 10680 kg. On the sheet's drawing the charge-air cooler reaches a little past the end of the length dimension, and the model does the same. The model is about 30 mm wider and 16 mm taller than the sheet, and its height includes the rails when they are shown.

### What are the rated powers?

These are the data sheet's figures for the 12V, 16V and 20V. At 1800 rpm (P83), continuous power is 1455, 1940 and 2425 kW. Prime power at the same speed is 1680, 2240 and 2800 kW. At 1500 rpm (P63), continuous power is 1350, 1800 and 2245 kW, and prime power is 1560, 2080 and 2600 kW. Prime power is for variable load with a load factor below 75%. Ratings follow ISO 3046. Bore and stroke are 170 x 210 mm, 4.77 litres per cylinder.

### Where are the connections?

The air inlets point up. The exhaust outlets point towards the flywheel. The data sheet lists vertical outlets as standard and horizontal as an option, so set `exhaust` to `vertical` for the standard arrangement. High-temperature (HT) coolant cools the engine jacket and low-temperature (LT) coolant cools the charge air. Both circuits have their inlet and outlet flanges at the free end. Fuel supply and return are on the side with the white oil centrifuges, below the charge-air manifold.

### Engine only, generator set or fire pump?

Use this model where the engine is a separate item. For a complete set with alternator, radiator and silencer, use the [diesel generator set](https://decktwin.com/components/diesel-generator). For firewater, use the [diesel firewater pump](https://decktwin.com/components/diesel-firewater-pump).

## Read more

- [mtu Series 4000 oil and gas GenDrive data sheet (PDF)](https://www.mtu-solutions.com/content/dam/mtu/products/oil---gas-onshore/mtu-series-4000/3232511_MTU_OG_spec_4000P-03.pdf/_jcr_content/renditions/original./3232511_MTU_OG_spec_4000P-03.pdf): Ratings, dimensions, masses and scope of supply. The source for the figures on this page.
- [mtu oil and gas product list](https://www.mtu-solutions.com/eu/en/products/oil-and-gas-products-list.html): Frac, mechanical drive and GenDrive engines, and generator sets.
- [mtu GenDrive engines](https://www.mtu-solutions.com/eu/en/applications/power-generation/power-generation-products/gen-drive-engines.html): The wider GenDrive range for diesel generator sets.
- [How does common rail injection work?](https://www.mtu-solutions.com/eu/en/stories/technology/research-development/how-does-common-rail-injection-work.html): The maker explains the high-pressure fuel system.
- [Staying cool](https://www.mtu-solutions.com/eu/en/stories/technology/research-development/staying-cool.html): High and low temperature coolant circuits on an mtu engine.
- [Fire pump on the Gjøa platform](https://www.mtu-solutions.com/eu/en/casestudies/comercialmarine/fire_extinguisher_pump_on_norwegian_oil_platform_driven_by_mtu_engines.html): Four 20V 4000 P83 engines, 2800 kW each, in diesel-electric firewater pump sets.
- [SAE J617, engine flywheel housings](https://saemobilus.sae.org/standards/j617_202009-engine-flywheel-housing-mating-transmission-housing-flanges): The standard behind the SAE 00 housing size.

## Typical suppliers

mtu (Rolls-Royce Power Systems). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact

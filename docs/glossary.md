# Glossary

Terms of the ubiquitous language used in the code and the interface. The full glossary is in the project report.

| Term | Meaning |
|:--|:--|
| Carrier | Independent driver or small fleet owner who offers free cargo space on a return trip |
| Merchant | Owner of a micro, small or medium business that needs to ship goods |
| Return route | Trip back with free capacity published by a carrier |
| Freight request | Request published by a merchant to move goods from an origin to a destination |
| Match proposal | Offer that links a freight request with a return route, with a negotiated rate |
| Shipment | Goods being moved once a proposal is accepted |
| Incident | Problem reported during a shipment, resolved within 48 hours |
| Deviation alert | Alert raised when the vehicle moves more than 2 km away from the planned route |
| Delivery radius | Distance of 1 km around the destination that allows confirming delivery |
| Receipt | Boleta or factura issued for a payment, with 18% IGV |
| Plan | Free or Pro subscription of a user |
| Rating | Score and tags given after a delivery to build reputation |
| Money, Address, GeoLocation | Value objects of the shared kernel |

## Bounded contexts

`iam`, `matchmaking`, `execution`, `billing`, `reputation` and `shared`, described in [folder-structure.md](folder-structure.md).

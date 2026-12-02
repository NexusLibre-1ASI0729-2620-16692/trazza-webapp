# Fake API

The repository includes a fake REST API built with `json-server`. It lets you work on the interface without the Spring Boot web service.

## Files

| File | Purpose |
|:--|:--|
| `server/db.json` | Initial data for every resource |
| `server/routes.json` | Rewrites `/api/v1/*` to `/$1` |
| `server/start.sh` | Shell launcher for the fake API |

## Start it

```bash
npm run server
```

The command runs `json-server --watch server/db.json --routes server/routes.json --port 3000`. Resources are available under `http://localhost:3000/api/v1`.

## Resources

| Resource | Path |
|:--|:--|
| Users | `/users` |
| Carrier profiles | `/carrier-profiles` |
| Merchant profiles | `/merchant-profiles` |
| Return routes | `/return-routes` |
| Freight requests | `/freight-requests` |
| Match proposals | `/match-proposals` |
| Shipments | `/shipments` |
| Payment transactions | `/payment-transactions` |
| Receipts | `/receipts` |
| Ratings | `/ratings` |

## Pointing the application to it

The development environment file defines `platformProviderApiBaseUrl`. Set it locally to `http://localhost:3000/api/v1` to use the fake API, and do not commit that change.

## Restoring the data

`json-server` writes changes back to `server/db.json`. To restore the initial data, discard the changes:

```bash
git checkout server/db.json
```

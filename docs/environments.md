# Environments

The application has two environment files in `src/environments/`.

| File | Used when | `production` |
|:--|:--|:--|
| `environment.ts` | Production build | `true` |
| `environment.development.ts` | Development build | `false` |

`angular.json` replaces `environment.ts` with `environment.development.ts` in the development configuration.

## Properties

| Property | Meaning |
|:--|:--|
| `platformProviderApiBaseUrl` | Base URL of the REST API, including `/api/v1` |
| `authenticationEndpointPath` | Path of the authentication resource |
| `platformProviderUsersEndpointPath` | Path of the users resource |
| `platformProviderCarrierProfilesEndpointPath` | Path of the carrier profiles resource |
| `platformProviderMerchantProfilesEndpointPath` | Path of the merchant profiles resource |
| `platformProviderReturnRoutesEndpointPath` | Path of the return routes resource |
| `platformProviderFreightRequestsEndpointPath` | Path of the freight requests resource |
| `platformProviderMatchProposalsEndpointPath` | Path of the match proposals resource |
| `platformProviderShipmentsEndpointPath` | Path of the shipments resource |
| `platformProviderPaymentTransactionsEndpointPath` | Path of the payment transactions resource |
| `platformProviderReceiptsEndpointPath` | Path of the receipts resource |
| `platformProviderRatingsEndpointPath` | Path of the ratings resource |
| `mapProviderEmbedBaseUrl` | OpenStreetMap embed URL |
| `mapProviderViewBaseUrl` | OpenStreetMap view URL |

## Rules

- Keep only public URLs and endpoint paths in these files.
- Never store secrets or credentials in environment files.
- When a new endpoint is added, add its path to both files.

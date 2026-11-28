# 16 · Sanity content model and demo inventory

Status: approved

## Goal
Create a Sanity model for Roam's existing Home/Search experience and the agreed Search Results and Stay Details fields. Deploy the local Studio schema and seed 30 fictional, realistic demo stays with shared hosts and policies, without duplicating seed records on reruns.

## Decisions
- Base the model on the current Home cards and Search rows. Results retain photo, name, location, rating/reviews, amenities, nightly price, and favorite, and add property type, sleeping capacity, and date match.
- Stay Details includes a photo gallery, full description, property facts, host/contact and response details, house rules and check-in/out, availability/date pricing, and location/map context.
- Use typed fields for hard constraints: property type, nightly rate, guest/room counts, pet allowance, amenity codes, location, and date ranges. Keep quiet/secluded language in descriptive fields on the property for semantic ranking; do not model quiet as a hard-filter attribute.
- Use `property`, `host`, and `stayPolicy` documents. Properties reference shared hosts and policy documents; descriptive property text stays on each property document so embeddings can see it.
- Seed a six-month demo availability window with date ranges and seasonal nightly rates. Dates are stored as date values; parsing and query parameterization remain application responsibilities.
- Seed 30 fictional stays: reuse the 18 existing demo fixtures and add 12, with six shared fictional hosts and three shared house-rules/arrival policy documents. Mark demo records explicitly and do not imply real availability or bookability.
- Use Sanity-generated document IDs and a stable `seedKey` field. The Sanity MCP seed workflow queries existing keys, creates only missing records, and never deletes or overwrites existing/editor-authored content. Publish only after validation.
- Generate descriptive stay copy through Sanity Agent Actions using a local authenticated `@sanity/client` call in no-write mode; write the approved results to Sanity through MCP. Keep `SANITY_WRITE_TOKEN` local-only and out of the app bundle/source control; keep only its variable name and `SANITY_SCHEMA_ID` in `.env.example`.
- The repo has a local Studio and no deployed schema. Keep it as the source of truth and deploy its schema with the local Sanity CLI; use Sanity MCP for seeding and content operations. Do not create a parallel MCP-managed schema.
- This task does not connect the existing screens to Sanity or change their demo behavior.

## Out of scope
- Connecting the Expo app to Sanity, implementing the not-yet-built Search Results/Stay Details screens, API routes, booking, real inventory, or real host contact data.
- Cancellation terms, fees, and other Details sections not selected in the screen-input round.
- Replacing or removing the local demo inventory and current Search UI.

## Steps
### 1. Define the local Studio model
Add typed `property`, `host`, and `stayPolicy` document schemas in `roam/schemaTypes/`. Include structured location and map data; numeric rates and capacity; typed property and amenity values; pet allowance; photo gallery; property-local descriptive text; check-in/out and shared policy references; and availability blocks/seasonal rates. Keep content-oriented schemas idiomatic to the existing Sanity version.

### 2. Prepare demo content and Agent Actions copy
Create a stable seed dataset for 30 fictional stays, using the existing 18 demo properties as the starting inventory and adding 12. Add six shared fictional hosts, three shared house-rules/arrival policy documents, per-document `seedKey` and demo markers, typed amenities/filters, date ranges for the six-month demo window, and image asset references. Add a direct `@sanity/client` dependency and a local-only Agent Actions generation script that produces descriptive property copy in no-write mode and stores the result in the seed data for MCP writes.

### 3. Deploy the schema and seed through the approved routes
From `roam/`, build the Studio and deploy its schema with `npx sanity schemas deploy`. Use Sanity MCP to verify the deployed types, upload/reference demo photos, query existing `seedKey`s, create missing hosts and policies, then create missing properties with references to the actual generated Sanity IDs. Validate and publish the seeded documents. Repeat the same MCP upsert pass and confirm it creates no duplicates or overwrites editor content.

### 4. Document the content contract
Replace the Studio starter README with the document model, typed-filter/semantic-text split, demo-only scope, and safe rerun procedure. Update the Content guidance in root `AGENTS.md` with the stable model and seed-key decisions.

## Verification
- `roam` Studio build succeeds; root Expo lint and TypeScript checks pass.
- Sanity reports deployed `property`, `host`, and `stayPolicy` types with the agreed fields.
- The production dataset contains exactly 30 seeded properties and the expected shared hosts/policies; each property resolves its host and policy references, has typed filter data, and has valid image references.
- A GROQ check confirms exact filters operate on typed values while quiet intent remains descriptive/semantic.
- Run the MCP seed procedure twice. The second pass creates zero documents, and counts and existing document revisions/content remain unchanged.

## AGENTS.md updates
In `Who owns what` → `Content`, record the `property`/`host`/`stayPolicy` relationships, typed hard-filter fields, property-local semantic description text, and stable-key demo seed behavior. Preserve the existing Sanity, embeddings, and fixture ownership rules.

# Angular Version and Project Structure

## Current versions

The committed dependency manifests target Angular 19.2:

| Component | Current version |
| --- | --- |
| Angular framework packages (`@angular/*`) | 19.2.25 |
| Angular CLI and build tooling | 19.2.27 |
| Angular CDK and Material | 19.2.19 |
| TypeScript | 5.8.3 |
| Zone.js | 0.15.1 |
| PrimeNG | 19.1.4 |
| `@ng-bootstrap/ng-bootstrap` | 18.0.0 |

The lockfile resolves Angular to 19.2.25 and the CLI to 19.2.27.

At the time this guide was prepared, the local environment reported Node.js
26.13.1 and npm 11.20.0. Angular CLI reports Node.js 26 as unsupported. The
project does not declare a Node `engines` range or include an `.nvmrc` /
`.node-version` pin. For Angular 19.2, use a supported Node.js line such as
Node 22; check Angular's [version compatibility table](https://angular.dev/reference/versions)
before choosing a specific patch release.

## Previous versions and dependency update

The parent of the stable-code update commit (`ff2195c`) used Angular 18.2.14,
Angular CLI/build tooling 18.2.21, TypeScript 5.4.5, and Zone.js 0.14.10.
That update moved the project to Angular 19.2 and also updated compatible
ecosystem dependencies:

- Angular framework packages: 18.2.14 -> 19.2.25
- Angular CLI/build tooling: 18.2.21 -> 19.2.27
- Angular CDK/Material: 18.2.14 -> 19.2.19
- AngularFire: 18.0.1 -> 19.2.0
- ng-bootstrap: 17.0.1 -> 18.0.0
- PrimeNG: 18.0.2 -> 19.1.4
- TypeScript: 5.4.5 -> 5.8.3
- Zone.js: 0.14.10 -> 0.15.1

The stable update also refreshed `package-lock.json` and marked NgModule-managed
components with `standalone: false`, preserving their existing module
declarations under Angular 19. This repository's README previously still
identified Angular CLI 16.2.16; that was stale scaffolding text, not the
dependency version in use.

The folder reorganization described below does not change Angular, Node.js, or
other dependency versions.

## Application folder structure

Application code is grouped by responsibility:

```text
src/app/
  core/
    authentication/       # app-wide authentication service
    guards/               # route guards and guard/storage services
    interceptors/         # HTTP interceptors
    services/             # app-wide services
  features/
    authentication/
    email-detail/
    dashboard/
    user-admin/
    payments/
    ...                   # other route-level features
  layout/
    components/sidebar/   # shared navigation shell
    layout.component.*    # authenticated application shell
    layout.module.ts
    layout-routing.module.ts
  shared/
    directive/
    modules/
    pipes/
    services/
```

### Changes made for the reorganization

- Moved route-level folders out of `layout/` and into `features/`, including
  dashboard, user administration, payments, authentication, and the other
  role-specific sections.
- Kept the authenticated shell and sidebar in `layout/`.
- Grouped authentication plumbing, guards, interceptors, and app-wide services
  in `core/`.
- Moved the root `SortPipe` into `shared/pipes/`.
- Updated lazy route imports, module/component imports, and Sass imports to use
  the new paths.
- Preserved the existing NgModule bootstrap and lazy-loaded feature modules.
  This was a file/folder organization change, not a standalone-component
  migration; `AppModule` remains the application root.

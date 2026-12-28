<h1>
  <img src="assets/lanventory-128x128.png" width="48" alt="LANnventory icon" />
  LANnventory
</h1>

LANnventory is a local-first, self-hosted network and infrastructure inventory application for home labs and trusted LANs. It discovers devices, tracks their presence and identity over time, inventories TCP services, helps identify unknown devices, and integrates read-only Proxmox VE VM/LXC inventory with optional scheduled synchronization. Its web interface is self-contained and does not require cloud services to render.

LANnventory is an independent project originally based on [WatchYourLAN by aceberg](https://github.com/aceberg/WatchYourLAN).

> [!IMPORTANT]
> LANnventory is still under active development. Features, configuration, packaging and upgrade instructions may continue to change during the beta period.

Current repository: [godlev/LANnventory](https://github.com/godlev/LANnventory)

Release documented here: [v0.1.0-beta.14](https://github.com/godlev/LANnventory/releases/tag/v0.1.0-beta.14), the approved Phase 38A final beta. See [Releases](https://github.com/godlev/LANnventory/releases) for publication status and experimental UAT builds.

The original WatchYourLAN scanning/backend foundation is preserved and credited. LANnventory adds a substantially expanded interface, persistent event model, device classification, configurable retention, migration hardening, safer configuration handling and other reliability improvements.

## LANnventory dashboard

![LANnventory dashboard](assets/image.png)

## Branding assets

Source icon and screenshot assets live in `assets/`. Runtime UI icons are served from `frontend/public/fs/public` during frontend development and from `backend/internal/web/public` in the embedded Go application.

## Highlights

### Modern local-first interface

- Compact responsive dashboard.
- Dark and light color modes.
- Local Open Sans fonts.
- Local Bootstrap Icons.
- Local Bootswatch themes.
- LANnventory favicon and navbar icon assets bundled locally.
- No automatic external UI asset requests after build.

### Home dashboard

- Summary cards for Total, Online, Offline, Known and Unknown devices.
- Shared filtering by interface, device type, recognition state, online state and search.
- Search across device information such as name and IP.
- Device Type filtering integrated with dashboard counts and recent event panels.
- Comfortable and Compact device-table views with sticky column headings; Compact keeps desktop device rows on one line.
- Linked Proxmox VM/LXC markers and active workload totals for hypervisors.
- Device names link to read-only Host details.
- Direct edit shortcut from the device table.

### Device management

- Persistent Known / Unknown classification.
- Persistent manual Device Type classification.
- Device Type icon picker.
- Current supported types include router, switch, access point, firewall, server, NAS, desktop, laptop, phone, tablet, TV, printer, camera, IoT, virtual machine, container, game console and other.
- Generic, network, system and hypervisor device profiles; managed inventory remains separate from discovered data.
- Host workspace with Inventory, Network and Activity navigation and progressive disclosure.
- Host page defaults to read mode.
- Explicit Host edit mode for editable properties.
- Wake-on-LAN and port-scan actions remain available where supported.


### Device identity and discovery

LANnventory keeps managed inventory separate from discovered network identity evidence.

- Retained IP/address history per MAC identity, including first/last observation timestamps.
- Reverse DNS, mDNS and SSDP discovery evidence is shown as discovered data rather than silently replacing managed Host fields.
- IP reuse is visible by showing other MAC identities historically observed on the same address.
- Explicit user-confirmed/rejected identity-correlation decisions do not destructively merge Host history.
- Locally administered MAC assessment helps distinguish randomized, virtual or manually assigned addresses from globally administered hardware addresses.

### Unknown device identification

- Guided **Help identify** workflow combines retained identity, service, address and Proxmox evidence.
- Explicit, cancellable Host-scoped checks refresh local names and probe a fixed set of common TCP services; opening the helper does not initiate probes.
- Explainable name/type suggestions with confidence and conflict handling; inconclusive evidence does not force a classification.
- No automatic changes to managed device name, type or Known state; users explicitly save and mark devices Known.

### Proxmox VE infrastructure inventory

- Read-only VM/LXC inventory via validated script snapshots or optional HTTPS Proxmox API integration.
- Workload interfaces, lifecycle, node provenance, hypervisor ancestry and workload-to-Host links.
- Exact, unambiguous MAC matching; weaker or conflicting evidence requires review, and manual links are preserved.
- Manual synchronization with Preview/Diff and explicit Apply; optional per-host automatic synchronization is disabled by default (15 minutes to 24 hours).
- Automatic apply is limited to complete, valid, conflict-free snapshots; unsafe results require review and failures preserve the last good inventory.
- Write-only API token secret and TLS verification by default. No Proxmox guest control operations and no fabricated LAN Hosts for imported workloads.

### Relationship Foundation

- Host Inventory includes manual directed Host-to-Host relationships: connected to, manages and depends on, with inverse labels.
- Bounded current-Host search, duplicate prevention, editable notes with compact click-to-expand display, and explicit deletion.
- Existing Proxmox ownership and workload matches appear as read-only source-owned relationships; manual relationships do not overwrite them.
- No inferred physical topology, automatic relationship discovery or graph visualization.
- Relationship assertions are included in logical export v6; logical export is not a full restore importer.

### Scanner health and settings

- Scanner health and diagnostics help distinguish scan failures from actual device state changes.
- Dedicated Settings sections for General, Network discovery, Diagnostics, Data & retention, Updates, Integrations and About.

### Services inventory

LANnventory can retain service observations without becoming a full monitoring platform.

- Persistent TCP service state per exact device address, protocol and port.
- First Detected, Last Detected, Last Checked and current open/closed state.
- Manual port scans persist only definitive observations; failed or indeterminate probes do not fabricate closures.
- Optional per-device scheduled service scans with configurable ports and intervals.
- Service-opened/service-closed Events are emitted only on real state transitions.
- Common-port service hints are labels only; LANnventory does not claim protocol fingerprinting.

### Presence

Presence is sampled online/offline visibility over time.

- Search by device name, IP and other shared host fields.
- Filter by interface, device type, recognition and current status.
- Day/night visualization.
- Hour and day timeline boundaries.
- Configurable Presence retention.
- Presence data remains separate from discrete Events.

### Events

Events record meaningful state transitions and device changes instead of storing every scan as an event.

Current event types:

- `discovered`
- `online`
- `offline`
- `known`
- `unknown`
- `device-type-changed`
- `owner-changed`
- `location-changed`
- `notes-changed`
- `tags-changed`
- `pinned-changed`
- `service-opened`
- `service-closed`

Events features include:

- Unified Events explorer.
- Summary cards with event filtering.
- Ctrl/Cmd-click multi-select on event summary cards.
- Device filter.
- Event Type presets and custom multiple-event selections.
- Group By: Device, Event, Category, Device Type, IP, Interface and Day.
- Collapse All / Expand All for grouped results.
- Sticky Events table headings.
- Persistent reminder when Events filters/grouping are active.
- Device display preference: `Name + icon`, `Name only`, or `Icon only`.
- `Icon only` is the default for new/invalid preferences.
- Clickable device icons link to Host details when the Host still exists.
- Deleted-host connectivity events remain readable snapshots without stale links.
- Deterministic pagination ordering by event date and ID.

### Device lifecycle

LANnventory tracks scanner-observed device lifecycle separately from sampled Presence history.

- `FirstSeen` is the first scanner observation after lifecycle tracking is available.
- Upgraded installations may estimate `FirstSeen` from retained Events, retained Presence history or the current Host timestamp.
- `LastSeen` is updated only by successful scanner observations.
- Manual Host creation does not fabricate first/last seen timestamps.

### Home recent events

Home contains two independent recent-event streams:

- Connectivity
- Device Changes

These panels follow the currently filtered device set on Home.

## Retention model

LANnventory deliberately separates sampled Presence history from Events.

| Data | Retention behavior |
| --- | --- |
| Presence samples | Controlled by `TRIM_HIST` |
| `online` / `offline` Events | Controlled by `CONNECTIVITY_RETENTION` |
| Device-change Events, including metadata-change Events | Retained while the device record exists |

If `CONNECTIVITY_RETENTION` is absent from an older configuration, LANnventory falls back to the existing `TRIM_HIST` value for backward compatibility.

Retention can be configured from **Settings → Data retention** without restarting network scanning.

## Reliability and migration work

Recent release-readiness work includes:

- Non-destructive migration tests against a legacy WatchYourLAN SQLite schema.
- Additive migration for Device Type, Events, inventory metadata and lifecycle storage.
- Idempotent database reopen/migration validation.
- Failed scans do not create false offline state changes or false offline Events.
- Repeated scans do not create duplicate transition Events.
- Event retention and Presence retention are tested independently.
- Missing Host IDs are rejected rather than becoming zero-value Hosts.
- Configuration updates are validated atomically before applying changes.
- Configuration access is synchronized for concurrent runtime readers/writers.
- Global database lifecycle/reconnect operations are mutex-guarded.
- Stored sensitive configuration values are no longer returned by `/api/config`.
- Secret settings are write-only in the Settings UI and can be kept, replaced or explicitly cleared.

### Remaining beta validation work

- PostgreSQL runtime integration testing is still required before PostgreSQL is treated as a fully validated deployment path.
- SQLite remains the primary packaging-validated database path.
- GitHub Packaging Check runs the backend race detector on Linux for every release candidate.

## Security and exposure

LANnventory does **not** currently provide built-in authentication.

> [!WARNING]
> Do not expose LANnventory directly to the public Internet. Use it on a trusted LAN, through a VPN, or behind an authenticated reverse proxy / SSO solution.

LANnventory exposes administrative operations such as device editing/deletion, scan/configuration actions, Wake-on-LAN and port scanning. Protect access accordingly.

Stored PostgreSQL, InfluxDB and Shoutrrr secret values are write-only in the web Settings interface and are redacted from `/api/config`. The local `config_v2.yaml` file still contains the real values and must be protected with normal filesystem permissions.

## Runtime requirements

LANnventory inherits the WatchYourLAN ARP discovery model.

- Linux is the intended runtime for real LAN scanning.
- `arp-scan` is required for real ARP discovery.
- Container deployments on Linux typically need host networking so `arp-scan` can see real LAN interfaces instead of only the Docker bridge network.
- Containerized scanning runs the `arp-scan` binary and requires raw-network privileges. The Compose example runs as root with `NET_RAW` and `NET_ADMIN` capabilities rather than `privileged: true`.
- Docker Desktop on Windows/macOS does not provide the same LAN host-network behavior as native Linux Docker and should not be treated as validated for real LAN scanning.
- The web UI/API normally listens on `0.0.0.0:8840` unless configured otherwise.

Starting the real backend starts network scanning. Use the safe frontend mock mode below when working on UI without touching the LAN.

## Safe development preview

The frontend includes a localhost-only in-memory mock API. It does not run `arp-scan`, scan the LAN, send Wake-on-LAN packets, send notifications, perform real port scans or write production data.

Terminal 1:

```sh
cd frontend
npm install
npm run mock:api
```

Terminal 2:

```sh
cd frontend
npm run dev:local
```

Open:

```text
http://127.0.0.1:5173
```

Vite proxies `/api` and `/fs` to the safe mock API on `127.0.0.1:8840` during development.

## Build from source

Frontend:

```sh
cd frontend
npm install
npm run build
npm audit
npm audit --omit=dev
```

Backend:

```sh
cd backend
go test ./...
go vet ./...
go build ./...
```

To run the real backend from source, provide an intentional data/config directory:

```sh
cd backend
go run ./cmd/LANnventory -d /path/to/dev-data
```

Real backend startup begins network scanning, so run it only where LAN scanning is intended and `arp-scan` is installed. The default data path remains inherited for compatibility.

## Installation status

LANnventory publishes beta release artifacts for review and testing, but does not yet advertise a stable Docker image.

Do **not** install `aceberg/watchyourlan` expecting LANnventory features; that image belongs to the upstream WatchYourLAN project.

Build the current development container image from this repository checkout:

```sh
docker build -t lannventory:dev .
```

The image is built from LANnventory source in this repository. It does not fetch or substitute an upstream WatchYourLAN binary.

### Proxmox VE LXC installer

LANnventory includes an official Proxmox VE installer for a Debian 13 unprivileged LXC:

```sh
bash -c "$(curl -fsSL https://raw.githubusercontent.com/godlev/LANnventory/main/proxmox/lannventory.sh)"
```

The installer downloads the pinned official `.deb` release package, detects Proxmox storage/template/bridge choices, prefers `vmbr0` when available, filters Proxmox per-guest firewall bridges, supports DHCP or static IPv4, seeds `IFACES: "eth0"`, and validates `/api/health`, `/api/version` and `arp-scan` availability. It does not build LANnventory from source and does not loosen LXC security by enabling privileged mode, nesting, AppArmor relaxation or broad capabilities.

See [proxmox/README.md](proxmox/README.md) for details.

### In-app software updates

Debian package installations can use **Settings → Updates** to select the **Stable** or **Beta** channel, check GitHub Releases and install a newer matching LANnventory `.deb` package.

For supported Debian-package/systemd installations, update monitoring is split into two choices:

- **Check automatically** checks every **6 hours**, **12 hours**, **24 hours** or **7 days**. If a newer release exists, LANnventory shows a persistent update reminder in the top navigation but does not install anything.
- **Install updates automatically** uses the same schedule and, when a compatible release is found, runs the same hardened installer used by the manual Update button. Automatic installation always implies automatic checks.

Changing either setting or the interval reschedules the next background check from that point in time. Navbar polling reads only LANnventory's cached local update state and does not itself contact GitHub.

The updater:

- selects only LANnventory releases from the configured channel
- requires a matching Debian architecture package and `checksums.txt`
- verifies the downloaded package SHA256 before installation
- creates a versioned recovery backup under `/var/lib/lannventory/update-backups`
- stops LANnventory before copying `/etc/watchyourlan` so SQLite/config data is backed up consistently
- installs through the Debian package manager
- restarts LANnventory and checks `/api/health` using the configured bind host and port
- persists actual update stages and recovery information across browser refreshes and the expected service restart
- verifies completion against the installed backend version
- preserves the recovery backup path if the update does not complete cleanly
- loads the curated summary from the selected release's versioned `docs/releases/<tag>.md` file and displays it inside LANnventory before offering a separate **View full release on GitHub** link

Automatic installation is intentionally limited to supported Debian-package/systemd installations for this beta. Other installation types can still be updated using their normal deployment method.

### Docker / Compose development install

The repository includes `docker-compose.yml` for local evaluation:

```sh
docker compose up --build
```

Before real scanning, edit `IFACES` in `docker-compose.yml` to match one or more real Linux host interfaces, for example `eth0 wlan0`.

Leaving `IFACES` empty keeps the container from invoking `arp-scan`; this is how CI runs its safe runtime smoke test.

The Compose service:

- builds `lannventory:dev` locally
- uses `network_mode: host`
- keeps the default web/API port at `8840`
- persists data in `/data/WatchYourLAN`
- adds `NET_RAW` and `NET_ADMIN`
- uses `restart: unless-stopped`
- health-checks `GET /api/health`

Because host networking is used, Compose `ports:` mappings are intentionally not used. `PORT` controls the host port that LANnventory binds.

The optional `docker-compose-auth.yml` keeps the inherited ForAuth-style example but builds LANnventory locally. Replace the example auth credentials before using that file.

### Persistent data

The default runtime data directory remains:

```text
/data/WatchYourLAN
```

This compatibility path is intentional. It preserves a realistic migration path for existing WatchYourLAN users and matches the current Go command default.

The canonical container image, container name and runtime binary are now `lannventory`, but the beta container still uses the legacy `/data/WatchYourLAN` mount point so existing WatchYourLAN data can be tested and upgraded without a destructive path move.

Inside that directory LANnventory creates or reads:

```text
config_v2.yaml
scan.db
scan.db-wal
scan.db-shm
```

SQLite stores Hosts, Known / Unknown state, Presence history, Events, inventory metadata, lifecycle observations and Device Type classifications in `scan.db` and its WAL side files. Mount or back up the entire data directory, not just `scan.db`.

### Clean first run

On an empty data directory, startup creates `config_v2.yaml`, opens SQLite at `scan.db`, migrates `now`, `history`, `events`, `host_metadata` and `host_lifecycle`, and serves the UI.

Automated tests validate this first-run and reopen path without starting scanner routines. The packaging CI also runs a safe container smoke test with empty scan sources, verifies `/api/health`, verifies the web UI response, and starts a second container with the same temporary SQLite volume to prove the data directory is reused.

### Upgrade from WatchYourLAN

For an existing SQLite WatchYourLAN installation:

1. Stop WatchYourLAN.
2. Back up the existing config directory, including `config_v2.yaml`.
3. Back up the existing SQLite data directory, including `scan.db`, `scan.db-wal` and `scan.db-shm` if present.
4. Verify the backup exists and can be copied elsewhere.
5. Start LANnventory against a copied data directory first when possible.
6. Let LANnventory run its additive startup migration.
7. Confirm Hosts, Known state and Presence history are visible before discarding the backup.

The current migration tests cover legacy SQLite tables and verify existing rows are preserved while `DEVICE_TYPE`, `events`, `host_metadata` and `host_lifecycle` are added.

For upstream Docker users, the compatible volume target remains:

```text
/data/WatchYourLAN
```

Do not simply switch from `aceberg/watchyourlan` to a future LANnventory image without a backup and a first run against copied data. No published stable LANnventory image is available yet; build this beta candidate locally from the repository checkout.

Rollback:

1. Stop LANnventory.
2. Restore the backed-up WatchYourLAN config/data directory.
3. Start the previous WatchYourLAN deployment.
4. Do not reuse a migrated database with an older upstream version unless you have verified that older version tolerates the additive schema.

### Container shutdown

The Go command handles SIGINT/SIGTERM, shuts down the HTTP server, signals background routines and closes the active database handle. An `arp-scan` subprocess already has a bounded timeout; in-flight scans may not stop until the subprocess exits or the container runtime terminates the process.

### PostgreSQL deployments

PostgreSQL configuration support is retained, but PostgreSQL runtime integration testing is still required before the first beta is declared fully validated for PostgreSQL deployments. SQLite is the primary packaging-validated path at this stage.

## Configuration

Configuration can be supplied through `config_v2.yaml`, the web Settings interface or environment variables. Config-file keys use lowercase equivalents of the environment variable names.

### General

| Variable | Description | Default |
| --- | --- | --- |
| `TZ` | Time zone used for timestamps. | |
| `HOST` | Listen address. | `0.0.0.0` |
| `PORT` | Web UI/API port. | `8840` |
| `THEME` | Bundled Bootswatch theme name. | `sand` |
| `COLOR` | Color mode: `dark` or `light`. | `dark` |
| `NODEPATH` | Legacy upstream compatibility setting. LANnventory UI assets are bundled locally. | |
| `SHOUTRRR_URL` | Shoutrrr notification URL. See [Shoutrrr documentation](https://shoutrrr.nickfedor.com/services/overview/). | |

### Scanning and database

| Variable | Description | Default |
| --- | --- | --- |
| `IFACES` | Interfaces to scan, separated by spaces. See the upstream [VLAN / ARP scan guide](https://github.com/aceberg/WatchYourLAN/blob/main/docs/VLAN_ARP_SCAN.md). | |
| `TIMEOUT` | Time between scans in seconds. | `120` |
| `ARP_ARGS` | Additional arguments passed to `arp-scan`. | |
| `ARP_STRS`, `ARP_STRS_JOINED` | Optional ARP result strings. See the upstream [VLAN / ARP scan guide](https://github.com/aceberg/WatchYourLAN/blob/main/docs/VLAN_ARP_SCAN.md). | |
| `LOG_LEVEL` | `debug`, `info`, `warn` or `error`. | `info` |
| `USE_DB` | Database backend: `sqlite` or `postgres`. | `sqlite` |
| `PG_CONNECT` | PostgreSQL connection string. Parameters: [lib/pq](https://pkg.go.dev/github.com/lib/pq#hdr-Connection_String_Parameters). | |

### Data retention

| Variable | Description | Default |
| --- | --- | --- |
| `TRIM_HIST` | Presence sample retention in hours. | `48` |
| `CONNECTIVITY_RETENTION` | `online` / `offline` Event retention in hours. Older configs without this key inherit `TRIM_HIST`. | `TRIM_HIST` |
| `HIST_IN_DB` | Deprecated upstream compatibility setting. History is stored in the database. | |

### InfluxDB2

| Variable | Description | Default |
| --- | --- | --- |
| `INFLUX_ENABLE` | Enable export to InfluxDB2. | `false` |
| `INFLUX_SKIP_TLS` | Skip TLS verification. | `false` |
| `INFLUX_ADDR` | InfluxDB2 server URL. | |
| `INFLUX_BUCKET` | InfluxDB2 bucket. | |
| `INFLUX_ORG` | InfluxDB2 organization. | |
| `INFLUX_TOKEN` | InfluxDB2 token. Stored value is write-only in the UI. | |

### Prometheus

| Variable | Description | Default |
| --- | --- | --- |
| `PROMETHEUS_ENABLE` | Enable the `/metrics` endpoint. | `false` |

## Local / offline UI assets

LANnventory's built web UI is self-contained.

The runtime serves local copies of:

- Bootstrap Icons
- Open Sans
- Bootswatch themes
- LANnventory favicon/navbar icons
- JavaScript and CSS application bundles

The browser does not need Internet access to render the interface. User-clicked external links to documentation, GitHub, Shoutrrr, package documentation or Revolut remain normal external navigation.

## API and integrations

- API notes: [docs/API.md](docs/API.md)
- Prometheus: enable `PROMETHEUS_ENABLE` and use `/metrics`.
- InfluxDB2: configure the InfluxDB settings above.
- Swagger metadata is branded for LANnventory, while inherited API compatibility remains intact.

Some integrations and packaging references may still exist only in upstream documentation. Treat them as upstream references unless explicitly updated for LANnventory.

## PostgreSQL status

The current code retains PostgreSQL support and LANnventory-added queries have been reviewed for portability, but an isolated real PostgreSQL runtime integration test is still required before LANnventory is declared fully validated for PostgreSQL deployments.

SQLite is currently the most extensively tested migration/runtime path in the project.

## Support development

If you find LANnventory useful and would like to support continued development:

[Support via Revolut](https://revolut.me/mirgeo)

## Upstream project and attribution

LANnventory is originally based on [WatchYourLAN by aceberg](https://github.com/aceberg/WatchYourLAN).

The project intentionally preserves upstream attribution, compatibility-sensitive paths and applicable licensing notices while evolving the user-facing product independently.

Thanks to:

- [WatchYourLAN by aceberg](https://github.com/aceberg/WatchYourLAN)
- [Bootstrap](https://getbootstrap.com/)
- [Bootswatch](https://bootswatch.com/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- Open Sans / Fontsource
- Go and JavaScript package authors listed in the dependency manifests

## Repository naming

The product and active repository are now branded **LANnventory** at `godlev/LANnventory`. The Go module is `github.com/godlev/LANnventory`.

The default data path remains `/data/WatchYourLAN` intentionally for migration compatibility with existing WatchYourLAN installations.

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { formatLastSeen } from "../src/functions/dateFormat.ts";
import { localDayUTCRange } from "../src/functions/historyDate.ts";

const root = resolve(import.meta.dirname, "..");
const read = (path) => readFileSync(resolve(root, path), "utf8");

const identity = read("src/components/HostPage/IdentityCard.tsx");
const correlation = read("src/components/HostPage/CorrelationPanel.tsx");
const hostActivity = read("src/components/HostPage/HostActivityCard.tsx");
const hostHistory = read("src/components/HostPage/HistCard.tsx");
const macHistory = read("src/components/MacHistory.tsx");
const historyApi = read("src/functions/api.ts");
const servicesCard = read("src/components/HostPage/ServicesCard.tsx");
const identificationCard = read("src/components/HostPage/IdentificationCard.tsx");
const mockApi = read("dev/mock-api.mjs");
const activityFeed = read("src/components/ActivityFeed.tsx");
const hostPage = read("src/pages/HostPage.tsx");
const relationshipsCard = read("src/components/HostPage/RelationshipsCard.tsx");
const hostCard = read("src/components/HostPage/HostCard.tsx");
const portScan = read("src/components/HostPage/Ping.tsx");
const deviceProfile = read("src/components/HostPage/DeviceProfileCard.tsx");
const proxmoxInventory = read("src/components/HostPage/ProxmoxInventoryCard.tsx");
const hostedWorkload = read("src/components/HostPage/HostedWorkloadCard.tsx");
const homeBody = read("src/pages/Body.tsx");
const homeCardHead = read("src/components/Body/CardHead.tsx");
const homeTableRow = read("src/components/Body/TableRow.tsx");
const homeSummary = read("src/components/Body/SummaryCards.tsx");
const appStyles = read("src/App.css");
const deviceTypes = read("src/functions/deviceTypes.ts");

function requireText(source, value, message) {
  if (!source.includes(value)) {
    throw new Error(message + " Missing: " + value);
  }
}

function forbidText(source, value, message) {
  if (source.includes(value)) {
    throw new Error(message + " Unexpected: " + value);
  }
}

requireText(identity, "Network identity", "Identity section title must describe the current device identity.");
requireText(identity, "This IP was also used by", "Shared IP wording must make the IP the grammatical subject.");
requireText(
  identity,
  "An IP address can be reused by different devices. This alone does not mean the MAC addresses belong to the same physical device.",
  "IP reuse warning must remain explicit.",
);
requireText(identity, '<MACObservation address={props.address.address}', "Historical MAC rows must retain explicit address context.");
forbidText(identity, "Also observed with", "Ambiguous shared-IP wording must not return.");

requireText(identity, "Current network identity", "Current identity observations must have visual priority.");
requireText(identity, '<details class="host-identity-history host-disclosure">', "Historical identity observations must use progressive disclosure.");
requireText(identity, "Previous addresses and names are historical observations.", "Identity history must explicitly distinguish history from current state.");
requireText(appStyles, ".host-identity-history", "Identity history must have dedicated secondary styling.");

requireText(correlation, "Possible identity matches", "Possible identity matches must remain separate from IP reuse history.");
requireText(correlation, "Shared IP history alone is not a same-device conclusion.", "Correlation must remain separate from address reuse.");
requireText(correlation, "Confirmed same-device identities", "Confirmed user decisions must use user-facing identity terminology.");
forbidText(correlation, "Read only projection", "Implementation-oriented correlation terminology must not be exposed to users.");
requireText(
  correlation,
  "No evidence currently suggests that another MAC belongs to this same physical device.",
  "Empty correlation state must not imply hidden same-device evidence.",
);

requireText(hostActivity, '{event.IP || "—"}', "Host Recent Events must use historical event.IP.");
requireText(hostActivity, '{event.Mac || "—"}', "Host Recent Events must use historical event.Mac.");
requireText(hostActivity, '<th scope="col">Event</th>', "Host Recent Events must expose Event column.");
requireText(hostActivity, '<th scope="col">IP</th>', "Host Recent Events must expose IP column.");
requireText(hostActivity, '<th scope="col">MAC</th>', "Host Recent Events must expose MAC column.");
requireText(hostActivity, '<th scope="col">When</th>', "Host Recent Events must expose When column.");
forbidText(hostActivity, 'href={"/host/"', "Host Recent Events must not link back to the same Host page.");
forbidText(hostActivity, "activityHostName", "Host Recent Events must not repeat the Host name.");

requireText(hostActivity, "Recent events could not be loaded.", "Host Recent Events must expose section-level API failures.");
requireText(hostActivity, "Retry", "Host Recent Events must offer a local retry action.");
requireText(hostActivity, 'class="host-section-error"', "Secondary Host section failure must not replace the whole Host page.");
requireText(appStyles, ".host-section-error", "Partial Host section errors must have dedicated styling.");

requireText(activityFeed, '<A href={"/host/" + event.HostID}', "Global Activity Host links must remain available.");

requireText(hostHistory, 'class="card wyl-panel host-history-panel host-history-disclosure host-disclosure"', "Presence history must be secondary progressive disclosure.");
requireText(hostHistory, '<Show when={expanded()}>', "Presence history content must load only after the user opens it.");
requireText(hostHistory, '>History</span>', "Presence history must be labelled as historical context.");
requireText(appStyles, ".host-history-disclosure", "Presence history disclosure must have dedicated styling.");
requireText(macHistory, "createEffect", "Presence history must refetch when Host/date inputs change.");
requireText(macHistory, "Presence history could not be loaded.", "Presence history must expose API failures.");
requireText(macHistory, "No presence data recorded for this date.", "Presence history must distinguish a valid empty day from an API failure.");
requireText(macHistory, "Retry", "Presence history must expose a local retry action.");
requireText(historyApi, 'params.set("from", range.from)', "Dated presence queries must send an explicit browser-local UTC range.");
requireText(historyApi, 'params.set("timeZone", range.timeZone)', "Dated presence queries must send browser timezone context.");
forbidText(hostHistory, 'setToday("");', "Presence date changes must not rely on forced unmount/remount behavior.");

requireText(servicesCard, "Current open services", "Services must prioritize current open state.");
requireText(servicesCard, "Manual service scan", "Manual port scanning must live with service inventory.");
requireText(servicesCard, '<Ping', "Services must own the manual scan workflow.");
requireText(portScan, "props.embedded", "Port scan must support embedded Services presentation.");
requireText(hostPage, 'type HostSection = "inventory" | "network" | "activity";', "Host secondary content must be divided into explicit local sections.");
requireText(hostPage, 'class="host-workspace"', "Device Overview, Host navigation, and active Host content must share one structural workspace shell.");
requireText(hostPage, '<RelationshipsCard host={currentHost()} active={activeSection() === "inventory"}', "Relationships must stay inside existing Inventory navigation and be inactive outside it.");
requireText(historyApi, "apiGetRelationshipGraph", "Frontend API must load read-only canonical relationship projections.");
requireText(historyApi, "apiSearchRelationshipTargets", "Frontend API must search only verified current Host targets.");
requireText(historyApi, "apiCreateManualRelationship", "Frontend API must use source-safe relationship creation.");
requireText(historyApi, "apiPatchManualRelationshipNote", "Frontend API must restrict manual edits to notes.");
requireText(historyApi, "apiDeleteManualRelationship", "Frontend API must permit explicit manual deletion.");
requireText(relationshipsCard, 'edge.owner === "relationship_assertions" && edge.provenance === "manual"', "Read-only Proxmox links must never expose generic delete/edit.");
requireText(relationshipsCard, "!edge.readOnly", "Relationship management must check the server's readOnly flag.");
requireText(relationshipsCard, "window.confirm", "Deleting manual relations must require explicit confirmation.");
requireText(relationshipsCard, "apiSearchRelationshipTargets(query, currentID, controller.signal)", "Target search must be cancellable and scoped to current Host.");
requireText(relationshipsCard, "controller?.abort()", "Target lookup must abort when input changes.");
requireText(relationshipsCard, "relationshipType()", "Manual relationship type must be explicitly selected.");
requireText(relationshipsCard, "reverse()", "Create must support an explicit direction.");
requireText(relationshipsCard, "graph()?.truncated", "Partial relationship graphs must be disclosed.");
requireText(relationshipsCard, 'class="card wyl-panel host-panel host-relationships-panel"', "Relationships must reuse the current Host card structure.");
requireText(appStyles, ".host-relationships-list", "Relationships must have compact, responsive styling.");
requireText(relationshipsCard, 'aria-expanded={expandedNoteID() === edge.id}', "Relationship notes must expose an accessible disclosure button.");
requireText(relationshipsCard, 'hidden={expandedNoteID() !== edge.id}', "Relationship notes must stay collapsed until requested.");
requireText(relationshipsCard, 'previous === edge.id ? "" : edge.id', "Clicking the note icon must toggle the selected note.");
requireText(relationshipsCard, 'setExpandedNoteID("");', "Expanded notes must reset when the Host context changes.");
forbidText(relationshipsCard, '<span title={edge.note} class="text-break">', "Notes must not occupy the inline relationship metadata.");
requireText(appStyles, ".host-relationship-note-content[hidden]", "Collapsed note content must not consume row space.");
requireText(appStyles, ".host-relationship-note-text", "Expanded note text must wrap within its own area.");
forbidText(relationshipsCard, "window.location.reload()", "Relationship failures must not force whole-page refresh.");

requireText(hostPage, 'class="host-section-nav"', "Host must expose visible local navigation instead of one long stack.");
requireText(hostPage, 'class="host-section-content"', "Selected Host content must be part of the same Host workspace as the navigation.");
requireText(hostPage, 'class="host-section-stack"', "Selected Host section cards must stack inside the shared workspace content area.");
forbidText(hostPage, "host-primary-shell", "Host layout must not return to the compensated primary-shell/tab-strip structure.");
forbidText(hostPage, "host-page-row", "Host layout must not rely on separate Bootstrap rows for overview and selected content widths.");
forbidText(hostPage, "host-primary-column", "Host navigation must not depend on Bootstrap column width compensation.");
requireText(hostCard, 'class="host-overview-summary-line"', "Host overview identity metadata must use the compact summary row.");
requireText(hostCard, ">Help identify</span>", "Unknown Device Overview must expose the Help identify entry point.");
requireText(hostCard, "when={!isKnown() && !_props.editMode}", "Help identify must only appear for Unknown devices outside managed edit mode.");
requireText(hostCard, 'aria-expanded={_props.identifyOpen === true}', "Help identify must expose expanded state for keyboard and assistive users.");
requireText(hostPage, "apiGetHostIdentification", "Host workspace must own the identification aggregate request.");
requireText(hostPage, "identificationRequestId", "Identification requests must ignore stale Host responses.");
requireText(hostPage, "identificationLoadController?.abort()", "Identification aggregate loads must be actively cancelled when superseded or closed.");
requireText(hostPage, "apiGetHostIdentification(hostID, controller.signal)", "Identification aggregate fetch must receive the active AbortSignal.");
requireText(hostPage, 'document.getElementById("host-identify-toggle")?.focus()', "Closing identification must return keyboard focus to its Host entry point.");
requireText(hostCard, 'id="host-identify-toggle"', "Host identification entry point must expose a stable focus-return target.");
requireText(hostPage, "<IdentificationCard", "Identification workflow must stay inside the existing Host workspace.");
requireText(identificationCard, "One guided check · nothing is saved automatically", "Identification helper must explain the simplified one-action workflow.");
requireText(identificationCard, 'const identificationPorts = [22, 80, 443, 445, 515, 554, 631, 8000, 8080, 8443, 8554, 9100];', "Identification must use one fixed bounded service set.");
requireText(identificationCard, "apiRefreshHostIdentificationNames", "Single identification action must include targeted local-name refresh.");
requireText(identificationCard, "apiScanHostPort", "Single identification action must reuse the Host-bound per-port scan endpoint.");
requireText(identificationCard, "new AbortController()", "Identification must remain cancellable.");
requireText(identificationCard, 'running() ? "Stop" : resultMessage() ? "Identify again" : "Identify device"', "The workflow must expose only one primary action at a time.");
requireText(identificationCard, "buildIdentificationResult", "Identification must collapse evidence into one useful result message.");
requireText(hostPage, "vendor={currentHost().Hw}", "Identification fallback must receive the Host vendor when available.");
requireText(identificationCard, 'vendorName ? "Unknown " + vendorName + " device."', "Unclassified results must retain useful vendor context.");
requireText(identificationCard, '" is available, but no hostname or device-specific service was found, so the device type remains uncertain."', "A generic open service must be reported without inventing a device classification.");
requireText(identificationCard, "No hostname or distinctive network service was found, so LANnventory cannot classify it reliably.", "Empty fallback results must explain what useful evidence was missing.");
requireText(identificationCard, 'run.indeterminate +', "Inconclusive service checks must be quantified instead of summarized vaguely.");
requireText(identificationCard, 'role="status" aria-live="polite"', "Identification result must be announced as one live status message.");
requireText(identificationCard, 'event.key !== "Escape"', "Identification helper must provide a keyboard Escape path.");
requireText(identificationCard, "if (running())", "Escape must stop a running identification before closing the helper.");
requireText(identificationCard, "aria-busy={props.loading || running()}", "Identification helper must expose aggregate and investigation busy state.");
requireText(identificationCard, "Reverse DNS follows the configured resolver", "The single action must retain resolver privacy disclosure without adding UI clutter.");
forbidText(identificationCard, "Review services", "Simplified identification must not expose a separate Services shortcut.");
forbidText(identificationCard, "Identity history", "Simplified identification must not expose a separate history shortcut.");
forbidText(identificationCard, "Refresh names", "Simplified identification must not expose name refresh as a separate action.");
forbidText(identificationCard, "Bounded TCP presets", "Simplified identification must not expose multiple scan presets.");
forbidText(identificationCard, "Use both", "Simplified identification must not add suggestion action buttons.");
forbidText(identificationCard, "apiPatchHost", "Identification must never save Host fields directly.");
forbidText(identificationCard, "createEffect", "Identification investigation must not run automatically from reactive effects.");
requireText(hostPage, "onEvidenceChanged={() => loadIdentification(currentHost().ID, true)}", "Single identification action must refresh the shared Host-level assessment after checks.");
requireText(hostCard, "const persistDraft = async (markKnown: boolean)", "Managed save and Save-and-mark-Known must share one persistence path.");
requireText(hostCard, "...(markKnown ? { known: true } : {})", "Save-and-mark-Known must include Known in the same Host PATCH payload.");
requireText(hostCard, "onClick={handleSaveAndMarkKnown}", "Unknown edit mode must expose an explicit Save-and-mark-Known action.");
requireText(hostCard, "Atomically save the staged managed information and mark this device Known in one update.", "Save-and-mark-Known must explain its atomic behavior.");
requireText(hostCard, 'setSaveStatus(markKnown ? "Changes saved and device marked Known" : "Changes saved")', "Atomic identification save must confirm the Known transition after success.");
requireText(hostPage, "if (host.Known === 1 && identificationOpen())", "Identification helper must close after a successful Known transition.");
requireText(hostPage, 'get("identify") === "1"', "Host workspace must accept the Home identify route intent.");
requireText(hostPage, "identifyRouteHandledHostID", "Home identify route intent must be consumed only once per Host view.");
requireText(homeTableRow, '?identify=1', "Unknown Home devices must link into the shared Host identification workflow.");
requireText(homeTableRow, 'class="device-action-link device-identify-link"', "Home Identify must be a compact row action instead of a second workflow.");
requireText(homeTableRow, "<Show when={!known()}>", "Home Identify must only be offered for Unknown devices.");
requireText(homeTableRow, "device-mobile-identify-link", "Expanded mobile Home rows must expose the same Unknown Identify workflow.");
requireText(homeSummary, 'makeSplit("Unknown", unknown, knownFacetHosts.length', "Recognition summary must retain the Unknown facet.");
requireText(homeSummary, '"Known", 0)', "Unknown facet must continue to use the shared Known=0 filter.");
requireText(homeSummary, "toggleHostFilter(item.filterField, item.filterValue)", "Unknown summary action must reuse the common persisted Host filter path.");
requireText(appStyles, ".device-row-actions", "Home row actions must remain compact when Identify is present.");
requireText(historyApi, "apiGetHostIdentification", "Frontend API layer must expose the retained identification aggregate.");
requireText(historyApi, "return await apiJSON<HostIdentification>(url, { signal });", "Retained identification aggregate requests must support cancellation.");
requireText(historyApi, "apiRefreshHostIdentificationNames", "Frontend API layer must expose targeted local-name refresh.");
requireText(historyApi, "signal?: AbortSignal", "Identification investigation requests must support cancellation.");
requireText(mockApi, "/identification$/", "Mock backend must expose the retained identification endpoint.");
requireText(mockApi, "identificationRefreshMatch", "Mock backend must expose explicit identification name refresh.");
requireText(mockApi, "hostPortScanMatch", "Mock backend must expose Host-bound service probes.");
requireText(appStyles, ".host-identification-panel", "Identification result must stay integrated in the Host workspace.");
requireText(appStyles, ".host-identification-simple", "Identification workflow must use a compact one-action layout.");
requireText(appStyles, ".host-identification-result", "Identification workflow must render one compact result message.");
requireText(appStyles, ".host-identification-primary-action", "Identification workflow must expose one clear primary action.");
requireText(hostCard, 'class="host-panel host-overview-card"', "Host overview must be an internal workspace block instead of a nested standalone card.");
requireText(appStyles, ".host-workspace", "Host workspace must own the shared width, border, and visual boundary.");
requireText(appStyles, ".host-section-content", "Host section content must share the workspace width instead of a separate row width.");
requireText(appStyles, ".host-section-stack", "Host section cards must use an explicit stack layout inside the workspace.");
requireText(appStyles, ".host-overview-card .card-body", "Overview details must separate from local navigation inside the workspace.");
forbidText(appStyles, ".host-primary-shell", "Host CSS must not keep the old primary-shell width compensation.");
forbidText(appStyles, "margin-top: -0.35rem;", "Selected Host content must not be pulled under the nav with negative margin compensation.");
forbidText(appStyles, "host-details-column", "Host CSS must not depend on removed Bootstrap Host columns.");
requireText(appStyles, "border-bottom: 2px solid transparent;", "Host tabs must use a flat tab-strip affordance instead of boxed pill controls.");
requireText(appStyles, "border-bottom-color: var(--wyl-link-hover);", "The active Host tab must be identified by a clear underline.");
forbidText(appStyles, "background-color: var(--wyl-control-bg);\n    border: 1px solid var(--wyl-card-border);\n    border-radius: 7px;\n    box-shadow: none;\n}\n.host-section-tab", "Host navigation must not regress to a nested pill container.");
requireText(hostPage, 'hidden={activeSection() !== "inventory"}', "Inventory content must not remain visible when another Host section is selected.");
requireText(hostPage, 'hidden={activeSection() !== "network"}', "Network content must not remain visible when another Host section is selected.");
requireText(hostPage, 'hidden={activeSection() !== "activity"}', "Activity content must not remain visible when another Host section is selected.");
requireText(appStyles, ".host-section-tab.is-active", "Host local navigation must expose a clear active state.");
requireText(proxmoxInventory, 'class="proxmox-workloads-disclosure host-disclosure"', "Large Proxmox workload inventory must be collapsed behind an explicit disclosure by default.");
requireText(appStyles, 'content: "Show details  ▾";', "Collapsed Host disclosures must advertise that more content is available.");
requireText(appStyles, 'content: "Hide details  ▴";', "Expanded Host disclosures must advertise how to collapse them.");
requireText(servicesCard, 'host-services-secondary host-disclosure', "Service secondary sections must use the shared disclosure affordance.");
requireText(identity, 'host-identity-history host-disclosure', "Identity history must use the shared disclosure affordance.");
requireText(hostHistory, 'host-history-disclosure host-disclosure', "Presence history must use the shared disclosure affordance.");

forbidText(hostPage, "host-port-column", "Port scan must not remain a top-level peer of Device Overview.");
requireText(servicesCard, "Previously observed services", "Closed services must remain available as explicit history.");
requireText(servicesCard, "Closed services are retained as history.", "Historical service state must not imply a current open service.");
requireText(servicesCard, '<details class="host-services-secondary host-disclosure">', "Historical services and scan settings must use progressive disclosure.");
requireText(servicesCard, "Scheduled scanning", "Per-host scheduled scan controls must remain available.");
requireText(servicesCard, 'data-label="Service"', "Services table must expose mobile row labels.");
requireText(appStyles, ".host-services-table td::before", "Services must transform into labelled rows on narrow screens.");

requireText(hostCard, 'class="host-overview-main"', "Host must expose a first-class Device Overview hierarchy.");
requireText(hostCard, '{overviewName()}', "Device Overview must lead with the device display name.");
requireText(hostCard, '{currentDeviceType().label}', "Device Overview must expose device type.");
requireText(hostCard, '{statusText()}', "Device Overview must expose current online/offline state.");
requireText(hostCard, '{_props.host.IP || "No IP"}', "Device Overview must expose current IP.");
requireText(hostCard, '{_props.host.Mac || "No MAC"}', "Device Overview must expose current MAC.");
requireText(hostCard, '>Managed information</span>', "User-controlled Host fields must be labelled Managed information.");
requireText(hostCard, '>Current network</span>', "Observed current network fields must be grouped separately.");
requireText(hostCard, '>Discovered · Read only</span>', "Discovered network data must expose read-only provenance.");
forbidText(hostCard, '>Host details</div>', "Legacy feature-card title must not remain the primary Host hierarchy.");
requireText(appStyles, ".host-overview-header", "Device Overview must have dedicated responsive styling.");
requireText(appStyles, ".host-overview-network", "Current network identity must have dedicated summary styling.");

requireText(hostCard, 'class="host-overview-more"', "Destructive Host actions must be separated from routine actions.");
requireText(hostCard, "More device actions", "Host action overflow must have an accessible name.");
requireText(hostCard, "This action cannot be undone.", "Delete must require explicit destructive confirmation.");
requireText(hostCard, ">Delete device</span>", "Delete must remain available as an explicit device action.");
forbidText(hostCard, 'class="host-actions"', "Delete must not remain visually tied to edit-mode Save/Cancel actions.");
requireText(appStyles, ".host-overview-danger-action", "Destructive Host action must have dedicated visual treatment.");

for (const label of [
  "Current IP",
  "Current MAC",
  "MAC type",
  "Interface",
  "Vendor",
  "This MAC first seen",
  "This MAC last seen",
]) {
  requireText(hostCard, ">" + label + "</div>", "Host Details label " + label + " must remain explicit.");
}
forbidText(hostCard, ">Hardware</div>", "ARP/OUI vendor text must not be labelled Hardware.");

requireText(deviceProfile, "Managed inventory only.", "Device Profile must identify user-managed provenance.");
requireText(deviceProfile, "Imported Proxmox data is kept separate", "Managed/imported profile separation must remain explicit.");
requireText(deviceProfile, "Data source", "Device Profile must expose a data-source legend.");
requireText(deviceProfile, 'source="manual"', "Managed Device Profile fields must carry manual provenance.");
requireText(deviceProfile, 'source="discovered"', "Data-source legend must explain discovered provenance.");
requireText(deviceProfile, 'source="imported"', "Data-source legend must explain imported provenance.");
requireText(deviceProfile, "Imports will not overwrite this field.", "Manual field tooltip must state overwrite protection.");
requireText(deviceProfile, "optional reference values", "Hypervisor reference fields must be explained as optional.");
requireText(deviceProfile, "Capability profile; the Host remains Device Type Server.", "Hypervisor must remain a profile capability rather than a Device Type.");
requireText(deviceProfile, '<option value="proxmox-ve">Proxmox VE</option>', "Manual Proxmox profile option must remain available.");

requireText(deviceProfile, "No device profile configured", "Empty Device Profiles must collapse into a useful compact state.");
requireText(deviceProfile, "hasAnyProfile", "Device Profile must distinguish meaningful profile data from empty typed sections.");
requireText(deviceProfile, "props.editing || props.value", "Unset profile fields must stay hidden until editing.");
requireText(appStyles, ".profile-empty-state", "Empty Device Profile state must have dedicated compact styling.");

requireText(proxmoxInventory, "How access works", "Proxmox onboarding must explain collector permissions.");
requireText(proxmoxInventory, "uses the permissions of the shell user", "Collector access model must be explicit.");
requireText(proxmoxInventory, "Open the Proxmox shell", "Proxmox import must be presented as a guided workflow.");
requireText(proxmoxInventory, "Create a compact snapshot file", "Collector execution must be a dedicated wizard step.");
requireText(proxmoxInventory, "Download collector", "Collector must be downloadable from the LANnventory UI.");
requireText(proxmoxInventory, "/lannventory-proxmox-collector.py", "Collector download must be served by the local LANnventory instance.");
requireText(proxmoxInventory, "Preview changes", "Preview must remain mandatory and explicit.");
requireText(proxmoxInventory, "Nothing is written until you review and confirm the import.", "Preview/apply safety wording must remain explicit.");
requireText(proxmoxInventory, "Imported: observed by the read-only Proxmox collector.", "Imported source-state fields must expose provenance.");
requireText(proxmoxInventory, '--compact > "+snapshotPath', "Collector workflow must write compact output to a file instead of flooding the shell.");
requireText(proxmoxInventory, "Recommended for larger environments:", "Large-environment file transfer guidance must remain explicit.");
requireText(proxmoxInventory, "scp root@", "Wizard must provide an SCP file-transfer option.");
requireText(proxmoxInventory, "Select command", "Shell commands must be manually selected rather than copied programmatically.");
forbidText(proxmoxInventory, "navigator.clipboard.writeText", "Shell commands must not be written to the clipboard programmatically.");
requireText(proxmoxInventory, "What Import will do in LANnventory", "Preview must explain the effect of Import before confirmation.");
requireText(proxmoxInventory, "no fake Hosts are created", "Preview must clarify that workloads are not LANnventory Hosts.");
requireText(proxmoxInventory, "No VM/LXC is created, changed, started, stopped, or deleted on Proxmox.", "Preview must explicitly state that Proxmox is not modified.");
requireText(proxmoxInventory, "Managed Device Profile fields and manual workload links are not overwritten.", "Preview must state preservation guarantees.");
requireText(proxmoxInventory, "Import into LANnventory", "Final action must be named as a LANnventory import rather than ambiguous Apply.");
requireText(proxmoxInventory, "Possible IP conflict", "Address-only matches with conflicting MACs must be first-class diagnostics.");
requireText(proxmoxInventory, "IP address match only", "Weak address evidence must be described explicitly.");
requireText(proxmoxInventory, "MAC differs", "IP conflict diagnostics must expose the contradictory MAC evidence.");
requireText(proxmoxInventory, "Link anyway", "Weak matches must require explicit manual linking.");
requireText(proxmoxInventory, "Not this Host", "Weak matches must support explicit rejection.");
requireText(proxmoxInventory, "Rejected suggestions", "Rejected candidates must remain recoverable without returning as active suggestions.");
requireText(proxmoxInventory, "No MAC confirmation", "Name/address-only evidence must not imply MAC confirmation.");
requireText(proxmoxInventory, "Linked automatically", "Persisted exact-MAC relationships must be visibly identified as already linked.");
requireText(proxmoxInventory, "Linked manually", "Persisted manual relationships must be visibly identified as already linked.");
requireText(proxmoxInventory, "Remove link", "The linked-state action must describe removing an existing relationship.");
requireText(proxmoxInventory, "Historical IP reuse is kept in Host history only.", "Historical IP reuse must be explained as context rather than workload-match evidence.");
requireText(proxmoxInventory, "Manual / script", "Proxmox inventory must retain the existing script source selector.");
requireText(proxmoxInventory, "Proxmox API", "Proxmox inventory must offer the optional API source.");
requireText(proxmoxInventory, "Connection &amp; collection", "Proxmox connection and collection controls must be secondary disclosure.");
requireText(proxmoxInventory, "Source details", "Technical Proxmox collector metadata must remain accessible without dominating the summary.");
requireText(proxmoxInventory, "Current LANnventory view of the last successfully applied read-only inventory snapshot.", "Proxmox summary must describe current inventory state.");
requireText(proxmoxInventory, 'data-label="Guest"', "Proxmox workloads must expose mobile row labels.");
requireText(appStyles, ".proxmox-workload-table td::before", "Proxmox workload table must transform into labelled rows on narrow screens.");
requireText(proxmoxInventory, "API Token Secret", "Proxmox API setup must expose a dedicated token-secret field.");
requireText(proxmoxInventory, "Stored secret — leave blank to keep", "Stored Proxmox token secrets must remain write-only in the UI.");
requireText(proxmoxInventory, "Clear stored token secret", "Proxmox API setup must provide explicit secret clearing.");
requireText(proxmoxInventory, "Verify TLS certificate", "TLS verification must be explicit in Proxmox API setup.");
requireText(proxmoxInventory, "TLS certificate verification is disabled explicitly.", "Disabling TLS verification must show an explicit warning.");
requireText(proxmoxInventory, "Test connection", "Proxmox API setup must provide a non-mutating connection test.");
requireText(proxmoxInventory, "Connection verified. No LANnventory inventory was changed.", "Connection test must state its non-mutating behavior.");
requireText(proxmoxInventory, "Sync now", "Proxmox API setup must expose manual sync.");
requireText(proxmoxInventory, "Automatic Sync", "Proxmox API setup must expose per-host automatic sync.");
requireText(proxmoxInventory, "Every 15 minutes", "Automatic sync must expose the supported interval selector.");
requireText(proxmoxInventory, "Every 24 hours", "Automatic sync must expose the full supported interval range.");
requireText(proxmoxInventory, "Last attempt", "Automatic sync status must expose the last attempt.");
requireText(proxmoxInventory, "Last successful collection", "Automatic sync status must separate successful collection from apply.");
requireText(proxmoxInventory, "Last applied", "Automatic sync status must expose the last applied snapshot.");
requireText(proxmoxInventory, "Next sync", "Automatic sync status must expose the next scheduled run.");
requireText(proxmoxInventory, "Review required.", "Automatic safety blocks must be visible and actionable.");
requireText(proxmoxInventory, "does not start an immediate sync", "Enabling automatic sync must not imply an immediate run.");
requireText(proxmoxInventory, "First sync preview ready.", "First API sync must remain a preview before enablement.");
requireText(proxmoxInventory, "The first successful Apply also enables this API inventory source.", "API source enablement must follow reviewed Apply.");
requireText(proxmoxInventory, "Disable API source", "An enabled Proxmox API source must be explicitly disableable.");
requireText(proxmoxInventory, "Existing inventory was preserved.", "API sync failure wording must preserve last-good inventory semantics.");
forbidText(proxmoxInventory, "Enable API inventory source", "API source must not be enableable before the first reviewed Apply.");
requireText(hostedWorkload, "Hosted on Proxmox", "Linked guest Host pages must expose their Proxmox parent.");
requireText(hostedWorkload, "Child relationship", "Guest Host relationship semantics must be explicit.");
requireText(homeTableRow, "device-workload-parent", "Home device rows must surface linked Proxmox workload ancestry.");
requireText(homeTableRow, "Linked Proxmox workload", "Home parent indicator must explain the relationship.");
requireText(homeBody, "lannventory.home.tableView", "Home table view preference must persist in browser storage.");
requireText(homeBody, 'device-table-" + tableView()', "Home table must expose the selected Comfortable/Compact mode as a CSS class.");
requireText(homeCardHead, "Comfortable", "Home toolbar must offer Comfortable table view.");
requireText(homeCardHead, "Compact", "Home toolbar must offer Compact table view.");
requireText(homeTableRow, '_props.viewMode === "compact"', "Compact Home rows must have dedicated workload rendering.");
requireText(homeTableRow, "device-compact-workload", "Compact Home rows must expose a one-line Proxmox workload marker.");
requireText(homeTableRow, "device-hypervisor-summary", "Comfortable Home rows must expose Proxmox VM/LXC totals under the hypervisor name.");
requireText(homeTableRow, "device-compact-hypervisor-summary", "Compact Home rows must keep Proxmox VM/LXC totals on one line.");
requireText(homeTableRow, "containerCount", "Proxmox Home summary must expose LXC/container counts.");
requireText(homeTableRow, "vmCount", "Proxmox Home summary must expose VM counts.");
requireText(homeBody, "apiGetInfrastructureWorkloadSummaries", "Home must load full hypervisor workload inventory counts rather than count only linked workloads.");
requireText(read("dev/mock-api.mjs"), "/api/infrastructure/workload-summaries", "Mock backend must expose the Home workload summary endpoint.");
requireText(homeTableRow, '_props.viewMode !== "compact"', "Comfortable-only second-line workload ancestry must be suppressed in Compact view.");
requireText(appStyles, ".device-table-compact tbody td", "Compact Home table must reduce row density.");
requireText(appStyles, ".device-compact-workload", "Compact Proxmox workload marker must have dedicated styling.");
requireText(appStyles, ".device-hypervisor-summary", "Comfortable Proxmox inventory totals must have dedicated styling.");
requireText(appStyles, ".device-compact-hypervisor-summary", "Compact Proxmox inventory totals must have dedicated styling.");
forbidText(deviceTypes, '| "hypervisor"', "Hypervisor must not become an exclusive Device Type.");

const originalTZ = process.env.TZ;
process.env.TZ = "Europe/Sofia";
const sofiaLocalDay = localDayUTCRange("2026-09-26");
if (sofiaLocalDay?.from !== "2026-09-25T21:00:00.000Z" || sofiaLocalDay?.to !== "2026-09-26T21:00:00.000Z") {
  throw new Error("Presence local-day range must map Sofia midnight boundaries to UTC.");
}
const sofiaDSTDay = localDayUTCRange("2026-10-25");
if (sofiaDSTDay?.from !== "2026-10-24T21:00:00.000Z" || sofiaDSTDay?.to !== "2026-10-25T22:00:00.000Z") {
  throw new Error("Presence local-day range must preserve a 25-hour DST transition day.");
}
const currentYear = new Date().getFullYear();
if (formatLastSeen(`${currentYear}-09-24T18:16:00Z`) !== "24 Sep 21:16") {
  throw new Error("RFC3339 UTC timestamps must be rendered in the browser-local timezone.");
}
if (formatLastSeen(`${currentYear}-09-24T18:16:00+00:00`) !== "24 Sep 21:16") {
  throw new Error("RFC3339 offset timestamps must be rendered in the browser-local timezone.");
}
if (formatLastSeen(`${currentYear}-09-24 18:16:00`) !== "24 Sep 18:16") {
  throw new Error("Legacy timestamps without timezone information must preserve their displayed clock time.");
}
if (originalTZ === undefined) {
  delete process.env.TZ;
} else {
  process.env.TZ = originalTZ;
}

console.log("Host UX semantic regression checks passed.");

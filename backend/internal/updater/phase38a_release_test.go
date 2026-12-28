package updater

import (
	"testing"
	"time"
)

func TestPhase38AUAT3ReleaseSelection(t *testing.T) {
	releases := []release{
		{TagName: "v0.1.0-beta.13.uat.3", Prerelease: true},
		{TagName: "v0.1.0-beta.13.uat.2", Prerelease: true},
		{TagName: "v0.1.0-beta.13.uat.1", Prerelease: true},
		{TagName: "v0.1.0-beta.12", Prerelease: true},
	}
	status, selected, ok := buildStatus("0.1.0-beta.13.uat.2", BetaChannel, releases, time.Time{}, false)
	if !ok || !status.Available || selected.TagName != "v0.1.0-beta.13.uat.3" {
		t.Fatalf("UAT2 must discover UAT3: status=%+v selected=%+v", status, selected)
	}
	status, _, _ = buildStatus("0.1.0-beta.13.uat.3", BetaChannel, releases, time.Time{}, false)
	if status.Available {
		t.Fatalf("UAT3 must not offer itself again: %+v", status)
	}
	status, _, ok = buildStatus("0.1.0-beta.13.uat.2", StableChannel, releases, time.Time{}, false)
	if ok || status.Available {
		t.Fatalf("Stable must exclude prereleases: %+v", status)
	}

	sameBeta := append(releases, release{TagName: "v0.1.0-beta.13", Prerelease: true})
	status, _, _ = buildStatus("0.1.0-beta.13.uat.3", BetaChannel, sameBeta, time.Time{}, false)
	if status.Available {
		t.Fatalf("beta.13 does not supersede beta.13.uat.3 under the existing comparator: %+v", status)
	}
	nextBeta := append(releases, release{TagName: "v0.1.0-beta.14", Prerelease: true})
	for _, installed := range []string{"0.1.0-beta.13.uat.1", "0.1.0-beta.13.uat.2", "0.1.0-beta.13.uat.3"} {
		status, selected, ok = buildStatus(installed, BetaChannel, nextBeta, time.Time{}, false)
		if !ok || !status.Available || selected.TagName != "v0.1.0-beta.14" {
			t.Fatalf("beta.14 must supersede %s: status=%+v selected=%+v", installed, status, selected)
		}
	}
}

func TestPhase38AUAT4ReleaseSelection(t *testing.T) {
	releases := []release{
		{TagName: "v0.1.0-beta.13.uat.4", Prerelease: true},
		{TagName: "v0.1.0-beta.13.uat.3", Prerelease: true},
	}
	status, selected, ok := buildStatus("0.1.0-beta.13.uat.3", BetaChannel, releases, time.Time{}, false)
	if !ok || !status.Available || selected.TagName != "v0.1.0-beta.13.uat.4" {
		t.Fatalf("UAT3 must discover UAT4: status=%+v selected=%+v", status, selected)
	}
	status, _, _ = buildStatus("0.1.0-beta.13.uat.4", BetaChannel, releases, time.Time{}, false)
	if status.Available {
		t.Fatalf("UAT4 must not offer itself again: %+v", status)
	}
	status, _, ok = buildStatus("0.1.0-beta.13.uat.3", StableChannel, releases, time.Time{}, false)
	if ok || status.Available {
		t.Fatalf("Stable must exclude UAT4: %+v", status)
	}
	releases = append(releases, release{TagName: "v0.1.0-beta.14", Prerelease: true})
	status, selected, ok = buildStatus("0.1.0-beta.13.uat.4", BetaChannel, releases, time.Time{}, false)
	if !ok || !status.Available || selected.TagName != "v0.1.0-beta.14" {
		t.Fatalf("beta.14 must supersede UAT4: status=%+v selected=%+v", status, selected)
	}
}

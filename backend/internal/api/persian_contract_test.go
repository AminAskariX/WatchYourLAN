package api

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"testing"

	"github.com/aceberg/WatchYourLAN/internal/conf"
	"github.com/aceberg/WatchYourLAN/internal/gdb"
	"github.com/aceberg/WatchYourLAN/internal/models"
	"github.com/gin-gonic/gin"
)

// Exercise the actual API and SQLite database with synthetic records only.
// No network scanning, DNS lookups, notifications or external services.
func TestPersianDisplayPreservesAPIContract(t *testing.T) {
	previous := conf.AppConfig
	t.Cleanup(func() { conf.AppConfig = previous })
	conf.AppConfig = models.Conf{
		UseDB:  "sqlite",
		DBPath: filepath.Join(t.TempDir(), "contract.sqlite"),
	}
	gdb.Start()

	host := models.Host{
		ID: 1, Name: "رایانه آزمایشی", Iface: "test0",
		IP: "192.0.2.10", Mac: "02:00:00:00:00:01",
		Hw: "Synthetic fixture", Date: "2026-03-21 00:01:02",
		Known: 1, Now: 1,
	}
	gdb.Update("now", host)

	older := host
	older.ID = 0
	older.Date = "2026-03-20 23:59:59"
	older.Now = 0
	gdb.Update("history", older)
	newer := host
	newer.ID = 0
	gdb.Update("history", newer)

	gin.SetMode(gin.TestMode)
	router := gin.New()
	Routes(router)

	get := func(path string, target any) {
		t.Helper()
		w := httptest.NewRecorder()
		router.ServeHTTP(w, httptest.NewRequest(http.MethodGet, path, nil))
		if w.Code != http.StatusOK {
			t.Fatalf("%s: status %d, body %s", path, w.Code, w.Body.String())
		}
		if err := json.Unmarshal(w.Body.Bytes(), target); err != nil {
			t.Fatalf("%s: invalid JSON: %v", path, err)
		}
	}

	t.Run("host identity and raw date remain unchanged", func(t *testing.T) {
		var hosts []models.Host
		get("/api/all", &hosts)
		if len(hosts) != 1 || hosts[0] != host {
			t.Fatalf("unexpected host payload: %#v", hosts)
		}
	})

	t.Run("Gregorian day filter keeps the original server wall clock", func(t *testing.T) {
		var hosts []models.Host
		get("/api/history/"+host.Mac+"/2026-03-21", &hosts)
		if len(hosts) != 1 || hosts[0].Date != host.Date || hosts[0].Name != host.Name {
			t.Fatalf("unexpected filtered history: %#v", hosts)
		}
	})

	t.Run("history sorting remains chronological", func(t *testing.T) {
		var hosts []models.Host
		get("/api/history/"+host.Mac+"?num=2", &hosts)
		if len(hosts) != 2 || hosts[0].Date != newer.Date || hosts[1].Date != older.Date {
			t.Fatalf("unexpected history order: %#v", hosts)
		}
	})

	t.Run("online and known status remain numeric", func(t *testing.T) {
		var status models.Stat
		get("/api/status/test0", &status)
		if status.Total != 1 || status.Online != 1 || status.Known != 1 || status.Offline != 0 || status.Unknown != 0 {
			t.Fatalf("unexpected status: %#v", status)
		}
	})
}

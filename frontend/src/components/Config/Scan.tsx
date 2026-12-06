import { t } from "../../functions/i18n";
import { For, Show } from "solid-js"
import { appConfig } from "../../functions/exports"
import { apiPath } from "../../functions/api"

function Scan() {

  return (
    <div class="card border-primary">
      <div class="card-header">{t("Scan settings")}</div>
      <div class="card-body table-responsive">
        <form action={apiPath + '/api/config_settings/'} method="post">
          <table class="table table-borderless"><tbody>
            <tr>
              <td>{t("Interfaces")}</td>
              <td><input name="ifaces" type="text" class="form-control" value={appConfig().Ifaces}></input></td>
            </tr>
            <tr>
              <td>{t("Timeout (seconds)")}</td>
              <td><input name="timeout" type="number" class="form-control" value={appConfig().Timeout}></input></td>
            </tr>
            <tr>
              <td>{t("Args for arp-scan")}</td>
              <td><input name="arpargs" type="text" class="form-control" value={appConfig().ArpArgs}></input></td>
            </tr>
            <tr>
              <td>{t("Arp Strings")}</td>
              <td>
                <For each={appConfig().ArpStrs}>{arpStr =>
                  <input name="arpstrs" type="text" class="form-control" value={arpStr}></input>
                }</For>
                <input name="arpstrs" type="text" class="form-control"></input>
              </td>
            </tr>
            <tr>
              <td>{t("Log level")}</td>
              <td><select name="log" class="form-select">
              <For each={["debug","info","warn","error"]}>{level =>
                <Show
                  when={level == appConfig().LogLevel}
                  fallback={<option value={level}>{level}</option>}
                >
                <option value={level} selected>{level}</option>
                </Show>
              }</For>
              </select></td>
            </tr>
            <tr>
              <td>{t("Trim History (hours)")}</td>
              <td><input name="trim" type="number" class="form-control" value={appConfig().TrimHist}></input></td>
            </tr>
            <tr>
              <td>{t("Use DB")}</td>
              <td><select name="usedb" class="form-select">
                <Show
                  when={appConfig().UseDB == "sqlite"}
                  fallback={<>
                    <option value="sqlite">sqlite</option>
                    <option value="postgres" selected>postgres</option>
                  </>}
                >
                  <option value="sqlite" selected>sqlite</option>
                  <option value="postgres">postgres</option>
                </Show>
              </select></td>
            </tr>
            <tr>
              <td>{t("PG Connect URL")}</td>
              <td>
                <textarea name="pgconnect" class="form-control" style="width: 100%;" rows="3" wrap="soft">{appConfig().PGConnect}</textarea>
              </td>
            </tr>
            <tr>
              <td><button type="submit" class="btn btn-primary">{t("Save")}</button></td>
              <td class="text-muted">{t("Saving triggers a rescan")}</td>
            </tr>
            </tbody></table>
        </form>
      </div>
    </div>
  )
}

export default Scan
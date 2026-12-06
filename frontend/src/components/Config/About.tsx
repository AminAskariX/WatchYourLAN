import { t } from "../../functions/i18n";
import { createSignal, onMount } from "solid-js";
import { apiGetVersion } from "../../functions/api"

function About() {

  const [version, setVersion] = createSignal('');
  const [link, setLink] = createSignal('');

  onMount(async () => {
    const v = await apiGetVersion();
    setVersion(v);
    setLink("https://github.com/aceberg/WatchYourLAN/releases/tag/"+v);
  });

  return (
    <div class="card border-primary">
      <div class="card-header">
        {t("About")} (<a href={link()} target="_blank">{version()}</a>)
      </div>
      <div class="card-body table-responsive">
        <table class="table table-striped"><tbody>
          <tr>
            <td><b>{t("Swagger API docs")}</b></td>
            <td><a href="/swagger/index.html" target="_blank">/swagger/index.html</a></td>
          </tr>
          <tr>
            <td><b>{t("Local node-bootstrap URL")}</b></td>
            <td>{t("Local themes help")}</td>
          </tr>
          <tr>
            <td><b>{t("Shoutrrr URL")}</b></td>
            <td>{t("Notification help")} <a href="https://shoutrrr.nickfedor.com/services/overview/" target="_blank">{t("Link to documentation")}</a></td>
          </tr>
          <tr>
            <td><b>{t("Interfaces")}</b></td>
            <td>{t("Interface help")}</td>
          </tr>
          <tr>
            <td><b>{t("Timeout (seconds)")}</b></td>
            <td>{t("Scan interval help")}</td>
          </tr>
          <tr>
            <td><b>{t("Args for arp-scan")}</b></td>
            <td>{t("ARP args help")} <a href="https://github.com/aceberg/WatchYourLAN/blob/main/docs/VLAN_ARP_SCAN.md" target="_blank">{t("More documentation")}</a></td>
          </tr>
          <tr>
            <td><b>{t("Arp Strings")}</b></td>
            <td>{t("ARP strings help")} <a href="https://github.com/aceberg/WatchYourLAN/blob/main/docs/VLAN_ARP_SCAN.md" target="_blank">{t("More documentation")}</a></td>
          </tr>
          <tr>
            <td><b>{t("Trim History")}</b></td>
            <td>{t("Trim help")}</td>
          </tr>
          <tr>
            <td><b>{t("PG Connect URL")}</b></td>
            <td>{t("Postgres help")} <a href="https://pkg.go.dev/github.com/lib/pq#hdr-Connection_String_Parameters" target="_blank">{t("here")}</a></td>
          </tr>
        </tbody></table>
      </div>
    </div>
  )
}

export default About
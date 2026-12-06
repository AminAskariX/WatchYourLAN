import { t, formatDate } from "../../functions/i18n";
import { apiDelHost, apiEditHost, apiWOL } from "../../functions/api";

import { debounce } from "@solid-primitives/scheduled"; 

function HostCard(_props: any) {

  let name:string = "";

  const debouncedApi = debounce(async (val: string) => {
      await apiEditHost(_props.host.ID, val, "");
    }, 300);

  const handleInput = async (n: string) => {
    
    name = n;
    debouncedApi(n);
  };

  const handleToggle = async () => {

    if (name == "") {
      name = _props.host.Name;
    }

    await apiEditHost(_props.host.ID, name, 'toggle');
  };

  const handleDel = async () => {
    
    if (!window.confirm(t("Confirm delete"))) return;
    await apiDelHost(_props.host.ID);
    window.location.href = '/';
  };

  const handleWOL = async () => {
    
    await apiWOL(_props.host.Mac);
  };

  return (
    <div class="card border-primary">
      <div class="card-header">{t("Host")}</div>
      <div class="card-body table-responsive">
        <table class="table table-striped table-hover">
          <tbody>
          <tr>
            <td>{t("ID")}</td>
            <td>{_props.host.ID}</td>
          </tr>
          <tr>
            <td>{t("Name")}</td>
            <td>
            <input type="text" class="form-control" dir="auto" value={_props.host.Name}
              onInput={e => handleInput(e.target.value)}></input>
            </td>
          </tr>
          <tr>
            <td>{t("DNS name")}</td>
            <td><bdi dir="ltr">{_props.host.DNS}</bdi></td>
          </tr>
          <tr>
            <td>{t("Iface")}</td>
            <td><bdi dir="ltr">{_props.host.Iface}</bdi></td>
          </tr>
          <tr>
            <td>{t("IP")}</td>
            <td>
              <a href={"http://" + _props.host.IP} target="_blank" rel="noopener noreferrer" dir="ltr">{_props.host.IP}</a>
            </td>
          </tr>
          <tr>
            <td>{t("MAC")}</td>
            <td><bdi dir="ltr">{_props.host.Mac}</bdi></td>
          </tr>
          <tr>
            <td>{t("Hardware")}</td>
            <td>{_props.host.Hw}</td>
          </tr>
          <tr>
            <td>{t("Date")}</td>
            <td><bdi dir="ltr">{formatDate(_props.host.Date)}</bdi></td>
          </tr>
          <tr>
            <td>{t("Known")}</td>
            <td>
              <div class="form-check form-switch">
                <input class="form-check-input" type="checkbox" 
                    onClick={handleToggle}
                    checked={_props.host.Known == 1
                      ? true
                      : false
                    }
                    ></input>
              </div>
            </td>
          </tr>
          <tr>
            <td>{t("Online")}</td>
            <td>{_props.host.Now == 1
                  ? <i class="bi bi-check-circle-fill" style="color:var(--bs-success);"></i>
                  : <i class="bi bi-circle-fill" style="color:var(--bs-gray-500);"></i>
                }
                &nbsp;&nbsp;&nbsp;
                <button type="button" onClick={handleWOL} class="btn btn-outline-success">{t("Wake-on-LAN")}</button>
            </td>
          </tr>
          </tbody>
        </table>
        <button type="button" onClick={handleDel} class="btn btn-outline-danger">{t("Delete host")}</button>
      </div>
    </div>
  )
}

export default HostCard
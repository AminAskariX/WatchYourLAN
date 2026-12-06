import { t } from "../../functions/i18n";
import { Show } from "solid-js";
import { editNames, selectedIDs, setEditNames } from "../../functions/exports";
import Filter from "../Filter";
import Search from "../Search";
import { getHosts } from "../../functions/atstart";
import { apiDelHost } from "../../functions/api";

function CardHead() {

  const handleEditNames = (toggle: boolean) => {
    if (!toggle) {
      getHosts();
    }
    setEditNames(toggle);
  };

  const handleDel = async () => {
    const ids = selectedIDs();
    if (!ids.length || !window.confirm(t("Confirm delete selected"))) return;
    
    for (let id of ids) {
      await apiDelHost(id);
    }
    
    window.location.href = '/';
  };

  return (
    <div class="row">
      <div class="col-md mt-1 mb-1">
        <div class="d-flex justify-left">
        <Filter></Filter>
        </div>
      </div>
      <div class="col-md mt-1 mb-1">
        <div class="d-flex justify-content-between wyl-control-row">
        <Search></Search>
        <Show
          when={editNames()}
          fallback={<button class="btn btn-outline-primary" title={t("Toggle edit")} onClick={[handleEditNames, true]}>{t("Edit")}</button>}
        >
          <button type="button" onClick={handleDel} title={t("Delete selected hosts")} class="btn btn-outline-danger">{t("Delete selected")}</button>
          <button class="btn btn-primary" title={t("Toggle edit")} onClick={[handleEditNames, false]}>{t("Edit")}</button>
        </Show>
        </div>
      </div>
    </div>
  )
}

export default CardHead

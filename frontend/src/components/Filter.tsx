import { t } from "../functions/i18n";
import { createSignal, For } from "solid-js";
import { Host, ifaces, setHistUpdOnFilter } from "../functions/exports";
import { filterFunc } from "../functions/filter";


function Filter() {
  type FilterEvent = Event & {
    currentTarget: HTMLSelectElement;
    target: HTMLSelectElement;
  };

  const [selectValue, setSelectValue] = createSignal("");

  const handleFilter = (field: keyof Host, event: FilterEvent) => {
    const value = event.target ? event.target.value : 0;
    filterFunc(field, value);
    setHistUpdOnFilter(true);
  };

  const handleReset = () => {
    filterFunc("ID", 0);
    setSelectValue("something");
    setSelectValue("");
    setHistUpdOnFilter(true);
  };

  return (
    <div class="row">
      <div class="col input-group wyl-filter">
        <select onChange={(event)=>{handleFilter("Iface", event)}} class="form-select" title={t("Filter by Iface")} value={selectValue()}>
          <option value="" selected disabled>{t("Iface")}</option>
          <For each={ifaces()}>{(iface) =>
            <option value={iface}>{iface}</option>
          }</For>
        </select>
        <select onChange={(event)=>{handleFilter("Known", event)}} class="form-select" title={t("Filter by Known")} value={selectValue()}>
          <option value="" selected disabled>{t("Known")}</option>
          <option value={1}>{t("Known")}</option>
          <option value={0}>{t("Unknown")}</option>
        </select>
        <select onChange={(event)=>{handleFilter("Now", event)}} class="form-select" title={t("Filter by Online")} value={selectValue()}>
          <option value="" selected disabled>{t("Online")}</option>
          <option value={1}>{t("On")}</option>
          <option value={0}>{t("Off")}</option>
        </select>
        <button onClick={handleReset} class="btn btn-outline-primary" title={t("Reset filter")}>{t("Reset filter")}</button>
      </div>
    </div>
  )
}

export default Filter

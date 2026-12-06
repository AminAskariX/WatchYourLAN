import { t, formatDate, localIsoDay } from "../../functions/i18n";
import { createSignal, onMount } from "solid-js";
import { setShow } from "../../functions/exports";
import MacHistory from "../MacHistory"

function HistCard(_props: any) {

  const [today, setToday] = createSignal('');

  onMount(() => {
    setShow(15000);
    setToday(localIsoDay());
  });

  const handleDate = (date: string) => {
    setToday("");
    setToday(date);
  };

  return (
    <div class="card border-primary">
      <div class="card-header">
        <div class="input-group" style="width: fit-content;">
          <span class="input-group-text">{t("Host History for")}</span>
          <input
            type="date" dir="ltr" aria-label={t("Select Gregorian date")}
            class="form-control"
            value={today()}
            onInput={(e) => handleDate(e.currentTarget.value)}
          />
        </div>
        <small class="d-block mt-2">{formatDate(today())}</small>
      </div>
      <div class="card-body">
      {_props.mac !== "" && today() !== ""
      ? <MacHistory mac={_props.mac} date={today()}></MacHistory>
      : <>{t("Loading...")}</>
      }
      </div>
    </div>
  )
}

export default HistCard
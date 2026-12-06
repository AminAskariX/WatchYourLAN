import { t } from "../functions/i18n";
import { searchFunc } from "../functions/search";

function Search() {

  const handleSearch = (s: string) => {
      searchFunc(s);
  };

  return (
    <input onInput={e => handleSearch(e.target.value)} class="form-control" placeholder={t("Search")} style="max-width: 10em;" title={t("Search")}></input>
  )
}

export default Search

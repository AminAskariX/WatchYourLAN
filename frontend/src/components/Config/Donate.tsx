import { t } from "../../functions/i18n";
function Donate() {
  return (
    <div class="card border-info">
      <div class="card-header">{t("Donations and Work")}</div>
      <div class="card-body">
        <p>{t("Donation help")} <a href="https://github.com/aceberg#donate" target="_blank" rel="noopener noreferrer">{t("donation")}</a></p>
        <p>{t("Original developer services")}</p>
        <p><a href="https://aceberg.github.io/portfolio/" target="_blank" rel="noopener noreferrer">{t("portfolio")}</a> · <a href="https://github.com/aceberg#contact" target="_blank" rel="noopener noreferrer">{t("contact")}</a></p>
      </div>
    </div>
  )
}
export default Donate

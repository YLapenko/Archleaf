import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"

const NotFound: QuartzComponent = ({ cfg }: QuartzComponentProps) => {
  const url = new URL(`https://${cfg.baseUrl ?? "example.com"}`)
  const baseDir = url.pathname

  return (
    <article class="popover-hint">
      <h1>Статья ещё не написана</h1>
      <p>
        Вы перешли по ссылке на материал, который пока находится в разработке или ещё не добавлен в справочник.
      </p>
      <div style={{ display: "flex", gap: "1.5rem", marginTop: "1.5rem" }}>
        <a
          href="javascript:history.back()"
          onClick={(e) => {
            if (window.history.length > 1) {
              e.preventDefault()
              window.history.back()
            } else {
              window.location.href = baseDir
            }
          }}
        >
          ← Вернуться к предыдущей статье
        </a>
        <a href={baseDir}>На главную страницу</a>
      </div>
    </article>
  )
}

export default (() => NotFound) satisfies QuartzComponentConstructor

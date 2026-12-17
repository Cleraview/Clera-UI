import { addons, type API } from 'storybook/manager-api'
import { CURRENT_STORY_WAS_SET, STORY_CHANGED } from 'storybook/internal/core-events'

export const GROUP_DOCS_ADDON_ID = 'clera/group-docs'
const STYLE_ID = 'clera-group-docs'
const DOCS_SUFFIX = '--docs'

const groupDocsId = (api: API, groupId: string) => {
  const docsId = `${groupId}${DOCS_SUFFIX}`
  return api.getData(docsId) ? docsId : undefined
}

const activeGroupCss = (groupId: string) => {
  const item = `.sidebar-item.sidebar-item.sidebar-item[data-nodetype="group"][data-item-id="${CSS.escape(groupId)}"]`
  return `${item} {
  background-color: var(--background-color-ds-selected, oklch(0.49 0.27 292.58 / .2)) !important;
  color: var(--text-color-ds-accent-violet) !important;
}
${item}::after {
  content: "";
  width: 2px;
  height: 60%;
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  margin: auto 0;
  background-color: var(--background-color-ds-accent-violet-bolder);
}`
}

const highlightActiveGroup = (api: API) => {
  let style = document.getElementById(STYLE_ID)
  if (!style) {
    style = document.createElement('style')
    style.id = STYLE_ID
    document.head.appendChild(style)
  }
  const { storyId } = api.getUrlState()
  const groupId = storyId?.endsWith(DOCS_SUFFIX)
    ? storyId.slice(0, -DOCS_SUFFIX.length)
    : undefined
  style.textContent = groupId ? activeGroupCss(groupId) : ''
}

const openGroupDocs = (api: API) => (event: MouseEvent) => {
  const target = event.target as Element | null
  const button = target?.closest('button')
  const item = button?.closest<HTMLElement>('.sidebar-item[data-nodetype="group"]')
  const groupId = item?.dataset.itemId
  if (!button || !groupId) return

  const docsId = groupDocsId(api, groupId)
  if (!docsId) return

  if (api.getUrlState().storyId === docsId) return
  if (button.getAttribute('aria-expanded') === 'true') event.stopPropagation()
  api.selectStory(docsId)
}

export const registerGroupDocs = () => {
  addons.register(GROUP_DOCS_ADDON_ID, api => {
    if (typeof document === 'undefined') return
    document.addEventListener('click', openGroupDocs(api), true)
    const update = () => highlightActiveGroup(api)
    api.on(STORY_CHANGED, update)
    api.on(CURRENT_STORY_WAS_SET, update)
    update()
  })
}

/* @refresh reload */
import { render } from 'solid-js/web'
import App from './App.tsx'

import { applyDocumentLocale } from './functions/i18n'

applyDocumentLocale()

const root = document.getElementById('root')

render(() => <App />, root!)

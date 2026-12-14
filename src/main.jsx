import React from 'react'
import { createRoot } from 'react-dom/client'
const App = React.lazy(() => import('./App.jsx'))
import './styles.css'
import Journal from './Journal.jsx'

const params = new URLSearchParams(window.location.search)
const site = params.get('view') === 'deck' ? <React.Suspense fallback={<p>Loading deck…</p>}><App /></React.Suspense> : <Journal slug={params.get('post')} />

createRoot(document.getElementById('root')).render(site)
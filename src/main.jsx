import React from 'react'
import ReactDOM from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css' // Bootstrap d'abord
import './styles.css'                          // puis nos styles (ils gagnent sur Bootstrap)
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(<App />)

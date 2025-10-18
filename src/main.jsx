import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Amplify } from 'aws-amplify'
import './index.css'
import App from './App.jsx'
import awsExports from './aws-exports.js'

// Configure Amplify
Amplify.configure(awsExports)
console.log('Amplify configured successfully with config:', awsExports)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

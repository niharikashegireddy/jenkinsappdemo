import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>CICD JENKINS DEMO</h1>
      <p>
        Jenkins source code uses git repo and set branch <code>/main</code>.  
        Poll SCM triggers option <code>* * * * *</code>.  
        Build step: add build step <b>Windows batch command</b>.  
        <u>call npm install</u> <br />
        <u>call npm run dev</u> <br />
        rmdir "C:\......tomcat9\webapps\jenkinsfrontdemo" <br />
        mkdir "C:\......tomcat9\webapps\jenkinsfrontdemo" <br />
        xcopy path
      </p>

      <div>
        <p>
          Build step: add build step <b>Windows batch command</b> <br />
          stop tomcat 9 <br />
          start tomcat 9
        </p>
      </div>
    </div>
  )
}

export default App
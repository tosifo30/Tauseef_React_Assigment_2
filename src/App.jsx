
import './App.css'

function App() {

  
  //Develpor 1
  const name="Tauseef ahmad"
  const experience=6
  const skill=["HTML","CSS","JavaScript","React js",]
  
   //Develpor 2
  const name2="Zakir Ullah"
  const experience2=2
  const skill2=["Adobi","Photoshop","Figma","Canva",]

  //Develpor 3
  const name3="Umar Khan"
  const experience3=5
  const skill3=["Html","Bootstrap","React","Tailwand",]
  

  return (
    <div style={{display:"flex" ,gap:"20px"}}>

      {/* Card 1 */}
      <div className='develporProfile'>
        <div className="develporImage">
          <img src="../public/123.png" alt="" />
        </div>
        <div className="intro">
          <h1>Name :{name}</h1>
          <p>Im Front-end Develpor Also a MERN stack learner</p>
          <p>Experience :{experience} year</p>
          <ul className='DevelporSkill'>
            <li style={{backgroundColor:"#007bff"}}>{skill[0]}</li>
            <li style={{backgroundColor:"#007bff"}}>{skill[1]}</li>
            <li style={{backgroundColor:"#007bff"}}>{skill[2]}</li>
            <li style={{backgroundColor:"#007bff"}}>{skill[3]}</li>
          </ul>
        </div>
          <button className='btnContact'>Conntect Me</button>
      </div>


    {/* Card 2 */}
      <div className='develporProfile'>
        <div className="develporImage">
          <img src="../public/tauseed.jpg" alt="" />
        </div>
        <div className="intro">
          <h1>Name :{name2}</h1>
          <p>Im Front-end Develpor Also a MERN stack learner</p>
          <p>Experience :{experience2} year</p>
          <ul className='DevelporSkill'>
            <li style={{backgroundColor:"#007bff"}}>{skill2[0]}</li>
            <li style={{backgroundColor:"#007bff"}}>{skill2[1]}</li>
            <li style={{backgroundColor:"#007bff"}}>{skill2[2]}</li>
            <li style={{backgroundColor:"#007bff"}}>{skill2[3]}</li>
          </ul>
        </div>
          <button className='btnContact'>Conntect Me</button>
      </div>

    {/* Card 3 */}
      <div className='develporProfile'>
        <div className="develporImage">
          <img src="../public/tosifo.png" alt="" />
        </div>
        <div className="intro">
          <h1>Name :{name3}</h1>
          <p>Im Front-end Develpor Also a MERN stack learner</p>
          <p>Experience :{experience3} year</p>
          <ul className='DevelporSkill'>
            <li style={{backgroundColor:"#007bff"}}>{skill3[0]}</li>
            <li style={{backgroundColor:"#007bff"}}>{skill3[1]}</li>
            <li style={{backgroundColor:"#007bff"}}>{skill3[2]}</li>
            <li style={{backgroundColor:"#007bff"}}>{skill3[3]}</li>
          </ul>
        </div>
          <button className='btnContact'>Conntect Me</button>
      </div>




    </div>
  )
}

export default App

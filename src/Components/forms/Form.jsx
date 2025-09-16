import { useState } from 'react'
import './Form.css'

const Form = () => {
  const [fullName, setFullName] = useState("")
  const [userName, setUserName] = useState("")
  const [email, setEmail] = useState("")
  const [mobile, setMobile] = useState("")
  const [gender, setGender] = useState("")
  const [skills, SetSkills] = useState([])
  const [city, setCity] = useState("")
  const [user, setUser] = useState({})

  const handleSubmit = (e) => {
    e.preventDefault()
    setUser({
      fullName,
      userName,
      email,
      mobile,
      gender,
      skills,
      city,
    })
    setFullName("")
    setUserName("")
    setEmail("")
    setGender("")
    setMobile("")
    setCity("")
    SetSkills([])
  }

  const handleFullName = (e) => {
    setFullName(e.target.value)
  }
  const handleUserName = (e) => {
    setUserName(e.target.value)
  }
  const handleEmail = (e) => {
    setEmail(e.target.value)
  }
  const handleMobile = (e) => {
    setMobile(e.target.value)
  }
  const handleGender = (e) => {
    setGender(e.target.value)
  }
  const handeleSkill = (e) => {
    const { value, checked } = e.target
    if (checked) {
      SetSkills([...skills, value])
    } else {
      SetSkills(skills.filter(skill => skill != value))
    }
  }
  const handleCity = (e) => {
    setCity(e.target.value)
  }
  console.log(skills);
  
  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Registration Form</legend>
          
          <label>
            Full Name
            <input 
              type="text" 
              name='fullname' 
              onChange={handleFullName} 
              value={fullName} 
              placeholder="Enter your full name"
            />
          </label>
          
          <label>
            Username
            <input 
              type="text" 
              name='username' 
              onChange={handleUserName} 
              value={userName} 
              placeholder="Choose a username"
            />
          </label>
          
          <label>
            Email
            <input 
              type='email' 
              name='email' 
              onChange={handleEmail} 
              value={email} 
              placeholder="your.email@example.com"
            />
          </label>
          
          <label>
            Mobile
            <input 
              type="tel" 
              name='mobile' 
              onChange={handleMobile} 
              value={mobile} 
              placeholder="+91 9876543210"
              pattern="[0-9]{10}"
            />
          </label>
          
          <div className="form-group">
            <span>Gender</span>
            <label className="inline-label">
              <input 
                type="radio" 
                name="gender" 
                value="male" 
                checked={gender === "male"} 
                onChange={handleGender} 
              />
              Male
            </label>
            <label className="inline-label">
              <input 
                type="radio" 
                name="gender" 
                value="female" 
                checked={gender === "female"} 
                onChange={handleGender} 
              />
              Female
            </label>
          </div>
          
          <div className="form-group">
            <span>Skills</span>
            <label className="inline-label">
              <input 
                type="checkbox" 
                name="skills" 
                onChange={handeleSkill} 
                checked={skills.includes("html")} 
                value="html" 
              />
              HTML
            </label>
            <label className="inline-label">
              <input 
                type="checkbox" 
                name="skills" 
                onChange={handeleSkill} 
                checked={skills.includes("css")} 
                value="css" 
              />
              CSS
            </label>
            <label className="inline-label">
              <input 
                type="checkbox" 
                name="skills" 
                onChange={handeleSkill} 
                checked={skills.includes("js")} 
                value="js" 
              />
              JavaScript
            </label>
          </div>
          
          <label>
            City
            <select name="City" onChange={handleCity} value={city}>
              <option value="">Select your city</option>
              <option value="hyd">Hyderabad</option>
              <option value="che">Chennai</option>
              <option value="ban">Bangalore</option>
            </select>
          </label>

          <button type="submit">Submit</button>
        </fieldset>
      </form>
      
      {Object.keys(user).length > 0 && (
        <div className="user-info">
          <h3>Submitted Information:</h3>
          <p><strong>Name:</strong> {user.fullName}</p>
          <p><strong>Username:</strong> {user.userName}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Gender:</strong> {user.gender}</p>
          <p><strong>Mobile:</strong> {user.mobile}</p>
          <p><strong>Skills:</strong></p>
          {user.skills && user.skills.length > 0 && (
            <ul>
              {user.skills.map((skill, i) => (
                <li key={i}>{skill}</li>
              ))}
            </ul>
          )}
          <p><strong>City:</strong> {user.city}</p>
        </div>
      )}
    </div>
  )
}

export default Form
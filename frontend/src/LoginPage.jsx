import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'


const LoginPage = () => {

  const navigate = useNavigate()

    const [username, setUsername] = React.useState('')
    const [password, setPassword] = React.useState('')
    const [error, setError] = React.useState('')

    function handleLogin() {

      if(!username || !password) {
            setError('Please enter both username and password')
            return
         }
       
      let loginDetails = axios.post('http://localhost:5000/login', { username, password })
       loginDetails.then( (response) => {
         if(response.data.success) {
            setError('')
            navigate('/dashboard')
            return
         }
       }).catch( (error) => {
         if(error.response) {
            setError(error?.response?.data?.message || 'Login failed. Please try again.')
         }
       })
         
         setError('')
         // Perform login logic here (e.g., API call)
         console.log('Logging in with:', { username, password })
    }

  return (
      <div className='bg-black/80 text-white flex flex-col items-center justify-center gap-5 w-[500px] p-10 rounded-lg py-32 shadow-2xl'> 
        <h1 className='text-4xl font-bold mb-16'>Instagram</h1>
        <input type="text" placeholder='Username' value={username} onChange={(e) => setUsername(e.target.value)}
        className='bg-zinc-900 p-3 rounded-md text-sm w-full mb-4 focus:outline-none focus:ring-2 focus:ring-pink-300'/>
        <input type="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)}
        className='bg-zinc-900 p-3 rounded-md text-sm w-full mb-4 focus:outline-none focus:ring-2 focus:ring-pink-300'/>
        {error && <p className='text-red-500 text-sm'>{error}</p>}
        <button className='bg-[#0095F6] hover:bg-[#1877F2] text-white font-bold py-2 px-4 rounded w-full' onClick={handleLogin}>Log In</button>
      </div>
   )
}

export default LoginPage
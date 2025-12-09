import './App.css'
import 'swiper/css';
import Hero from './pages/Hero';
import AboutOrg from './pages/AboutOrg';
import {createBrowserRouter, RouterProvider} from 'react-router'
import MainLayout from './pages/MainLayout';
import Partnerships from './pages/Partnerships';
import Board from './pages/Board';
import Library from './pages/Library';
import News from './pages/News';
import Partners from './pages/Partners';
import HomeProtocol from './pages/HomeProtocol';
import Activities from './pages/Activities';
import Donations from './pages/Donations';
import Volunteer from './pages/Volunteer';
import Contact from './pages/Contact';
import AchieveAbout from './pages/AchieveAbout';
import Achivements from './core/components/Achivements';
import AchievementCard from './pages/AchievementCard';


function App() {
  
 const router = createBrowserRouter([
    {
      path: '/',
      element: <MainLayout />, 
      children: [ 
        {
          index: true, 
          element: <Hero />
        },
        {
          path: 'about',
          element: <AboutOrg />
        },
        {
          path : "partnerships",
          element : <Partnerships/>
        },
        {
          path : "board" ,
          element : <Board/>
        },
        {
          path: "library",
          element :< Library/>
        },
        {
          path :"news",
          element : <News/>
        },
        {
          path: "partners",
          element :<Partners/>
        },
        {
          path: "protocols",
          element: <HomeProtocol/>
        },
        {
          path:"activities",
          element :<Activities/>
        },
        {
          path:"achievements",
          element:<AchieveAbout/>
        },
        {
          path:"donations",
          element :<Donations/>
        },
        {
          path:"volunteer",
          element:<Volunteer/>
        },
        {
          path:"Contact",
          element :<Contact/>
        },
        {
          path:"achievementCard/:id",
          element:<AchievementCard/>
        }
      
      ]
    }])
  
  return (
    <>
     <RouterProvider router={router}/>
    </>

  )
}

export default App




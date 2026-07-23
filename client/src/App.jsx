import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { FiLoader } from 'react-icons/fi'
import { Shell, BackToTop } from './components'
import './App.css'

const Home = lazy(() => import('./pages').then((module) => ({ default: module.Home })))
const About = lazy(() => import('./pages').then((module) => ({ default: module.About })))
const Experience = lazy(() => import('./pages').then((module) => ({ default: module.Experience })))
const Projects = lazy(() => import('./pages').then((module) => ({ default: module.Projects })))
const Contact = lazy(() => import('./pages').then((module) => ({ default: module.Contact })))
const NotFound = lazy(() => import('./pages').then((module) => ({ default: module.NotFound })))
const SimplePage = lazy(() => import('./pages').then((module) => ({ default: module.SimplePage })))

function Loading() { return <div className="loading"><FiLoader /><span>Loading next chapter</span></div> }
function App() {
  return <BrowserRouter><Shell><Suspense fallback={<Loading />}><Routes>
    <Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/experience" element={<Experience />} /><Route path="/projects" element={<Projects />} /><Route path="/contact" element={<Contact />} />
    <Route path="/education" element={<SimplePage label="Education / 04" title="Always learning." copy="The tools change. The fundamentals keep getting sharper." />} /><Route path="/skills" element={<SimplePage label="Skills / 05" title="Tools with intent." copy="Technology is only interesting when it helps people do something better." />} /><Route path="/certifications" element={<SimplePage label="Certifications / 06" title="Proof, not posturing." copy="A few milestones along a lifelong learning curve." />} /><Route path="/achievements" element={<SimplePage label="Achievements / 07" title="Small wins, long arcs." copy="The best achievement is a team that is stronger after the work." />} /><Route path="/blogs" element={<SimplePage label="Notes / 08" title="Thinking out loud." copy="Notes on product, systems, and making things on the internet." />} /><Route path="/testimonials" element={<SimplePage label="Testimonials / 09" title="Kind words from good people." copy="The people I work with are the best part of the work." />} /><Route path="/services" element={<SimplePage label="Services / 10" title="Ways I can help." copy="Product direction, design systems, and engineering that holds up." />} /><Route path="/resume" element={<SimplePage label="Resume / 11" title="A closer look." copy="Download a focused overview of my experience and selected work." />} /><Route path="*" element={<NotFound />} />
  </Routes></Suspense></Shell><BackToTop /></BrowserRouter>
}
export default App

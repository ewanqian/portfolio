import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import TitanReader from './TitanReader'
import '../components/sections/TitanTracks.css'

export default function KashiwaTitan(){
  const base=window.location.pathname.startsWith('/portfolio/')?'/portfolio':''
  return <><Header/><TitanReader base={base}/><Footer/></>
}
